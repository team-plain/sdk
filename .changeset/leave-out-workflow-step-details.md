---
"@team-plain/graphql": patch
---

Reads of workflow steps don't select `details`, because the SDK could select only its `note` member, so an action, condition, branch or wait step would read as `{ note: null }`. Read `detailsJson` for the complete step, or select `details` in a query of your own.
