import type { PlainRegion } from "./region.js";
import type { RetryOptions } from "./retry.js";

export interface PlainClientOptions {
  apiKey: string;
  /** Defaults to `"uk"`. Ignored when `apiUrl` is set. */
  region?: PlainRegion;
  /** Overrides the endpoint derived from `region`. */
  apiUrl?: string;
  retry?: RetryOptions;
}
