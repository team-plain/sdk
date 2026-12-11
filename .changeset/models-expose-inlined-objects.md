---
"@team-plain/graphql": minor
---

Models expose the nested objects their queries already fetch, such as `Customer.email`, `Email.from` and `Email.to`, and `Thread.firstInboundMessageInfo`. Before, the SDK fetched these but left them off the model.
