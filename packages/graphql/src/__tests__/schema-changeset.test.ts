import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readChangesets } from "@changesets/read";
import { describe, expect, it } from "vitest";
import { schemaChangeset } from "../../scripts/schema-changeset.js";

const base = `
  type Query { thread(id: ID!): Thread }
  type Mutation { closeThread(id: ID!): Thread }
  type Thread { id: ID! title: String status: Status }
  enum Status { OPEN DONE }
`;

const deprecate = (sdl: string, field: string) =>
  sdl.replace(field, `${field} @deprecated(reason: "Gone.")`);

// A major also returns a second changeset for ui-components. These tests cover the GraphQL one.
async function graphqlChangeset(oldSdl: string, newSdl: string) {
  const changesets = await schemaChangeset(oldSdl, newSdl);
  return changesets?.[0] ?? null;
}

describe("schemaChangeset", () => {
  it("returns null when nothing changed", async () => {
    expect(await graphqlChangeset(base, base)).toBeNull();
  });

  it("is a patch, without ui-components, when only descriptions change", async () => {
    const result = await schemaChangeset(
      base,
      base.replace("type Thread {", '"Hi." type Thread {'),
    );
    expect(result).toEqual([
      {
        summary: expect.any(String),
        releases: [{ name: "@team-plain/graphql", type: "patch" }],
      },
    ]);
  });

  it("is a minor for additions, without ui-components", async () => {
    const result = await schemaChangeset(base, base.replace("OPEN DONE", "OPEN DONE SNOOZED"));
    expect(result).toHaveLength(1);
    expect(result?.[0].releases).toEqual([{ name: "@team-plain/graphql", type: "minor" }]);
    expect(result?.[0].summary).toContain("**New values in returned enums**");
  });

  it("leaves values of new enums and of enums only sent out of the enum list", async () => {
    const old = `${base.replace("closeThread(id: ID!)", "closeThread(id: ID!, by: Sort)")} enum Sort { NAME }`;
    const next = `${old.replace("NAME }", "NAME AGE }").replace("status: Status", "status: Status kind: Kind")} enum Kind { A B }`;
    const result = await graphqlChangeset(old, next);
    expect(result?.summary).not.toContain("**New values in returned enums**");
  });

  it("adds a separate ui-components major, since it leaves the peer range", async () => {
    const result = await schemaChangeset(base, base.replace("title: String ", ""));
    expect(result?.map((changeset) => changeset.releases)).toEqual([
      [{ name: "@team-plain/graphql", type: "major" }],
      [{ name: "@team-plain/ui-components", type: "major" }],
    ]);
    expect(result?.[0].summary).toContain("**Breaking**");
    expect(result?.[1].summary).toContain(
      "Move the peer dependency range to the next major of `@team-plain/graphql`.",
    );
    expect(result?.[1].summary).toContain("The component builders are unchanged.");
    expect(result?.[1].summary).not.toContain(result?.[0].summary);
  });

  describe("with pending changesets", () => {
    // Front matter as `pnpm changeset` writes it, read the way update-schema.ts reads it.
    async function pending(frontMatter: string) {
      const root = mkdtempSync(join(tmpdir(), "schema-changeset-"));
      mkdirSync(join(root, ".changeset"));
      writeFileSync(
        join(root, ".changeset/ui-peer-range.md"),
        `---\n${frontMatter}\n---\n\nNote.\n`,
      );
      return readChangesets(root);
    }

    it("skips the ui-components major when one is already pending", async () => {
      const result = await schemaChangeset(
        base,
        base.replace("title: String ", ""),
        await pending('"@team-plain/ui-components": major'),
      );
      expect(result?.map((changeset) => changeset.releases)).toEqual([
        [{ name: "@team-plain/graphql", type: "major" }],
      ]);
    });

    it("still adds the ui-components major when no pending one is a major", async () => {
      const result = await schemaChangeset(
        base,
        base.replace("title: String ", ""),
        await pending('"@team-plain/ui-components": minor\n"@team-plain/graphql": major'),
      );
      expect(result?.map((changeset) => changeset.releases)).toEqual([
        [{ name: "@team-plain/graphql", type: "major" }],
        [{ name: "@team-plain/ui-components", type: "major" }],
      ]);
    });
  });

  it("is a minor when a value leaves an enum the API only returns", async () => {
    const result = await graphqlChangeset(base, base.replace("OPEN DONE", "OPEN"));
    expect(result?.releases[0].type).toBe("minor");
    expect(result?.summary).toContain("**Enum values the API no longer returns**");
    expect(result?.summary).not.toContain("**Breaking**");
  });

  it("is a major when a value leaves an enum a method takes", async () => {
    const old = base.replace("closeThread(id: ID!)", "closeThread(id: ID!, to: Status)");
    const result = await graphqlChangeset(old, old.replace("OPEN DONE", "OPEN"));
    expect(result?.releases[0].type).toBe("major");
    expect(result?.summary).toContain("**Breaking**");
  });

  it("is a major when a value leaves an enum an input type holds", async () => {
    const old = `${base} input ThreadFilter { status: [Status!] }`;
    const result = await graphqlChangeset(old, old.replace("OPEN DONE", "OPEN"));
    expect(result?.releases[0].type).toBe("major");
  });

  it("lists new methods", async () => {
    const result = await graphqlChangeset(
      base,
      base.replace("type Query {", "type Query { me: ID"),
    );
    expect(result?.summary).toContain("**New methods**");
    expect(result?.summary).toContain("'Query.me'");
  });

  it("is a major when the schema breaks", async () => {
    const result = await graphqlChangeset(base, base.replace("title: String ", ""));
    expect(result?.releases[0].type).toBe("major");
    expect(result?.summary).toContain("**Breaking**");
  });

  it("is a patch when an object field is deprecated, since it stays in the result types", async () => {
    const result = await graphqlChangeset(base, deprecate(base, "title: String"));
    expect(result?.releases).toEqual([{ name: "@team-plain/graphql", type: "patch" }]);
    expect(result?.summary).toContain("**Deprecated fields, still available**");
    expect(result?.summary).toContain("'Thread.title' is deprecated");
    expect(result?.summary).not.toContain("**No longer in the generated result types**");
  });

  it("is a major when a deprecated object field is removed", async () => {
    const old = deprecate(base, "title: String");
    const result = await graphqlChangeset(
      old,
      old.replace(/title: String @deprecated\(reason: "Gone."\) /, ""),
    );
    expect(result?.releases[0].type).toBe("major");
    expect(result?.summary).toContain("**Breaking**");
  });

  describe("union field clashes", () => {
    const entries = `${base} type A { text: String! } type B { text: String } union Entry = A | B`;

    it("is a major when a deprecation renames the other side of a clash", async () => {
      const result = await graphqlChangeset(entries, deprecate(entries, "type B { text: String"));
      expect(result?.releases[0].type).toBe("major");
      expect(result?.summary).toContain("**Renamed in the generated result types**");
      expect(result?.summary).toContain(
        "Field 'A.text' in 'Entry' is now returned as 'text' instead of 'aText'",
      );
      expect(result?.summary).not.toContain("'B.text' in 'Entry'");
    });

    it("is a major when an undeprecation renames the other side of a clash", async () => {
      const result = await graphqlChangeset(deprecate(entries, "type B { text: String"), entries);
      expect(result?.releases[0].type).toBe("major");
      expect(result?.summary).toContain("is now returned as 'aText' instead of 'text'");
    });

    it("is a major when a new member renames the fields it clashes with", async () => {
      const old = `${base} type A { text: String! } type B { text: String! } union Entry = A | B`;
      const next = `${old.replace("A | B", "A | B | C")} type C { text: Int }`;
      const result = await graphqlChangeset(old, next);
      expect(result?.releases[0].type).toBe("major");
      expect(result?.summary).toContain("'A.text' in 'Entry' is now returned as 'aText'");
      expect(result?.summary).not.toContain("'C.text'");
    });

    it("ignores lists of objects and connections, which the generator skips", async () => {
      const old = `${base} extend type Query { item(id: ID!): Item }
        type Item { id: ID! thread: Thread } type ItemConnection { edges: [Item!]! pageInfo: Item! }
        type A { items: [Item!]! page: ItemConnection! } type B { items: [Item] page: ItemConnection }
        union Entry = A | B`;
      const next = deprecate(deprecate(old, "type B { items: [Item]"), "page: ItemConnection ");
      const result = await graphqlChangeset(old, next);
      expect(result?.releases[0].type).toBe("patch");
      expect(result?.summary).not.toContain("**Renamed in the generated result types**");
    });

    it("counts lists of objects that no query loads, which the generator inlines", async () => {
      const old = `${base} type Item { label: String thread: Thread }
        type A { items: [Item!]! } type B { items: [Item] } union Entry = A | B`;
      const result = await graphqlChangeset(old, deprecate(old, "type B { items: [Item]"));
      expect(result?.summary).toContain("**Renamed in the generated result types**");
    });

    it("ignores fields the generator skips for a required argument", async () => {
      const old = entries.replace("type B { text: String", "type B { text(n: Int!): String");
      const result = await graphqlChangeset(old, deprecate(old, "type A { text: String!"));
      expect(result?.releases[0].type).toBe("patch");
      expect(result?.summary).not.toContain("**Renamed in the generated result types**");
    });
  });

  it("is a patch when an object field is undeprecated", async () => {
    const result = await graphqlChangeset(deprecate(base, "title: String"), base);
    expect(result?.releases[0].type).toBe("patch");
    expect(result?.summary).not.toContain("**Back in the generated result types**");
  });

  it("is a major when an object field gains a defaulted non-null argument", async () => {
    const result = await graphqlChangeset(
      base,
      base.replace("title: String", "title(n: Int! = 1): String"),
    );
    expect(result?.releases[0].type).toBe("major");
    expect(result?.summary).toContain("**No longer in the generated result types**");
  });

  it("is a minor when an object field gains a nullable argument", async () => {
    const result = await graphqlChangeset(
      base,
      base.replace("title: String", "title(n: Int): String"),
    );
    expect(result?.releases[0].type).toBe("minor");
  });

  it("is a minor when a method gains a defaulted non-null argument", async () => {
    const next = base.replace("closeThread(id: ID!)", "closeThread(id: ID!, n: Int! = 1)");
    expect((await graphqlChangeset(base, next))?.releases[0].type).toBe("minor");
  });

  it("is a major when a deprecated object field gains a required argument", async () => {
    const old = deprecate(base, "title: String");
    const next = old.replace("title: String", "title(n: Int! = 1): String");
    expect((await graphqlChangeset(old, next))?.releases[0].type).toBe("major");
  });

  it("is a minor when a new field arrives already deprecated", async () => {
    const next = base.replace("status: Status", 'status: Status old: ID @deprecated(reason: "x")');
    expect((await graphqlChangeset(base, next))?.releases[0].type).toBe("minor");
  });

  it("is a patch when a method is deprecated, since it stays available", async () => {
    const result = await graphqlChangeset(base, deprecate(base, "closeThread(id: ID!): Thread"));
    expect(result?.releases[0].type).toBe("patch");
    expect(result?.summary).toContain("**Deprecated methods, still available**");
  });
});
