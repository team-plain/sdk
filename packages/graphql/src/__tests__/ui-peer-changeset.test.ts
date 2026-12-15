import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { ensureUiPeerChangeset, uiPeerChangeset } from "../../scripts/ui-peer-changeset.js";

const graphqlMajor = '"@team-plain/graphql": major';
const uiMajor = '"@team-plain/ui-components": major';

// Changeset files as `pnpm changeset` writes them, by name.
function repo(files: Record<string, [frontMatter: string, summary: string]>) {
  const root = mkdtempSync(join(tmpdir(), "ui-peer-changeset-"));
  mkdirSync(join(root, ".changeset"));
  for (const [name, [frontMatter, summary]] of Object.entries(files)) {
    writeFileSync(
      join(root, ".changeset", `${name}.md`),
      `---\n${frontMatter}\n---\n\n${summary}\n`,
    );
  }
  return root;
}

function contents(root: string) {
  const dir = join(root, ".changeset");
  return Object.fromEntries(
    readdirSync(dir).map((file) => [file, readFileSync(join(dir, file), "utf8")]),
  );
}

describe("ensureUiPeerChangeset", () => {
  it("adds the peer changeset for a graphql major", async () => {
    const root = repo({ schema: [graphqlMajor, "Breaking."] });
    const before = contents(root);
    const { added, removed } = await ensureUiPeerChangeset(root);
    expect(added).toHaveLength(1);
    expect(removed).toEqual([]);
    const after = contents(root);
    expect(after).toMatchObject(before);
    const note = after[`${added[0]}.md`];
    expect(note).toContain(uiMajor);
    expect(note).toContain(uiPeerChangeset.summary);
    expect(note).not.toContain('@team-plain/graphql":');
  });

  it("adds nothing when a ui-components major is already pending", async () => {
    const root = repo({
      schema: [graphqlMajor, "Breaking."],
      ui: [uiMajor, "Rename a builder."],
    });
    const before = contents(root);
    expect(await ensureUiPeerChangeset(root)).toEqual({ added: [], removed: [] });
    expect(contents(root)).toEqual(before);
  });

  it("keeps one of several identical peer changesets", async () => {
    const root = repo({
      schema: [graphqlMajor, "Breaking."],
      "peer-a": [uiMajor, uiPeerChangeset.summary],
      "peer-b": [uiMajor, uiPeerChangeset.summary],
    });
    expect(await ensureUiPeerChangeset(root)).toEqual({ added: [], removed: ["peer-b"] });
    expect(Object.keys(contents(root)).sort()).toEqual(["peer-a.md", "schema.md"]);
  });

  it("adds nothing for a graphql minor", async () => {
    const root = repo({ schema: ['"@team-plain/graphql": minor', "New methods."] });
    const before = contents(root);
    expect(await ensureUiPeerChangeset(root)).toEqual({ added: [], removed: [] });
    expect(contents(root)).toEqual(before);
  });

  it("leaves other changesets alone", async () => {
    const root = repo({
      schema: [graphqlMajor, "Breaking."],
      webhooks: ['"@team-plain/webhooks": patch', "Fix a type."],
      "ui-minor": ['"@team-plain/ui-components": minor', "Add a builder."],
      // Same note, but it also releases graphql, so it isn't a peer changeset.
      mixed: [`${uiMajor}\n"@team-plain/graphql": patch`, uiPeerChangeset.summary],
      "mixed-copy": [`${uiMajor}\n"@team-plain/graphql": patch`, uiPeerChangeset.summary],
    });
    const before = contents(root);
    expect(await ensureUiPeerChangeset(root)).toEqual({ added: [], removed: [] });
    expect(contents(root)).toEqual(before);
  });
});
