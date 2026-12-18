# @team-plain/graphql

A typed TypeScript SDK for [Plain's](https://plain.com) GraphQL API, auto-generated from the schema using a custom codegen pipeline.

## Installation

```bash
npm install @team-plain/graphql
```

Requires **Node 24+**. Supports both ESM and CJS.

## Usage

```ts
import { PlainClient } from "@team-plain/graphql";

const client = new PlainClient({ apiKey: "plainApiKey_xxx" });
```

### OIDC workload identity

A workload with an OIDC identity can call Plain as a machine user without storing an API key. Create a federated credential on the machine user and restrict it to the intended workload. Copy its **Plain client ID** into `oidc.clientId` and use its **OIDC audience** when requesting a signed token from your identity provider. Both values are safe to store as configuration variables.

For example, grant your GitHub Actions job permission to request an ID token and pass the client ID and audience as repository variables.

```yaml
permissions:
  contents: read
  id-token: write
env:
  PLAIN_OIDC_CLIENT_ID: ${{ vars.PLAIN_OIDC_CLIENT_ID }}
  PLAIN_OIDC_AUDIENCE: ${{ vars.PLAIN_OIDC_AUDIENCE }}
```

In the job's Node.js script, use `@actions/core` to request a fresh token whenever the SDK calls `getSubjectToken`.

```ts
import { getIDToken } from "@actions/core";
import { PlainClient } from "@team-plain/graphql";

const client = new PlainClient({
  region: "uk",
  oidc: {
    clientId: process.env.PLAIN_OIDC_CLIENT_ID!,
    getSubjectToken: () => getIDToken(process.env.PLAIN_OIDC_AUDIENCE!),
  },
});

const workspace = await client.query.myWorkspace();
console.log(workspace.id);
```

Both `PlainClient` and `PlainGraphQLClient` accept this configuration. Use **one client per workload identity**. Each client exchanges the subject token for a short-lived Plain access token on its first request, caches it in memory and renews it on demand within 30 seconds of expiry. Concurrent requests share one exchange.

If the exchange fails, the SDK stops before sending the GraphQL request. For an `AuthenticationError`, check `error.code` when available. `invalid_client` points to the Plain client ID or region. For `invalid_grant`, check the workload identity and audience. Rate limits and connectivity or server failures use `RateLimitError` and `NetworkError` respectively.

A GraphQL HTTP 401 discards the rejected token and fails the operation. The next request obtains a fresh token.

### Regions

The SDK defaults to Plain's UK region (`https://core-api.uk.plain.com/graphql/v1`). For US workspaces, pass `region: "us"` to target `https://core-api.us.plain.com/graphql/v1`:

```ts
import { PlainClient } from "@team-plain/graphql";

const client = new PlainClient({
  apiKey: "plainApiKey_xxx",
  region: "us",
});
```

With API key authentication, `apiUrl` overrides `region`. OIDC uses the selected Plain region for both the token exchange and GraphQL, rejects custom endpoints and blocks redirects.

### Query

Queries are accessed via `client.query`:

```ts
const customer = await client.query.customer({ customerId: "c_123" });
console.log(customer.fullName);

// Relations are lazy-loaded — accessing them makes a separate API call
const company = await customer.company;
console.log(company.name);
```

### Mutation

Mutations are accessed via `client.mutation`. Mutation errors are returned as typed data, not thrown as exceptions. This matches Plain's API where all mutations return `*Output` types with an optional `error` field.

```ts
const result = await client.mutation.upsertCustomer({
  input: {
    identifier: { emailAddress: "alice@example.com" },
    onCreate: {
      fullName: "Alice",
      email: { email: "alice@example.com", isVerified: false },
    },
    onUpdate: {},
  },
});

if (result.error) {
  // Typed MutationError with message, type, code, and field-level errors
  console.error(result.error.message);
  result.error.fields?.forEach((f) => {
    console.error(`  ${f.field}: ${f.message}`);
  });
} else {
  console.log(result.customer?.id);
}
```

### Pagination

```ts
const customers = await client.query.customers({ first: 10 });

for (const customer of customers.nodes) {
  console.log(customer.fullName);
}

// Fetch the next page
const nextPage = await customers.fetchNext();
```

### Union Types

GraphQL union and interface fields are exposed as discriminated unions of model classes. Each union member has a `__typename` property for narrowing and supports the same lazy-loading as any other model.

```ts
const thread = await client.query.thread({ threadId: "t_123" });

// Narrow with __typename
if (thread.createdBy.__typename === "UserActor") {
  console.log(thread.createdBy.userId);

  // Lazy-load a relation on the union member
  const user = await thread.createdBy.user;
  console.log(user?.fullName);
}

// Or narrow with instanceof
import { UserActorModel } from "@team-plain/graphql";

if (thread.createdBy instanceof UserActorModel) {
  const user = await thread.createdBy.user;
}

// Value-like unions — scalars available immediately
if (thread.statusDetail?.__typename === "ThreadStatusDetailWaitingForDuration") {
  console.log(thread.statusDetail.waitingUntil);
}

// List of unions
for (const identity of customer.identities) {
  if (identity.__typename === "EmailCustomerIdentity") {
    console.log(identity.email);
  }
}
```

## Error Handling

- **Queries**: network, auth (401), forbidden (403), and rate limit (429) errors throw typed exceptions (`AuthenticationError`, `ForbiddenError`, `RateLimitError`, `NetworkError`, `PlainGraphQLError`).
- **Mutations**: return the full `*Output` type. Check `result.error` for a typed `MutationError` with `message`, `type`, `code`, and `fields[]`. This is intentional — Plain's API treats mutation errors as data.

### Rate limits and retries

Plain enforces a per-workspace request rate limit and responds with HTTP 429 above it. The SDK throws a `RateLimitError` carrying the API's `Retry-After` hint as `retryAfterSeconds` and your workspace's per-minute request limit as `limit`, when the API sent them. A rate limited request was never processed, so it is always safe to retry — you can have the client do that for you:

```ts
const client = new PlainClient({
  apiKey: process.env.PLAIN_API_KEY!,
  // Retry rate limited requests up to 5 times after the first attempt (default: 0, disabled)
  retry: { maxRetries: 5 },
});
```

The client waits for `Retry-After` plus up to a second of jitter, or backs off exponentially (capped at 30s) when the header is missing. Once retries are exhausted the last error is thrown as normal.

## Migrating from `@team-plain/typescript-sdk`

If you're migrating from the old `@team-plain/typescript-sdk` package, see the [Migration Guide](./MIGRATION.md) for a full breakdown of breaking changes including error handling, method renames, enum changes, and before/after examples.

## Resources

- [Plain API docs](https://plain.com/docs) — guides, authentication, and API reference
- [GraphQL schema](https://core-api.uk.plain.com/graphql/v1/schema.graphql) — the full schema this SDK is generated from (also vendored at [`src/schema.graphql`](./src/schema.graphql))

## License

[MIT](../../LICENSE)
