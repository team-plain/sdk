import { AuthenticationError, NetworkError, PlainError, RateLimitError } from "./error.js";
import { numericHeader } from "./retry.js";
import type { PlainOidcClientOptions } from "./types.js";

const REFRESH_MARGIN_MS = 30_000;

type AccessToken = {
  value: string;
  refreshAt: number;
};

export function createOidcTokenProvider(apiUrl: string, oidc: PlainOidcClientOptions["oidc"]) {
  const { clientId, getSubjectToken } = oidc ?? {};
  if (typeof clientId !== "string" || !clientId.trim() || typeof getSubjectToken !== "function") {
    throw new PlainError("OIDC requires a clientId and a getSubjectToken function");
  }

  const tokenUrl = new URL("/oauth/token", apiUrl).href;
  let cached: AccessToken | undefined;
  let pending: Promise<string> | undefined;

  return {
    async getAccessToken(): Promise<string> {
      if (cached && Date.now() < cached.refreshAt) {
        return cached.value;
      }
      cached = undefined;
      pending ??= exchangeToken(tokenUrl, clientId, getSubjectToken)
        .then((token) => {
          cached = token;
          return token.value;
        })
        .finally(() => {
          pending = undefined;
        });
      return pending;
    },
    invalidate(token: string) {
      // A late 401 from an earlier request must leave a renewed token intact.
      if (cached?.value === token) {
        cached = undefined;
      }
    },
  };
}

async function exchangeToken(
  tokenUrl: string,
  clientId: string,
  getSubjectToken: () => Promise<string>,
): Promise<AccessToken> {
  let subjectToken: string;
  try {
    subjectToken = await getSubjectToken();
  } catch {
    throw new AuthenticationError("Could not obtain an OIDC subject token");
  }
  if (typeof subjectToken !== "string" || !subjectToken.trim()) {
    throw new AuthenticationError("Missing OIDC subject token");
  }

  const startedAt = Date.now();
  const response = await fetch(tokenUrl, {
    method: "POST",
    redirect: "error",
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:token-exchange",
      client_id: clientId,
      subject_token_type: "urn:ietf:params:oauth:token-type:jwt",
      subject_token: subjectToken,
    }),
  }).catch(() => {
    throw new NetworkError("Could not reach the OIDC token endpoint");
  });
  if (!response.ok) {
    throw await exchangeError(response);
  }

  const token = await response.json().catch(() => null);
  if (
    token?.token_type !== "Bearer" ||
    token.issued_token_type !== "urn:ietf:params:oauth:token-type:access_token" ||
    typeof token.access_token !== "string" ||
    token.access_token === subjectToken ||
    !/^[A-Za-z0-9._~+/-]+=*$/.test(token.access_token) ||
    !Number.isSafeInteger(token.expires_in) ||
    token.expires_in <= 0
  ) {
    throw new AuthenticationError("Invalid OIDC token exchange response");
  }
  const refreshAt = startedAt + token.expires_in * 1000 - REFRESH_MARGIN_MS;
  if (refreshAt <= Date.now()) {
    throw new AuthenticationError("OIDC access token is too close to expiry");
  }
  return { value: token.access_token, refreshAt };
}

async function exchangeError(response: Response): Promise<PlainError> {
  const message = `OIDC token exchange failed (HTTP ${response.status})`;
  if (response.status === 400 || response.status === 401) {
    const body = await response.json().catch(() => null);
    if (body?.error === "invalid_client") {
      return new AuthenticationError("Check your Plain client ID and region", "invalid_client");
    }
    if (body?.error === "invalid_grant") {
      return new AuthenticationError(
        "Plain rejected the OIDC token. Check the workload identity and audience",
        "invalid_grant",
      );
    }
    return new AuthenticationError(message);
  }

  await response.body?.cancel().catch(() => undefined);
  if (response.status === 429) {
    return new RateLimitError(
      message,
      numericHeader(response, "retry-after"),
      numericHeader(response, "x-ratelimit-limit"),
    );
  }
  return response.status >= 500 ? new NetworkError(message) : new AuthenticationError(message);
}
