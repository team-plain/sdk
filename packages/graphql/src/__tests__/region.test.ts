import { afterEach, describe, expect, expectTypeOf, it, vi } from "vitest";
import {
  PlainClient,
  type PlainClientOptions,
  PlainError,
  PlainGraphQLClient,
  type PlainGraphQLClientOptions,
  type PlainRegion,
} from "../index.js";
import { REGION_API_URLS, resolveApiUrl } from "../region.js";
import { getRequestUrl, graphqlResponse, mockFetch } from "./helpers.js";

describe("region configuration", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("defaults to the UK API URL when region and apiUrl are omitted", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(graphqlResponse({ deleteCustomer: { error: null } }));
    const client = new PlainClient({ apiKey: "test-key" });

    await client.mutation.deleteCustomer({ input: { customerId: "c_1" } });

    expect(getRequestUrl(fetchMock)).toBe("https://core-api.uk.plain.com/graphql/v1");
  });

  it.each([
    ["uk", "https://core-api.uk.plain.com/graphql/v1"],
    ["us", "https://core-api.us.plain.com/graphql/v1"],
  ] as const)("routes PlainClient requests for region %s to %s", async (region, expectedUrl) => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(graphqlResponse({ deleteCustomer: { error: null } }));
    const client = new PlainClient({ apiKey: "test-key", region });

    await client.mutation.deleteCustomer({ input: { customerId: "c_1" } });

    expect(getRequestUrl(fetchMock)).toBe(expectedUrl);
  });

  it.each([
    [undefined, "https://core-api.uk.plain.com/graphql/v1"],
    ["uk", "https://core-api.uk.plain.com/graphql/v1"],
    ["us", "https://core-api.us.plain.com/graphql/v1"],
  ] as const)(
    "routes PlainGraphQLClient requests for region %s to %s",
    async (region, expectedUrl) => {
      const fetchMock = mockFetch();
      fetchMock.mockResolvedValueOnce(graphqlResponse({ myWorkspace: { id: "w_1" } }));
      const client = new PlainGraphQLClient({ apiKey: "test-key", region });

      await client.request("query { myWorkspace { id } }");

      expect(getRequestUrl(fetchMock)).toBe(expectedUrl);
    },
  );

  it("uses explicit apiUrl over the default region", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(graphqlResponse({ deleteCustomer: { error: null } }));
    const client = new PlainClient({
      apiKey: "test-key",
      apiUrl: "https://custom.api.com/graphql",
    });

    await client.mutation.deleteCustomer({ input: { customerId: "c_1" } });

    expect(getRequestUrl(fetchMock)).toBe("https://custom.api.com/graphql");
  });

  it("uses explicit apiUrl over an explicit region", async () => {
    const fetchMock = mockFetch();
    fetchMock.mockResolvedValueOnce(graphqlResponse({ deleteCustomer: { error: null } }));
    const client = new PlainClient({
      apiKey: "test-key",
      region: "us",
      apiUrl: "https://custom.api.com/graphql",
    });

    await client.mutation.deleteCustomer({ input: { customerId: "c_1" } });

    expect(getRequestUrl(fetchMock)).toBe("https://custom.api.com/graphql");
  });

  it("falls back to region when apiUrl is explicitly undefined", () => {
    expect(resolveApiUrl({ region: "us", apiUrl: undefined })).toBe(REGION_API_URLS.us);
  });

  it.each(["eu", "US", "", "toString", "constructor"])(
    "throws PlainError for unknown runtime region %j",
    (region) => {
      expect(() => new PlainClient({ apiKey: "test-key", region: region as PlainRegion })).toThrow(
        PlainError,
      );
      expect(() => new PlainClient({ apiKey: "test-key", region: region as PlainRegion })).toThrow(
        /Unknown Plain region.*Supported regions: uk, us/,
      );
    },
  );

  it("exports PlainRegion and exposes it on client option types", () => {
    expectTypeOf<PlainRegion>().toEqualTypeOf<"uk" | "us">();
    expectTypeOf<PlainClientOptions["region"]>().toEqualTypeOf<PlainRegion | undefined>();
    expectTypeOf<PlainGraphQLClientOptions["region"]>().toEqualTypeOf<PlainRegion | undefined>();
  });
});
