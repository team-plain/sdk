---
"@team-plain/graphql": patch
---

Keep steps in shared workflows, templates, revisions and execution results when the schema adds typed step details. Role and API key reads skip the beta permission JSON field. Teams channel reads skip ingestion settings because those require an extra permission. Use `connectedMSTeamsChannelIngestionSettings` to request those settings separately.
