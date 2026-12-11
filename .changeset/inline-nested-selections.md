---
"@team-plain/graphql": minor
---

Queries and mutation outputs whose type has no scalar fields of its own, only nested objects, lists of objects or a union, now select those fields instead of being skipped or left empty. Once the SDK is regenerated against a schema that has them, this adds `workOSHubConnect` and `workflowVariables`, and `previewWorkOSHubConnect`, `connectWorkspacesToWorkOSHub` and `cancelWorkOSHubConnect` return `workOSHubConnect.status`.
