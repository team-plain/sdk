import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  AuthenticationError,
  NetworkError,
  PlainClient,
  type PlainClientOptions,
  PlainError,
  PlainGraphQLClient,
  type PlainGraphQLClientOptions,
  type PlainOidcClientOptions,
  RateLimitError,
} from "../index.js";
import { errorResponse, getRequestHeaders, graphqlResponse, mockFetch } from "./helpers.js";

const oidc = {
  clientId: "example-client",
  getSubjectToken: async () => "signed.subject.token",
};
const accessToken = {
  access_token: "first-access-token",
  issued_token_type: "urn:ietf:params:oauth:token-type:access_token",
  token_type: "Bearer",
  expires_in: 60,
};
const query = "query { myWorkspace { id } }";
const actor = { __typename: "SystemActor" };
const data = { myWorkspace: { id: "w_1", createdBy: actor, updatedBy: actor } };

describe("OIDC workload identity", () => {
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it("preserves API key option types and rejects mixed credentials and custom URLs", () => {
    interface ExtendedOptions extends PlainClientOptions {
      name: string;
    }
    expectTypeOf<ExtendedOptions["apiKey"]>().toEqualTypeOf<string>();
    expectTypeOf<PlainGraphQLClientOptions["apiKey"]>().toEqualTypeOf<string>();

    const mixed = { oidc, apiKey: "test-key" };
    const custom = { oidc, apiUrl: "https://example.com/graphql" };
    // @ts-expect-error API key and OIDC authentication are mutually exclusive.
    expect(() => new PlainClient(mixed)).toThrow(PlainError);
    // @ts-expect-error OIDC credentials can only be sent to a Plain region.
    expect(() => new PlainGraphQLClient(custom)).toThrow(PlainError);
    // @ts-expect-error Authentication is required.
    expect(() => new PlainClient({})).toThrow(PlainError);
    expect(() => new PlainClient({ oidc: { ...oidc, clientId: "" } })).toThrow(PlainError);
  });

  it.each([undefined, "uk", "us"] as const)(
    "uses the same region (%s) for exchange and GraphQL",
    async (region) => {
      const fetchMock = mockFetch();
      fetchMock
        .mockResolvedValueOnce(Response.json(accessToken))
        .mockResolvedValueOnce(graphqlResponse(data));
      const options: PlainOidcClientOptions = { region, oidc };
      const client = new PlainClient(options);
      expect(fetchMock).not.toHaveBeenCalled();

      expect((await client.query.myWorkspace()).id).toBe("w_1");
      const origin = `https://core-api.${region ?? "uk"}.plain.com`;
      const [url, exchange] = fetchMock.mock.calls[0];
      expect(url).toBe(`${origin}/oauth/token`);
      expect(exchange).toMatchObject({ method: "POST", redirect: "error" });
      expect(new Headers(exchange?.headers).has("Authorization")).toBe(false);
      expect(Object.fromEntries(exchange?.body as URLSearchParams)).toEqual({
        grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
        client_id: oidc.clientId,
        subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
        subject_token: "signed.subject.token",
      });
      const [graphqlUrl, request] = fetchMock.mock.calls[1];
      expect(graphqlUrl).toBe(`${origin}/graphql/v1`);
      expect(request?.redirect).toBe("error");
      expect(getRequestHeaders(fetchMock, 1).Authorization).toBe("Bearer first-access-token");
      expect(request?.body).not.toContain("signed.subject.token");
      expect(JSON.stringify(client)).not.toContain(accessToken.access_token);
    },
  );

  it("shares an exchange across concurrent requests and renews on demand before expiry", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const fetchMock = mockFetch();
    const getSubjectToken = vi.fn().mockResolvedValueOnce("first").mockResolvedValueOnce("second");
    fetchMock
      .mockResolvedValueOnce(Response.json(accessToken))
      .mockResolvedValueOnce(graphqlResponse(data))
      .mockResolvedValueOnce(graphqlResponse(data))
      .mockResolvedValueOnce(graphqlResponse(data))
      .mockResolvedValueOnce(Response.json({ ...accessToken, access_token: "second-access-token" }))
      .mockResolvedValueOnce(graphqlResponse(data))
      .mockResolvedValueOnce(graphqlResponse(data));
    const client = new PlainGraphQLClient({ oidc: { ...oidc, getSubjectToken } });

    await Promise.all([client.request(query), client.request(query)]);
    vi.advanceTimersByTime(29_999);
    await client.request(query);
    expect(getSubjectToken).toHaveBeenCalledTimes(1);
    expect(getRequestHeaders(fetchMock, 3).Authorization).toBe("Bearer first-access-token");
    vi.advanceTimersByTime(1);
    await Promise.all([client.request(query), client.request(query)]);
    expect(getSubjectToken).toHaveBeenCalledTimes(2);
    expect((fetchMock.mock.calls[4][1]!.body as URLSearchParams).get("subject_token")).toBe(
      "second",
    );
    expect(getRequestHeaders(fetchMock, 5).Authorization).toBe("Bearer second-access-token");
    expect(getRequestHeaders(fetchMock, 6).Authorization).toBe("Bearer second-access-token");
  });

  it.each([
    { region: "uk", clientId: oidc.clientId },
    { region: "us", clientId: oidc.clientId },
    { region: "uk", clientId: "other-client" },
  ] as const)(
    "isolates concurrent clients even with shared configuration (%o)",
    async ({ region, clientId }) => {
      const fetchMock = mockFetch();
      fetchMock
        .mockResolvedValueOnce(Response.json(accessToken))
        .mockResolvedValueOnce(
          Response.json({ ...accessToken, access_token: "second-access-token" }),
        )
        .mockResolvedValueOnce(graphqlResponse(data))
        .mockResolvedValueOnce(graphqlResponse(data));
      const first = new PlainGraphQLClient({ oidc });
      const second = new PlainGraphQLClient({ oidc: { ...oidc, clientId }, region });
      await Promise.all([first.request(query), second.request(query)]);
      expect(getRequestHeaders(fetchMock, 2).Authorization).toBe("Bearer first-access-token");
      expect(getRequestHeaders(fetchMock, 3).Authorization).toBe("Bearer second-access-token");
    },
  );

  it("discards failed renewals without reusing the old token or caching an error", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const fetchMock = mockFetch();
    fetchMock
      .mockResolvedValueOnce(Response.json(accessToken))
      .mockResolvedValueOnce(graphqlResponse(data))
      .mockResolvedValueOnce(errorResponse(400, { error: "signed.subject.token" }))
      .mockResolvedValueOnce(Response.json({ ...accessToken, access_token: "second-access-token" }))
      .mockResolvedValueOnce(graphqlResponse(data));
    const client = new PlainGraphQLClient({ oidc });
    await client.request(query);
    vi.advanceTimersByTime(50_000);
    await expect(client.request(query)).rejects.toEqual(
      new AuthenticationError("OIDC token exchange failed (HTTP 400)"),
    );
    expect(fetchMock).toHaveBeenCalledTimes(3);
    await client.request(query);
    expect(getRequestHeaders(fetchMock, 4).Authorization).toBe("Bearer second-access-token");
  });

  it.each([
    [400, "invalid_client", "Plain client ID and region"],
    [401, "invalid_client", "Plain client ID and region"],
    [400, "invalid_grant", "workload identity and audience"],
  ] as const)(
    "reports HTTP %i %s without exposing response details",
    async (status, code, hint) => {
      const fetchMock = mockFetch();
      fetchMock.mockResolvedValueOnce(
        errorResponse(status, { error: code, error_description: "signed.subject.token" }),
      );
      const client = new PlainGraphQLClient({ oidc, retry: { maxRetries: 1 } });
      const error = await client.request(query).catch((e: unknown) => e);
      expect(error).toBeInstanceOf(AuthenticationError);
      expect(error).toMatchObject({ code, message: expect.stringContaining(hint) });
      expect(String(error)).not.toContain("signed.subject.token");
      expect(JSON.stringify(error)).not.toContain("signed.subject.token");
      expect(fetchMock).toHaveBeenCalledTimes(1);
    },
  );

  it.each([400, 503])("handles non-JSON exchange failures (HTTP %i)", async (status) => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(new Response("signed.subject.token", { status }));
    const client = new PlainGraphQLClient({ oidc });
    const error = await client.request(query).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(status === 400 ? AuthenticationError : NetworkError);
    expect(error).toMatchObject({ message: `OIDC token exchange failed (HTTP ${status})` });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("reports the exchange rate limit without retrying by default", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(
      new Response("signed.subject.token", { status: 429, headers: { "Retry-After": "3" } }),
    );
    const error = await new PlainGraphQLClient({ oidc }).request(query).catch((e: unknown) => e);
    expect(error).toBeInstanceOf(RateLimitError);
    expect(error).toMatchObject({ retryAfterSeconds: 3 });
    expect(String(error)).not.toContain("signed.subject.token");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("retries a rate-limited exchange before sending the mutation once", async () => {
    vi.spyOn(Math, "random").mockReturnValue(0);
    const fetchMock = mockFetch();
    fetchMock
      .mockResolvedValueOnce(errorResponse(429))
      .mockResolvedValueOnce(Response.json(accessToken))
      .mockResolvedValueOnce(graphqlResponse({ deleteCustomer: { error: null } }));
    const client = new PlainClient({ oidc, retry: { maxRetries: 1 } });
    await client.mutation.deleteCustomer({ input: { customerId: "c_1" } });
    expect(fetchMock.mock.calls.map(([url]) => new URL(String(url)).pathname)).toEqual([
      "/oauth/token",
      "/oauth/token",
      "/graphql/v1",
    ]);
  });

  it("never exposes callback or transport errors", async () => {
    const fetchMock = mockFetch();
    const getSubjectToken = vi
      .fn()
      .mockRejectedValueOnce(new Error("secret"))
      .mockResolvedValue("subject");
    const client = new PlainGraphQLClient({ oidc: { ...oidc, getSubjectToken } });
    await expect(client.request(query)).rejects.toEqual(
      new AuthenticationError("Could not obtain an OIDC subject token"),
    );
    expect(fetchMock).not.toHaveBeenCalled();
    fetchMock.mockRejectedValueOnce(new Error("secret"));
    await expect(client.request(query)).rejects.toEqual(
      new NetworkError("Could not reach the OIDC token endpoint"),
    );
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it.each([
    { token_type: "Basic" },
    { issued_token_type: "urn:ietf:params:oauth:token-type:refresh_token" },
    { expires_in: 0 },
    { expires_in: "60" },
    { access_token: "" },
    { access_token: "signed.subject.token" },
    { access_token: "token\nunsafe" },
  ])("rejects malformed exchange results (%o) before GraphQL", async (overrides) => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(Response.json({ ...accessToken, ...overrides }));
    const client = new PlainGraphQLClient({ oidc });
    await expect(client.request(query)).rejects.toThrow(AuthenticationError);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("evicts only the rejected token on 401 and never replays the mutation", async () => {
    const fetchMock = mockFetch();
    const late = Promise.withResolvers<Response>();
    fetchMock
      .mockResolvedValueOnce(Response.json(accessToken))
      .mockReturnValueOnce(late.promise)
      .mockResolvedValueOnce(errorResponse(401))
      .mockResolvedValueOnce(Response.json({ ...accessToken, access_token: "second-access-token" }))
      .mockResolvedValueOnce(graphqlResponse(data))
      .mockResolvedValueOnce(graphqlResponse(data));
    const client = new PlainClient({ oidc, retry: { maxRetries: 2 } });
    const earlier = client.query.myWorkspace();
    await expect(client.mutation.deleteCustomer({ input: { customerId: "c_1" } })).rejects.toThrow(
      AuthenticationError,
    );
    expect(fetchMock).toHaveBeenCalledTimes(3);
    await client.query.myWorkspace();
    late.resolve(errorResponse(401));
    await expect(earlier).rejects.toThrow(AuthenticationError);
    await client.query.myWorkspace();
    expect(getRequestHeaders(fetchMock, 5).Authorization).toBe("Bearer second-access-token");
  });
});
