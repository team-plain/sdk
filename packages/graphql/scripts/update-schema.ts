// Downloads the production schema, writes a changeset for it, and regenerates the SDK. The build
// itself only uses the committed schema.
import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { readChangesets } from "@changesets/read";
import { writeChangeset } from "@changesets/write";
import { schemaChangeset } from "./schema-changeset.ts";

const schemaPath = new URL("../src/schema.graphql", import.meta.url);
const before = readFileSync(schemaPath, "utf8");
execFileSync("node", [new URL("download-schema.ts", import.meta.url).pathname], {
  stdio: "inherit",
});

const root = new URL("../../..", import.meta.url).pathname;
const changesets = await schemaChangeset(
  before,
  readFileSync(schemaPath, "utf8"),
  await readChangesets(root),
);
if (changesets) {
  for (const changeset of changesets) {
    await writeChangeset(changeset, root, {
      format: false,
    });
  }
  execFileSync("pnpm", ["codegen"], { stdio: "inherit" });
}

if (process.env.GITHUB_OUTPUT) {
  const bump = changesets?.[0]?.releases[0].type ?? "";
  appendFileSync(process.env.GITHUB_OUTPUT, `changed=${!!changesets}\nbump=${bump}\n`);
}
console.log(
  changesets ? `Schema changed: ${changesets[0].releases[0].type}.` : "Schema unchanged.",
);
