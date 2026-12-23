import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const generator = fileURLToPath(new URL("../generate-documents.ts", import.meta.url));
const packageDir = fileURLToPath(new URL("../../", import.meta.url));

// The generator reads schema.graphql next to itself, so run a copy from a directory inside the
// package, where it still resolves `graphql`.
function generateDocuments(sdl: string): string {
  const dir = mkdtempSync(join(packageDir, ".generate-documents-"));
  try {
    copyFileSync(generator, join(dir, "generate-documents.ts"));
    writeFileSync(join(dir, "schema.graphql"), sdl);
    execFileSync(process.execPath, [join(dir, "generate-documents.ts")], { stdio: "pipe" });
    return readFileSync(join(dir, "_generated_documents.graphql"), "utf8");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const schema = `
  type MutationFieldError { field: String! message: String! type: String! }
  type MutationError { message: String! type: String! code: String! fields: [MutationFieldError!]! }
  type PageInfo { hasNextPage: Boolean! hasPreviousPage: Boolean! startCursor: String endCursor: String }
  type DateTime { iso8601: String! }

  type Query {
    workspaceSlackChannelIntegration(integrationId: ID!): WorkspaceSlackChannelIntegration
    workspaceSlackChannelIntegrations(first: Int): WorkspaceSlackChannelIntegrationConnection!
    integration(integrationId: ID!): Integration
  }
  type Mutation {
    refreshWorkspaceSlackChannelIntegration: RefreshWorkspaceSlackChannelIntegrationOutput!
  }
  type RefreshWorkspaceSlackChannelIntegrationOutput {
    integration: WorkspaceSlackChannelIntegration
    error: MutationError
  }
  type WorkspaceSlackChannelIntegrationConnection {
    edges: [WorkspaceSlackChannelIntegrationEdge!]!
    pageInfo: PageInfo!
  }
  type WorkspaceSlackChannelIntegrationEdge {
    cursor: String!
    node: WorkspaceSlackChannelIntegration!
  }
  type WorkspaceSlackChannelIntegration {
    id: ID!
    slackTeamName: String!
    isTokenValid: Boolean!
    createdAt: DateTime!
  }

  # slackTeamName clashes, so the union selects each member's fields inline.
  union Integration = WorkspaceSlackChannelIntegration | OtherIntegration
  type OtherIntegration { id: ID! slackTeamName: String }
`;

describe("fields left out of the generated documents", () => {
  it("never select a field that calls a third party", () => {
    const documents = generateDocuments(schema);

    expect(documents).toContain("slackTeamName");
    expect(documents).not.toContain("isTokenValid");
  });

  // With only scalar fields the type is a value object, which is expanded inline everywhere.
  it("leave it out of a value object too", () => {
    const documents = generateDocuments(schema.replace("createdAt: DateTime!", ""));

    expect(documents).toContain("slackTeamName");
    expect(documents).not.toContain("isTokenValid");
  });

  it("keeps workflow lists when the step details cannot be selected in full", () => {
    const documents = generateDocuments(`
      type Query {
        shareLink: WorkflowShareLink
        revision: WorkflowRevision
        execution: WorkflowExecution
        template: WorkflowTemplate
      }
      type WorkflowShareLink { name: String! steps: [WorkflowShareLinkStep!]! }
      type WorkflowShareLinkStep { id: ID! payload: String! details: WorkflowStepDetails! }
      type WorkflowRevision { id: ID! definition: WorkflowRevisionDefinition! }
      type WorkflowExecution { id: ID! executedDefinition: WorkflowRevisionDefinition }
      type WorkflowRevisionDefinition { name: String! steps: [WorkflowRevisionStep!]! }
      type WorkflowRevisionStep { id: ID! payload: String! details: WorkflowStepDetails! }
      type WorkflowTemplate { id: ID! workflows: [WorkflowTemplateWorkflow!]! }
      type WorkflowTemplateWorkflow { name: String! steps: [WorkflowTemplateStep!]! }
      type WorkflowTemplateStep { id: ID! payload: String! details: WorkflowStepDetails! }
      type WorkflowStepDetails { note: WorkflowNoteStepDetails }
      type WorkflowNoteStepDetails { text: String! }
    `).replace(/\s+/g, " ");

    expect(documents).toContain("on WorkflowShareLink { name steps { id payload }");
    expect(documents).toContain("definition { name steps { id payload }");
    expect(documents).toContain("executedDefinition { name steps { id payload }");
    expect(documents).toContain("workflows { name steps { id payload }");
    expect(documents).not.toContain("details {");
  });

  it("leaves the machine user allow list out of default reads", () => {
    const documents = generateDocuments(`
      type Query { machineUser(machineUserId: ID!): MachineUser }
      type MachineUser { id: ID! fullName: String! usageAllowList: AgentUsageAllowList }
      type AgentUsageAllowList { userIds: [ID!]! }
    `);

    expect(documents).toContain("fullName");
    expect(documents).not.toContain("usageAllowList");
  });

  it("keeps Teams settings available separately and beta permission JSON out of default reads", () => {
    const documents = generateDocuments(`
      type Query {
        connectedMSTeamsChannel: ConnectedMSTeamsChannel
        connectedMSTeamsChannelIngestionSettings(id: ID!): MSTeamsChannelIngestionSettings
        myRole: Role
        customRole: CustomRole
        apiKey: ApiKey
      }
      type ConnectedMSTeamsChannel { id: ID! ingestionSettings: MSTeamsChannelIngestionSettings }
      type MSTeamsChannelIngestionSettings { mode: String! }
      type Role { id: ID! permissionStatementsJson: String! }
      type CustomRole { id: ID! permissionStatementsJson: String! }
      type ApiKey { id: ID! permissionStatementsJson: String! }
    `);

    expect(documents).toContain("connectedMSTeamsChannelIngestionSettings(");
    expect(documents).not.toContain("ingestionSettings {");
    expect(documents).not.toContain("permissionStatementsJson");
  });

  it("never select a workflow step's details, only its JSON", () => {
    const documents = generateDocuments(`
      type MutationFieldError { field: String! message: String! type: String! }
      type MutationError { message: String! type: String! code: String! fields: [MutationFieldError!]! }

      type Query {
        workflowStep(stepId: ID!): WorkflowStep
        workflowRevisionStep(stepId: ID!): WorkflowRevisionStep
      }
      type Mutation {
        upsertWorkflow: UpsertWorkflowOutput!
      }
      type UpsertWorkflowOutput {
        steps: [WorkflowStep!]!
        error: MutationError
      }
      type WorkflowStep {
        id: ID!
        name: String
        details: WorkflowStepDetails!
        detailsJson: String
      }
      type WorkflowRevisionStep {
        id: ID!
        name: String
        details: WorkflowStepDetails!
      }
      type WorkflowStepDetails {
        action: WorkflowActionStepDetails
        note: WorkflowNoteStepDetails
      }
      type WorkflowActionStepDetails { stepId: ID! labelTypeIds: [ID!] next: [WorkflowStepRef!]! }
      type WorkflowStepRef { stepId: ID! }
      type WorkflowNoteStepDetails { stepId: ID! text: String! }
    `);

    expect(documents).toContain("detailsJson");
    expect(documents).toContain("fragment WorkflowRevisionStepFields");
    expect(documents).not.toMatch(/\bdetails \{/);
    expect(documents).not.toContain("note {");
  });
});
