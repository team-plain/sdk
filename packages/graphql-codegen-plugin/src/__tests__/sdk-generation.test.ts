import { buildSchema } from "graphql";
import { describe, expect, it } from "vitest";
import { compileTypeScript, createDocuments, formatDiagnostics, generate } from "./helpers.js";

// Helper: a value-object type to make entities non-value-objects
const DATETIME_SCHEMA = `
  type DateTime {
    iso8601: String!
  }
`;

describe("SDK generation", () => {
  it("wraps single model query in new XModel()", () => {
    const schema = buildSchema(`
      type Query {
        customer(customerId: ID!): Customer!
      }
      ${DATETIME_SCHEMA}
      type Customer {
        id: ID!
        name: String!
        createdAt: DateTime!
      }
    `);
    const docs = createDocuments(`
      fragment CustomerFields on Customer {
        id
        name
        createdAt { iso8601 }
      }
      query Customer($customerId: ID!) {
        customer(customerId: $customerId) {
          ...CustomerFields
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      type CustomerFieldsFragment = { id: string; name: string; createdAt: { iso8601: string } };
      declare const CustomerDocument: any;
      type CustomerQuery = { customer: CustomerFieldsFragment };
      type CustomerQueryVariables = { customerId: string };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    expect(code).toContain("new CustomerModel(_client, response.customer)");
  });

  it("throws 'not found' for nullable single model query", () => {
    const schema = buildSchema(`
      type Query {
        customer(customerId: ID!): Customer
      }
      ${DATETIME_SCHEMA}
      type Customer {
        id: ID!
        name: String!
        createdAt: DateTime!
      }
    `);
    const docs = createDocuments(`
      fragment CustomerFields on Customer {
        id
        name
        createdAt { iso8601 }
      }
      query Customer($customerId: ID!) {
        customer(customerId: $customerId) {
          ...CustomerFields
        }
      }
    `);

    const code = generate(schema, docs);

    expect(code).toContain('throw new Error("customer not found")');
  });

  it("returns PlainConnection for connection query", () => {
    const schema = buildSchema(`
      type Query {
        customers(first: Int, after: String): CustomerConnection!
      }
      ${DATETIME_SCHEMA}
      type Customer {
        id: ID!
        name: String!
        createdAt: DateTime!
      }
      type CustomerEdge {
        node: Customer!
        cursor: String!
      }
      type PageInfo {
        hasNextPage: Boolean!
        hasPreviousPage: Boolean!
        startCursor: String
        endCursor: String
      }
      type CustomerConnection {
        edges: [CustomerEdge!]!
        pageInfo: PageInfo!
        totalCount: Int!
      }
    `);
    const docs = createDocuments(`
      fragment CustomerFields on Customer {
        id
        name
        createdAt { iso8601 }
      }
      query Customers($first: Int, $after: String) {
        customers(first: $first, after: $after) {
          edges { node { ...CustomerFields } cursor }
          pageInfo { hasNextPage hasPreviousPage startCursor endCursor }
          totalCount
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      type CustomerFieldsFragment = { id: string; name: string; createdAt: { iso8601: string } };
      declare const CustomersDocument: any;
      type CustomersQuery = {
        customers: {
          edges: Array<{ node: CustomerFieldsFragment; cursor: string }>;
          pageInfo: { hasNextPage: boolean; hasPreviousPage: boolean; startCursor: string | null; endCursor: string | null };
          totalCount: number;
        };
      };
      type CustomersQueryVariables = { first?: number | null; after?: string | null };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    expect(code).toContain("PlainConnection<CustomerModel>");
    expect(code).toContain("conn.edges.map(e => new CustomerModel(_client, e.node))");
    expect(code).toContain("totalCount: conn.totalCount");
  });

  it("generates no-arg method for query without arguments", () => {
    const schema = buildSchema(`
      type Query {
        currentUser: User!
      }
      ${DATETIME_SCHEMA}
      type User {
        id: ID!
        name: String!
        createdAt: DateTime!
      }
    `);
    const docs = createDocuments(`
      fragment UserFields on User {
        id
        name
        createdAt { iso8601 }
      }
      query CurrentUser {
        currentUser {
          ...UserFields
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      type UserFieldsFragment = { id: string; name: string; createdAt: { iso8601: string } };
      declare const CurrentUserDocument: any;
      type CurrentUserQuery = { currentUser: UserFieldsFragment };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    // Method signature has no parameters
    expect(code).toMatch(/async currentUser\(\): Promise<UserModel>/);
  });

  it("maps list query to model array", () => {
    const schema = buildSchema(`
      type Query {
        recentItems(limit: Int!): [Item!]!
      }
      ${DATETIME_SCHEMA}
      type Item {
        id: ID!
        label: String!
        createdAt: DateTime!
      }
    `);
    const docs = createDocuments(`
      fragment ItemFields on Item {
        id
        label
        createdAt { iso8601 }
      }
      query RecentItems($limit: Int!) {
        recentItems(limit: $limit) {
          ...ItemFields
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      type ItemFieldsFragment = { id: string; label: string; createdAt: { iso8601: string } };
      declare const RecentItemsDocument: any;
      type RecentItemsQuery = { recentItems: Array<ItemFieldsFragment> };
      type RecentItemsQueryVariables = { limit: number };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    expect(code).toContain("Promise<ItemModel[]>");
    expect(code).toContain(".map(d => new ItemModel(_client, d))");
  });

  it("returns raw output type for mutations (no model wrapping)", () => {
    const schema = buildSchema(`
      type Query {
        dummy: String
      }
      type Mutation {
        createUser(name: String!): CreateUserOutput!
      }
      type CreateUserOutput {
        userId: String
        error: String
      }
    `);
    const docs = createDocuments(`
      mutation CreateUser($name: String!) {
        createUser(name: $name) {
          userId
          error
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      declare const CreateUserDocument: any;
      type CreateUserMutation = { createUser: { userId: string | null; error: string | null } };
      type CreateUserMutationVariables = { name: string };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    expect(code).toContain('Promise<CreateUserMutation["createUser"]>');
    expect(code).not.toContain("new CreateUserOutputModel");
  });

  it("makes variables optional when every argument has a default", () => {
    const schema = buildSchema(`
      type Query {
        dummy: String
      }
      type Mutation {
        createTestThread(input: TestThreadInput! = {channel: CHAT}): CreateTestThreadOutput!
        createUser(name: String!, input: TestThreadInput! = {channel: CHAT}): CreateTestThreadOutput!
      }
      enum Channel {
        CHAT
        EMAIL
      }
      input TestThreadInput {
        channel: Channel!
      }
      type CreateTestThreadOutput {
        error: String
      }
    `);
    const docs = createDocuments(`
      mutation CreateTestThread($input: TestThreadInput) {
        createTestThread(input: $input) {
          error
        }
      }
      mutation CreateUser($name: String!, $input: TestThreadInput) {
        createUser(name: $name, input: $input) {
          error
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      declare const CreateTestThreadDocument: any;
      declare const CreateUserDocument: any;
      type CreateTestThreadMutation = { createTestThread: { error: string | null } };
      type CreateTestThreadMutationVariables = { input?: { channel: "CHAT" | "EMAIL" } | null };
      type CreateUserMutation = { createUser: { error: string | null } };
      type CreateUserMutationVariables = { name: string; input?: { channel: "CHAT" | "EMAIL" } | null };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    expect(code).toContain("createTestThread(variables?: CreateTestThreadMutationVariables)");
    expect(code).toContain(
      "async createTestThread(variables: CreateTestThreadMutationVariables = {})",
    );
    expect(code).toContain("createUser(variables: CreateUserMutationVariables)");
  });

  it("carries a schema deprecation onto the generated signature and method", () => {
    const schema = buildSchema(`
      type Query {
        oldThing: String @deprecated(reason: "Use newThing instead.")
      }
      type Mutation {
        markResolved(id: ID!): MarkResolvedOutput! @deprecated(reason: "Use changeStatus with status: RESOLVED instead.")
        changeStatus(id: ID!): MarkResolvedOutput!
      }
      type MarkResolvedOutput {
        error: String
      }
    `);
    const docs = createDocuments(`
      query OldThing {
        oldThing
      }
      mutation MarkResolved($id: ID!) {
        markResolved(id: $id) {
          error
        }
      }
      mutation ChangeStatus($id: ID!) {
        changeStatus(id: $id) {
          error
        }
      }
    `);

    const code = generate(schema, docs);

    const stubs = `
      declare const OldThingDocument: any;
      declare const MarkResolvedDocument: any;
      declare const ChangeStatusDocument: any;
      type OldThingQuery = { oldThing: string | null };
      type MarkResolvedMutation = { markResolved: { error: string | null } };
      type MarkResolvedMutationVariables = { id: string };
      type ChangeStatusMutation = { changeStatus: { error: string | null } };
      type ChangeStatusMutationVariables = { id: string };
    `;

    const diagnostics = compileTypeScript(code, stubs);
    expect(diagnostics, formatDiagnostics(diagnostics)).toHaveLength(0);

    // Twice each: once on the interface signature, once on the method body.
    const mutationDoc = "/** @deprecated Use changeStatus with status: RESOLVED instead. */";
    expect(code.split(mutationDoc)).toHaveLength(3);
    expect(code.split("/** @deprecated Use newThing instead. */")).toHaveLength(3);
    // The replacement is not deprecated, so nothing attaches to it.
    expect(code).not.toContain(
      "@deprecated Use changeStatus with status: RESOLVED instead. */\n    async changeStatus",
    );
  });

  it("aliases conflicting union fields when members share a field name with different types", () => {
    // When two union members have a field with the same name but different types,
    // GraphQL's "SameResponseShape" rule requires aliasing. The plugin should
    // generate a __typename switch that remaps aliased fields back to their original names.
    const schema = buildSchema(`
      type Query {
        thread(threadId: ID!): Thread
      }
      ${DATETIME_SCHEMA}
      type Thread {
        id: ID!
        createdAt: DateTime!
        entry: Entry!
      }
      union Entry = NoteEntry | CustomEntry
      type NoteEntry {
        id: ID!
        text: String!
      }
      type CustomEntry {
        id: ID!
        text: [TextComponent!]!
      }
      type TextComponent {
        value: String!
      }
    `);
    const docs = createDocuments(`
      fragment TextComponentFields on TextComponent {
        value
      }
      fragment NoteEntryFields on NoteEntry {
        id
        noteEntryText: text
      }
      fragment CustomEntryFields on CustomEntry {
        id
        customEntryText: text { value }
      }
      fragment ThreadFields on Thread {
        id
        createdAt { iso8601 }
        entry {
          ... on NoteEntry { ...NoteEntryFields }
          ... on CustomEntry { ...CustomEntryFields }
        }
      }
      query Thread($threadId: ID!) {
        thread(threadId: $threadId) {
          ...ThreadFields
        }
      }
    `);

    const code = generate(schema, docs);

    // The plugin should detect that "text" has conflicting types across NoteEntry and CustomEntry
    // and generate alias remappings in the __typename switch
    expect(code).toContain("__typename");

    // NoteEntry case should remap the aliased field back: text: (...).noteEntryText
    expect(code).toMatch(/case "NoteEntry"/);
    expect(code).toContain("noteEntryText");

    // CustomEntry case should remap the aliased field back: text: (...).customEntryText
    expect(code).toMatch(/case "CustomEntry"/);
    expect(code).toContain("customEntryText");
  });

  it("generates sorted document and type imports", () => {
    const schema = buildSchema(`
      type Query {
        alpha(alphaId: ID!): Alpha
        beta(betaId: ID!): Beta
      }
      ${DATETIME_SCHEMA}
      type Alpha {
        id: ID!
        value: String!
        createdAt: DateTime!
      }
      type Beta {
        id: ID!
        value: String!
        createdAt: DateTime!
      }
    `);
    const docs = createDocuments(`
      fragment AlphaFields on Alpha { id, value, createdAt { iso8601 } }
      fragment BetaFields on Beta { id, value, createdAt { iso8601 } }
      query Beta($betaId: ID!) { beta(betaId: $betaId) { ...BetaFields } }
      query Alpha($alphaId: ID!) { alpha(alphaId: $alphaId) { ...AlphaFields } }
    `);

    const code = generate(schema, docs);

    // Document imports should be sorted alphabetically
    const docImportMatch = code.match(/import \{([^}]+)\}/);
    if (docImportMatch) {
      const imports = docImportMatch[1]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const sorted = [...imports].sort();
      expect(imports).toEqual(sorted);
    }

    // Type imports should be sorted alphabetically
    const typeImportMatch = code.match(/import type \{([^}]+)\} from "\.\/_generated/);
    if (typeImportMatch) {
      const imports = typeImportMatch[1]
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const sorted = [...imports].sort();
      expect(imports).toEqual(sorted);
    }
  });

  // The root query workflowHistory and the Workflow.history connection would both be WorkflowHistory.
  it("suffixes a model's connection query when a root operation has its name", () => {
    const schema = buildSchema(`
      type Query {
        workflow(workflowId: ID!): Workflow
        workflowHistory(workflowId: ID!, first: Int, after: String): EntryConnection!
      }
      ${DATETIME_SCHEMA}
      type Workflow {
        id: ID!
        createdAt: DateTime!
        history(first: Int, after: String): EntryConnection!
      }
      type Entry {
        id: ID!
        createdAt: DateTime!
      }
      type EntryEdge {
        cursor: String!
        node: Entry!
      }
      type PageInfo {
        hasNextPage: Boolean!
        hasPreviousPage: Boolean!
        startCursor: String
        endCursor: String
      }
      type EntryConnection {
        edges: [EntryEdge!]!
        pageInfo: PageInfo!
      }
    `);
    const docs = createDocuments(`
      fragment WorkflowFields on Workflow { id, createdAt { iso8601 } }
      fragment EntryFields on Entry { id, createdAt { iso8601 } }
      query Workflow($workflowId: ID!) { workflow(workflowId: $workflowId) { ...WorkflowFields } }
    `);

    const code = generate(schema, docs);

    expect(code).toContain("WorkflowHistoryConnectionDocument, allVars");
    expect(code).not.toContain("WorkflowHistoryDocument, allVars");
  });

  // @graphql-codegen starts a new word after a digit: S3AuditLog becomes S3AuditLog, not S3auditLog.
  it("names a type with a digit before a capital as @graphql-codegen does", () => {
    const schema = buildSchema(`
      type Query {
        s3Destination(s3DestinationId: ID!): S3Destination
      }
      ${DATETIME_SCHEMA}
      type S3Destination {
        id: ID!
        bucket: String!
        createdAt: DateTime!
      }
    `);
    const docs = createDocuments(`
      fragment S3DestinationFields on S3Destination { id, bucket, createdAt { iso8601 } }
      query S3Destination($s3DestinationId: ID!) {
        s3Destination(s3DestinationId: $s3DestinationId) { ...S3DestinationFields }
      }
    `);

    const code = generate(schema, docs);

    expect(code).toContain("S3DestinationFieldsFragment");
    expect(code).not.toContain("S3destination");
  });

  // generate-documents.ts inlines the scalar fields of a nested object that has no fragment.
  it("exposes a nested object the fragment inlines", () => {
    const schema = buildSchema(`
      type Query {
        workflowRevision(revisionId: ID!): WorkflowRevision
      }
      type WorkflowRevision {
        id: ID!
        definition: WorkflowDefinition!
      }
      type WorkflowDefinition {
        name: String!
        steps: [WorkflowDefinitionStep!]!
      }
      type WorkflowDefinitionStep {
        stepId: ID!
        next: WorkflowDefinitionStep
      }
    `);
    const docs = createDocuments(`
      fragment WorkflowRevisionFields on WorkflowRevision { id, definition { name } }
      query WorkflowRevision($revisionId: ID!) {
        workflowRevision(revisionId: $revisionId) { ...WorkflowRevisionFields }
      }
    `);

    const code = generate(schema, docs);

    expect(code).toContain(
      'public readonly definition: WorkflowRevisionFieldsFragment["definition"];',
    );
  });

  it("leaves out a field that needs a permission beyond its type's", () => {
    const schema = buildSchema(`
      type Query {
        connectedSlackChannel(connectedSlackChannelId: ID!): ConnectedSlackChannel
      }
      type ConnectedSlackChannel {
        id: ID!
        name: String!
        ingestionSettings: SlackChannelIngestionSettings
      }
      type SlackChannelIngestionSettings {
        mode: String!
      }
    `);
    const docs = createDocuments(`
      fragment ConnectedSlackChannelFields on ConnectedSlackChannel { id, name }
      query ConnectedSlackChannel($connectedSlackChannelId: ID!) {
        connectedSlackChannel(connectedSlackChannelId: $connectedSlackChannelId) {
          ...ConnectedSlackChannelFields
        }
      }
    `);

    const code = generate(schema, docs);

    expect(code).not.toContain("ingestionSettings");
  });

  it("leaves the allow list that needs machineUser:edit off the machine user model", () => {
    const schema = buildSchema(`
      type Query { machineUser(machineUserId: ID!): MachineUser }
      type MachineUser { id: ID! fullName: String! usageAllowList: AgentUsageAllowList }
      type AgentUsageAllowList { userIds: [ID!]! }
    `);
    const docs = createDocuments(`
      fragment MachineUserFields on MachineUser { id, fullName }
      query MachineUser($machineUserId: ID!) {
        machineUser(machineUserId: $machineUserId) { ...MachineUserFields }
      }
    `);

    const code = generate(schema, docs);

    expect(code).toContain("public readonly fullName");
    expect(code).not.toContain("usageAllowList");
  });

  it("leaves out a field that calls a third party when selected", () => {
    const schema = buildSchema(`
      type Query {
        workspaceSlackChannelIntegration(integrationId: ID!): WorkspaceSlackChannelIntegration
      }
      type WorkspaceSlackChannelIntegration {
        id: ID!
        slackTeamName: String!
        isTokenValid: Boolean!
      }
    `);
    const docs = createDocuments(`
      fragment WorkspaceSlackChannelIntegrationFields on WorkspaceSlackChannelIntegration {
        id
        slackTeamName
      }
      query WorkspaceSlackChannelIntegration($integrationId: ID!) {
        workspaceSlackChannelIntegration(integrationId: $integrationId) {
          ...WorkspaceSlackChannelIntegrationFields
        }
      }
    `);

    const code = generate(schema, docs);

    expect(code).toContain("public readonly slackTeamName");
    expect(code).not.toContain("isTokenValid");
  });

  it("exposes shared steps and template workflows after leaving out step details", () => {
    const schema = buildSchema(`
      type Query { shareLink: WorkflowShareLink template: WorkflowTemplate }
      type WorkflowShareLink { steps: [WorkflowShareLinkStep!]! }
      type WorkflowShareLinkStep { id: ID! details: WorkflowStepDetails! }
      type WorkflowTemplate { workflows: [WorkflowTemplateWorkflow!]! }
      type WorkflowTemplateWorkflow { steps: [WorkflowTemplateStep!]! }
      type WorkflowTemplateStep { id: ID! details: WorkflowStepDetails! }
      type WorkflowStepDetails { note: WorkflowNoteStepDetails }
      type WorkflowNoteStepDetails { text: String! }
    `);
    const docs = createDocuments(`
      fragment WorkflowShareLinkFields on WorkflowShareLink { steps { id } }
      fragment WorkflowTemplateFields on WorkflowTemplate { workflows { steps { id } } }
    `);

    const code = generate(schema, docs);

    expect(code).toContain('public readonly steps: WorkflowShareLinkFieldsFragment["steps"]');
    expect(code).toContain(
      'public readonly workflows: WorkflowTemplateFieldsFragment["workflows"]',
    );
  });

  it("does not expose omitted Teams settings or beta permission JSON on models", () => {
    const schema = buildSchema(`
      type Query { myRole: Role }
      type ConnectedMSTeamsChannel { id: ID! ingestionSettings: MSTeamsChannelIngestionSettings }
      type MSTeamsChannelIngestionSettings { mode: String! }
      type Role { id: ID! permissionStatementsJson: String! }
      type CustomRole { id: ID! permissionStatementsJson: String! }
      type ApiKey { id: ID! permissionStatementsJson: String! }
    `);
    const docs = createDocuments(`
      fragment ConnectedMSTeamsChannelFields on ConnectedMSTeamsChannel { id }
      fragment RoleFields on Role { id }
      fragment CustomRoleFields on CustomRole { id }
      fragment ApiKeyFields on ApiKey { id }
    `);

    const code = generate(schema, docs);

    expect(code).not.toContain("ingestionSettings");
    expect(code).not.toContain("permissionStatementsJson");
  });

  it("leaves out a workflow step's details, which the fragments select only in part", () => {
    const schema = buildSchema(`
      type Query {
        workflowStep(stepId: ID!): WorkflowStep
      }
      type WorkflowStep {
        id: ID!
        details: WorkflowStepDetails!
        detailsJson: String
      }
      type WorkflowStepDetails {
        note: WorkflowNoteStepDetails
      }
      type WorkflowNoteStepDetails {
        text: String!
      }
    `);
    const docs = createDocuments(`
      fragment WorkflowStepFields on WorkflowStep {
        id
        detailsJson
      }
      query WorkflowStep($stepId: ID!) {
        workflowStep(stepId: $stepId) {
          ...WorkflowStepFields
        }
      }
    `);

    const code = generate(schema, docs);

    expect(code).toContain("public readonly detailsJson");
    expect(code).not.toContain("public readonly details:");
  });
});
