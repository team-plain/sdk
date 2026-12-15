# Contributing

Thanks for your interest in contributing! This is a monorepo containing Plain's TypeScript packages. This guide covers setup, project structure, available scripts, and how the codegen pipeline works.

## Prerequisites

- **Node 24+**
- **pnpm**

```bash
pnpm install
pnpm build
```

## Packages

| Package | Path | Description |
|---------|------|-------------|
| `@team-plain/graphql` | `packages/graphql` | Typed GraphQL client with auto-generated model classes |
| `@team-plain/ui-components` | `packages/ui-components` | UI component builder helpers (peer-depends on `@team-plain/graphql`) |
| `@team-plain/webhooks` | `packages/webhooks` | Webhook parsing and signature verification (standalone) |
| `@team-plain/graphql-codegen-plugin` | `packages/graphql-codegen-plugin` | Internal codegen plugin (not published to npm) |

## Design Decisions

These are important to understand before contributing:

- **Node 24+. ESM and CJS.** Publishable packages ship both ESM and CJS builds: `tsc` emits ESM and types, tsdown emits CJS.
- **Generated files are committed.** The `_generated_*` files are checked in so consumers don't need to run codegen. CI checks they match the committed schema.

### SDK-specific

- **Mutation errors are data, not exceptions.** Plain's API returns `*Output` types with an `error: MutationError` field. The SDK preserves this — mutation methods return the full output type. Only network/auth errors throw.
- **Lazy-loading relations.** Model classes expose object relations as `Promise<T>` getters that make separate API calls using the entity's `id`. Fragments only select `{ id }` for relations.
- **Deprecated fields stay in the SDK.** The SDK keeps a field the API deprecates and marks it `@deprecated`, so code that uses it keeps compiling. The API keeps deprecated fields working and only marks them to discourage new use, which is what lets the fragments keep selecting them: each fragment selects all its fields in one request, so a field that stopped working would fail every query that includes it. A deprecation is normally a patch release. It is a major only when it renames a result key through a union field clash (see [Update the GraphQL schema](#update-the-graphql-schema)).

### Webhooks-specific

- **Standalone.** The webhooks package has no dependency on `@team-plain/graphql`. Keep it that way.
- **Result type, not exceptions.** `parsePlainWebhook` and `verifyPlainWebhook` return `Result<T, Error>` instead of throwing.

### UI components-specific

- **Peer dependency on `@team-plain/graphql`.** Types like `ComponentInput` come from the SDK. The package itself is pure functions with no runtime dependencies beyond that.

## Project Structure

```
packages/
  graphql-codegen-plugin/       # Custom @graphql-codegen plugin that generates model classes + SDK
    src/index.ts        # Single-file plugin: schema analysis → model classes → SDK class
  graphql/                  # The publishable SDK package (@team-plain/graphql)
    src/
      schema.graphql              # Plain's GraphQL schema (fetched by update-schema)
      generate-documents.ts       # Script: schema → fragments + query/mutation operations
      _generated_documents.graphql  # Auto-generated GraphQL operations
      _generated_documents.ts       # Auto-generated typed document nodes
      _generated_sdk.ts             # Auto-generated model classes + PlainSdk class
      client.ts                   # PlainClient — the main entry point
      graphql-client.ts           # HTTP transport (fetch-based)
      connection.ts               # PlainConnection — Relay cursor pagination
      error.ts                    # Error class hierarchy
      types.ts                    # PlainClientOptions
      index.ts                    # Barrel exports
  ui-components/        # UI component builders (@team-plain/ui-components)
    src/
      index.ts                    # Barrel export: uiComponent object with 10 builder functions
      textComponent.ts            # text, plainText, badge, spacer, divider,
      ...                         # linkButton, copyButton, workflowButton, container, row
  webhooks/             # Webhook parsing & verification (@team-plain/webhooks)
    src/
      parse.ts                    # parsePlainWebhook() — JSON schema validation via AJV
      verify.ts                   # verifyPlainWebhook() — HMAC-SHA256 + schema + replay protection
      errors.ts                   # Webhook-specific error classes
      result.ts                   # Result<T, U> type for error handling
      webhook-schema.json         # JSON Schema (source of truth, fetched from API)
      webhook-schema.ts           # Auto-generated TypeScript types from JSON schema
```

Files prefixed with `_generated_` are auto-generated — don't edit them manually.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm build` | Build everything (codegen plugin → SDK → ui-components → webhooks) |
| `pnpm --filter @team-plain/graphql codegen` | Regenerate documents + SDK from the committed schema |
| `pnpm --filter @team-plain/graphql update-schema` | Download the production schema, regenerate, and write a changeset |
| `pnpm typecheck` | Type-check all packages, including their scripts, tests, and config files (`tsconfig.typecheck.json`) |
| `pnpm test` | Run tests across all packages |
| `pnpm --filter @team-plain/graphql-codegen-plugin build` | Build just the codegen plugin |
| `pnpm --filter @team-plain/graphql build` | Build just the SDK |
| `pnpm --filter @team-plain/ui-components build` | Build just ui-components |
| `pnpm --filter @team-plain/ui-components test` | Test ui-components |
| `pnpm --filter @team-plain/webhooks codegen` | Fetch + regenerate webhook schema types |
| `pnpm --filter @team-plain/webhooks update-schema` | Fetch + regenerate webhook schema types, and write a changeset |
| `pnpm --filter @team-plain/webhooks build` | Build just webhooks |
| `pnpm --filter @team-plain/webhooks test` | Test webhooks |
| `pnpm format` | Format with biome |
| `pnpm lint` | Lint with biome |
| `pnpm check` | Format + lint with biome (auto-fix) |

## How Codegen Works

The pipeline has two stages:

1. **Document generation** (`generate-documents.ts`): reads `schema.graphql` and produces `_generated_documents.graphql` with fragments for every object type (scalars + 1 level of relations via `{ id }`) and query/mutation operations.

2. **Code generation** (`graphql-codegen` with `codegen.yml`): runs `typescript` and `typescript-operations` for the result and variables types, and `scripts/documents-plugin.ts` for the documents, each built from its query text by `src/lazy-document.ts`. Then our custom `@team-plain/graphql-codegen-plugin` produces model classes and the `PlainSdk` class.

## Common Tasks

### Update the GraphQL schema

A scheduled workflow (`update-schema.yml`) does this every Monday, together with the webhook schema, and opens a pull request when either changed. To do it by hand:

```bash
pnpm --filter @team-plain/graphql-codegen-plugin build
pnpm --filter @team-plain/graphql update-schema
pnpm typecheck
```

`update-schema` downloads the production schema, regenerates the SDK, and writes a changeset with the bump the change needs: major when a field disappears from the generated result types or comes back under a different result key, minor for additions and for values removed from an enum the API only returns, patch for description and deprecation changes. A deprecation can still be a major: the documents alias a union member's field when it clashes with a field of another type on another member, so deprecating one side of a clash can rename the other side. Review the changeset and add migration notes where a change needs them.

A `@team-plain/graphql` major leaves the peer range of `@team-plain/ui-components`, so that release needs a `@team-plain/ui-components` major too. Don't write it by hand: `pnpm version-packages`, which the release workflow runs, first adds it as its own changeset when a pending changeset gives `@team-plain/graphql` a major and none gives `@team-plain/ui-components` one, and keeps only one copy if several are pending. It runs on exactly the changesets being released, and its own changeset keeps the schema diff out of the UI package changelog.

Builds, including releases, only ever use the committed `schema.graphql`, and CI fails if the committed generated files don't match it.

### Modify how SDK classes are generated

Edit `packages/graphql-codegen-plugin/src/index.ts`, then:

```bash
pnpm --filter @team-plain/graphql-codegen-plugin build
pnpm --filter @team-plain/graphql codegen
pnpm typecheck
```

### Add a new hand-written SDK feature

Edit files in `packages/graphql/src/`, export from `index.ts`, then `pnpm build`.

### Update the webhook schema

The same scheduled workflow regenerates the webhook schema from the latest version and adds it to the same pull request. To do it by hand:

```bash
pnpm --filter @team-plain/webhooks update-schema
pnpm --filter @team-plain/webhooks build
pnpm --filter @team-plain/webhooks test
```

## Changesets

This repo uses [Changesets](https://github.com/changesets/changesets) to manage versioning and releases.

When your change should ship to npm, run:

```bash
pnpm changeset
```

Pick the relevant package(s) when prompted and write a short summary of the change. The codegen plugin (`@team-plain/graphql-codegen-plugin`) is internal and won't appear in the wizard.

Each package is versioned and released independently.

After merging to `main`, the release workflow automatically opens a "Version Packages" PR that bumps versions and updates changelogs.

## Code Review

Greptile auto-approves a PR it scores 5/5 at Low risk when it only changes Markdown, changesets or package source under `packages/*/src/`. `package.json` files, changelogs, workflows and anything under `.greptile/` always need a human, so every release still gets a human review.
