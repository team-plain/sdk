// Runs before `changeset version` (the root `version-packages` script). See ui-peer-changeset.ts.
import { ensureUiPeerChangeset } from "./ui-peer-changeset.ts";

const root = new URL("../../..", import.meta.url).pathname;
const { added, removed } = await ensureUiPeerChangeset(root);
for (const id of added) console.log(`Added the ui-components peer changeset .changeset/${id}.md.`);
for (const id of removed)
  console.log(`Removed the duplicate ui-components peer changeset .changeset/${id}.md.`);
