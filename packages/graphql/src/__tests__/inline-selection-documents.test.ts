import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { plugin } from "@team-plain/graphql-codegen-plugin";
import { buildSchema, NoUnusedFragmentsRule, parse, specifiedRules, validate } from "graphql";
import { describe, expect, it } from "vitest";

const generator = fileURLToPath(new URL("../generate-documents.ts", import.meta.url));
const rules = specifiedRules.filter((rule) => rule !== NoUnusedFragmentsRule);

function generateDocuments(sdl: string): string {
  const dir = mkdtempSync(join(tmpdir(), "generate-documents-"));
  try {
    writeFileSync(join(dir, "schema.graphql"), sdl);
    execFileSync(
      process.execPath,
      [generator, join(dir, "schema.graphql"), join(dir, "documents.graphql")],
      { stdio: "pipe" },
    );
    return readFileSync(join(dir, "documents.graphql"), "utf8");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

function operation(documents: string, name: string): string {
  const start = documents.indexOf(name);
  if (start === -1) throw new Error(`${name} was not generated`);
  return documents.slice(start, documents.indexOf("\n}\n", start) + 3);
}

const mutationError = `
  type MutationFieldError { field: String! message: String! type: String! }
  type MutationError { message: String! type: String! code: String! fields: [MutationFieldError!]! }
`;

// A type whose only field is a union: nothing in it is a scalar, so it gets no fragment.
const unionOnlySchema = `
  ${mutationError}
  type Query { hubConnect: HubConnect! }
  type Mutation { previewHubConnect: PreviewHubConnectOutput! }
  type PreviewHubConnectOutput { hubConnect: HubConnect error: MutationError }
  type HubConnect { status: HubConnectStatus! }
  union HubConnectStatus = HubConnectStatusIdle | HubConnectStatusFailed
  type HubConnectStatusIdle { reason: String }
  type HubConnectStatusFailed { failureMessage: String! isCancelable: Boolean! }
`;

// An object holding objects that hold lists of objects, and a loop back to itself.
const nestedObjectsSchema = `
  type Query { variables: Variables! variable(variableId: ID!): Variable }
  type Variables { triggers: TriggerVariables! globals: GlobalVariables! self: Variables! }
  type TriggerVariables { events: [EventVariables!]! manual: [Variable!]! }
  type EventVariables { eventType: String! variables: [Variable!]! }
  type GlobalVariables { workspace: [Variable!]! }
  type Variable { id: ID! key: String! owner: Owner }
  type Owner { name: String! }
`;

describe("documents for types with no scalar fields", () => {
  it("select a query result that only holds a union, with every member", () => {
    const documents = generateDocuments(unionOnlySchema);

    expect(documents).not.toContain("# Skipped");
    expect(operation(documents, "query HubConnect")).toBe(`query HubConnect {
  hubConnect {
    status {
      __typename
      ... on HubConnectStatusIdle {
        reason
      }
      ... on HubConnectStatusFailed {
        failureMessage
        isCancelable
      }
    }
  }
}
`);
    expect(documents).toContain("fragment HubConnectStatusIdleFields on HubConnectStatusIdle");
    expect(documents).toContain("fragment HubConnectStatusFailedFields on HubConnectStatusFailed");
    expect(validate(buildSchema(unionOnlySchema), parse(documents), rules)).toEqual([]);
  });

  it("select a mutation output field that only holds a union", () => {
    const documents = generateDocuments(unionOnlySchema);

    expect(operation(documents, "mutation PreviewHubConnect")).toContain(`    hubConnect {
      status {
        __typename
        ... on HubConnectStatusIdle {`);
  });

  it("select objects that hold lists of objects, and stop at a type that contains itself", () => {
    const documents = generateDocuments(nestedObjectsSchema);

    expect(documents).not.toContain("# Skipped");
    expect(operation(documents, "query Variables")).toBe(`query Variables {
  variables {
    triggers {
      events {
        eventType
        variables {
          ...VariableFields
        }
      }
      manual {
        ...VariableFields
      }
    }
    globals {
      workspace {
        ...VariableFields
      }
    }
  }
}
`);
    expect(validate(buildSchema(nestedObjectsSchema), parse(documents), rules)).toEqual([]);
  });

  it("give the SDK a typed method for each of these queries", () => {
    const schema = buildSchema(unionOnlySchema);
    const sdk = plugin(schema, [{ document: parse(generateDocuments(unionOnlySchema)) }], {});

    expect(sdk).toContain('hubConnect(): Promise<HubConnectQuery["hubConnect"]>;');
    expect(sdk).toContain("export class HubConnectStatusFailedModel");
  });
});
