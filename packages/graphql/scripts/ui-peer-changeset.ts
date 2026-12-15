// ui-components peer-depends on a caret range of @team-plain/graphql, which a graphql major leaves.
// Changesets only bumps peer dependents by a patch, which would narrow the range in a patch release,
// so every release with a graphql major needs a ui-components major. This runs right before
// `changeset version`, on exactly the changesets being released: a check when the changeset is
// written can't see a release that consumes a pending ui-components major first.
import { rmSync } from "node:fs";
import { join } from "node:path";
import { readChangesets } from "@changesets/read";
import type { NewChangeset } from "@changesets/types";
import { writeChangeset } from "@changesets/write";

const ui = "@team-plain/ui-components";

// A changeset copies one summary onto every package it releases, so the peer bump is its own
// changeset. Otherwise the graphql changes are repeated as the UI package's changelog.
export const uiPeerChangeset = {
  summary: [
    "Move the peer dependency range to the next major of `@team-plain/graphql`.",
    "The component builders are unchanged.",
  ].join(" "),
  releases: [{ name: ui, type: "major" as const }],
};

function isMajorOf(changeset: NewChangeset, name: string): boolean {
  return changeset.releases.some((r) => r.name === name && r.type === "major");
}

function isUiPeerChangeset(changeset: NewChangeset): boolean {
  return (
    changeset.summary.trim() === uiPeerChangeset.summary &&
    changeset.releases.length === 1 &&
    isMajorOf(changeset, ui)
  );
}

// Returns the ids of the changesets it added and removed.
export async function ensureUiPeerChangeset(
  root: string,
): Promise<{ added: string[]; removed: string[] }> {
  const pending = await readChangesets(root);
  const [, ...duplicates] = pending
    .filter(isUiPeerChangeset)
    .sort((a, b) => a.id.localeCompare(b.id));
  for (const { id } of duplicates) rmSync(join(root, ".changeset", `${id}.md`));

  const needed =
    pending.some((c) => isMajorOf(c, "@team-plain/graphql")) &&
    !pending.some((c) => isMajorOf(c, ui));
  const added = needed ? [await writeChangeset(uiPeerChangeset, root, { format: false })] : [];
  return { added, removed: duplicates.map(({ id }) => id) };
}
