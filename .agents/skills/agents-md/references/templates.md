# Templates

## Root AGENTS.md template

Leave out any section that would be empty.

```markdown
# <repo name>

<One or two sentences: what this repo is and what it ships.>

## Commands
- Install: `<command>`
- Typecheck: `<command>`
- Lint and format: `<command>`
- Run one unit test file: `<command>`
- Run one integration test file: `<command>` (slow; needs local Postgres)
- After changing <schema or config>: `<codegen command>`

## Rules
- Before adding a new <kind of thing>, open the example file named in the nearest AGENTS.md. If there isn't one, copy the most recently changed similar file and say which one you copied. [agent]
- <Repo-wide rules, written as in "How to write a rule".>

## Where to look
| Read when | File |
|---|---|
| Changing codegen, updating a schema or writing a changeset | `CONTRIBUTING.md` |

## Agent files
- Before changing any AGENTS.md, BUGBOT.md, cursor rule, Claude rule or skill, use the `agents-md` skill (`.agents/skills/agents-md/SKILL.md`).
- If the user corrects you on something a rule should have covered, propose the AGENTS.md change in the same PR.
```

## Nested AGENTS.md template

```markdown
# <directory>

<One sentence: what this directory owns.>

## How it works
- <Facts an agent changing code here would get wrong without being told and can't work out from the code: invariants, how an external system behaves, exceptions to the normal path. One line each, about 30 lines at most.>
- Read when <specific task>: `docs/<page>.md`

## Copy these
- New <kind of thing>: `<path to the best current example>`
- Tests for <kind of thing>: `<path>`

## Don't copy
- `<legacy path>` still uses <old pattern>. Use <new pattern> in new code, even next to old code.

## Adding a <kind of thing>
- If <condition>: extend `<base>` in `<path>`, then run `<scaffold or codegen command>`.
- Otherwise: <the other branch>.

## Rules
- <Local rules only. Nothing that's already in a parent AGENTS.md.>

## Verify
- Tests: `<command for this package>`
- See it running: <Storybook story, simulator or local endpoint>
```

**UI directories:** the Verify section names the Storybook command. It also asks for a new or updated story for every new component state.

**Example "How it works" for the GraphQL SDK**, adapted from the design decisions in `CONTRIBUTING.md`:

```markdown
## How it works
- Plain's API returns mutation errors as data: `*Output` types with an `error: MutationError` field. Mutation methods return the full output type, and only network and auth errors throw.
- Model classes expose object relations as `Promise<T>` getters that make a separate API call with the entity's `id`. Fragments select only `{ id }` for relations.
- The SDK keeps a field the API deprecates and marks it `@deprecated`. The API keeps deprecated fields working, and each fragment selects all its fields in one request.
- Builds, including releases, only use the committed `schema.graphql`.
- Read when updating the GraphQL schema: `CONTRIBUTING.md`
```
