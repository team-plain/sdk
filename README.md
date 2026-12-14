<div align="center">
  <img src="./logo.png" alt="Plain" width="100px">
</div>

<!-- omit in toc -->
# Plain SDK

TypeScript packages for building on the [Plain](https://www.plain.com) API.

[![CI](https://github.com/team-plain/sdk/actions/workflows/ci.yml/badge.svg)](https://github.com/team-plain/sdk/actions/workflows/ci.yml)
[![Release](https://github.com/team-plain/sdk/actions/workflows/release.yml/badge.svg)](https://github.com/team-plain/sdk/actions/workflows/release.yml)
[![Update schema](https://github.com/team-plain/sdk/actions/workflows/update-schema.yml/badge.svg)](https://github.com/team-plain/sdk/actions/workflows/update-schema.yml)
[![MIT license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)

> [!NOTE]
> This README covers the monorepo. For how to use Plain's API, see the
> [Plain docs](https://www.plain.com/docs/api-reference/graphql) and each package's README.

- [Packages](#packages)
- [Installation](#installation)
- [Get started](#get-started)
- [How the SDK is generated](#how-the-sdk-is-generated)
- [Contributing](#contributing)
- [License](#license)

## Packages

Each package is published to npm on its own, so install only what you need.

| Package                                                                   | npm                                                                                                                       | Description                                           |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| [`@team-plain/graphql`](./packages/graphql)                               | [![npm](https://img.shields.io/npm/v/@team-plain/graphql)](https://www.npmjs.com/package/@team-plain/graphql)             | Typed GraphQL client with generated model classes     |
| [`@team-plain/ui-components`](./packages/ui-components)                   | [![npm](https://img.shields.io/npm/v/@team-plain/ui-components)](https://www.npmjs.com/package/@team-plain/ui-components) | Builder helpers for Plain UI components               |
| [`@team-plain/webhooks`](./packages/webhooks)                             | [![npm](https://img.shields.io/npm/v/@team-plain/webhooks)](https://www.npmjs.com/package/@team-plain/webhooks)           | Webhook parsing and signature verification            |
| [`@team-plain/graphql-codegen-plugin`](./packages/graphql-codegen-plugin) | not published                                                                                                             | Codegen plugin that generates the SDK's model classes |

## Installation

Requires Node.js 24 or later. Every published package ships both ESM and CJS builds.

```bash
npm install @team-plain/graphql
npm install @team-plain/ui-components  # needs @team-plain/graphql as a peer dependency
npm install @team-plain/webhooks       # standalone, no dependency on the SDK
```

## Get started

This monorepo uses [pnpm](https://pnpm.io) workspaces.

```bash
# install dependencies
pnpm install

# build all packages, running codegen first
pnpm build

# typecheck and test all packages
pnpm typecheck
pnpm test

# format and lint with auto-fix
pnpm check

# update the GraphQL schema from the production API
pnpm --filter @team-plain/graphql update-schema

# add a changeset for anything that should ship to npm
pnpm changeset
```

Files prefixed `_generated_` are generated and committed. Never edit them by hand: regenerate them
with `pnpm --filter @team-plain/graphql codegen`.

## How the SDK is generated

1. `packages/graphql/src/schema.graphql` holds Plain's production GraphQL schema. A scheduled
   workflow refreshes it, along with the webhook schema, every Monday and opens a pull request when
   either changed.
2. `generate-documents.ts` turns the schema into fragments and query and mutation documents.
3. `@team-plain/graphql-codegen-plugin` turns those documents into the typed model classes and the
   `PlainSdk` class that `@team-plain/graphql` publishes.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for the project structure, design decisions, every script,
and how to update the GraphQL and webhook schemas.

## License

Licensed under the [MIT License](./LICENSE).
