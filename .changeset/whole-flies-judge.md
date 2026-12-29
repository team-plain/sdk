---
"@team-plain/graphql": minor

---

Support OIDC workload identity in `PlainClient` and `PlainGraphQLClient` using `oidc.clientId` and `oidc.getSubjectToken`. The SDK exchanges the workload identity for a short-lived Plain token and renews it on demand.
