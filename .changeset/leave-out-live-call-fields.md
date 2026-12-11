---
"@team-plain/graphql": patch
---

Reads of workspace Slack channel integrations don't select `isTokenValid`, which calls Slack each time it's selected, so they don't wait on Slack once per integration. Select it in a query of your own where you need it.
