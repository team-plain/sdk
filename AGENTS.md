# sdk

A monorepo of Plain's TypeScript packages: `@team-plain/graphql`, `@team-plain/ui-components` and `@team-plain/webhooks`, plus the unpublished `@team-plain/graphql-codegen-plugin`.

## Commands
- Install: `pnpm install`
- Build everything (codegen plugin, SDK codegen, SDK, ui-components, webhooks): `pnpm build`
- Typecheck all packages: `pnpm typecheck`
- Test all packages: `pnpm test`
- Format and lint with auto-fix: `pnpm check`. CI runs `pnpm format:check` and `pnpm lint`.
- Format only: `pnpm format`. Lint only: `pnpm lint`.
- Run one package's script, such as `codegen` or `test`: `pnpm --filter <package> <script>`

## How it works
- The root `package.json` has no TypeScript. Each package has its own, and `pnpm typecheck` runs `pnpm --filter <package> exec tsc --noEmit` per package so each uses its own version.
- `packages/graphql/src/generate-documents.ts` is a build-time script, excluded from compilation in `packages/graphql/tsconfig.json`.
- The codegen plugin uses `toCgPascalCase()` to match `@graphql-codegen`'s naming, which splits acronyms: `MSTeams` becomes `MsTeams`.

## Rules
- Before publishing, check the diff and PR description for private links and backend details outside the public API, because this repository and its edit history are public. [agent]
- Add a changeset with `pnpm changeset` for any change that should ship to npm, picking the affected packages (`@team-plain/graphql`, `@team-plain/ui-components` or `@team-plain/webhooks`) and committing the generated `.changeset/*.md` file, because without one the change is never released. The codegen plugin is internal and doesn't appear in the picker. [agent]
- Don't edit `_generated_*` files or `packages/webhooks/src/webhook-schema.ts` by hand; regenerate them with `pnpm --filter @team-plain/graphql codegen` or `pnpm --filter @team-plain/webhooks codegen`, because they are generated from the schemas. [lint: CI "Check generated files are up to date", `_generated_*` only]
- In ESM packages, import CJS packages such as `ajv` and `ajv-formats` with named imports where they exist (`import { Ajv } from "ajv"`), or cast the default import, because under `module: "nodenext"` a default import can resolve to the module namespace. Example: `packages/webhooks/src/parse.ts`. [agent]
- Use generated GraphQL types such as `ComponentTextColor` as string literal unions with no enum-to-string mapping, because the SDK generates unions, not the TypeScript enums the old `@team-plain/typescript-sdk` used. [agent]
- Import JSON in ESM with `with { type: "json" }`, as in `import schema from "./schema.json" with { type: "json" }`, because ESM JSON imports require it. `resolveJsonModule` is on in `tsconfig.base.json`. [agent]

## Where to look
| Read when | File |
|---|---|
| Updating the GraphQL or webhook schema, changing how SDK classes are generated, adding a hand-written SDK feature, or writing a changeset | `CONTRIBUTING.md` |

## Agent files
- Before changing any AGENTS.md, BUGBOT.md, cursor rule, Claude rule, skill or Greptile config, or adding a CLAUDE.md, use the `agents-md` skill (`.agents/skills/agents-md/SKILL.md`).
- If the user corrects you on something a rule should have covered, propose the AGENTS.md change in the same PR.
