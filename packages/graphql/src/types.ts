import type { PlainRegion } from "./region.js";
import type { RetryOptions } from "./retry.js";

interface ClientOptions {
  // Defaults to "uk".
  region?: PlainRegion;
  retry?: RetryOptions;
}

export interface PlainClientOptions extends ClientOptions {
  apiKey: string;
  oidc?: never;
  // Overrides the endpoint derived from region.
  apiUrl?: string;
}

export interface PlainOidcClientOptions extends ClientOptions {
  oidc: {
    // The federated credential ID from the machine user's settings.
    clientId: string;
    // Called on the first request and whenever the Plain access token needs renewal.
    getSubjectToken: () => Promise<string>;
  };
  apiKey?: never;
  apiUrl?: never;
}
