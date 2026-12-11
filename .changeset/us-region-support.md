---
"@team-plain/graphql": minor
---

Add `region` option to `PlainClient` and `PlainGraphQLClient` to support Plain's US region (`region: "us"`).

- Defaults to `"uk"` (`https://core-api.uk.plain.com/graphql/v1`) when omitted.
- Supports `"us"` (`https://core-api.us.plain.com/graphql/v1`).
- Explicit `apiUrl` continues to take precedence over `region`.
- Exports the `PlainRegion` type.
