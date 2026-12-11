import { PlainError } from "./error.js";

export const REGION_API_URLS = {
  uk: "https://core-api.uk.plain.com/graphql/v1",
  us: "https://core-api.us.plain.com/graphql/v1",
} as const;

export type PlainRegion = keyof typeof REGION_API_URLS;

export const DEFAULT_REGION: PlainRegion = "uk";

export function resolveApiUrl(options: { region?: PlainRegion; apiUrl?: string }): string {
  if (options.apiUrl !== undefined) {
    return options.apiUrl;
  }

  const region = options.region ?? DEFAULT_REGION;
  if (!Object.hasOwn(REGION_API_URLS, region)) {
    throw new PlainError(
      `Unknown Plain region "${String(region)}". Supported regions: ${Object.keys(REGION_API_URLS).join(", ")}`,
    );
  }

  return REGION_API_URLS[region];
}
