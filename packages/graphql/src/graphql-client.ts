import { print } from "@0no-co/graphql.web";
import type { DocumentTypeDecoration, TypedDocumentNode } from "@graphql-typed-document-node/core";
import packageJson from "@team-plain/graphql/package.json" with { type: "json" };
import type { DocumentNode } from "graphql";

import {
  AuthenticationError,
  ForbiddenError,
  NetworkError,
  PlainError,
  PlainGraphQLError,
  RateLimitError,
} from "./error.js";
import { unchangedQueryTextOf } from "./lazy-document.js";
import { createOidcTokenProvider } from "./oidc.js";
import { resolveApiUrl } from "./region.js";
import { numericHeader, retryDelayMs } from "./retry.js";
import type { PlainClientOptions, PlainOidcClientOptions } from "./types.js";

export interface GraphQLResponse<TData> {
  data?: TData;
  errors?: Array<{
    message: string;
    extensions?: {
      code?: string;
      [key: string]: unknown;
    };
    [key: string]: unknown;
  }>;
}

/**
 * A GraphQL operation to send: one of the SDK's generated documents, a document from `parse()`,
 * or the query text itself.
 */
export type GraphQLDocument<TData = unknown, TVariables = Record<string, unknown>> =
  | TypedDocumentNode<TData, TVariables>
  | DocumentTypeDecoration<TData, TVariables>
  | string;

export type { PlainClientOptions as PlainGraphQLClientOptions } from "./types.js";

export class PlainGraphQLClient {
  readonly #auth: string | ReturnType<typeof createOidcTokenProvider>;
  readonly #apiUrl: string;
  private readonly maxRetries: number;

  constructor({
    apiKey,
    apiUrl,
    region,
    retry,
    oidc,
  }: PlainClientOptions | PlainOidcClientOptions) {
    this.maxRetries = retry?.maxRetries ?? 0;
    if (oidc !== undefined) {
      if (apiKey !== undefined || apiUrl !== undefined) {
        throw new PlainError("OIDC cannot be combined with apiKey or apiUrl");
      }
      this.#apiUrl = resolveApiUrl({ region });
      this.#auth = createOidcTokenProvider(this.#apiUrl, oidc);
      return;
    }
    if (typeof apiKey !== "string") {
      throw new PlainError("Provide either an apiKey or oidc configuration");
    }
    this.#apiUrl = resolveApiUrl({ region, apiUrl });
    this.#auth = apiKey;
  }

  // Defaults so a query string can be typed by its result alone: request<Result>(query, variables).
  async request<
    TData = unknown,
    TVariables extends Record<string, unknown> = Record<string, unknown>,
  >(document: GraphQLDocument<TData, TVariables>, variables?: TVariables): Promise<TData> {
    for (let attempt = 0; ; attempt++) {
      try {
        return await this.requestOnce(document, variables);
      } catch (error) {
        if (!(error instanceof RateLimitError) || attempt >= this.maxRetries) {
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs(error, attempt)));
      }
    }
  }

  private async requestOnce<TData, TVariables extends Record<string, unknown>>(
    document: GraphQLDocument<TData, TVariables>,
    variables?: TVariables,
  ): Promise<TData> {
    const body = JSON.stringify({
      query: queryText(document),
      variables: variables ?? undefined,
    });

    const token = typeof this.#auth === "string" ? this.#auth : await this.#auth.getAccessToken();
    const response = await fetch(this.#apiUrl, {
      redirect: typeof this.#auth === "string" ? "follow" : "error",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        "User-Agent": `@team-plain/graphql/${packageJson.version}`,
      },
      body,
    });

    if (!response.ok) {
      if (response.status === 401 && typeof this.#auth !== "string") {
        this.#auth.invalidate(token);
        await response.body?.cancel().catch(() => undefined);
        throw new AuthenticationError("Authentication error");
      }
      const errorDetail = await this.extractErrorMessage(response);

      if (response.status === 401) {
        throw new AuthenticationError(
          errorDetail ? `Authentication error: ${errorDetail}` : "Authentication error",
        );
      }
      if (response.status === 403) {
        throw new ForbiddenError(
          errorDetail ? `Insufficient permissions: ${errorDetail}` : "Insufficient permissions",
        );
      }
      if (response.status === 429) {
        throw new RateLimitError(
          errorDetail ? `Rate limit exceeded: ${errorDetail}` : "Rate limit exceeded",
          numericHeader(response, "retry-after"),
          numericHeader(response, "x-ratelimit-limit"),
        );
      }
      throw new NetworkError(
        errorDetail
          ? `HTTP ${response.status}: ${response.statusText}: ${errorDetail}`
          : `HTTP ${response.status}: ${response.statusText}`,
      );
    }

    const json = (await response.json()) as GraphQLResponse<TData>;

    if (json.errors && json.errors.length > 0) {
      throw new PlainGraphQLError(json.errors);
    }

    if (!json.data) {
      throw new PlainError("No data in response");
    }

    return json.data;
  }

  private async extractErrorMessage(response: Response): Promise<string | undefined> {
    try {
      const json = (await response.json()) as GraphQLResponse<unknown>;
      if (json.errors && json.errors.length > 0) {
        return json.errors.map((e) => e.message).join("; ");
      }
    } catch {
      // Response body wasn't valid JSON — fall back to default message
    }
    return undefined;
  }
}

function queryText(document: GraphQLDocument<unknown, never>): string {
  if (typeof document === "string" || document instanceof String) {
    return document.toString();
  }
  return unchangedQueryTextOf(document) ?? print(document as DocumentNode);
}
