import type { PlainGraphQLClient } from "./graphql-client.js";
import { PlainConnection, paginationVariables } from "./connection.js";
import {
  AcceptSuggestedLabelTypesDocument,
  AcceptWorkspaceInviteDocument,
  AccountDocument,
  AccountFieldSchemasDocument,
  AccountsDocument,
  ActiveThreadClusterDocument,
  AddAdditionalAssigneesDocument,
  AddCustomerToAccountsDocument,
  AddCustomerToCustomerGroupsDocument,
  AddCustomerToTenantsDocument,
  AddGeneratedReplyDocument,
  AddLabelsDocument,
  AddLabelsToUserDocument,
  AddMembersToTierDocument,
  AddUserToActiveBillingRotaDocument,
  AddWorkspaceAlternateSupportEmailAddressDocument,
  AgentSandboxToolPoliciesDocument,
  AiFeedbackDocument,
  AiToneRulesDocument,
  AnswerSidekickQuestionDocument,
  ArchiveLabelTypeDocument,
  ArchiveServiceLevelAgreementPolicyDocument,
  AssignRolesToUserDocument,
  AssignThreadDocument,
  AutoresponderDocument,
  AutorespondersDocument,
  BillingPlansDocument,
  BroadcastAudienceDocument,
  BroadcastAudiencesDocument,
  BroadcastDocument,
  BroadcastRecipientUnsubscribesDocument,
  BroadcastSendTargetRecipientsDocument,
  BroadcastThreadsDocument,
  BroadcastsDocument,
  BulkCreateThreadLinksDocument,
  BulkDeleteThreadLinksDocument,
  BulkJoinSlackChannelsDocument,
  BulkUpdateConnectedSlackChannelsDocument,
  BulkUpdateSlackChannelSettingsDocument,
  BulkUpsertThreadFieldsDocument,
  BulkUpsertWorkflowStepsDocument,
  BusinessHoursDocument,
  BusinessHoursOverrideDocument,
  BusinessHoursOverridesDocument,
  BusinessHoursScheduleDocument,
  BusinessHoursScheduleOverridesDocument,
  BusinessHoursSchedulesDocument,
  BusinessHoursSlotsDocument,
  CalculateRoleChangeCostDocument,
  CancelHyperlineSubscriptionDocument,
  CancelPendingWorkflowExecutionsDocument,
  CancelWorkflowExecutionDocument,
  ChangeBillingPlanDocument,
  ChangeThreadCustomerDocument,
  ChangeThreadDiscussionStatusDocument,
  ChangeThreadPriorityDocument,
  ChangeUserStatusDocument,
  ChatAppDocument,
  ChatAppSecretDocument,
  ChatAppsDocument,
  CompaniesDocument,
  CompanyDocument,
  CompleteServiceAuthorizationDocument,
  CompleteSidekickMcpServerConnectionDocument,
  ConnectedDiscordChannelsDocument,
  ConnectedMsTeamsChannelsDocument,
  ConnectedSlackChannelDocument,
  ConnectedSlackChannelIngestionSettingsDocument,
  ConnectedSlackChannelsDocument,
  CreateAccountDocument,
  CreateAiFeatureFeedbackDocument,
  CreateAiFeedbackDocument,
  CreateAiToneRuleDocument,
  CreateAllTestThreadsDocument,
  CreateApiKeyDocument,
  CreateAttachmentDownloadUrlDocument,
  CreateAttachmentUploadUrlDocument,
  CreateAutoresponderDocument,
  CreateBroadcastAudienceDocument,
  CreateBroadcastDocument,
  CreateBusinessHoursOverrideDocument,
  CreateBusinessHoursScheduleDocument,
  CreateChatAppDocument,
  CreateChatAppSecretDocument,
  CreateCustomRoleDocument,
  CreateCustomerCardConfigDocument,
  CreateCustomerEventDocument,
  CreateCustomerGroupDocument,
  CreateCustomerSurveyDocument,
  CreateDashboardDocument,
  CreateDiscussionDocument,
  CreateEmailPreviewUrlDocument,
  CreateEscalationPathDocument,
  CreateGithubUserAuthIntegrationDocument,
  CreateHelpCenterArticleGroupDocument,
  CreateHelpCenterDocument,
  CreateHyperlineBillingPortalSessionDocument,
  CreateHyperlineCheckoutSessionDocument,
  CreateHyperlineComponentsAuthTokenDocument,
  CreateImportSyncDocument,
  CreateIndexedDocumentDocument,
  CreateIssueTrackerIssueDocument,
  CreateKnowledgeSourceDocument,
  CreateLabelTypeDocument,
  CreateLinearAppIntegrationDocument,
  CreateMachineUserDocument,
  CreateMcpFeedbackDocument,
  CreateMyFavoritePageDocument,
  CreateMyLinearIntegrationDocument,
  CreateMyMsTeamsIntegrationDocument,
  CreateMySlackIntegrationDocument,
  CreateNoteDocument,
  CreateOAuthAppDocument,
  CreateSavedThreadsViewDocument,
  CreateServiceLevelAgreementDocument,
  CreateServiceLevelAgreementPolicyDocument,
  CreateSidekickCustomSkillDocument,
  CreateSidekickMcpServerDocument,
  CreateSnippetDocument,
  CreateTaskDocument,
  CreateTenantDocument,
  CreateTestThreadDocument,
  CreateThreadChannelAssociationDocument,
  CreateThreadDiscussionDocument,
  CreateThreadDocument,
  CreateThreadEventDocument,
  CreateThreadFieldSchemaDocument,
  CreateThreadFromMsTeamsMessageDocument,
  CreateThreadFromSlackMessageDocument,
  CreateThreadLinkDocument,
  CreateTierDocument,
  CreateUserAccountDocument,
  CreateUserAuthDiscordChannelIntegrationDocument,
  CreateUserAuthSlackIntegrationDocument,
  CreateWebhookTargetDocument,
  CreateWorkflowDocument,
  CreateWorkflowShareLinkDocument,
  CreateWorkflowStepDocument,
  CreateWorkspaceCursorIntegrationDocument,
  CreateWorkspaceDiscordChannelIntegrationDocument,
  CreateWorkspaceDiscordIntegrationDocument,
  CreateWorkspaceDocument,
  CreateWorkspaceEmailDomainSettingsDocument,
  CreateWorkspaceFileDownloadUrlDocument,
  CreateWorkspaceFileUploadUrlDocument,
  CreateWorkspaceMsTeamsIntegrationDocument,
  CreateWorkspaceSlackChannelIntegrationDocument,
  CreateWorkspaceSlackIntegrationDocument,
  CreateWorkspaceSlackIntegrationFromAuthDocument,
  CreateWorkspaceSlackSidekickIntegrationDocument,
  CreditSpendDocument,
  CursorRepositoriesDocument,
  CustomRoleDocument,
  CustomRolesDocument,
  CustomerByEmailDocument,
  CustomerByExternalIdDocument,
  CustomerCardConfigDocument,
  CustomerCardConfigsDocument,
  CustomerCardInstancesDocument,
  CustomerCustomerGroupMembershipsDocument,
  CustomerDocument,
  CustomerGroupDocument,
  CustomerGroupsDocument,
  CustomerSurveyDocument,
  CustomerSurveysDocument,
  CustomersDocument,
  DashboardDocument,
  DashboardsDocument,
  DeleteAccountDocument,
  DeleteAccountFieldDocument,
  DeleteAccountFieldSchemaDocument,
  DeleteAiToneRulesDocument,
  DeleteAllTestThreadsDocument,
  DeleteApiKeyDocument,
  DeleteAutoresponderDocument,
  DeleteBroadcastAudienceDocument,
  DeleteBroadcastDocument,
  DeleteBusinessHoursDocument,
  DeleteBusinessHoursOverrideDocument,
  DeleteBusinessHoursScheduleDocument,
  DeleteChatAppDocument,
  DeleteChatAppSecretDocument,
  DeleteCompanyDocument,
  DeleteCustomRoleDocument,
  DeleteCustomerCardConfigDocument,
  DeleteCustomerDocument,
  DeleteCustomerGroupDocument,
  DeleteCustomerSurveyDocument,
  DeleteDashboardDocument,
  DeleteEmailSuppressionDocument,
  DeleteEscalationPathDocument,
  DeleteGithubUserAuthIntegrationDocument,
  DeleteHelpCenterArticleDocument,
  DeleteHelpCenterArticleGroupDocument,
  DeleteHelpCenterDocument,
  DeleteKnowledgeSourceDocument,
  DeleteLinearAppIntegrationDocument,
  DeleteMachineUserDocument,
  DeleteMyFavoritePageDocument,
  DeleteMyLinearIntegrationDocument,
  DeleteMyMsTeamsIntegrationDocument,
  DeleteMyServiceAuthorizationDocument,
  DeleteMySlackIntegrationDocument,
  DeleteNoteDocument,
  DeleteOAuthAppDocument,
  DeleteQueuedAgentSessionMessageDocument,
  DeleteSavedThreadsViewDocument,
  DeleteServiceAuthorizationDocument,
  DeleteServiceLevelAgreementDocument,
  DeleteServiceLevelAgreementPolicyDocument,
  DeleteSettingDocument,
  DeleteSidekickCustomSkillDocument,
  DeleteSidekickMcpServerDocument,
  DeleteSnippetDocument,
  DeleteTaskDocument,
  DeleteTenantDocument,
  DeleteTenantFieldDocument,
  DeleteTenantFieldSchemaDocument,
  DeleteTestThreadDocument,
  DeleteThreadChannelAssociationDocument,
  DeleteThreadDiscussionDocument,
  DeleteThreadDocument,
  DeleteThreadFieldDocument,
  DeleteThreadFieldSchemaDocument,
  DeleteThreadLinkDocument,
  DeleteTierDocument,
  DeleteUserAuthDiscordChannelIntegrationDocument,
  DeleteUserAuthSlackIntegrationDocument,
  DeleteUserDocument,
  DeleteWebhookTargetDocument,
  DeleteWorkflowDocument,
  DeleteWorkflowStepDocument,
  DeleteWorkspaceCursorIntegrationDocument,
  DeleteWorkspaceDiscordChannelIntegrationDocument,
  DeleteWorkspaceDiscordIntegrationDocument,
  DeleteWorkspaceEmailDomainSettingsDocument,
  DeleteWorkspaceFileDocument,
  DeleteWorkspaceInviteDocument,
  DeleteWorkspaceMsTeamsIntegrationDocument,
  DeleteWorkspaceSlackChannelIntegrationDocument,
  DeleteWorkspaceSlackIntegrationDocument,
  DeleteWorkspaceSlackSidekickIntegrationDocument,
  DeletedThreadsDocument,
  DisableOAuthAppDocument,
  DiscussionDocument,
  DiscussionsDocument,
  DismissGeneratedReplyDocument,
  DismissSidekickQuestionDocument,
  DismissSuggestedLabelTypesDocument,
  DuplicateBroadcastDocument,
  EditQueuedAgentSessionMessageDocument,
  EmailSuppressionDocument,
  EnableOAuthAppDocument,
  EnabledAiToneRulesTextDocument,
  EscalateThreadDocument,
  EscalationPathDocument,
  EscalationPathsDocument,
  ExportWorkflowTemplateDocument,
  ForkThreadDocument,
  GenerateAiToneRulesFromDescriptionDocument,
  GenerateHelpCenterArticleDocument,
  GeneratedRepliesDocument,
  GeneratedReplyStateDocument,
  GetMsTeamsMembersForChannelDocument,
  GithubUserAuthIntegrationDocument,
  HeatmapMetricDocument,
  HelpCenterAiConversationDocument,
  HelpCenterAiConversationsDocument,
  HelpCenterArticleBySlugDocument,
  HelpCenterArticleDocument,
  HelpCenterArticleGroupArticlesDocument,
  HelpCenterArticleGroupBySlugDocument,
  HelpCenterArticleGroupChildArticleGroupsDocument,
  HelpCenterArticleGroupDocument,
  HelpCenterArticleGroupsDocument,
  HelpCenterArticlesDocument,
  HelpCenterDocument,
  HelpCenterIndexDocument,
  HelpCentersDocument,
  ImportAccountFieldSchemasDocument,
  ImportAccountFieldSchemasFromServiceDocument,
  ImportAccountsDocument,
  ImportBroadcastAudienceChannelsDocument,
  ImportBroadcastRecipientUnsubscribesDocument,
  ImportCustomersDocument,
  ImportJobDefinitionDocument,
  ImportJobsDocument,
  ImportTenantFieldSchemasDocument,
  ImportTenantFieldSchemasFromServiceDocument,
  ImportTenantsDocument,
  ImportThreadDiscussionDocument,
  ImportThreadDocument,
  ImportThreadMessagesDocument,
  ImporterAccountListsDocument,
  ImporterTenantListsDocument,
  IndexedDocumentsDocument,
  InterpolationVariablesDocument,
  InviteUserToWorkspaceDocument,
  IssueTrackerFieldsDocument,
  KnowledgeGapDocument,
  KnowledgeGapsDocument,
  KnowledgeSourceCitationsByThreadDocument,
  KnowledgeSourceDocument,
  KnowledgeSourcesDocument,
  LabelTypeByExternalIdDocument,
  LabelTypeDocument,
  LabelTypesDocument,
  LinearAppIntegrationDocument,
  LockThreadDocument,
  MachineUserApiKeysDocument,
  MachineUserDocument,
  MachineUsersDocument,
  MarkCustomerAsSpamDocument,
  MarkThreadAsDoneDocument,
  MarkThreadAsTodoDocument,
  MarkThreadDiscussionReadDocument,
  MintEmbedTokenDocument,
  MoveLabelTypeDocument,
  MoveWorkflowDocument,
  MyBillingRotaDocument,
  MyBillingSubscriptionDocument,
  MyEmailSignatureDocument,
  MyFavoritePagesDocument,
  MyInternalNotificationsDocument,
  MyJiraIntegrationTokenDocument,
  MyLinearInstallationInfoDocument,
  MyLinearIntegrationDocument,
  MyLinearIntegrationTokenDocument,
  MyMachineUserDocument,
  MyMsTeamsInstallationInfoDocument,
  MyMsTeamsIntegrationDocument,
  MyPermissionsDocument,
  MySlackInstallationInfoDocument,
  MySlackIntegrationDocument,
  MyUserAccountDocument,
  MyUserDocument,
  MyWorkspaceDocument,
  MyWorkspaceInvitesDocument,
  MyWorkspacesDocument,
  OauthAppDocument,
  OauthAppsDocument,
  PermissionsDocument,
  PreviewBillingPlanChangeDocument,
  PublicEventRequestBodyDocument,
  PurchaseCreditsDocument,
  RearrangeLabelTypesDocument,
  RefreshConnectedDiscordChannelsDocument,
  RefreshSidekickMcpServerToolsDocument,
  RefreshWorkspaceSlackChannelIntegrationDocument,
  RefreshWorkspaceSlackSidekickIntegrationDocument,
  RegenerateWorkspaceHmacDocument,
  ReindexKnowledgeSourceDocument,
  RelatedThreadsDocument,
  ReloadCustomerCardInstanceDocument,
  RemoveAccountFieldSchemaMappingDocument,
  RemoveAdditionalAssigneesDocument,
  RemoveCustomerFromAccountsDocument,
  RemoveCustomerFromCustomerGroupsDocument,
  RemoveCustomerFromTenantsDocument,
  RemoveLabelsDocument,
  RemoveLabelsFromUserDocument,
  RemoveMembersFromTierDocument,
  RemoveTenantFieldSchemaMappingDocument,
  RemoveUserFromActiveBillingRotaDocument,
  RemoveWorkspaceAlternateSupportEmailAddressDocument,
  ReorderAutorespondersDocument,
  ReorderCustomerCardConfigsDocument,
  ReorderCustomerSurveysDocument,
  ReorderThreadFieldSchemasDocument,
  ReplyToEmailDocument,
  ReplyToThreadDocument,
  RequestDiscussionQuestionDocument,
  RequestDiscussionToolCallApprovalDocument,
  RequestGeneratedReplyDocument,
  ResolveAgentApprovalDocument,
  ResolveCustomerForMsTeamsChannelDocument,
  ResolveCustomerForSlackChannelDocument,
  ResolveDiscussionApprovalDocument,
  ResubscribeBroadcastRecipientDocument,
  RolesDocument,
  SavedThreadsViewDocument,
  SavedThreadsViewsDocument,
  ScheduleBroadcastDocument,
  SearchAccountsDocument,
  SearchBroadcastsDocument,
  SearchCompaniesDocument,
  SearchCustomersDocument,
  SearchKnowledgeSourcesDocument,
  SearchPlainHelpCenterDocument,
  SearchSlackUsersDocument,
  SearchTenantsDocument,
  SearchThreadLinkCandidatesDocument,
  SearchThreadSlackUsersDocument,
  SearchThreadsDocument,
  SendBulkEmailDocument,
  SendChatDocument,
  SendCustomerChatDocument,
  SendDiscordMessageDocument,
  SendDiscussionMessageDocument,
  SendMsTeamsMessageDocument,
  SendNewEmailDocument,
  SendSlackMessageDocument,
  SendTestBroadcastDocument,
  SendThreadDiscussionMessageDocument,
  ServiceAuthorizationDocument,
  ServiceAuthorizationsDocument,
  ServiceLevelAgreementPoliciesDocument,
  ServiceLevelAgreementPolicyDocument,
  SetCustomerAccountsDocument,
  SetCustomerTenantsDocument,
  SetSlackAutoJoinRulesDocument,
  SettingDocument,
  SetupAccountFieldSchemaMappingDocument,
  SetupTenantFieldSchemaMappingDocument,
  ShareThreadToUserInSlackDocument,
  SidekickAvailableToolsDocument,
  SidekickCreditBalanceDocument,
  SidekickCreditUsageByDayDocument,
  SidekickCustomSkillDocument,
  SidekickGithubAccessibleReposDocument,
  SidekickGithubServiceConfigDocument,
  SidekickMcpServerDocument,
  SidekickMcpServersDocument,
  SidekickPosthogServiceConfigDocument,
  SidekickServiceConfigDocument,
  SidekickSettingsDocument,
  SidekickSkillsDocument,
  SidekickToolArgOptionsDocument,
  SingleValueMetricDocument,
  SlackAutoJoinRulesDocument,
  SlackUserDocument,
  SlackUserGroupsDocument,
  SnippetDocument,
  SnippetsDocument,
  SnoozeThreadDocument,
  StartServiceAuthorizationDocument,
  StopAgentSessionTurnDocument,
  StopDiscussionTurnDocument,
  SubscriptionEventTypesDocument,
  SuggestedLabelTypesDocument,
  SuggestedSlackTeammatesDocument,
  SyncBusinessHoursSlotsDocument,
  SyncUserWorkingHoursDocument,
  TaskByRefDocument,
  TaskDocument,
  TasksDocument,
  TeamSettingsDocument,
  TenantDocument,
  TenantFieldSchemasDocument,
  TenantsDocument,
  TestChannelDocument,
  TestThreadsDocument,
  ThreadByExternalIdDocument,
  ThreadByMsTeamsMessageDocument,
  ThreadByRefDocument,
  ThreadBySlackMessageDocument,
  ThreadBySlackPermalinkDocument,
  ThreadClusterDocument,
  ThreadClustersDocument,
  ThreadClustersPaginatedDocument,
  ThreadDiscussionDocument,
  ThreadDiscussionMessagesDocument,
  ThreadDocument,
  ThreadFieldSchemaDocument,
  ThreadFieldSchemasDocument,
  ThreadHeatmapMetricDocument,
  ThreadLinkGroupsDocument,
  ThreadMetricCapabilitiesDocument,
  ThreadSingleValueMetricDocument,
  ThreadSlackUserDocument,
  ThreadTimeSeriesMetricDocument,
  ThreadTimelineEntriesDocument,
  ThreadTimelineEntryDocument,
  ThreadsByExternalIdDocument,
  ThreadsDocument,
  TierDocument,
  TiersDocument,
  TimeSeriesMetricDocument,
  TimelineEntriesDocument,
  TimelineEntryDocument,
  ToggleSlackMessageReactionDocument,
  TriggerWorkflowDocument,
  UnarchiveLabelTypeDocument,
  UnarchiveServiceLevelAgreementPolicyDocument,
  UnassignThreadDocument,
  UnmarkCustomerAsSpamDocument,
  UnsubscribeBroadcastRecipientDocument,
  UpdateAccountTierDocument,
  UpdateActiveBillingRotaDocument,
  UpdateAgentSandboxToolPolicyDocument,
  UpdateAiToneRulesDocument,
  UpdateAllMyInternalNotificationsDocument,
  UpdateApiKeyDocument,
  UpdateAutoresponderDocument,
  UpdateBroadcastAudienceDocument,
  UpdateBroadcastDocument,
  UpdateBusinessHoursOverrideDocument,
  UpdateBusinessHoursScheduleDocument,
  UpdateChatAppDocument,
  UpdateCompanyTierDocument,
  UpdateConnectedDiscordChannelDocument,
  UpdateConnectedSlackChannelDocument,
  UpdateCustomRoleDocument,
  UpdateCustomerCardConfigDocument,
  UpdateCustomerCompanyDocument,
  UpdateCustomerGroupDocument,
  UpdateCustomerSurveyDocument,
  UpdateDashboardDocument,
  UpdateDiscussionAgentStatusDocument,
  UpdateEscalationPathDocument,
  UpdateGeneratedReplyDocument,
  UpdateHelpCenterArticleGroupDocument,
  UpdateHelpCenterCustomDomainNameDocument,
  UpdateHelpCenterDocument,
  UpdateHelpCenterIndexDocument,
  UpdateImportJobDefinitionDocument,
  UpdateInternalNotificationsDocument,
  UpdateLabelTypeDocument,
  UpdateMachineUserDocument,
  UpdateMyUserDocument,
  UpdateNoteDocument,
  UpdateOAuthAppDocument,
  UpdateRolePriorityOrderDocument,
  UpdateSavedThreadsViewDocument,
  UpdateServiceLevelAgreementDocument,
  UpdateServiceLevelAgreementPolicyDocument,
  UpdateSettingDocument,
  UpdateSidekickCustomSkillDocument,
  UpdateSidekickGithubConfigDocument,
  UpdateSidekickMcpServerDocument,
  UpdateSidekickPosthogConfigDocument,
  UpdateSidekickServiceConfigDocument,
  UpdateSidekickSettingsDocument,
  UpdateSidekickSlackConfigDocument,
  UpdateSnippetDocument,
  UpdateTaskDocument,
  UpdateTenantTierDocument,
  UpdateThreadAccountDocument,
  UpdateThreadAgentStatusDocument,
  UpdateThreadChannelAssociationAccountMembershipPolicyDocument,
  UpdateThreadChannelAssociationTenantMembershipPolicyDocument,
  UpdateThreadEscalationPathDocument,
  UpdateThreadExternalIdDocument,
  UpdateThreadFieldSchemaDocument,
  UpdateThreadServiceLevelAgreementPolicyDocument,
  UpdateThreadSuggestedActionStatusDocument,
  UpdateThreadTenantDocument,
  UpdateThreadTierDocument,
  UpdateThreadTitleDocument,
  UpdateTierDocument,
  UpdateUserDefaultSavedThreadsViewDocument,
  UpdateWebhookTargetDocument,
  UpdateWorkflowDocument,
  UpdateWorkflowStepDocument,
  UpdateWorkspaceDocument,
  UpdateWorkspaceEmailSettingsDocument,
  UpsertAccountDocument,
  UpsertAccountFieldDocument,
  UpsertAccountFieldSchemaDocument,
  UpsertBusinessHoursDocument,
  UpsertCompanyDocument,
  UpsertCustomerDocument,
  UpsertCustomerGroupDocument,
  UpsertDiscussionToolCallDocument,
  UpsertHelpCenterArticleDocument,
  UpsertMyEmailSignatureDocument,
  UpsertRoleScopesDocument,
  UpsertTeamSettingsDocument,
  UpsertTenantDocument,
  UpsertTenantFieldDocument,
  UpsertTenantFieldSchemaDocument,
  UpsertThreadFieldDocument,
  UserAuthDiscordChannelInstallationInfoDocument,
  UserAuthDiscordChannelIntegrationDocument,
  UserAuthDiscordChannelIntegrationsDocument,
  UserAuthSlackInstallationInfoDocument,
  UserAuthSlackIntegrationByThreadIdDocument,
  UserAuthSlackIntegrationDocument,
  UserByEmailDocument,
  UserDocument,
  UserSlackChannelMembershipsDocument,
  UsersDocument,
  VerifyHelpCenterCustomDomainNameDocument,
  VerifyWorkspaceEmailDnsSettingsDocument,
  VerifyWorkspaceEmailForwardingSettingsDocument,
  WebhookDeliveryAttemptsDocument,
  WebhookTargetDocument,
  WebhookTargetsDocument,
  WebhookVersionsDocument,
  WorkOsConfigurationDocument,
  WorkflowBuilderGuideDocument,
  WorkflowCapabilitiesDocument,
  WorkflowDocument,
  WorkflowExecutionDocument,
  WorkflowExecutionsByEntityDocument,
  WorkflowExecutionsDocument,
  WorkflowExecutionsForWorkspaceDocument,
  WorkflowShareLinkDocument,
  WorkflowTemplateDocument,
  WorkflowTemplateGalleryDocument,
  WorkflowsDocument,
  WorkspaceChatSettingsDocument,
  WorkspaceCursorIntegrationDocument,
  WorkspaceDiscordChannelInstallationInfoDocument,
  WorkspaceDiscordChannelIntegrationDocument,
  WorkspaceDiscordChannelIntegrationsDocument,
  WorkspaceDiscordIntegrationDocument,
  WorkspaceDiscordIntegrationsDocument,
  WorkspaceDocument,
  WorkspaceEmailSettingsDocument,
  WorkspaceHmacDocument,
  WorkspaceInvitesDocument,
  WorkspaceLinearInstallationInfoDocument,
  WorkspaceMsTeamsInstallationInfoDocument,
  WorkspaceMsTeamsIntegrationDocument,
  WorkspaceSetupDocument,
  WorkspaceSlackChannelInstallationInfoDocument,
  WorkspaceSlackChannelIntegrationDocument,
  WorkspaceSlackChannelIntegrationsDocument,
  WorkspaceSlackInstallationInfoDocument,
  WorkspaceSlackIntegrationDocument,
  WorkspaceSlackIntegrationsDocument,
  WorkspaceSlackSidekickInstallationInfoDocument,
  WorkspaceSlackSidekickIntegrationDocument,
} from "./_generated_documents.js";
import type {
  AcceptSuggestedLabelTypesMutation,
  AcceptSuggestedLabelTypesMutationVariables,
  AcceptWorkspaceInviteMutation,
  AcceptWorkspaceInviteMutationVariables,
  AccountFieldAccountReferenceValueFieldsFragment,
  AccountFieldBooleanValueFieldsFragment,
  AccountFieldDateTimeValueFieldsFragment,
  AccountFieldFieldsFragment,
  AccountFieldNumberValueFieldsFragment,
  AccountFieldSchemaFieldsFragment,
  AccountFieldSchemasQuery,
  AccountFieldSchemasQueryVariables,
  AccountFieldStringArrayValueFieldsFragment,
  AccountFieldStringValueFieldsFragment,
  AccountFieldUserReferenceValueFieldsFragment,
  AccountFieldsFragment,
  AccountQuery,
  AccountQueryVariables,
  AccountTierMembershipFieldsFragment,
  AccountsQuery,
  AccountsQueryVariables,
  ActiveThreadClusterQuery,
  ActiveThreadClusterQueryVariables,
  AddAdditionalAssigneesMutation,
  AddAdditionalAssigneesMutationVariables,
  AddCustomerToAccountsMutation,
  AddCustomerToAccountsMutationVariables,
  AddCustomerToCustomerGroupsMutation,
  AddCustomerToCustomerGroupsMutationVariables,
  AddCustomerToTenantsMutation,
  AddCustomerToTenantsMutationVariables,
  AddGeneratedReplyMutation,
  AddGeneratedReplyMutationVariables,
  AddLabelsMutation,
  AddLabelsMutationVariables,
  AddLabelsToUserMutation,
  AddLabelsToUserMutationVariables,
  AddMembersToTierMutation,
  AddMembersToTierMutationVariables,
  AddUserToActiveBillingRotaMutation,
  AddUserToActiveBillingRotaMutationVariables,
  AddWorkspaceAlternateSupportEmailAddressMutation,
  AddWorkspaceAlternateSupportEmailAddressMutationVariables,
  AgentSandboxToolPoliciesQuery,
  AgentSandboxToolPoliciesQueryVariables,
  AgentStatusDetailHandedOffFieldsFragment,
  AgentStatusDetailHandledFieldsFragment,
  AgentStatusDetailInProgressFieldsFragment,
  AiAgentFeedbackDetailsFieldsFragment,
  AiFeedbackFieldsFragment,
  AiFeedbackQuery,
  AiFeedbackQueryVariables,
  AiToneRuleFieldsFragment,
  AiToneRulesQuery,
  AiToneRulesQueryVariables,
  AnswerSidekickQuestionMutation,
  AnswerSidekickQuestionMutationVariables,
  ApiKeyFieldsFragment,
  ArchiveLabelTypeMutation,
  ArchiveLabelTypeMutationVariables,
  ArchiveServiceLevelAgreementPolicyMutation,
  ArchiveServiceLevelAgreementPolicyMutationVariables,
  AssignRolesToUserMutation,
  AssignRolesToUserMutationVariables,
  AssignThreadMutation,
  AssignThreadMutationVariables,
  AttachmentDownloadUrlFieldsFragment,
  AttachmentUploadUrlFieldsFragment,
  AutoresponderBusinessHoursConditionFieldsFragment,
  AutoresponderFieldsFragment,
  AutoresponderLabelConditionFieldsFragment,
  AutoresponderPrioritiesConditionFieldsFragment,
  AutoresponderQuery,
  AutoresponderQueryVariables,
  AutoresponderSupportEmailsConditionFieldsFragment,
  AutoresponderTierConditionFieldsFragment,
  AutorespondersQuery,
  AutorespondersQueryVariables,
  BeforeBreachActionFieldsFragment,
  BillingCommittedCreditBalanceFieldsFragment,
  BillingMonthlyAllowanceCreditBalanceFieldsFragment,
  BillingPlanChangePreviewFieldsFragment,
  BillingPlanFieldsFragment,
  BillingPlansQuery,
  BillingPlansQueryVariables,
  BillingSubscriptionFieldsFragment,
  BillingTopupCreditBalanceFieldsFragment,
  BooleanSettingFieldsFragment,
  BroadcastAudienceFieldsFragment,
  BroadcastAudienceQuery,
  BroadcastAudienceQueryVariables,
  BroadcastAudiencesQuery,
  BroadcastAudiencesQueryVariables,
  BroadcastFieldsFragment,
  BroadcastQuery,
  BroadcastQueryVariables,
  BroadcastRecipientUnsubscribeFieldsFragment,
  BroadcastRecipientUnsubscribesQuery,
  BroadcastRecipientUnsubscribesQueryVariables,
  BroadcastSendTargetRecipientsFieldsFragment,
  BroadcastSendTargetRecipientsQuery,
  BroadcastSendTargetRecipientsQueryVariables,
  BroadcastThreadsQuery,
  BroadcastThreadsQueryVariables,
  BroadcastsQuery,
  BroadcastsQueryVariables,
  BulkCreateThreadLinkResultFieldsFragment,
  BulkCreateThreadLinksMutation,
  BulkCreateThreadLinksMutationVariables,
  BulkDeleteThreadLinkResultFieldsFragment,
  BulkDeleteThreadLinksMutation,
  BulkDeleteThreadLinksMutationVariables,
  BulkJoinSlackChannelsMutation,
  BulkJoinSlackChannelsMutationVariables,
  BulkUpdateConnectedSlackChannelResultFieldsFragment,
  BulkUpdateConnectedSlackChannelsMutation,
  BulkUpdateConnectedSlackChannelsMutationVariables,
  BulkUpdateSlackChannelSettingResultFieldsFragment,
  BulkUpdateSlackChannelSettingsMutation,
  BulkUpdateSlackChannelSettingsMutationVariables,
  BulkUpsertThreadFieldResultFieldsFragment,
  BulkUpsertThreadFieldsMutation,
  BulkUpsertThreadFieldsMutationVariables,
  BulkUpsertWorkflowStepResultItemFieldsFragment,
  BulkUpsertWorkflowStepsMutation,
  BulkUpsertWorkflowStepsMutationVariables,
  BusinessHoursFieldsFragment,
  BusinessHoursOverrideFieldsFragment,
  BusinessHoursOverrideQuery,
  BusinessHoursOverrideQueryVariables,
  BusinessHoursOverridesQuery,
  BusinessHoursOverridesQueryVariables,
  BusinessHoursQuery,
  BusinessHoursScheduleFieldsFragment,
  BusinessHoursScheduleOverridesQuery,
  BusinessHoursScheduleOverridesQueryVariables,
  BusinessHoursScheduleQuery,
  BusinessHoursScheduleQueryVariables,
  BusinessHoursSchedulesQuery,
  BusinessHoursSchedulesQueryVariables,
  BusinessHoursSlotFieldsFragment,
  BusinessHoursSlotsQuery,
  CalculateRoleChangeCostMutation,
  CalculateRoleChangeCostMutationVariables,
  CancelHyperlineSubscriptionMutation,
  CancelPendingWorkflowExecutionsMutation,
  CancelPendingWorkflowExecutionsMutationVariables,
  CancelWorkflowExecutionMutation,
  CancelWorkflowExecutionMutationVariables,
  ChangeBillingPlanMutation,
  ChangeBillingPlanMutationVariables,
  ChangeThreadCustomerMutation,
  ChangeThreadCustomerMutationVariables,
  ChangeThreadDiscussionStatusMutation,
  ChangeThreadDiscussionStatusMutationVariables,
  ChangeThreadPriorityMutation,
  ChangeThreadPriorityMutationVariables,
  ChangeUserStatusMutation,
  ChangeUserStatusMutationVariables,
  ChatAppFieldsFragment,
  ChatAppHiddenSecretFieldsFragment,
  ChatAppQuery,
  ChatAppQueryVariables,
  ChatAppSecretFieldsFragment,
  ChatAppSecretQuery,
  ChatAppSecretQueryVariables,
  ChatAppsQuery,
  ChatAppsQueryVariables,
  ChatEntryFieldsFragment,
  ChatFieldsFragment,
  ChatThreadChannelDetailsFieldsFragment,
  CompaniesQuery,
  CompaniesQueryVariables,
  CompanyFieldsFragment,
  CompanyQuery,
  CompanyQueryVariables,
  CompanyTierMembershipFieldsFragment,
  CompleteServiceAuthorizationMutation,
  CompleteServiceAuthorizationMutationVariables,
  CompleteSidekickMcpServerConnectionMutation,
  CompleteSidekickMcpServerConnectionMutationVariables,
  ComponentBadgeFieldsFragment,
  ComponentCopyButtonFieldsFragment,
  ComponentDateTimeFieldsFragment,
  ComponentDividerFieldsFragment,
  ComponentLinkButtonFieldsFragment,
  ComponentPlainTextFieldsFragment,
  ComponentSpacerFieldsFragment,
  ComponentTextFieldsFragment,
  ComponentWorkflowButtonFieldsFragment,
  ConnectedDiscordChannelFieldsFragment,
  ConnectedDiscordChannelsQuery,
  ConnectedDiscordChannelsQueryVariables,
  ConnectedMsTeamsChannelFieldsFragment,
  ConnectedMsTeamsChannelsQuery,
  ConnectedMsTeamsChannelsQueryVariables,
  ConnectedSlackChannelFieldsFragment,
  ConnectedSlackChannelIngestionSettingsQuery,
  ConnectedSlackChannelIngestionSettingsQueryVariables,
  ConnectedSlackChannelQuery,
  ConnectedSlackChannelQueryVariables,
  ConnectedSlackChannelsQuery,
  ConnectedSlackChannelsQueryVariables,
  CreateAccountMutation,
  CreateAccountMutationVariables,
  CreateAiFeatureFeedbackMutation,
  CreateAiFeatureFeedbackMutationVariables,
  CreateAiFeedbackMutation,
  CreateAiFeedbackMutationVariables,
  CreateAiToneRuleMutation,
  CreateAiToneRuleMutationVariables,
  CreateAllTestThreadsMutation,
  CreateApiKeyMutation,
  CreateApiKeyMutationVariables,
  CreateAttachmentDownloadUrlMutation,
  CreateAttachmentDownloadUrlMutationVariables,
  CreateAttachmentUploadUrlMutation,
  CreateAttachmentUploadUrlMutationVariables,
  CreateAutoresponderMutation,
  CreateAutoresponderMutationVariables,
  CreateBroadcastAudienceMutation,
  CreateBroadcastAudienceMutationVariables,
  CreateBroadcastMutation,
  CreateBroadcastMutationVariables,
  CreateBusinessHoursOverrideMutation,
  CreateBusinessHoursOverrideMutationVariables,
  CreateBusinessHoursScheduleMutation,
  CreateBusinessHoursScheduleMutationVariables,
  CreateChatAppMutation,
  CreateChatAppMutationVariables,
  CreateChatAppSecretMutation,
  CreateChatAppSecretMutationVariables,
  CreateCustomRoleMutation,
  CreateCustomRoleMutationVariables,
  CreateCustomerCardConfigMutation,
  CreateCustomerCardConfigMutationVariables,
  CreateCustomerEventMutation,
  CreateCustomerEventMutationVariables,
  CreateCustomerGroupMutation,
  CreateCustomerGroupMutationVariables,
  CreateCustomerSurveyMutation,
  CreateCustomerSurveyMutationVariables,
  CreateDashboardMutation,
  CreateDashboardMutationVariables,
  CreateDiscussionMutation,
  CreateDiscussionMutationVariables,
  CreateEmailPreviewUrlMutation,
  CreateEmailPreviewUrlMutationVariables,
  CreateEscalationPathMutation,
  CreateEscalationPathMutationVariables,
  CreateGithubUserAuthIntegrationMutation,
  CreateGithubUserAuthIntegrationMutationVariables,
  CreateHelpCenterArticleGroupMutation,
  CreateHelpCenterArticleGroupMutationVariables,
  CreateHelpCenterMutation,
  CreateHelpCenterMutationVariables,
  CreateHyperlineBillingPortalSessionMutation,
  CreateHyperlineCheckoutSessionMutation,
  CreateHyperlineCheckoutSessionMutationVariables,
  CreateHyperlineComponentsAuthTokenMutation,
  CreateImportSyncMutation,
  CreateImportSyncMutationVariables,
  CreateIndexedDocumentMutation,
  CreateIndexedDocumentMutationVariables,
  CreateIssueTrackerIssueMutation,
  CreateIssueTrackerIssueMutationVariables,
  CreateKnowledgeSourceMutation,
  CreateKnowledgeSourceMutationVariables,
  CreateLabelTypeMutation,
  CreateLabelTypeMutationVariables,
  CreateLinearAppIntegrationMutation,
  CreateLinearAppIntegrationMutationVariables,
  CreateMachineUserMutation,
  CreateMachineUserMutationVariables,
  CreateMcpFeedbackMutation,
  CreateMcpFeedbackMutationVariables,
  CreateMyFavoritePageMutation,
  CreateMyFavoritePageMutationVariables,
  CreateMyLinearIntegrationMutation,
  CreateMyLinearIntegrationMutationVariables,
  CreateMyMsTeamsIntegrationMutation,
  CreateMyMsTeamsIntegrationMutationVariables,
  CreateMySlackIntegrationMutation,
  CreateMySlackIntegrationMutationVariables,
  CreateNoteMutation,
  CreateNoteMutationVariables,
  CreateOAuthAppMutation,
  CreateOAuthAppMutationVariables,
  CreateSavedThreadsViewMutation,
  CreateSavedThreadsViewMutationVariables,
  CreateServiceLevelAgreementMutation,
  CreateServiceLevelAgreementMutationVariables,
  CreateServiceLevelAgreementPolicyMutation,
  CreateServiceLevelAgreementPolicyMutationVariables,
  CreateSidekickCustomSkillMutation,
  CreateSidekickCustomSkillMutationVariables,
  CreateSidekickMcpServerMutation,
  CreateSidekickMcpServerMutationVariables,
  CreateSnippetMutation,
  CreateSnippetMutationVariables,
  CreateTaskMutation,
  CreateTaskMutationVariables,
  CreateTenantMutation,
  CreateTenantMutationVariables,
  CreateTestThreadMutation,
  CreateTestThreadMutationVariables,
  CreateThreadChannelAssociationMutation,
  CreateThreadChannelAssociationMutationVariables,
  CreateThreadDiscussionMutation,
  CreateThreadDiscussionMutationVariables,
  CreateThreadEventMutation,
  CreateThreadEventMutationVariables,
  CreateThreadFieldSchemaMutation,
  CreateThreadFieldSchemaMutationVariables,
  CreateThreadFromMsTeamsMessageMutation,
  CreateThreadFromMsTeamsMessageMutationVariables,
  CreateThreadFromSlackMessageMutation,
  CreateThreadFromSlackMessageMutationVariables,
  CreateThreadLinkMutation,
  CreateThreadLinkMutationVariables,
  CreateThreadMutation,
  CreateThreadMutationVariables,
  CreateTierMutation,
  CreateTierMutationVariables,
  CreateUserAccountMutation,
  CreateUserAccountMutationVariables,
  CreateUserAuthDiscordChannelIntegrationMutation,
  CreateUserAuthDiscordChannelIntegrationMutationVariables,
  CreateUserAuthSlackIntegrationMutation,
  CreateUserAuthSlackIntegrationMutationVariables,
  CreateWebhookTargetMutation,
  CreateWebhookTargetMutationVariables,
  CreateWorkflowMutation,
  CreateWorkflowMutationVariables,
  CreateWorkflowShareLinkMutation,
  CreateWorkflowShareLinkMutationVariables,
  CreateWorkflowStepMutation,
  CreateWorkflowStepMutationVariables,
  CreateWorkspaceCursorIntegrationMutation,
  CreateWorkspaceCursorIntegrationMutationVariables,
  CreateWorkspaceDiscordChannelIntegrationMutation,
  CreateWorkspaceDiscordChannelIntegrationMutationVariables,
  CreateWorkspaceDiscordIntegrationMutation,
  CreateWorkspaceDiscordIntegrationMutationVariables,
  CreateWorkspaceEmailDomainSettingsMutation,
  CreateWorkspaceEmailDomainSettingsMutationVariables,
  CreateWorkspaceFileDownloadUrlMutation,
  CreateWorkspaceFileDownloadUrlMutationVariables,
  CreateWorkspaceFileUploadUrlMutation,
  CreateWorkspaceFileUploadUrlMutationVariables,
  CreateWorkspaceMsTeamsIntegrationMutation,
  CreateWorkspaceMsTeamsIntegrationMutationVariables,
  CreateWorkspaceMutation,
  CreateWorkspaceMutationVariables,
  CreateWorkspaceSlackChannelIntegrationMutation,
  CreateWorkspaceSlackChannelIntegrationMutationVariables,
  CreateWorkspaceSlackIntegrationFromAuthMutation,
  CreateWorkspaceSlackIntegrationFromAuthMutationVariables,
  CreateWorkspaceSlackIntegrationMutation,
  CreateWorkspaceSlackIntegrationMutationVariables,
  CreateWorkspaceSlackSidekickIntegrationMutation,
  CreateWorkspaceSlackSidekickIntegrationMutationVariables,
  CreditSpendItemFieldsFragment,
  CreditSpendQuery,
  CreditSpendQueryVariables,
  CsatCustomerSurveyTemplateFieldsFragment,
  CursorRepositoriesQuery,
  CursorRepositoriesQueryVariables,
  CustomEntryFieldsFragment,
  CustomRoleFieldsFragment,
  CustomRoleQuery,
  CustomRoleQueryVariables,
  CustomRolesQuery,
  CustomRolesQueryVariables,
  CustomSidekickSkillFieldsFragment,
  CustomerActorFieldsFragment,
  CustomerByEmailQuery,
  CustomerByEmailQueryVariables,
  CustomerByExternalIdQuery,
  CustomerByExternalIdQueryVariables,
  CustomerCardConfigFieldsFragment,
  CustomerCardConfigQuery,
  CustomerCardConfigQueryVariables,
  CustomerCardConfigsQuery,
  CustomerCardInstanceCardTooBigErrorDetailFieldsFragment,
  CustomerCardInstanceErrorFieldsFragment,
  CustomerCardInstanceLoadedFieldsFragment,
  CustomerCardInstanceLoadingFieldsFragment,
  CustomerCardInstanceMissingCardErrorDetailFieldsFragment,
  CustomerCardInstanceRequestErrorDetailFieldsFragment,
  CustomerCardInstanceResponseBodyErrorDetailFieldsFragment,
  CustomerCardInstanceStatusCodeErrorDetailFieldsFragment,
  CustomerCardInstanceTimeoutErrorDetailFieldsFragment,
  CustomerCardInstanceUnknownErrorDetailFieldsFragment,
  CustomerCardInstancesQuery,
  CustomerCardInstancesQueryVariables,
  CustomerCustomerGroupMembershipsQuery,
  CustomerCustomerGroupMembershipsQueryVariables,
  CustomerEventEntryFieldsFragment,
  CustomerEventFieldsFragment,
  CustomerFieldsFragment,
  CustomerGroupFieldsFragment,
  CustomerGroupMembershipFieldsFragment,
  CustomerGroupQuery,
  CustomerGroupQueryVariables,
  CustomerGroupsQuery,
  CustomerGroupsQueryVariables,
  CustomerQuery,
  CustomerQueryVariables,
  CustomerSurveyFieldsFragment,
  CustomerSurveyLabelConditionFieldsFragment,
  CustomerSurveyMessageSourceConditionFieldsFragment,
  CustomerSurveyPrioritiesConditionFieldsFragment,
  CustomerSurveyQuery,
  CustomerSurveyQueryVariables,
  CustomerSurveyRequestedEntryFieldsFragment,
  CustomerSurveySupportEmailsConditionFieldsFragment,
  CustomerSurveyTiersConditionFieldsFragment,
  CustomerSurveysQuery,
  CustomerSurveysQueryVariables,
  CustomersQuery,
  CustomersQueryVariables,
  DashboardCustomRangeFieldsFragment,
  DashboardFieldsFragment,
  DashboardPresetRangeFieldsFragment,
  DashboardQuery,
  DashboardQueryVariables,
  DashboardsQuery,
  DashboardsQueryVariables,
  DefaultServiceIntegrationFieldsFragment,
  DeleteAccountFieldMutation,
  DeleteAccountFieldMutationVariables,
  DeleteAccountFieldSchemaMutation,
  DeleteAccountFieldSchemaMutationVariables,
  DeleteAccountMutation,
  DeleteAccountMutationVariables,
  DeleteAiToneRulesMutation,
  DeleteAiToneRulesMutationVariables,
  DeleteAllTestThreadsMutation,
  DeleteApiKeyMutation,
  DeleteApiKeyMutationVariables,
  DeleteAutoresponderMutation,
  DeleteAutoresponderMutationVariables,
  DeleteBroadcastAudienceMutation,
  DeleteBroadcastAudienceMutationVariables,
  DeleteBroadcastMutation,
  DeleteBroadcastMutationVariables,
  DeleteBusinessHoursMutation,
  DeleteBusinessHoursOverrideMutation,
  DeleteBusinessHoursOverrideMutationVariables,
  DeleteBusinessHoursScheduleMutation,
  DeleteBusinessHoursScheduleMutationVariables,
  DeleteChatAppMutation,
  DeleteChatAppMutationVariables,
  DeleteChatAppSecretMutation,
  DeleteChatAppSecretMutationVariables,
  DeleteCompanyMutation,
  DeleteCompanyMutationVariables,
  DeleteCustomRoleMutation,
  DeleteCustomRoleMutationVariables,
  DeleteCustomerCardConfigMutation,
  DeleteCustomerCardConfigMutationVariables,
  DeleteCustomerGroupMutation,
  DeleteCustomerGroupMutationVariables,
  DeleteCustomerMutation,
  DeleteCustomerMutationVariables,
  DeleteCustomerSurveyMutation,
  DeleteCustomerSurveyMutationVariables,
  DeleteDashboardMutation,
  DeleteDashboardMutationVariables,
  DeleteEmailSuppressionMutation,
  DeleteEmailSuppressionMutationVariables,
  DeleteEscalationPathMutation,
  DeleteEscalationPathMutationVariables,
  DeleteGithubUserAuthIntegrationMutation,
  DeleteHelpCenterArticleGroupMutation,
  DeleteHelpCenterArticleGroupMutationVariables,
  DeleteHelpCenterArticleMutation,
  DeleteHelpCenterArticleMutationVariables,
  DeleteHelpCenterMutation,
  DeleteHelpCenterMutationVariables,
  DeleteKnowledgeSourceMutation,
  DeleteKnowledgeSourceMutationVariables,
  DeleteLinearAppIntegrationMutation,
  DeleteMachineUserMutation,
  DeleteMachineUserMutationVariables,
  DeleteMyFavoritePageMutation,
  DeleteMyFavoritePageMutationVariables,
  DeleteMyLinearIntegrationMutation,
  DeleteMyMsTeamsIntegrationMutation,
  DeleteMyServiceAuthorizationMutation,
  DeleteMyServiceAuthorizationMutationVariables,
  DeleteMySlackIntegrationMutation,
  DeleteNoteMutation,
  DeleteNoteMutationVariables,
  DeleteOAuthAppMutation,
  DeleteOAuthAppMutationVariables,
  DeleteQueuedAgentSessionMessageMutation,
  DeleteQueuedAgentSessionMessageMutationVariables,
  DeleteSavedThreadsViewMutation,
  DeleteSavedThreadsViewMutationVariables,
  DeleteServiceAuthorizationMutation,
  DeleteServiceAuthorizationMutationVariables,
  DeleteServiceLevelAgreementMutation,
  DeleteServiceLevelAgreementMutationVariables,
  DeleteServiceLevelAgreementPolicyMutation,
  DeleteServiceLevelAgreementPolicyMutationVariables,
  DeleteSettingMutation,
  DeleteSettingMutationVariables,
  DeleteSidekickCustomSkillMutation,
  DeleteSidekickCustomSkillMutationVariables,
  DeleteSidekickMcpServerMutation,
  DeleteSidekickMcpServerMutationVariables,
  DeleteSnippetMutation,
  DeleteSnippetMutationVariables,
  DeleteTaskMutation,
  DeleteTaskMutationVariables,
  DeleteTenantFieldMutation,
  DeleteTenantFieldMutationVariables,
  DeleteTenantFieldSchemaMutation,
  DeleteTenantFieldSchemaMutationVariables,
  DeleteTenantMutation,
  DeleteTenantMutationVariables,
  DeleteTestThreadMutation,
  DeleteTestThreadMutationVariables,
  DeleteThreadChannelAssociationMutation,
  DeleteThreadChannelAssociationMutationVariables,
  DeleteThreadDiscussionMutation,
  DeleteThreadDiscussionMutationVariables,
  DeleteThreadFieldMutation,
  DeleteThreadFieldMutationVariables,
  DeleteThreadFieldSchemaMutation,
  DeleteThreadFieldSchemaMutationVariables,
  DeleteThreadLinkMutation,
  DeleteThreadLinkMutationVariables,
  DeleteThreadMutation,
  DeleteThreadMutationVariables,
  DeleteTierMutation,
  DeleteTierMutationVariables,
  DeleteUserAuthDiscordChannelIntegrationMutation,
  DeleteUserAuthDiscordChannelIntegrationMutationVariables,
  DeleteUserAuthSlackIntegrationMutation,
  DeleteUserAuthSlackIntegrationMutationVariables,
  DeleteUserMutation,
  DeleteUserMutationVariables,
  DeleteWebhookTargetMutation,
  DeleteWebhookTargetMutationVariables,
  DeleteWorkflowMutation,
  DeleteWorkflowMutationVariables,
  DeleteWorkflowStepMutation,
  DeleteWorkflowStepMutationVariables,
  DeleteWorkspaceCursorIntegrationMutation,
  DeleteWorkspaceCursorIntegrationMutationVariables,
  DeleteWorkspaceDiscordChannelIntegrationMutation,
  DeleteWorkspaceDiscordChannelIntegrationMutationVariables,
  DeleteWorkspaceDiscordIntegrationMutation,
  DeleteWorkspaceDiscordIntegrationMutationVariables,
  DeleteWorkspaceEmailDomainSettingsMutation,
  DeleteWorkspaceFileMutation,
  DeleteWorkspaceFileMutationVariables,
  DeleteWorkspaceInviteMutation,
  DeleteWorkspaceInviteMutationVariables,
  DeleteWorkspaceMsTeamsIntegrationMutation,
  DeleteWorkspaceMsTeamsIntegrationMutationVariables,
  DeleteWorkspaceSlackChannelIntegrationMutation,
  DeleteWorkspaceSlackChannelIntegrationMutationVariables,
  DeleteWorkspaceSlackIntegrationMutation,
  DeleteWorkspaceSlackIntegrationMutationVariables,
  DeleteWorkspaceSlackSidekickIntegrationMutation,
  DeletedCustomerActorFieldsFragment,
  DeletedThreadFieldsFragment,
  DeletedThreadsQuery,
  DeletedThreadsQueryVariables,
  DisableOAuthAppMutation,
  DisableOAuthAppMutationVariables,
  DiscordCustomerIdentityFieldsFragment,
  DiscordMessageEntryFieldsFragment,
  DiscordMessageFieldsFragment,
  DiscordThreadChannelDetailsFieldsFragment,
  DiscussionQuery,
  DiscussionQueryVariables,
  DiscussionResolvedNotificationDetailFieldsFragment,
  DiscussionsQuery,
  DiscussionsQueryVariables,
  DismissGeneratedReplyMutation,
  DismissGeneratedReplyMutationVariables,
  DismissSidekickQuestionMutation,
  DismissSidekickQuestionMutationVariables,
  DismissSuggestedLabelTypesMutation,
  DismissSuggestedLabelTypesMutationVariables,
  DuplicateBroadcastMutation,
  DuplicateBroadcastMutationVariables,
  EditQueuedAgentSessionMessageMutation,
  EditQueuedAgentSessionMessageMutationVariables,
  EmailBounceNotificationDetailFieldsFragment,
  EmailCustomerIdentityFieldsFragment,
  EmailEntryFieldsFragment,
  EmailFieldsFragment,
  EmailPreviewUrlFieldsFragment,
  EmailSignatureFieldsFragment,
  EmailSuppressionFieldsFragment,
  EmailSuppressionQuery,
  EmailSuppressionQueryVariables,
  EmbedTokenFieldsFragment,
  EnableOAuthAppMutation,
  EnableOAuthAppMutationVariables,
  EnabledAiToneRulesTextQuery,
  EscalateThreadMutation,
  EscalateThreadMutationVariables,
  EscalationPathFieldsFragment,
  EscalationPathQuery,
  EscalationPathQueryVariables,
  EscalationPathStepLabelTypeFieldsFragment,
  EscalationPathStepUserFieldsFragment,
  EscalationPathsQuery,
  EscalationPathsQueryVariables,
  ExportWorkflowTemplateMutation,
  ExportWorkflowTemplateMutationVariables,
  FavoritePageFieldsFragment,
  FirstResolutionTimeServiceLevelAgreementFieldsFragment,
  FirstResponseTimeServiceLevelAgreementFieldsFragment,
  ForkThreadMutation,
  ForkThreadMutationVariables,
  GenerateAiToneRulesFromDescriptionMutation,
  GenerateAiToneRulesFromDescriptionMutationVariables,
  GenerateHelpCenterArticleMutation,
  GenerateHelpCenterArticleMutationVariables,
  GeneratedRepliesQuery,
  GeneratedRepliesQueryVariables,
  GeneratedReplyFieldsFragment,
  GeneratedReplyStateQuery,
  GeneratedReplyStateQueryVariables,
  GenericThreadLinkFieldsFragment,
  GetMsTeamsMembersForChannelQuery,
  GetMsTeamsMembersForChannelQueryVariables,
  GithubUserAuthIntegrationFieldsFragment,
  GithubUserAuthIntegrationQuery,
  HeatmapMetricFieldsFragment,
  HeatmapMetricQuery,
  HeatmapMetricQueryVariables,
  HelpCenterAiConversationFieldsFragment,
  HelpCenterAiConversationMessageEntryFieldsFragment,
  HelpCenterAiConversationQuery,
  HelpCenterAiConversationQueryVariables,
  HelpCenterAiConversationsQuery,
  HelpCenterAiConversationsQueryVariables,
  HelpCenterArticleBySlugQuery,
  HelpCenterArticleBySlugQueryVariables,
  HelpCenterArticleDocumentFieldsFragment,
  HelpCenterArticleFieldsFragment,
  HelpCenterArticleGroupArticlesQuery,
  HelpCenterArticleGroupArticlesQueryVariables,
  HelpCenterArticleGroupBySlugQuery,
  HelpCenterArticleGroupBySlugQueryVariables,
  HelpCenterArticleGroupChildArticleGroupsQuery,
  HelpCenterArticleGroupChildArticleGroupsQueryVariables,
  HelpCenterArticleGroupFieldsFragment,
  HelpCenterArticleGroupQuery,
  HelpCenterArticleGroupQueryVariables,
  HelpCenterArticleGroupsQuery,
  HelpCenterArticleGroupsQueryVariables,
  HelpCenterArticleQuery,
  HelpCenterArticleQueryVariables,
  HelpCenterArticleSearchResultFieldsFragment,
  HelpCenterArticlesQuery,
  HelpCenterArticlesQueryVariables,
  HelpCenterAuthMechanismWorkosAuthkitFieldsFragment,
  HelpCenterAuthMechanismWorkosConnectFieldsFragment,
  HelpCenterFieldsFragment,
  HelpCenterIndexFieldsFragment,
  HelpCenterIndexQuery,
  HelpCenterIndexQueryVariables,
  HelpCenterQuery,
  HelpCenterQueryVariables,
  HelpCentersQuery,
  HelpCentersQueryVariables,
  ImportAccountFieldSchemasFromServiceMutation,
  ImportAccountFieldSchemasFromServiceMutationVariables,
  ImportAccountFieldSchemasMutation,
  ImportAccountFieldSchemasMutationVariables,
  ImportAccountsMutation,
  ImportAccountsMutationVariables,
  ImportBroadcastAudienceChannelsMutation,
  ImportBroadcastAudienceChannelsMutationVariables,
  ImportBroadcastAudienceChannelsResultFieldsFragment,
  ImportBroadcastRecipientUnsubscribesMutation,
  ImportBroadcastRecipientUnsubscribesMutationVariables,
  ImportBroadcastRecipientUnsubscribesResultFieldsFragment,
  ImportCustomersMutation,
  ImportCustomersMutationVariables,
  ImportJobDefinitionFieldsFragment,
  ImportJobDefinitionQuery,
  ImportJobDefinitionQueryVariables,
  ImportJobFieldsFragment,
  ImportJobsQuery,
  ImportJobsQueryVariables,
  ImportTenantFieldSchemasFromServiceMutation,
  ImportTenantFieldSchemasFromServiceMutationVariables,
  ImportTenantFieldSchemasMutation,
  ImportTenantFieldSchemasMutationVariables,
  ImportTenantsMutation,
  ImportTenantsMutationVariables,
  ImportThreadChannelDetailsFieldsFragment,
  ImportThreadDiscussionMutation,
  ImportThreadDiscussionMutationVariables,
  ImportThreadMessageResultFieldsFragment,
  ImportThreadMessagesMutation,
  ImportThreadMessagesMutationVariables,
  ImportThreadMutation,
  ImportThreadMutationVariables,
  ImporterAccountListsQuery,
  ImporterAccountListsQueryVariables,
  ImporterTenantListsQuery,
  ImporterTenantListsQueryVariables,
  IndexedDocumentFieldsFragment,
  IndexedDocumentSearchResultFieldsFragment,
  IndexedDocumentStatusFailedFieldsFragment,
  IndexedDocumentStatusIndexedFieldsFragment,
  IndexedDocumentStatusPendingFieldsFragment,
  IndexedDocumentsQuery,
  IndexedDocumentsQueryVariables,
  IndexingStatusFailedFieldsFragment,
  IndexingStatusIndexedFieldsFragment,
  IndexingStatusPendingFieldsFragment,
  IntegrationReauthRequiredNotificationDetailFieldsFragment,
  InternalNotificationFieldsFragment,
  InterpolationVariablesQuery,
  InviteUserToWorkspaceMutation,
  InviteUserToWorkspaceMutationVariables,
  IssueTrackerFieldFieldsFragment,
  IssueTrackerFieldsQuery,
  IssueTrackerFieldsQueryVariables,
  JiraIntegrationTokenFieldsFragment,
  JiraIssueThreadLinkFieldsFragment,
  JiraSiteIntegrationFieldsFragment,
  KnowledgeGapFeedbackDetailsFieldsFragment,
  KnowledgeGapFieldsFragment,
  KnowledgeGapNotificationDetailFieldsFragment,
  KnowledgeGapQuery,
  KnowledgeGapQueryVariables,
  KnowledgeGapsQuery,
  KnowledgeGapsQueryVariables,
  KnowledgeSourceCitationFieldsFragment,
  KnowledgeSourceCitationsByThreadQuery,
  KnowledgeSourceCitationsByThreadQueryVariables,
  KnowledgeSourceQuery,
  KnowledgeSourceQueryVariables,
  KnowledgeSourceSitemapFieldsFragment,
  KnowledgeSourceUrlFieldsFragment,
  KnowledgeSourcesQuery,
  KnowledgeSourcesQueryVariables,
  LabelFieldsFragment,
  LabelTypeByExternalIdQuery,
  LabelTypeByExternalIdQueryVariables,
  LabelTypeFieldsFragment,
  LabelTypeQuery,
  LabelTypeQueryVariables,
  LabelTypesQuery,
  LabelTypesQueryVariables,
  LinearAppIntegrationQuery,
  LinearIssueThreadLinkFieldsFragment,
  LinearIssueThreadLinkStateTransitionedEntryFieldsFragment,
  LockThreadMutation,
  LockThreadMutationVariables,
  MachineUserActorFieldsFragment,
  MachineUserApiKeysQuery,
  MachineUserApiKeysQueryVariables,
  MachineUserFieldsFragment,
  MachineUserQuery,
  MachineUserQueryVariables,
  MachineUsersQuery,
  MachineUsersQueryVariables,
  MarkCustomerAsSpamMutation,
  MarkCustomerAsSpamMutationVariables,
  MarkThreadAsDoneMutation,
  MarkThreadAsDoneMutationVariables,
  MarkThreadAsTodoMutation,
  MarkThreadAsTodoMutationVariables,
  MarkThreadDiscussionReadMutation,
  MarkThreadDiscussionReadMutationVariables,
  McpFeedbackDetailsFieldsFragment,
  MergedThreadMessageEntryFieldsFragment,
  MeteredFeatureEntitlementFieldsFragment,
  MintEmbedTokenMutation,
  MintEmbedTokenMutationVariables,
  MoveLabelTypeMutation,
  MoveLabelTypeMutationVariables,
  MoveWorkflowMutation,
  MoveWorkflowMutationVariables,
  MsTeamsChannelMembersFieldsFragment,
  MsTeamsMessageEntryFieldsFragment,
  MsTeamsMessageFieldsFragment,
  MsTeamsThreadChannelDetailsFieldsFragment,
  MyBillingRotaQuery,
  MyBillingSubscriptionQuery,
  MyEmailSignatureQuery,
  MyFavoritePagesQuery,
  MyFavoritePagesQueryVariables,
  MyInternalNotificationsQuery,
  MyInternalNotificationsQueryVariables,
  MyJiraIntegrationTokenQuery,
  MyLinearInstallationInfoQuery,
  MyLinearInstallationInfoQueryVariables,
  MyLinearIntegrationQuery,
  MyLinearIntegrationTokenQuery,
  MyMachineUserQuery,
  MyMsTeamsInstallationInfoQuery,
  MyMsTeamsInstallationInfoQueryVariables,
  MyMsTeamsIntegrationQuery,
  MyPermissionsQuery,
  MySlackInstallationInfoQuery,
  MySlackInstallationInfoQueryVariables,
  MySlackIntegrationQuery,
  MyUserAccountQuery,
  MyUserQuery,
  MyWorkspaceInvitesQuery,
  MyWorkspaceInvitesQueryVariables,
  MyWorkspaceQuery,
  MyWorkspacesQuery,
  MyWorkspacesQueryVariables,
  NextResponseTimeServiceLevelAgreementFieldsFragment,
  NoteEntryFieldsFragment,
  NoteFieldsFragment,
  NoteMentionNotificationDetailFieldsFragment,
  NumberSettingFieldsFragment,
  OAuthAppFieldsFragment,
  OauthAppQuery,
  OauthAppQueryVariables,
  OauthAppsQuery,
  OauthAppsQueryVariables,
  PerSeatRecurringPriceFieldsFragment,
  PermissionsQuery,
  PlainTaskThreadLinkFieldsFragment,
  PlainThreadThreadLinkFieldsFragment,
  PreviewBillingPlanChangeMutation,
  PreviewBillingPlanChangeMutationVariables,
  PublicEventRequestBodyQuery,
  PublicEventRequestBodyQueryVariables,
  PurchaseCreditsMutation,
  PurchaseCreditsMutationVariables,
  QueuedAgentSessionMessageFieldsFragment,
  RearrangeLabelTypesMutation,
  RearrangeLabelTypesMutationVariables,
  RefreshConnectedDiscordChannelsMutation,
  RefreshConnectedDiscordChannelsMutationVariables,
  RefreshSidekickMcpServerToolsMutation,
  RefreshSidekickMcpServerToolsMutationVariables,
  RefreshWorkspaceSlackChannelIntegrationMutation,
  RefreshWorkspaceSlackChannelIntegrationMutationVariables,
  RefreshWorkspaceSlackSidekickIntegrationMutation,
  RefreshWorkspaceSlackSidekickIntegrationMutationVariables,
  RegenerateWorkspaceHmacMutation,
  ReindexKnowledgeSourceMutation,
  ReindexKnowledgeSourceMutationVariables,
  RelatedThreadsQuery,
  RelatedThreadsQueryVariables,
  ReloadCustomerCardInstanceMutation,
  ReloadCustomerCardInstanceMutationVariables,
  RemoveAccountFieldSchemaMappingMutation,
  RemoveAccountFieldSchemaMappingMutationVariables,
  RemoveAdditionalAssigneesMutation,
  RemoveAdditionalAssigneesMutationVariables,
  RemoveCustomerFromAccountsMutation,
  RemoveCustomerFromAccountsMutationVariables,
  RemoveCustomerFromCustomerGroupsMutation,
  RemoveCustomerFromCustomerGroupsMutationVariables,
  RemoveCustomerFromTenantsMutation,
  RemoveCustomerFromTenantsMutationVariables,
  RemoveLabelsFromUserMutation,
  RemoveLabelsFromUserMutationVariables,
  RemoveLabelsMutation,
  RemoveLabelsMutationVariables,
  RemoveMembersFromTierMutation,
  RemoveMembersFromTierMutationVariables,
  RemoveTenantFieldSchemaMappingMutation,
  RemoveTenantFieldSchemaMappingMutationVariables,
  RemoveUserFromActiveBillingRotaMutation,
  RemoveUserFromActiveBillingRotaMutationVariables,
  RemoveWorkspaceAlternateSupportEmailAddressMutation,
  RemoveWorkspaceAlternateSupportEmailAddressMutationVariables,
  ReorderAutorespondersMutation,
  ReorderAutorespondersMutationVariables,
  ReorderCustomerCardConfigsMutation,
  ReorderCustomerCardConfigsMutationVariables,
  ReorderCustomerSurveysMutation,
  ReorderCustomerSurveysMutationVariables,
  ReorderThreadFieldSchemasMutation,
  ReorderThreadFieldSchemasMutationVariables,
  ReplyToEmailMutation,
  ReplyToEmailMutationVariables,
  ReplyToThreadMutation,
  ReplyToThreadMutationVariables,
  RequestDiscussionQuestionMutation,
  RequestDiscussionQuestionMutationVariables,
  RequestDiscussionToolCallApprovalMutation,
  RequestDiscussionToolCallApprovalMutationVariables,
  RequestGeneratedReplyMutation,
  RequestGeneratedReplyMutationVariables,
  ResolveAgentApprovalMutation,
  ResolveAgentApprovalMutationVariables,
  ResolveCustomerForMsTeamsChannelMutation,
  ResolveCustomerForMsTeamsChannelMutationVariables,
  ResolveCustomerForSlackChannelMutation,
  ResolveCustomerForSlackChannelMutationVariables,
  ResolveDiscussionApprovalMutation,
  ResolveDiscussionApprovalMutationVariables,
  ResubscribeBroadcastRecipientMutation,
  ResubscribeBroadcastRecipientMutationVariables,
  RoleChangeCostFieldsFragment,
  RoleFieldsFragment,
  RolesQuery,
  RolesQueryVariables,
  SavedThreadsViewFieldsFragment,
  SavedThreadsViewQuery,
  SavedThreadsViewQueryVariables,
  SavedThreadsViewsQuery,
  SavedThreadsViewsQueryVariables,
  ScheduleBroadcastMutation,
  ScheduleBroadcastMutationVariables,
  SearchAccountsQuery,
  SearchAccountsQueryVariables,
  SearchBroadcastsQuery,
  SearchBroadcastsQueryVariables,
  SearchCompaniesQuery,
  SearchCompaniesQueryVariables,
  SearchCustomersQuery,
  SearchCustomersQueryVariables,
  SearchKnowledgeSourcesQuery,
  SearchKnowledgeSourcesQueryVariables,
  SearchPlainHelpCenterQuery,
  SearchPlainHelpCenterQueryVariables,
  SearchSlackUsersQuery,
  SearchSlackUsersQueryVariables,
  SearchTenantsQuery,
  SearchTenantsQueryVariables,
  SearchThreadLinkCandidatesQuery,
  SearchThreadLinkCandidatesQueryVariables,
  SearchThreadSlackUsersQuery,
  SearchThreadSlackUsersQueryVariables,
  SearchThreadsQuery,
  SearchThreadsQueryVariables,
  SendBulkEmailMutation,
  SendBulkEmailMutationVariables,
  SendChatMutation,
  SendChatMutationVariables,
  SendCustomerChatMutation,
  SendCustomerChatMutationVariables,
  SendDiscordMessageMutation,
  SendDiscordMessageMutationVariables,
  SendDiscussionMessageMutation,
  SendDiscussionMessageMutationVariables,
  SendMsTeamsMessageMutation,
  SendMsTeamsMessageMutationVariables,
  SendNewEmailMutation,
  SendNewEmailMutationVariables,
  SendSlackMessageMutation,
  SendSlackMessageMutationVariables,
  SendTestBroadcastMutation,
  SendTestBroadcastMutationVariables,
  SendThreadDiscussionMessageMutation,
  SendThreadDiscussionMessageMutationVariables,
  ServiceAuthorizationFieldsFragment,
  ServiceAuthorizationQuery,
  ServiceAuthorizationQueryVariables,
  ServiceAuthorizationsQuery,
  ServiceAuthorizationsQueryVariables,
  ServiceLevelAgreementPoliciesQuery,
  ServiceLevelAgreementPoliciesQueryVariables,
  ServiceLevelAgreementPolicyFieldsFragment,
  ServiceLevelAgreementPolicyQuery,
  ServiceLevelAgreementPolicyQueryVariables,
  ServiceLevelAgreementStatusTransitionedEntryFieldsFragment,
  SetCustomerAccountsMutation,
  SetCustomerAccountsMutationVariables,
  SetCustomerTenantsMutation,
  SetCustomerTenantsMutationVariables,
  SetSlackAutoJoinRulesMutation,
  SetSlackAutoJoinRulesMutationVariables,
  SettingQuery,
  SettingQueryVariables,
  SetupAccountFieldSchemaMappingMutation,
  SetupAccountFieldSchemaMappingMutationVariables,
  SetupTenantFieldSchemaMappingMutation,
  SetupTenantFieldSchemaMappingMutationVariables,
  ShareThreadToUserInSlackMutation,
  ShareThreadToUserInSlackMutationVariables,
  SidekickAvailableToolFieldsFragment,
  SidekickAvailableToolsQuery,
  SidekickCreditBalanceFieldsFragment,
  SidekickCreditBalanceQuery,
  SidekickCreditUsageByDayQuery,
  SidekickCreditUsageByDayQueryVariables,
  SidekickCustomSkillFieldsFragment,
  SidekickCustomSkillQuery,
  SidekickCustomSkillQueryVariables,
  SidekickGithubAccessibleReposQuery,
  SidekickGithubAccessibleReposQueryVariables,
  SidekickGithubServiceConfigFieldsFragment,
  SidekickGithubServiceConfigQuery,
  SidekickGithubServiceConfigQueryVariables,
  SidekickMcpServerFieldsFragment,
  SidekickMcpServerQuery,
  SidekickMcpServerQueryVariables,
  SidekickMcpServersQuery,
  SidekickPosthogServiceConfigQuery,
  SidekickPosthogServiceConfigQueryVariables,
  SidekickServiceConfigQuery,
  SidekickServiceConfigQueryVariables,
  SidekickSettingsQuery,
  SidekickSkillsQuery,
  SidekickToolArgOptionsPageFieldsFragment,
  SidekickToolArgOptionsQuery,
  SidekickToolArgOptionsQueryVariables,
  SingleValueMetricQuery,
  SingleValueMetricQueryVariables,
  SlackAutoJoinRuleFieldsFragment,
  SlackAutoJoinRulesQuery,
  SlackAutoJoinRulesQueryVariables,
  SlackBroadcastRecipientUnsubscribeRecipientFieldsFragment,
  SlackCustomerIdentityFieldsFragment,
  SlackMessageEntryFieldsFragment,
  SlackReplyEntryFieldsFragment,
  SlackThreadChannelAssociationFieldsFragment,
  SlackThreadChannelDetailsFieldsFragment,
  SlackUserFieldsFragment,
  SlackUserGroupListFieldsFragment,
  SlackUserGroupsQuery,
  SlackUserGroupsQueryVariables,
  SlackUserQuery,
  SlackUserQueryVariables,
  SnippetFieldsFragment,
  SnippetQuery,
  SnippetQueryVariables,
  SnippetsQuery,
  SnippetsQueryVariables,
  SnoozeThreadMutation,
  SnoozeThreadMutationVariables,
  StartServiceAuthorizationMutation,
  StartServiceAuthorizationMutationVariables,
  StopAgentSessionTurnMutation,
  StopAgentSessionTurnMutationVariables,
  StopDiscussionTurnMutation,
  StopDiscussionTurnMutationVariables,
  StringArraySettingFieldsFragment,
  StringSettingFieldsFragment,
  SubscriptionEventTypesQuery,
  SuggestedLabelTypeFieldsFragment,
  SuggestedLabelTypesQuery,
  SuggestedSlackTeammatesQuery,
  SuggestedSlackTeammatesQueryVariables,
  SyncBusinessHoursSlotsMutation,
  SyncBusinessHoursSlotsMutationVariables,
  SyncUserWorkingHoursMutation,
  SyncUserWorkingHoursMutationVariables,
  SystemActorFieldsFragment,
  SystemFieldsFragment,
  SystemSidekickSkillFieldsFragment,
  TaskByRefQuery,
  TaskByRefQueryVariables,
  TaskFieldsFragment,
  TaskQuery,
  TaskQueryVariables,
  TasksQuery,
  TasksQueryVariables,
  TeamSettingsFieldsFragment,
  TeamSettingsQuery,
  TeamSettingsQueryVariables,
  TenantFieldBooleanValueFieldsFragment,
  TenantFieldDateTimeValueFieldsFragment,
  TenantFieldFieldsFragment,
  TenantFieldNumberValueFieldsFragment,
  TenantFieldSchemaFieldsFragment,
  TenantFieldSchemasQuery,
  TenantFieldSchemasQueryVariables,
  TenantFieldStringArrayValueFieldsFragment,
  TenantFieldStringValueFieldsFragment,
  TenantFieldTenantReferenceValueFieldsFragment,
  TenantFieldUserReferenceValueFieldsFragment,
  TenantFieldsFragment,
  TenantQuery,
  TenantQueryVariables,
  TenantTierMembershipFieldsFragment,
  TenantsQuery,
  TenantsQueryVariables,
  TestChannelQuery,
  TestChannelQueryVariables,
  TestThreadsQuery,
  ThreadAssignmentNotificationDetailFieldsFragment,
  ThreadByExternalIdQuery,
  ThreadByExternalIdQueryVariables,
  ThreadByMsTeamsMessageQuery,
  ThreadByMsTeamsMessageQueryVariables,
  ThreadByRefQuery,
  ThreadByRefQueryVariables,
  ThreadBySlackMessageQuery,
  ThreadBySlackMessageQueryVariables,
  ThreadBySlackPermalinkQuery,
  ThreadBySlackPermalinkQueryVariables,
  ThreadCatchupFeedbackDetailsFieldsFragment,
  ThreadClusterFieldsFragment,
  ThreadClusterQuery,
  ThreadClusterQueryVariables,
  ThreadClustersFeedbackDetailsFieldsFragment,
  ThreadClustersPaginatedQuery,
  ThreadClustersPaginatedQueryVariables,
  ThreadClustersQuery,
  ThreadClustersQueryVariables,
  ThreadDiscussionAgentSessionChannelDetailsFieldsFragment,
  ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment,
  ThreadDiscussionConnectRequestEntryPayloadFieldsFragment,
  ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsFieldsFragment,
  ThreadDiscussionEmailChannelDetailsFieldsFragment,
  ThreadDiscussionEntryFieldsFragment,
  ThreadDiscussionFieldsFragment,
  ThreadDiscussionMessageEntryFieldsFragment,
  ThreadDiscussionMessageEntryPayloadFieldsFragment,
  ThreadDiscussionMessageFieldsFragment,
  ThreadDiscussionMessagesQuery,
  ThreadDiscussionMessagesQueryVariables,
  ThreadDiscussionQuery,
  ThreadDiscussionQueryVariables,
  ThreadDiscussionQuestionEntryPayloadFieldsFragment,
  ThreadDiscussionResolvedEntryFieldsFragment,
  ThreadDiscussionSlackChannelDetailsFieldsFragment,
  ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment,
  ThreadDiscussionToolCallEntryPayloadFieldsFragment,
  ThreadEventEntryFieldsFragment,
  ThreadEventFieldsFragment,
  ThreadFieldFieldsFragment,
  ThreadFieldSchemaFieldsFragment,
  ThreadFieldSchemaQuery,
  ThreadFieldSchemaQueryVariables,
  ThreadFieldSchemasQuery,
  ThreadFieldSchemasQueryVariables,
  ThreadFieldsFragment,
  ThreadHeatmapMetricFieldsFragment,
  ThreadHeatmapMetricQuery,
  ThreadHeatmapMetricQueryVariables,
  ThreadLinkCandidateFieldsFragment,
  ThreadLinkGroupFieldsFragment,
  ThreadLinkGroupsQuery,
  ThreadLinkGroupsQueryVariables,
  ThreadLinkTargetCreatedEntryFieldsFragment,
  ThreadLinkTargetDeletedEntryFieldsFragment,
  ThreadMetricCapabilitiesQuery,
  ThreadMetricCapabilityFieldsFragment,
  ThreadNotificationDetailFieldsFragment,
  ThreadPriorityChangedEntryFieldsFragment,
  ThreadQuery,
  ThreadQueryVariables,
  ThreadServiceLevelAgreementPolicyChangedEntryFieldsFragment,
  ThreadSingleValueMetricFieldsFragment,
  ThreadSingleValueMetricQuery,
  ThreadSingleValueMetricQueryVariables,
  ThreadSlackUserQuery,
  ThreadSlackUserQueryVariables,
  ThreadStatusDetailCreatedFieldsFragment,
  ThreadStatusDetailDoneAutomaticallySetFieldsFragment,
  ThreadStatusDetailDoneManuallySetFieldsFragment,
  ThreadStatusDetailIgnoredFieldsFragment,
  ThreadStatusDetailInProgressFieldsFragment,
  ThreadStatusDetailLinearUpdatedFieldsFragment,
  ThreadStatusDetailNewReplyFieldsFragment,
  ThreadStatusDetailRepliedFieldsFragment,
  ThreadStatusDetailSnoozedFieldsFragment,
  ThreadStatusDetailThreadDiscussionResolvedFieldsFragment,
  ThreadStatusDetailThreadLinkUpdatedFieldsFragment,
  ThreadStatusDetailUnsnoozedFieldsFragment,
  ThreadStatusDetailWaitingForCustomerFieldsFragment,
  ThreadStatusDetailWaitingForDurationFieldsFragment,
  ThreadStatusDetailWaitingIndefinitelyFieldsFragment,
  ThreadStatusTransitionedEntryFieldsFragment,
  ThreadTimeSeriesMetricFieldsFragment,
  ThreadTimeSeriesMetricQuery,
  ThreadTimeSeriesMetricQueryVariables,
  ThreadTimelineEntriesQuery,
  ThreadTimelineEntriesQueryVariables,
  ThreadTimelineEntryQuery,
  ThreadTimelineEntryQueryVariables,
  ThreadWithDistanceFieldsFragment,
  ThreadsByExternalIdQuery,
  ThreadsByExternalIdQueryVariables,
  ThreadsQuery,
  ThreadsQueryVariables,
  TierFieldsFragment,
  TierQuery,
  TierQueryVariables,
  TieredRecurringPriceFieldsFragment,
  TiersQuery,
  TiersQueryVariables,
  TimeSeriesMetricFieldsFragment,
  TimeSeriesMetricQuery,
  TimeSeriesMetricQueryVariables,
  TimelineEntriesQuery,
  TimelineEntriesQueryVariables,
  TimelineEntryFieldsFragment,
  TimelineEntryQuery,
  TimelineEntryQueryVariables,
  ToggleFeatureEntitlementFieldsFragment,
  ToggleSlackMessageReactionMutation,
  ToggleSlackMessageReactionMutationVariables,
  ToneRuleFeedbackDetailsFieldsFragment,
  TotalResolutionTimeServiceLevelAgreementFieldsFragment,
  TriggerWorkflowMutation,
  TriggerWorkflowMutationVariables,
  UnarchiveLabelTypeMutation,
  UnarchiveLabelTypeMutationVariables,
  UnarchiveServiceLevelAgreementPolicyMutation,
  UnarchiveServiceLevelAgreementPolicyMutationVariables,
  UnassignThreadMutation,
  UnassignThreadMutationVariables,
  UnmarkCustomerAsSpamMutation,
  UnmarkCustomerAsSpamMutationVariables,
  UnsubscribeBroadcastRecipientMutation,
  UnsubscribeBroadcastRecipientMutationVariables,
  UpdateAccountTierMutation,
  UpdateAccountTierMutationVariables,
  UpdateActiveBillingRotaMutation,
  UpdateActiveBillingRotaMutationVariables,
  UpdateAgentSandboxToolPolicyMutation,
  UpdateAgentSandboxToolPolicyMutationVariables,
  UpdateAiToneRulesMutation,
  UpdateAiToneRulesMutationVariables,
  UpdateAllMyInternalNotificationsMutation,
  UpdateAllMyInternalNotificationsMutationVariables,
  UpdateApiKeyMutation,
  UpdateApiKeyMutationVariables,
  UpdateAutoresponderMutation,
  UpdateAutoresponderMutationVariables,
  UpdateBroadcastAudienceMutation,
  UpdateBroadcastAudienceMutationVariables,
  UpdateBroadcastMutation,
  UpdateBroadcastMutationVariables,
  UpdateBusinessHoursOverrideMutation,
  UpdateBusinessHoursOverrideMutationVariables,
  UpdateBusinessHoursScheduleMutation,
  UpdateBusinessHoursScheduleMutationVariables,
  UpdateChatAppMutation,
  UpdateChatAppMutationVariables,
  UpdateCompanyTierMutation,
  UpdateCompanyTierMutationVariables,
  UpdateConnectedDiscordChannelMutation,
  UpdateConnectedDiscordChannelMutationVariables,
  UpdateConnectedSlackChannelMutation,
  UpdateConnectedSlackChannelMutationVariables,
  UpdateCustomRoleMutation,
  UpdateCustomRoleMutationVariables,
  UpdateCustomerCardConfigMutation,
  UpdateCustomerCardConfigMutationVariables,
  UpdateCustomerCompanyMutation,
  UpdateCustomerCompanyMutationVariables,
  UpdateCustomerGroupMutation,
  UpdateCustomerGroupMutationVariables,
  UpdateCustomerSurveyMutation,
  UpdateCustomerSurveyMutationVariables,
  UpdateDashboardMutation,
  UpdateDashboardMutationVariables,
  UpdateDiscussionAgentStatusMutation,
  UpdateDiscussionAgentStatusMutationVariables,
  UpdateEscalationPathMutation,
  UpdateEscalationPathMutationVariables,
  UpdateGeneratedReplyMutation,
  UpdateGeneratedReplyMutationVariables,
  UpdateHelpCenterArticleGroupMutation,
  UpdateHelpCenterArticleGroupMutationVariables,
  UpdateHelpCenterCustomDomainNameMutation,
  UpdateHelpCenterCustomDomainNameMutationVariables,
  UpdateHelpCenterIndexMutation,
  UpdateHelpCenterIndexMutationVariables,
  UpdateHelpCenterMutation,
  UpdateHelpCenterMutationVariables,
  UpdateImportJobDefinitionMutation,
  UpdateImportJobDefinitionMutationVariables,
  UpdateInternalNotificationsMutation,
  UpdateInternalNotificationsMutationVariables,
  UpdateLabelTypeMutation,
  UpdateLabelTypeMutationVariables,
  UpdateMachineUserMutation,
  UpdateMachineUserMutationVariables,
  UpdateMyUserMutation,
  UpdateMyUserMutationVariables,
  UpdateNoteMutation,
  UpdateNoteMutationVariables,
  UpdateOAuthAppMutation,
  UpdateOAuthAppMutationVariables,
  UpdateRolePriorityOrderMutation,
  UpdateRolePriorityOrderMutationVariables,
  UpdateSavedThreadsViewMutation,
  UpdateSavedThreadsViewMutationVariables,
  UpdateServiceLevelAgreementMutation,
  UpdateServiceLevelAgreementMutationVariables,
  UpdateServiceLevelAgreementPolicyMutation,
  UpdateServiceLevelAgreementPolicyMutationVariables,
  UpdateSettingMutation,
  UpdateSettingMutationVariables,
  UpdateSidekickCustomSkillMutation,
  UpdateSidekickCustomSkillMutationVariables,
  UpdateSidekickGithubConfigMutation,
  UpdateSidekickGithubConfigMutationVariables,
  UpdateSidekickMcpServerMutation,
  UpdateSidekickMcpServerMutationVariables,
  UpdateSidekickPosthogConfigMutation,
  UpdateSidekickPosthogConfigMutationVariables,
  UpdateSidekickServiceConfigMutation,
  UpdateSidekickServiceConfigMutationVariables,
  UpdateSidekickSettingsMutation,
  UpdateSidekickSettingsMutationVariables,
  UpdateSidekickSlackConfigMutation,
  UpdateSidekickSlackConfigMutationVariables,
  UpdateSnippetMutation,
  UpdateSnippetMutationVariables,
  UpdateTaskMutation,
  UpdateTaskMutationVariables,
  UpdateTenantTierMutation,
  UpdateTenantTierMutationVariables,
  UpdateThreadAccountMutation,
  UpdateThreadAccountMutationVariables,
  UpdateThreadAgentStatusMutation,
  UpdateThreadAgentStatusMutationVariables,
  UpdateThreadChannelAssociationAccountMembershipPolicyMutation,
  UpdateThreadChannelAssociationAccountMembershipPolicyMutationVariables,
  UpdateThreadChannelAssociationTenantMembershipPolicyMutation,
  UpdateThreadChannelAssociationTenantMembershipPolicyMutationVariables,
  UpdateThreadEscalationPathMutation,
  UpdateThreadEscalationPathMutationVariables,
  UpdateThreadExternalIdMutation,
  UpdateThreadExternalIdMutationVariables,
  UpdateThreadFieldSchemaMutation,
  UpdateThreadFieldSchemaMutationVariables,
  UpdateThreadServiceLevelAgreementPolicyMutation,
  UpdateThreadServiceLevelAgreementPolicyMutationVariables,
  UpdateThreadSuggestedActionStatusMutation,
  UpdateThreadSuggestedActionStatusMutationVariables,
  UpdateThreadTenantMutation,
  UpdateThreadTenantMutationVariables,
  UpdateThreadTierMutation,
  UpdateThreadTierMutationVariables,
  UpdateThreadTitleMutation,
  UpdateThreadTitleMutationVariables,
  UpdateTierMutation,
  UpdateTierMutationVariables,
  UpdateUserDefaultSavedThreadsViewMutation,
  UpdateUserDefaultSavedThreadsViewMutationVariables,
  UpdateWebhookTargetMutation,
  UpdateWebhookTargetMutationVariables,
  UpdateWorkflowMutation,
  UpdateWorkflowMutationVariables,
  UpdateWorkflowStepMutation,
  UpdateWorkflowStepMutationVariables,
  UpdateWorkspaceEmailSettingsMutation,
  UpdateWorkspaceEmailSettingsMutationVariables,
  UpdateWorkspaceMutation,
  UpdateWorkspaceMutationVariables,
  UpsertAccountFieldMutation,
  UpsertAccountFieldMutationVariables,
  UpsertAccountFieldSchemaMutation,
  UpsertAccountFieldSchemaMutationVariables,
  UpsertAccountMutation,
  UpsertAccountMutationVariables,
  UpsertBusinessHoursMutation,
  UpsertBusinessHoursMutationVariables,
  UpsertCompanyMutation,
  UpsertCompanyMutationVariables,
  UpsertCustomerGroupMutation,
  UpsertCustomerGroupMutationVariables,
  UpsertCustomerMutation,
  UpsertCustomerMutationVariables,
  UpsertDiscussionToolCallMutation,
  UpsertDiscussionToolCallMutationVariables,
  UpsertHelpCenterArticleMutation,
  UpsertHelpCenterArticleMutationVariables,
  UpsertMyEmailSignatureMutation,
  UpsertMyEmailSignatureMutationVariables,
  UpsertRoleScopesMutation,
  UpsertRoleScopesMutationVariables,
  UpsertTeamSettingsMutation,
  UpsertTeamSettingsMutationVariables,
  UpsertTenantFieldMutation,
  UpsertTenantFieldMutationVariables,
  UpsertTenantFieldSchemaMutation,
  UpsertTenantFieldSchemaMutationVariables,
  UpsertTenantMutation,
  UpsertTenantMutationVariables,
  UpsertThreadFieldMutation,
  UpsertThreadFieldMutationVariables,
  UserActorFieldsFragment,
  UserAuthDiscordChannelInstallationInfoQuery,
  UserAuthDiscordChannelInstallationInfoQueryVariables,
  UserAuthDiscordChannelIntegrationFieldsFragment,
  UserAuthDiscordChannelIntegrationQuery,
  UserAuthDiscordChannelIntegrationQueryVariables,
  UserAuthDiscordChannelIntegrationsQuery,
  UserAuthDiscordChannelIntegrationsQueryVariables,
  UserAuthSlackInstallationInfoQuery,
  UserAuthSlackInstallationInfoQueryVariables,
  UserAuthSlackIntegrationByThreadIdQuery,
  UserAuthSlackIntegrationByThreadIdQueryVariables,
  UserAuthSlackIntegrationFieldsFragment,
  UserAuthSlackIntegrationQuery,
  UserAuthSlackIntegrationQueryVariables,
  UserByEmailQuery,
  UserByEmailQueryVariables,
  UserFieldsFragment,
  UserLinearIntegrationFieldsFragment,
  UserMsTeamsIntegrationFieldsFragment,
  UserQuery,
  UserQueryVariables,
  UserSlackChannelMembershipsQuery,
  UserSlackChannelMembershipsQueryVariables,
  UserSlackIntegrationFieldsFragment,
  UserWorkingHoursFieldsFragment,
  UsersQuery,
  UsersQueryVariables,
  VerifyHelpCenterCustomDomainNameMutation,
  VerifyHelpCenterCustomDomainNameMutationVariables,
  VerifyWorkspaceEmailDnsSettingsMutation,
  VerifyWorkspaceEmailDnsSettingsMutationVariables,
  VerifyWorkspaceEmailForwardingSettingsMutation,
  VerifyWorkspaceEmailForwardingSettingsMutationVariables,
  WebhookDeliveryAttemptErrorResultFieldsFragment,
  WebhookDeliveryAttemptFailedResultFieldsFragment,
  WebhookDeliveryAttemptFieldsFragment,
  WebhookDeliveryAttemptRejectedResultFieldsFragment,
  WebhookDeliveryAttemptSchemaValidationFailedResultFieldsFragment,
  WebhookDeliveryAttemptSuccessfulResultFieldsFragment,
  WebhookDeliveryAttemptsQuery,
  WebhookDeliveryAttemptsQueryVariables,
  WebhookTargetFieldsFragment,
  WebhookTargetNotificationDetailFieldsFragment,
  WebhookTargetQuery,
  WebhookTargetQueryVariables,
  WebhookTargetsQuery,
  WebhookTargetsQueryVariables,
  WebhookVersionsQuery,
  WebhookVersionsQueryVariables,
  WorkOsConfigurationQuery,
  WorkflowBuilderGuideQuery,
  WorkflowCapabilitiesQuery,
  WorkflowCapabilitiesQueryVariables,
  WorkflowExecutionFieldsFragment,
  WorkflowExecutionQuery,
  WorkflowExecutionQueryVariables,
  WorkflowExecutionsByEntityQuery,
  WorkflowExecutionsByEntityQueryVariables,
  WorkflowExecutionsForWorkspaceQuery,
  WorkflowExecutionsForWorkspaceQueryVariables,
  WorkflowExecutionsQuery,
  WorkflowExecutionsQueryVariables,
  WorkflowFieldsFragment,
  WorkflowQuery,
  WorkflowQueryVariables,
  WorkflowShareLinkFieldsFragment,
  WorkflowShareLinkQuery,
  WorkflowShareLinkQueryVariables,
  WorkflowStepFieldsFragment,
  WorkflowTemplateFieldsFragment,
  WorkflowTemplateGalleryItemFieldsFragment,
  WorkflowTemplateGalleryQuery,
  WorkflowTemplateQuery,
  WorkflowTemplateQueryVariables,
  WorkflowsQuery,
  WorkflowsQueryVariables,
  WorkspaceChatSettingsQuery,
  WorkspaceCursorIntegrationFieldsFragment,
  WorkspaceCursorIntegrationQuery,
  WorkspaceDiscordChannelInstallationInfoQuery,
  WorkspaceDiscordChannelInstallationInfoQueryVariables,
  WorkspaceDiscordChannelIntegrationFieldsFragment,
  WorkspaceDiscordChannelIntegrationQuery,
  WorkspaceDiscordChannelIntegrationQueryVariables,
  WorkspaceDiscordChannelIntegrationsQuery,
  WorkspaceDiscordChannelIntegrationsQueryVariables,
  WorkspaceDiscordIntegrationFieldsFragment,
  WorkspaceDiscordIntegrationQuery,
  WorkspaceDiscordIntegrationQueryVariables,
  WorkspaceDiscordIntegrationsQuery,
  WorkspaceDiscordIntegrationsQueryVariables,
  WorkspaceEmailDomainSettingsFieldsFragment,
  WorkspaceEmailSettingsFieldsFragment,
  WorkspaceEmailSettingsQuery,
  WorkspaceFieldsFragment,
  WorkspaceFileDownloadUrlFieldsFragment,
  WorkspaceFileUploadUrlFieldsFragment,
  WorkspaceHmacFieldsFragment,
  WorkspaceHmacQuery,
  WorkspaceInviteFieldsFragment,
  WorkspaceInvitesQuery,
  WorkspaceInvitesQueryVariables,
  WorkspaceLinearInstallationInfoQuery,
  WorkspaceLinearInstallationInfoQueryVariables,
  WorkspaceLinearIntegrationFieldsFragment,
  WorkspaceMsTeamsInstallationInfoQuery,
  WorkspaceMsTeamsInstallationInfoQueryVariables,
  WorkspaceMsTeamsIntegrationFieldsFragment,
  WorkspaceMsTeamsIntegrationQuery,
  WorkspaceQuery,
  WorkspaceQueryVariables,
  WorkspaceSetupFieldsFragment,
  WorkspaceSetupQuery,
  WorkspaceSlackChannelInstallationInfoQuery,
  WorkspaceSlackChannelInstallationInfoQueryVariables,
  WorkspaceSlackChannelIntegrationFieldsFragment,
  WorkspaceSlackChannelIntegrationQuery,
  WorkspaceSlackChannelIntegrationQueryVariables,
  WorkspaceSlackChannelIntegrationsQuery,
  WorkspaceSlackChannelIntegrationsQueryVariables,
  WorkspaceSlackInstallationInfoQuery,
  WorkspaceSlackInstallationInfoQueryVariables,
  WorkspaceSlackIntegrationFieldsFragment,
  WorkspaceSlackIntegrationQuery,
  WorkspaceSlackIntegrationQueryVariables,
  WorkspaceSlackIntegrationsQuery,
  WorkspaceSlackIntegrationsQueryVariables,
  WorkspaceSlackSidekickInstallationInfoQuery,
  WorkspaceSlackSidekickInstallationInfoQueryVariables,
  WorkspaceSlackSidekickIntegrationFieldsFragment,
  WorkspaceSlackSidekickIntegrationQuery,
} from "./_generated_documents.js";

export class AccountModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldsFragment;
  public readonly __typename = "Account" as const;

  public readonly alternateDomains: AccountFieldsFragment["alternateDomains"];
  public readonly createdAt: AccountFieldsFragment["createdAt"];
  public readonly externalId: AccountFieldsFragment["externalId"];
  public readonly id: AccountFieldsFragment["id"];
  public readonly isDomainAutoJoinEnabled: AccountFieldsFragment["isDomainAutoJoinEnabled"];
  public readonly logoUrl: AccountFieldsFragment["logoUrl"];
  public readonly name: AccountFieldsFragment["name"];
  public readonly primaryDomain: AccountFieldsFragment["primaryDomain"];
  public readonly source: AccountFieldsFragment["source"];
  public readonly updatedAt: AccountFieldsFragment["updatedAt"];
  public readonly url: AccountFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly threadChannelAssociations: (SlackThreadChannelAssociationModel)[];
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: AccountFieldsFragment) {
    this._client = client;
    this._data = data;
    this.alternateDomains = data.alternateDomains;
    this.createdAt = data.createdAt;
    this.externalId = data.externalId;
    this.id = data.id;
    this.isDomainAutoJoinEnabled = data.isDomainAutoJoinEnabled;
    this.logoUrl = data.logoUrl;
    this.name = data.name;
    this.primaryDomain = data.primaryDomain;
    this.source = data.source;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.threadChannelAssociations = ((data.threadChannelAssociations as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "SlackThreadChannelAssociation": return new SlackThreadChannelAssociationModel(client, item as any);
      default: return item as any;
    }
  })());
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get tier(): Promise<TierModel | undefined> {
    const id = this._data.tier?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TierQuery, TierQueryVariables>(
      TierDocument,
      { tierId: id } as TierQueryVariables
    ).then(r => r.tier ? new TierModel(this._client, r.tier) : undefined);
  }
}

export class AccountFieldModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldFieldsFragment;
  public readonly __typename = "AccountField" as const;

  public readonly createdAt: AccountFieldFieldsFragment["createdAt"];
  public readonly externalFieldId: AccountFieldFieldsFragment["externalFieldId"];
  public readonly id: AccountFieldFieldsFragment["id"];
  public readonly source: AccountFieldFieldsFragment["source"];
  public readonly updatedAt: AccountFieldFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly value: AccountFieldAccountReferenceValueModel | AccountFieldBooleanValueModel | AccountFieldDateTimeValueModel | AccountFieldNumberValueModel | AccountFieldStringArrayValueModel | AccountFieldStringValueModel | AccountFieldUserReferenceValueModel;

  constructor(client: PlainGraphQLClient, data: AccountFieldFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.externalFieldId = data.externalFieldId;
    this.id = data.id;
    this.source = data.source;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
    this.value = (() => {
    switch ((data.value as any).__typename) {
      case "AccountFieldAccountReferenceValue": return new AccountFieldAccountReferenceValueModel(client, data.value as any);
      case "AccountFieldBooleanValue": return new AccountFieldBooleanValueModel(client, data.value as any);
      case "AccountFieldDateTimeValue": return new AccountFieldDateTimeValueModel(client, data.value as any);
      case "AccountFieldNumberValue": return new AccountFieldNumberValueModel(client, data.value as any);
      case "AccountFieldStringArrayValue": return new AccountFieldStringArrayValueModel(client, data.value as any);
      case "AccountFieldStringValue": return new AccountFieldStringValueModel(client, data.value as any);
      case "AccountFieldUserReferenceValue": return new AccountFieldUserReferenceValueModel(client, data.value as any);
      default: return data.value as any;
    }
  })();
  }
}

export class AccountFieldAccountReferenceValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldAccountReferenceValueFieldsFragment;
  public readonly __typename = "AccountFieldAccountReferenceValue" as const;

  public readonly accountReferenceValues: AccountFieldAccountReferenceValueFieldsFragment["accountReferenceValues"];

  constructor(client: PlainGraphQLClient, data: AccountFieldAccountReferenceValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.accountReferenceValues = data.accountReferenceValues;
  }
}

export class AccountFieldBooleanValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldBooleanValueFieldsFragment;
  public readonly __typename = "AccountFieldBooleanValue" as const;

  public readonly booleanValue: AccountFieldBooleanValueFieldsFragment["booleanValue"];

  constructor(client: PlainGraphQLClient, data: AccountFieldBooleanValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.booleanValue = data.booleanValue;
  }
}

export class AccountFieldDateTimeValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldDateTimeValueFieldsFragment;
  public readonly __typename = "AccountFieldDateTimeValue" as const;

  public readonly dateValue: AccountFieldDateTimeValueFieldsFragment["dateValue"];

  constructor(client: PlainGraphQLClient, data: AccountFieldDateTimeValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.dateValue = data.dateValue;
  }
}

export class AccountFieldNumberValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldNumberValueFieldsFragment;
  public readonly __typename = "AccountFieldNumberValue" as const;

  public readonly numberValue: AccountFieldNumberValueFieldsFragment["numberValue"];

  constructor(client: PlainGraphQLClient, data: AccountFieldNumberValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.numberValue = data.numberValue;
  }
}

export class AccountFieldSchemaModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldSchemaFieldsFragment;
  public readonly __typename = "AccountFieldSchema" as const;

  public readonly createdAt: AccountFieldSchemaFieldsFragment["createdAt"];
  public readonly externalFieldId: AccountFieldSchemaFieldsFragment["externalFieldId"];
  public readonly id: AccountFieldSchemaFieldsFragment["id"];
  public readonly isVisible: AccountFieldSchemaFieldsFragment["isVisible"];
  public readonly label: AccountFieldSchemaFieldsFragment["label"];
  public readonly mapsTo: AccountFieldSchemaFieldsFragment["mapsTo"];
  public readonly options: AccountFieldSchemaFieldsFragment["options"];
  public readonly order: AccountFieldSchemaFieldsFragment["order"];
  public readonly source: AccountFieldSchemaFieldsFragment["source"];
  public readonly type: AccountFieldSchemaFieldsFragment["type"];
  public readonly updatedAt: AccountFieldSchemaFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: AccountFieldSchemaFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.externalFieldId = data.externalFieldId;
    this.id = data.id;
    this.isVisible = data.isVisible;
    this.label = data.label;
    this.mapsTo = data.mapsTo;
    this.options = data.options;
    this.order = data.order;
    this.source = data.source;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class AccountFieldStringArrayValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldStringArrayValueFieldsFragment;
  public readonly __typename = "AccountFieldStringArrayValue" as const;

  public readonly arrayValue: AccountFieldStringArrayValueFieldsFragment["arrayValue"];

  constructor(client: PlainGraphQLClient, data: AccountFieldStringArrayValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.arrayValue = data.arrayValue;
  }
}

export class AccountFieldStringValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldStringValueFieldsFragment;
  public readonly __typename = "AccountFieldStringValue" as const;

  public readonly stringValue: AccountFieldStringValueFieldsFragment["stringValue"];

  constructor(client: PlainGraphQLClient, data: AccountFieldStringValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.stringValue = data.stringValue;
  }
}

export class AccountFieldUserReferenceValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountFieldUserReferenceValueFieldsFragment;
  public readonly __typename = "AccountFieldUserReferenceValue" as const;

  public readonly userReferenceValues: AccountFieldUserReferenceValueFieldsFragment["userReferenceValues"];

  constructor(client: PlainGraphQLClient, data: AccountFieldUserReferenceValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.userReferenceValues = data.userReferenceValues;
  }
}

export class AccountTierMembershipModel {
  protected _client: PlainGraphQLClient;
  protected _data: AccountTierMembershipFieldsFragment;
  public readonly __typename = "AccountTierMembership" as const;

  public readonly accountId: AccountTierMembershipFieldsFragment["accountId"];
  public readonly createdAt: AccountTierMembershipFieldsFragment["createdAt"];
  public readonly id: AccountTierMembershipFieldsFragment["id"];
  public readonly tierId: AccountTierMembershipFieldsFragment["tierId"];
  public readonly updatedAt: AccountTierMembershipFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: AccountTierMembershipFieldsFragment) {
    this._client = client;
    this._data = data;
    this.accountId = data.accountId;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.tierId = data.tierId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class AgentStatusDetailHandedOffModel {
  protected _client: PlainGraphQLClient;
  protected _data: AgentStatusDetailHandedOffFieldsFragment;
  public readonly __typename = "AgentStatusDetailHandedOff" as const;

  public readonly reason: AgentStatusDetailHandedOffFieldsFragment["reason"];
  public readonly type: AgentStatusDetailHandedOffFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: AgentStatusDetailHandedOffFieldsFragment) {
    this._client = client;
    this._data = data;
    this.reason = data.reason;
    this.type = data.type;
  }
}

export class AgentStatusDetailHandledModel {
  protected _client: PlainGraphQLClient;
  protected _data: AgentStatusDetailHandledFieldsFragment;
  public readonly __typename = "AgentStatusDetailHandled" as const;

  public readonly type: AgentStatusDetailHandledFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: AgentStatusDetailHandledFieldsFragment) {
    this._client = client;
    this._data = data;
    this.type = data.type;
  }
}

export class AgentStatusDetailInProgressModel {
  protected _client: PlainGraphQLClient;
  protected _data: AgentStatusDetailInProgressFieldsFragment;
  public readonly __typename = "AgentStatusDetailInProgress" as const;

  public readonly type: AgentStatusDetailInProgressFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: AgentStatusDetailInProgressFieldsFragment) {
    this._client = client;
    this._data = data;
    this.type = data.type;
  }
}

export class AiAgentFeedbackDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: AiAgentFeedbackDetailsFieldsFragment;
  public readonly __typename = "AiAgentFeedbackDetails" as const;

  public readonly comment: AiAgentFeedbackDetailsFieldsFragment["comment"];
  public readonly reason: AiAgentFeedbackDetailsFieldsFragment["reason"];
  public readonly sentiment: AiAgentFeedbackDetailsFieldsFragment["sentiment"];
  public readonly threadId: AiAgentFeedbackDetailsFieldsFragment["threadId"];
  public readonly timelineEntryId: AiAgentFeedbackDetailsFieldsFragment["timelineEntryId"];

  constructor(client: PlainGraphQLClient, data: AiAgentFeedbackDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.comment = data.comment;
    this.reason = data.reason;
    this.sentiment = data.sentiment;
    this.threadId = data.threadId;
    this.timelineEntryId = data.timelineEntryId;
  }
}

export class AiFeedbackModel {
  protected _client: PlainGraphQLClient;
  protected _data: AiFeedbackFieldsFragment;
  public readonly __typename = "AiFeedback" as const;

  public readonly createdAt: AiFeedbackFieldsFragment["createdAt"];
  public readonly feature: AiFeedbackFieldsFragment["feature"];
  public readonly id: AiFeedbackFieldsFragment["id"];
  public readonly updatedAt: AiFeedbackFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly details: AiAgentFeedbackDetailsModel | KnowledgeGapFeedbackDetailsModel | McpFeedbackDetailsModel | ThreadCatchupFeedbackDetailsModel | ThreadClustersFeedbackDetailsModel | ToneRuleFeedbackDetailsModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: AiFeedbackFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.feature = data.feature;
    this.id = data.id;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.details = (() => {
    switch ((data.details as any).__typename) {
      case "AiAgentFeedbackDetails": return new AiAgentFeedbackDetailsModel(client, data.details as any);
      case "KnowledgeGapFeedbackDetails": return new KnowledgeGapFeedbackDetailsModel(client, data.details as any);
      case "McpFeedbackDetails": return new McpFeedbackDetailsModel(client, data.details as any);
      case "ThreadCatchupFeedbackDetails": return new ThreadCatchupFeedbackDetailsModel(client, data.details as any);
      case "ThreadClustersFeedbackDetails": return new ThreadClustersFeedbackDetailsModel(client, data.details as any);
      case "ToneRuleFeedbackDetails": return new ToneRuleFeedbackDetailsModel(client, data.details as any);
      default: return data.details as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class AiToneRuleModel {
  protected _client: PlainGraphQLClient;
  protected _data: AiToneRuleFieldsFragment;
  public readonly __typename = "AiToneRule" as const;

  public readonly category: AiToneRuleFieldsFragment["category"];
  public readonly createdAt: AiToneRuleFieldsFragment["createdAt"];
  public readonly description: AiToneRuleFieldsFragment["description"];
  public readonly id: AiToneRuleFieldsFragment["id"];
  public readonly isEnabled: AiToneRuleFieldsFragment["isEnabled"];
  public readonly updatedAt: AiToneRuleFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: AiToneRuleFieldsFragment) {
    this._client = client;
    this._data = data;
    this.category = data.category;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ApiKeyModel {
  protected _client: PlainGraphQLClient;
  protected _data: ApiKeyFieldsFragment;
  public readonly __typename = "ApiKey" as const;

  public readonly allowedCidrs: ApiKeyFieldsFragment["allowedCidrs"];
  public readonly createdAt: ApiKeyFieldsFragment["createdAt"];
  public readonly deletedAt: ApiKeyFieldsFragment["deletedAt"];
  public readonly description: ApiKeyFieldsFragment["description"];
  public readonly id: ApiKeyFieldsFragment["id"];
  public readonly impersonationAllowList: ApiKeyFieldsFragment["impersonationAllowList"];
  public readonly isDeleted: ApiKeyFieldsFragment["isDeleted"];
  public readonly permissions: ApiKeyFieldsFragment["permissions"];
  public readonly updatedAt: ApiKeyFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ApiKeyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.allowedCidrs = data.allowedCidrs;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.description = data.description;
    this.id = data.id;
    this.impersonationAllowList = data.impersonationAllowList;
    this.isDeleted = data.isDeleted;
    this.permissions = data.permissions;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.deletedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.deletedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class AttachmentDownloadUrlModel {
  protected _client: PlainGraphQLClient;
  protected _data: AttachmentDownloadUrlFieldsFragment;
  public readonly __typename = "AttachmentDownloadUrl" as const;

  public readonly attachment: AttachmentDownloadUrlFieldsFragment["attachment"];
  public readonly downloadUrl: AttachmentDownloadUrlFieldsFragment["downloadUrl"];
  public readonly expiresAt: AttachmentDownloadUrlFieldsFragment["expiresAt"];

  constructor(client: PlainGraphQLClient, data: AttachmentDownloadUrlFieldsFragment) {
    this._client = client;
    this._data = data;
    this.attachment = data.attachment;
    this.downloadUrl = data.downloadUrl;
    this.expiresAt = data.expiresAt;
  }
}

export class AttachmentUploadUrlModel {
  protected _client: PlainGraphQLClient;
  protected _data: AttachmentUploadUrlFieldsFragment;
  public readonly __typename = "AttachmentUploadUrl" as const;

  public readonly attachment: AttachmentUploadUrlFieldsFragment["attachment"];
  public readonly expiresAt: AttachmentUploadUrlFieldsFragment["expiresAt"];
  public readonly uploadFormData: AttachmentUploadUrlFieldsFragment["uploadFormData"];
  public readonly uploadFormUrl: AttachmentUploadUrlFieldsFragment["uploadFormUrl"];

  constructor(client: PlainGraphQLClient, data: AttachmentUploadUrlFieldsFragment) {
    this._client = client;
    this._data = data;
    this.attachment = data.attachment;
    this.expiresAt = data.expiresAt;
    this.uploadFormData = data.uploadFormData;
    this.uploadFormUrl = data.uploadFormUrl;
  }
}

export class AutoresponderModel {
  protected _client: PlainGraphQLClient;
  protected _data: AutoresponderFieldsFragment;
  public readonly __typename = "Autoresponder" as const;

  public readonly createdAt: AutoresponderFieldsFragment["createdAt"];
  public readonly id: AutoresponderFieldsFragment["id"];
  public readonly isEnabled: AutoresponderFieldsFragment["isEnabled"];
  public readonly markdownContent: AutoresponderFieldsFragment["markdownContent"];
  public readonly messageSources: AutoresponderFieldsFragment["messageSources"];
  public readonly name: AutoresponderFieldsFragment["name"];
  public readonly order: AutoresponderFieldsFragment["order"];
  public readonly responseDelaySeconds: AutoresponderFieldsFragment["responseDelaySeconds"];
  public readonly textContent: AutoresponderFieldsFragment["textContent"];
  public readonly updatedAt: AutoresponderFieldsFragment["updatedAt"];
  public readonly conditions: (AutoresponderBusinessHoursConditionModel | AutoresponderLabelConditionModel | AutoresponderPrioritiesConditionModel | AutoresponderSupportEmailsConditionModel | AutoresponderTierConditionModel)[];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: AutoresponderFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.markdownContent = data.markdownContent;
    this.messageSources = data.messageSources;
    this.name = data.name;
    this.order = data.order;
    this.responseDelaySeconds = data.responseDelaySeconds;
    this.textContent = data.textContent;
    this.updatedAt = data.updatedAt;
    this.conditions = ((data.conditions as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "AutoresponderBusinessHoursCondition": return new AutoresponderBusinessHoursConditionModel(client, item as any);
      case "AutoresponderLabelCondition": return new AutoresponderLabelConditionModel(client, item as any);
      case "AutoresponderPrioritiesCondition": return new AutoresponderPrioritiesConditionModel(client, item as any);
      case "AutoresponderSupportEmailsCondition": return new AutoresponderSupportEmailsConditionModel(client, item as any);
      case "AutoresponderTierCondition": return new AutoresponderTierConditionModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class AutoresponderBusinessHoursConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: AutoresponderBusinessHoursConditionFieldsFragment;
  public readonly __typename = "AutoresponderBusinessHoursCondition" as const;

  public readonly isOutsideBusinessHours: AutoresponderBusinessHoursConditionFieldsFragment["isOutsideBusinessHours"];

  constructor(client: PlainGraphQLClient, data: AutoresponderBusinessHoursConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.isOutsideBusinessHours = data.isOutsideBusinessHours;
  }
}

export class AutoresponderLabelConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: AutoresponderLabelConditionFieldsFragment;
  public readonly __typename = "AutoresponderLabelCondition" as const;

  public readonly labelTypeIds: AutoresponderLabelConditionFieldsFragment["labelTypeIds"];

  constructor(client: PlainGraphQLClient, data: AutoresponderLabelConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.labelTypeIds = data.labelTypeIds;
  }
}

export class AutoresponderPrioritiesConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: AutoresponderPrioritiesConditionFieldsFragment;
  public readonly __typename = "AutoresponderPrioritiesCondition" as const;

  public readonly priorities: AutoresponderPrioritiesConditionFieldsFragment["priorities"];

  constructor(client: PlainGraphQLClient, data: AutoresponderPrioritiesConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.priorities = data.priorities;
  }
}

export class AutoresponderSupportEmailsConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: AutoresponderSupportEmailsConditionFieldsFragment;
  public readonly __typename = "AutoresponderSupportEmailsCondition" as const;

  public readonly supportEmailAddresses: AutoresponderSupportEmailsConditionFieldsFragment["supportEmailAddresses"];

  constructor(client: PlainGraphQLClient, data: AutoresponderSupportEmailsConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.supportEmailAddresses = data.supportEmailAddresses;
  }
}

export class AutoresponderTierConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: AutoresponderTierConditionFieldsFragment;
  public readonly __typename = "AutoresponderTierCondition" as const;

  public readonly tierId: AutoresponderTierConditionFieldsFragment["tierId"];

  constructor(client: PlainGraphQLClient, data: AutoresponderTierConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.tierId = data.tierId;
  }
}

export class BeforeBreachActionModel {
  protected _client: PlainGraphQLClient;
  protected _data: BeforeBreachActionFieldsFragment;
  public readonly __typename = "BeforeBreachAction" as const;

  public readonly beforeBreachMinutes: BeforeBreachActionFieldsFragment["beforeBreachMinutes"];
  public readonly createdAt: BeforeBreachActionFieldsFragment["createdAt"];
  public readonly updatedAt: BeforeBreachActionFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BeforeBreachActionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.beforeBreachMinutes = data.beforeBreachMinutes;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class BillingCommittedCreditBalanceModel {
  protected _client: PlainGraphQLClient;
  protected _data: BillingCommittedCreditBalanceFieldsFragment;
  public readonly __typename = "BillingCommittedCreditBalance" as const;

  public readonly expiresAt: BillingCommittedCreditBalanceFieldsFragment["expiresAt"];
  public readonly remaining: BillingCommittedCreditBalanceFieldsFragment["remaining"];
  public readonly termGranted: BillingCommittedCreditBalanceFieldsFragment["termGranted"];
  public readonly termUsed: BillingCommittedCreditBalanceFieldsFragment["termUsed"];
  public readonly type: BillingCommittedCreditBalanceFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: BillingCommittedCreditBalanceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.expiresAt = data.expiresAt;
    this.remaining = data.remaining;
    this.termGranted = data.termGranted;
    this.termUsed = data.termUsed;
    this.type = data.type;
  }
}

export class BillingMonthlyAllowanceCreditBalanceModel {
  protected _client: PlainGraphQLClient;
  protected _data: BillingMonthlyAllowanceCreditBalanceFieldsFragment;
  public readonly __typename = "BillingMonthlyAllowanceCreditBalance" as const;

  public readonly allowance: BillingMonthlyAllowanceCreditBalanceFieldsFragment["allowance"];
  public readonly lowBalanceThreshold: BillingMonthlyAllowanceCreditBalanceFieldsFragment["lowBalanceThreshold"];
  public readonly periodEndsAt: BillingMonthlyAllowanceCreditBalanceFieldsFragment["periodEndsAt"];
  public readonly remaining: BillingMonthlyAllowanceCreditBalanceFieldsFragment["remaining"];
  public readonly type: BillingMonthlyAllowanceCreditBalanceFieldsFragment["type"];
  public readonly used: BillingMonthlyAllowanceCreditBalanceFieldsFragment["used"];

  constructor(client: PlainGraphQLClient, data: BillingMonthlyAllowanceCreditBalanceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.allowance = data.allowance;
    this.lowBalanceThreshold = data.lowBalanceThreshold;
    this.periodEndsAt = data.periodEndsAt;
    this.remaining = data.remaining;
    this.type = data.type;
    this.used = data.used;
  }
}

export class BillingPlanModel {
  protected _client: PlainGraphQLClient;
  protected _data: BillingPlanFieldsFragment;
  public readonly __typename = "BillingPlan" as const;

  public readonly description: BillingPlanFieldsFragment["description"];
  public readonly features: BillingPlanFieldsFragment["features"];
  public readonly highlightedLabel: BillingPlanFieldsFragment["highlightedLabel"];
  public readonly isSelfCheckoutEligible: BillingPlanFieldsFragment["isSelfCheckoutEligible"];
  public readonly key: BillingPlanFieldsFragment["key"];
  /** @deprecated Use prices instead */
  public readonly monthlyPrice: BillingPlanFieldsFragment["monthlyPrice"];
  public readonly name: BillingPlanFieldsFragment["name"];
  /** @deprecated Use prices instead */
  public readonly yearlyPrice: BillingPlanFieldsFragment["yearlyPrice"];
  public readonly prices: (PerSeatRecurringPriceModel | TieredRecurringPriceModel)[];

  constructor(client: PlainGraphQLClient, data: BillingPlanFieldsFragment) {
    this._client = client;
    this._data = data;
    this.description = data.description;
    this.features = data.features;
    this.highlightedLabel = data.highlightedLabel;
    this.isSelfCheckoutEligible = data.isSelfCheckoutEligible;
    this.key = data.key;
    this.monthlyPrice = data.monthlyPrice;
    this.name = data.name;
    this.yearlyPrice = data.yearlyPrice;
    this.prices = ((data.prices as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "PerSeatRecurringPrice": return new PerSeatRecurringPriceModel(client, item as any);
      case "TieredRecurringPrice": return new TieredRecurringPriceModel(client, item as any);
      default: return item as any;
    }
  })());
  }
}

export class BillingPlanChangePreviewModel {
  protected _client: PlainGraphQLClient;
  protected _data: BillingPlanChangePreviewFieldsFragment;
  public readonly __typename = "BillingPlanChangePreview" as const;

  public readonly earliestEffectiveAt: BillingPlanChangePreviewFieldsFragment["earliestEffectiveAt"];
  public readonly immediateCost: BillingPlanChangePreviewFieldsFragment["immediateCost"];

  constructor(client: PlainGraphQLClient, data: BillingPlanChangePreviewFieldsFragment) {
    this._client = client;
    this._data = data;
    this.earliestEffectiveAt = data.earliestEffectiveAt;
    this.immediateCost = data.immediateCost;
  }
}

export class BillingSubscriptionModel {
  protected _client: PlainGraphQLClient;
  protected _data: BillingSubscriptionFieldsFragment;
  public readonly __typename = "BillingSubscription" as const;

  public readonly cancelsAt: BillingSubscriptionFieldsFragment["cancelsAt"];
  public readonly checkoutSession: BillingSubscriptionFieldsFragment["checkoutSession"];
  public readonly endedAt: BillingSubscriptionFieldsFragment["endedAt"];
  public readonly interval: BillingSubscriptionFieldsFragment["interval"];
  public readonly nextPlan: BillingSubscriptionFieldsFragment["nextPlan"];
  public readonly planCode: BillingSubscriptionFieldsFragment["planCode"];
  public readonly planKey: BillingSubscriptionFieldsFragment["planKey"];
  public readonly planName: BillingSubscriptionFieldsFragment["planName"];
  public readonly status: BillingSubscriptionFieldsFragment["status"];
  public readonly trialEndsAt: BillingSubscriptionFieldsFragment["trialEndsAt"];
  public readonly creditBalances: (BillingCommittedCreditBalanceModel | BillingMonthlyAllowanceCreditBalanceModel | BillingTopupCreditBalanceModel)[];
  public readonly entitlements: (MeteredFeatureEntitlementModel | ToggleFeatureEntitlementModel)[];

  constructor(client: PlainGraphQLClient, data: BillingSubscriptionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.cancelsAt = data.cancelsAt;
    this.checkoutSession = data.checkoutSession;
    this.endedAt = data.endedAt;
    this.interval = data.interval;
    this.nextPlan = data.nextPlan;
    this.planCode = data.planCode;
    this.planKey = data.planKey;
    this.planName = data.planName;
    this.status = data.status;
    this.trialEndsAt = data.trialEndsAt;
    this.creditBalances = ((data.creditBalances as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "BillingCommittedCreditBalance": return new BillingCommittedCreditBalanceModel(client, item as any);
      case "BillingMonthlyAllowanceCreditBalance": return new BillingMonthlyAllowanceCreditBalanceModel(client, item as any);
      case "BillingTopupCreditBalance": return new BillingTopupCreditBalanceModel(client, item as any);
      default: return item as any;
    }
  })());
    this.entitlements = ((data.entitlements as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "MeteredFeatureEntitlement": return new MeteredFeatureEntitlementModel(client, item as any);
      case "ToggleFeatureEntitlement": return new ToggleFeatureEntitlementModel(client, item as any);
      default: return item as any;
    }
  })());
  }
}

export class BillingTopupCreditBalanceModel {
  protected _client: PlainGraphQLClient;
  protected _data: BillingTopupCreditBalanceFieldsFragment;
  public readonly __typename = "BillingTopupCreditBalance" as const;

  public readonly lifetimeGranted: BillingTopupCreditBalanceFieldsFragment["lifetimeGranted"];
  public readonly lifetimeUsed: BillingTopupCreditBalanceFieldsFragment["lifetimeUsed"];
  public readonly remaining: BillingTopupCreditBalanceFieldsFragment["remaining"];
  public readonly type: BillingTopupCreditBalanceFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: BillingTopupCreditBalanceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.lifetimeGranted = data.lifetimeGranted;
    this.lifetimeUsed = data.lifetimeUsed;
    this.remaining = data.remaining;
    this.type = data.type;
  }
}

export class BooleanSettingModel {
  protected _client: PlainGraphQLClient;
  protected _data: BooleanSettingFieldsFragment;
  public readonly __typename = "BooleanSetting" as const;

  public readonly booleanValue: BooleanSettingFieldsFragment["booleanValue"];
  public readonly code: BooleanSettingFieldsFragment["code"];
  public readonly scope: BooleanSettingFieldsFragment["scope"];

  constructor(client: PlainGraphQLClient, data: BooleanSettingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.booleanValue = data.booleanValue;
    this.code = data.code;
    this.scope = data.scope;
  }
}

export class BroadcastModel {
  protected _client: PlainGraphQLClient;
  protected _data: BroadcastFieldsFragment;
  public readonly __typename = "Broadcast" as const;

  public readonly appendUnsubscribeLink: BroadcastFieldsFragment["appendUnsubscribeLink"];
  public readonly completedAt: BroadcastFieldsFragment["completedAt"];
  public readonly content: BroadcastFieldsFragment["content"];
  public readonly contentFormat: BroadcastFieldsFragment["contentFormat"];
  public readonly createdAt: BroadcastFieldsFragment["createdAt"];
  public readonly deletedAt: BroadcastFieldsFragment["deletedAt"];
  public readonly id: BroadcastFieldsFragment["id"];
  public readonly isDeleted: BroadcastFieldsFragment["isDeleted"];
  public readonly isLinkUnfurlingEnabled: BroadcastFieldsFragment["isLinkUnfurlingEnabled"];
  public readonly latestSend: BroadcastFieldsFragment["latestSend"];
  public readonly name: BroadcastFieldsFragment["name"];
  public readonly notificationTitle: BroadcastFieldsFragment["notificationTitle"];
  public readonly reactions: BroadcastFieldsFragment["reactions"];
  public readonly scheduledAt: BroadcastFieldsFragment["scheduledAt"];
  public readonly sendTarget: BroadcastFieldsFragment["sendTarget"];
  public readonly startedAt: BroadcastFieldsFragment["startedAt"];
  public readonly status: BroadcastFieldsFragment["status"];
  public readonly type: BroadcastFieldsFragment["type"];
  public readonly updatedAt: BroadcastFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly sender: ({ __typename: "PlainWorkspaceBroadcastSender" } | { __typename: "SlackBroadcastSender" }) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BroadcastFieldsFragment) {
    this._client = client;
    this._data = data;
    this.appendUnsubscribeLink = data.appendUnsubscribeLink;
    this.completedAt = data.completedAt;
    this.content = data.content;
    this.contentFormat = data.contentFormat;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.isLinkUnfurlingEnabled = data.isLinkUnfurlingEnabled;
    this.latestSend = data.latestSend;
    this.name = data.name;
    this.notificationTitle = data.notificationTitle;
    this.reactions = data.reactions;
    this.scheduledAt = data.scheduledAt;
    this.sendTarget = data.sendTarget;
    this.startedAt = data.startedAt;
    this.status = data.status;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.sender = data.sender ? (() => {
    switch ((data.sender as any).__typename) {
      case "PlainWorkspaceBroadcastSender": return data.sender as any;
      case "SlackBroadcastSender": return data.sender as any;
      default: return data.sender as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  async threads(variables?: Omit<BroadcastThreadsQueryVariables, "broadcastId">): Promise<PlainConnection<ThreadModel>> {
    const allVars = { ...variables, broadcastId: this.id } as BroadcastThreadsQueryVariables;
    const response = await this._client.request<BroadcastThreadsQuery, BroadcastThreadsQueryVariables>(
      BroadcastThreadsDocument, allVars
    );
    const parent = response.broadcast;
    if (!parent) throw new Error("broadcast not found");
    const conn = parent.threads;
    return new PlainConnection<ThreadModel>({
      nodes: conn.edges.map(e => new ThreadModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      totalCount: conn.totalCount,
      fetch: (cursor) => this.threads(paginationVariables(variables, cursor)),
    });
  }
}

export class BroadcastAudienceModel {
  protected _client: PlainGraphQLClient;
  protected _data: BroadcastAudienceFieldsFragment;
  public readonly __typename = "BroadcastAudience" as const;

  public readonly createdAt: BroadcastAudienceFieldsFragment["createdAt"];
  public readonly deletedAt: BroadcastAudienceFieldsFragment["deletedAt"];
  public readonly filters: BroadcastAudienceFieldsFragment["filters"];
  public readonly id: BroadcastAudienceFieldsFragment["id"];
  public readonly isDeleted: BroadcastAudienceFieldsFragment["isDeleted"];
  public readonly name: BroadcastAudienceFieldsFragment["name"];
  public readonly type: BroadcastAudienceFieldsFragment["type"];
  public readonly updatedAt: BroadcastAudienceFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BroadcastAudienceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.filters = data.filters;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.name = data.name;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class BroadcastRecipientUnsubscribeModel {
  protected _client: PlainGraphQLClient;
  protected _data: BroadcastRecipientUnsubscribeFieldsFragment;
  public readonly __typename = "BroadcastRecipientUnsubscribe" as const;

  public readonly broadcastSendDeliveryId: BroadcastRecipientUnsubscribeFieldsFragment["broadcastSendDeliveryId"];
  public readonly createdAt: BroadcastRecipientUnsubscribeFieldsFragment["createdAt"];
  public readonly id: BroadcastRecipientUnsubscribeFieldsFragment["id"];
  public readonly source: BroadcastRecipientUnsubscribeFieldsFragment["source"];
  public readonly updatedAt: BroadcastRecipientUnsubscribeFieldsFragment["updatedAt"];
  public readonly workspaceId: BroadcastRecipientUnsubscribeFieldsFragment["workspaceId"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly recipient: SlackBroadcastRecipientUnsubscribeRecipientModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BroadcastRecipientUnsubscribeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.broadcastSendDeliveryId = data.broadcastSendDeliveryId;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.source = data.source;
    this.updatedAt = data.updatedAt;
    this.workspaceId = data.workspaceId;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.recipient = (() => {
    switch ((data.recipient as any).__typename) {
      case "SlackBroadcastRecipientUnsubscribeRecipient": return new SlackBroadcastRecipientUnsubscribeRecipientModel(client, data.recipient as any);
      default: return data.recipient as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class BroadcastSendTargetRecipientsModel {
  protected _client: PlainGraphQLClient;
  protected _data: BroadcastSendTargetRecipientsFieldsFragment;
  public readonly __typename = "BroadcastSendTargetRecipients" as const;

  public readonly count: BroadcastSendTargetRecipientsFieldsFragment["count"];
  public readonly emptyReason: BroadcastSendTargetRecipientsFieldsFragment["emptyReason"];
  public readonly unsubscribedExcludedCount: BroadcastSendTargetRecipientsFieldsFragment["unsubscribedExcludedCount"];

  constructor(client: PlainGraphQLClient, data: BroadcastSendTargetRecipientsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.count = data.count;
    this.emptyReason = data.emptyReason;
    this.unsubscribedExcludedCount = data.unsubscribedExcludedCount;
  }
}

export class BulkCreateThreadLinkResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: BulkCreateThreadLinkResultFieldsFragment;
  public readonly __typename = "BulkCreateThreadLinkResult" as const;

  public readonly error: BulkCreateThreadLinkResultFieldsFragment["error"];
  public readonly threadId: BulkCreateThreadLinkResultFieldsFragment["threadId"];
  public readonly threadLink: (GenericThreadLinkModel | JiraIssueThreadLinkModel | LinearIssueThreadLinkModel | PlainTaskThreadLinkModel | PlainThreadThreadLinkModel) | null;

  constructor(client: PlainGraphQLClient, data: BulkCreateThreadLinkResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.error = data.error;
    this.threadId = data.threadId;
    this.threadLink = data.threadLink ? (() => {
    switch ((data.threadLink as any).__typename) {
      case "GenericThreadLink": return new GenericThreadLinkModel(client, data.threadLink as any);
      case "JiraIssueThreadLink": return new JiraIssueThreadLinkModel(client, data.threadLink as any);
      case "LinearIssueThreadLink": return new LinearIssueThreadLinkModel(client, data.threadLink as any);
      case "PlainTaskThreadLink": return new PlainTaskThreadLinkModel(client, data.threadLink as any);
      case "PlainThreadThreadLink": return new PlainThreadThreadLinkModel(client, data.threadLink as any);
      default: return data.threadLink as any;
    }
  })() : null;
  }
}

export class BulkDeleteThreadLinkResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: BulkDeleteThreadLinkResultFieldsFragment;
  public readonly __typename = "BulkDeleteThreadLinkResult" as const;

  public readonly error: BulkDeleteThreadLinkResultFieldsFragment["error"];
  public readonly threadLinkId: BulkDeleteThreadLinkResultFieldsFragment["threadLinkId"];

  constructor(client: PlainGraphQLClient, data: BulkDeleteThreadLinkResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.error = data.error;
    this.threadLinkId = data.threadLinkId;
  }
}

export class BulkUpdateConnectedSlackChannelResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: BulkUpdateConnectedSlackChannelResultFieldsFragment;
  public readonly __typename = "BulkUpdateConnectedSlackChannelResult" as const;

  public readonly connectedSlackChannelId: BulkUpdateConnectedSlackChannelResultFieldsFragment["connectedSlackChannelId"];
  public readonly error: BulkUpdateConnectedSlackChannelResultFieldsFragment["error"];
  public readonly slackChannelMembershipError: BulkUpdateConnectedSlackChannelResultFieldsFragment["slackChannelMembershipError"];

  constructor(client: PlainGraphQLClient, data: BulkUpdateConnectedSlackChannelResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.connectedSlackChannelId = data.connectedSlackChannelId;
    this.error = data.error;
    this.slackChannelMembershipError = data.slackChannelMembershipError;
  }

  public get connectedSlackChannel(): Promise<ConnectedSlackChannelModel | undefined> {
    const id = this._data.connectedSlackChannel?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ConnectedSlackChannelQuery, ConnectedSlackChannelQueryVariables>(
      ConnectedSlackChannelDocument,
      { connectedSlackChannelId: id } as ConnectedSlackChannelQueryVariables
    ).then(r => r.connectedSlackChannel ? new ConnectedSlackChannelModel(this._client, r.connectedSlackChannel) : undefined);
  }
}

export class BulkUpdateSlackChannelSettingResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: BulkUpdateSlackChannelSettingResultFieldsFragment;
  public readonly __typename = "BulkUpdateSlackChannelSettingResult" as const;

  public readonly code: BulkUpdateSlackChannelSettingResultFieldsFragment["code"];
  public readonly error: BulkUpdateSlackChannelSettingResultFieldsFragment["error"];
  public readonly slackChannelId: BulkUpdateSlackChannelSettingResultFieldsFragment["slackChannelId"];
  public readonly setting: (BooleanSettingModel | NumberSettingModel | StringArraySettingModel | StringSettingModel) | null;

  constructor(client: PlainGraphQLClient, data: BulkUpdateSlackChannelSettingResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.code = data.code;
    this.error = data.error;
    this.slackChannelId = data.slackChannelId;
    this.setting = data.setting ? (() => {
    switch ((data.setting as any).__typename) {
      case "BooleanSetting": return new BooleanSettingModel(client, data.setting as any);
      case "NumberSetting": return new NumberSettingModel(client, data.setting as any);
      case "StringArraySetting": return new StringArraySettingModel(client, data.setting as any);
      case "StringSetting": return new StringSettingModel(client, data.setting as any);
      default: return data.setting as any;
    }
  })() : null;
  }
}

export class BulkUpsertThreadFieldResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: BulkUpsertThreadFieldResultFieldsFragment;
  public readonly __typename = "BulkUpsertThreadFieldResult" as const;

  public readonly result: BulkUpsertThreadFieldResultFieldsFragment["result"];
  public readonly threadField: BulkUpsertThreadFieldResultFieldsFragment["threadField"];

  constructor(client: PlainGraphQLClient, data: BulkUpsertThreadFieldResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.result = data.result;
    this.threadField = data.threadField;
  }
}

export class BulkUpsertWorkflowStepResultItemModel {
  protected _client: PlainGraphQLClient;
  protected _data: BulkUpsertWorkflowStepResultItemFieldsFragment;
  public readonly __typename = "BulkUpsertWorkflowStepResultItem" as const;

  public readonly result: BulkUpsertWorkflowStepResultItemFieldsFragment["result"];
  public readonly workflowStep: BulkUpsertWorkflowStepResultItemFieldsFragment["workflowStep"];

  constructor(client: PlainGraphQLClient, data: BulkUpsertWorkflowStepResultItemFieldsFragment) {
    this._client = client;
    this._data = data;
    this.result = data.result;
    this.workflowStep = data.workflowStep;
  }
}

export class BusinessHoursModel {
  protected _client: PlainGraphQLClient;
  protected _data: BusinessHoursFieldsFragment;
  public readonly __typename = "BusinessHours" as const;

  public readonly createdAt: BusinessHoursFieldsFragment["createdAt"];
  public readonly updatedAt: BusinessHoursFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BusinessHoursFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class BusinessHoursOverrideModel {
  protected _client: PlainGraphQLClient;
  protected _data: BusinessHoursOverrideFieldsFragment;
  public readonly __typename = "BusinessHoursOverride" as const;

  public readonly businessHoursScheduleId: BusinessHoursOverrideFieldsFragment["businessHoursScheduleId"];
  public readonly createdAt: BusinessHoursOverrideFieldsFragment["createdAt"];
  public readonly endsOn: BusinessHoursOverrideFieldsFragment["endsOn"];
  public readonly id: BusinessHoursOverrideFieldsFragment["id"];
  public readonly name: BusinessHoursOverrideFieldsFragment["name"];
  public readonly slots: BusinessHoursOverrideFieldsFragment["slots"];
  public readonly startsOn: BusinessHoursOverrideFieldsFragment["startsOn"];
  public readonly updatedAt: BusinessHoursOverrideFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BusinessHoursOverrideFieldsFragment) {
    this._client = client;
    this._data = data;
    this.businessHoursScheduleId = data.businessHoursScheduleId;
    this.createdAt = data.createdAt;
    this.endsOn = data.endsOn;
    this.id = data.id;
    this.name = data.name;
    this.slots = data.slots;
    this.startsOn = data.startsOn;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class BusinessHoursScheduleModel {
  protected _client: PlainGraphQLClient;
  protected _data: BusinessHoursScheduleFieldsFragment;
  public readonly __typename = "BusinessHoursSchedule" as const;

  public readonly createdAt: BusinessHoursScheduleFieldsFragment["createdAt"];
  public readonly id: BusinessHoursScheduleFieldsFragment["id"];
  public readonly name: BusinessHoursScheduleFieldsFragment["name"];
  public readonly slots: BusinessHoursScheduleFieldsFragment["slots"];
  public readonly timezone: BusinessHoursScheduleFieldsFragment["timezone"];
  public readonly updatedAt: BusinessHoursScheduleFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: BusinessHoursScheduleFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.name = data.name;
    this.slots = data.slots;
    this.timezone = data.timezone;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  async overrides(variables?: Omit<BusinessHoursScheduleOverridesQueryVariables, "businessHoursScheduleId">): Promise<PlainConnection<BusinessHoursOverrideModel>> {
    const allVars = { ...variables, businessHoursScheduleId: this.id } as BusinessHoursScheduleOverridesQueryVariables;
    const response = await this._client.request<BusinessHoursScheduleOverridesQuery, BusinessHoursScheduleOverridesQueryVariables>(
      BusinessHoursScheduleOverridesDocument, allVars
    );
    const parent = response.businessHoursSchedule;
    if (!parent) throw new Error("businessHoursSchedule not found");
    const conn = parent.overrides;
    return new PlainConnection<BusinessHoursOverrideModel>({
      nodes: conn.edges.map(e => new BusinessHoursOverrideModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.overrides(paginationVariables(variables, cursor)),
    });
  }
}

export class BusinessHoursSlotModel {
  protected _client: PlainGraphQLClient;
  protected _data: BusinessHoursSlotFieldsFragment;
  public readonly __typename = "BusinessHoursSlot" as const;

  public readonly closesAt: BusinessHoursSlotFieldsFragment["closesAt"];
  public readonly opensAt: BusinessHoursSlotFieldsFragment["opensAt"];
  public readonly timezone: BusinessHoursSlotFieldsFragment["timezone"];
  public readonly weekday: BusinessHoursSlotFieldsFragment["weekday"];

  constructor(client: PlainGraphQLClient, data: BusinessHoursSlotFieldsFragment) {
    this._client = client;
    this._data = data;
    this.closesAt = data.closesAt;
    this.opensAt = data.opensAt;
    this.timezone = data.timezone;
    this.weekday = data.weekday;
  }
}

export class ChatModel {
  protected _client: PlainGraphQLClient;
  protected _data: ChatFieldsFragment;
  public readonly __typename = "Chat" as const;

  public readonly createdAt: ChatFieldsFragment["createdAt"];
  public readonly customerReadAt: ChatFieldsFragment["customerReadAt"];
  public readonly id: ChatFieldsFragment["id"];
  public readonly text: ChatFieldsFragment["text"];
  public readonly updatedAt: ChatFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ChatFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerReadAt = data.customerReadAt;
    this.id = data.id;
    this.text = data.text;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ChatAppModel {
  protected _client: PlainGraphQLClient;
  protected _data: ChatAppFieldsFragment;
  public readonly __typename = "ChatApp" as const;

  public readonly createdAt: ChatAppFieldsFragment["createdAt"];
  public readonly id: ChatAppFieldsFragment["id"];
  public readonly logo: ChatAppFieldsFragment["logo"];
  public readonly name: ChatAppFieldsFragment["name"];
  public readonly updatedAt: ChatAppFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ChatAppFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.logo = data.logo;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ChatAppHiddenSecretModel {
  protected _client: PlainGraphQLClient;
  protected _data: ChatAppHiddenSecretFieldsFragment;
  public readonly __typename = "ChatAppHiddenSecret" as const;

  public readonly chatAppId: ChatAppHiddenSecretFieldsFragment["chatAppId"];
  public readonly createdAt: ChatAppHiddenSecretFieldsFragment["createdAt"];
  public readonly updatedAt: ChatAppHiddenSecretFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ChatAppHiddenSecretFieldsFragment) {
    this._client = client;
    this._data = data;
    this.chatAppId = data.chatAppId;
    this.createdAt = data.createdAt;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ChatAppSecretModel {
  protected _client: PlainGraphQLClient;
  protected _data: ChatAppSecretFieldsFragment;
  public readonly __typename = "ChatAppSecret" as const;

  public readonly chatAppId: ChatAppSecretFieldsFragment["chatAppId"];
  public readonly createdAt: ChatAppSecretFieldsFragment["createdAt"];
  public readonly secret: ChatAppSecretFieldsFragment["secret"];
  public readonly updatedAt: ChatAppSecretFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ChatAppSecretFieldsFragment) {
    this._client = client;
    this._data = data;
    this.chatAppId = data.chatAppId;
    this.createdAt = data.createdAt;
    this.secret = data.secret;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ChatEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ChatEntryFieldsFragment;
  public readonly __typename = "ChatEntry" as const;

  public readonly chatId: ChatEntryFieldsFragment["chatId"];
  public readonly customerReadAt: ChatEntryFieldsFragment["customerReadAt"];
  public readonly text: ChatEntryFieldsFragment["text"];

  constructor(client: PlainGraphQLClient, data: ChatEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.chatId = data.chatId;
    this.customerReadAt = data.customerReadAt;
    this.text = data.text;
  }
}

export class ChatThreadChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ChatThreadChannelDetailsFieldsFragment;
  public readonly __typename = "ChatThreadChannelDetails" as const;

  public readonly customerReadAt: ChatThreadChannelDetailsFieldsFragment["customerReadAt"];

  constructor(client: PlainGraphQLClient, data: ChatThreadChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerReadAt = data.customerReadAt;
  }
}

export class CompanyModel {
  protected _client: PlainGraphQLClient;
  protected _data: CompanyFieldsFragment;
  public readonly __typename = "Company" as const;

  public readonly contractValue: CompanyFieldsFragment["contractValue"];
  public readonly createdAt: CompanyFieldsFragment["createdAt"];
  public readonly deletedAt: CompanyFieldsFragment["deletedAt"];
  public readonly domainName: CompanyFieldsFragment["domainName"];
  public readonly id: CompanyFieldsFragment["id"];
  public readonly isDeleted: CompanyFieldsFragment["isDeleted"];
  public readonly logoUrl: CompanyFieldsFragment["logoUrl"];
  public readonly name: CompanyFieldsFragment["name"];
  public readonly updatedAt: CompanyFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly threadChannelAssociations: (SlackThreadChannelAssociationModel)[];
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CompanyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.contractValue = data.contractValue;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.domainName = data.domainName;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.logoUrl = data.logoUrl;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.threadChannelAssociations = ((data.threadChannelAssociations as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "SlackThreadChannelAssociation": return new SlackThreadChannelAssociationModel(client, item as any);
      default: return item as any;
    }
  })());
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get accountOwner(): Promise<UserModel | undefined> {
    const id = this._data.accountOwner?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<UserQuery, UserQueryVariables>(
      UserDocument,
      { userId: id } as UserQueryVariables
    ).then(r => r.user ? new UserModel(this._client, r.user) : undefined);
  }

  public get tier(): Promise<TierModel | undefined> {
    const id = this._data.tier?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TierQuery, TierQueryVariables>(
      TierDocument,
      { tierId: id } as TierQueryVariables
    ).then(r => r.tier ? new TierModel(this._client, r.tier) : undefined);
  }
}

export class CompanyTierMembershipModel {
  protected _client: PlainGraphQLClient;
  protected _data: CompanyTierMembershipFieldsFragment;
  public readonly __typename = "CompanyTierMembership" as const;

  public readonly companyId: CompanyTierMembershipFieldsFragment["companyId"];
  public readonly createdAt: CompanyTierMembershipFieldsFragment["createdAt"];
  public readonly id: CompanyTierMembershipFieldsFragment["id"];
  public readonly tierId: CompanyTierMembershipFieldsFragment["tierId"];
  public readonly updatedAt: CompanyTierMembershipFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CompanyTierMembershipFieldsFragment) {
    this._client = client;
    this._data = data;
    this.companyId = data.companyId;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.tierId = data.tierId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ComponentBadgeModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentBadgeFieldsFragment;
  public readonly __typename = "ComponentBadge" as const;

  public readonly badgeColor: ComponentBadgeFieldsFragment["badgeColor"];
  public readonly badgeLabel: ComponentBadgeFieldsFragment["badgeLabel"];

  constructor(client: PlainGraphQLClient, data: ComponentBadgeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.badgeColor = data.badgeColor;
    this.badgeLabel = data.badgeLabel;
  }
}

export class ComponentCopyButtonModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentCopyButtonFieldsFragment;
  public readonly __typename = "ComponentCopyButton" as const;

  public readonly copyButtonTooltipLabel: ComponentCopyButtonFieldsFragment["copyButtonTooltipLabel"];
  public readonly copyButtonValue: ComponentCopyButtonFieldsFragment["copyButtonValue"];

  constructor(client: PlainGraphQLClient, data: ComponentCopyButtonFieldsFragment) {
    this._client = client;
    this._data = data;
    this.copyButtonTooltipLabel = data.copyButtonTooltipLabel;
    this.copyButtonValue = data.copyButtonValue;
  }
}

export class ComponentDateTimeModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentDateTimeFieldsFragment;
  public readonly __typename = "ComponentDateTime" as const;

  public readonly dateTimeIso8601: ComponentDateTimeFieldsFragment["dateTimeIso8601"];

  constructor(client: PlainGraphQLClient, data: ComponentDateTimeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.dateTimeIso8601 = data.dateTimeIso8601;
  }
}

export class ComponentDividerModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentDividerFieldsFragment;
  public readonly __typename = "ComponentDivider" as const;

  public readonly dividerSpacingSize: ComponentDividerFieldsFragment["dividerSpacingSize"];
  /** @deprecated use dividerSpacingSize instead */
  public readonly spacingSize: ComponentDividerFieldsFragment["spacingSize"];

  constructor(client: PlainGraphQLClient, data: ComponentDividerFieldsFragment) {
    this._client = client;
    this._data = data;
    this.dividerSpacingSize = data.dividerSpacingSize;
    this.spacingSize = data.spacingSize;
  }
}

export class ComponentLinkButtonModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentLinkButtonFieldsFragment;
  public readonly __typename = "ComponentLinkButton" as const;

  /** @deprecated use linkButtonLabel instead */
  public readonly label: ComponentLinkButtonFieldsFragment["label"];
  public readonly linkButtonLabel: ComponentLinkButtonFieldsFragment["linkButtonLabel"];
  public readonly linkButtonUrl: ComponentLinkButtonFieldsFragment["linkButtonUrl"];
  /** @deprecated use linkButtonUrl instead */
  public readonly url: ComponentLinkButtonFieldsFragment["url"];

  constructor(client: PlainGraphQLClient, data: ComponentLinkButtonFieldsFragment) {
    this._client = client;
    this._data = data;
    this.label = data.label;
    this.linkButtonLabel = data.linkButtonLabel;
    this.linkButtonUrl = data.linkButtonUrl;
    this.url = data.url;
  }
}

export class ComponentPlainTextModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentPlainTextFieldsFragment;
  public readonly __typename = "ComponentPlainText" as const;

  public readonly plainText: ComponentPlainTextFieldsFragment["plainText"];
  public readonly plainTextColor: ComponentPlainTextFieldsFragment["plainTextColor"];
  public readonly plainTextSize: ComponentPlainTextFieldsFragment["plainTextSize"];

  constructor(client: PlainGraphQLClient, data: ComponentPlainTextFieldsFragment) {
    this._client = client;
    this._data = data;
    this.plainText = data.plainText;
    this.plainTextColor = data.plainTextColor;
    this.plainTextSize = data.plainTextSize;
  }
}

export class ComponentSpacerModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentSpacerFieldsFragment;
  public readonly __typename = "ComponentSpacer" as const;

  /** @deprecated Use spacerSize instead, which has the same type */
  public readonly size: ComponentSpacerFieldsFragment["size"];
  public readonly spacerSize: ComponentSpacerFieldsFragment["spacerSize"];

  constructor(client: PlainGraphQLClient, data: ComponentSpacerFieldsFragment) {
    this._client = client;
    this._data = data;
    this.size = data.size;
    this.spacerSize = data.spacerSize;
  }
}

export class ComponentTextModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentTextFieldsFragment;
  public readonly __typename = "ComponentText" as const;

  /** @deprecated Use textColor instead, which has the same type */
  public readonly color: ComponentTextFieldsFragment["color"];
  /** @deprecated Use textSize instead, which has the same type */
  public readonly size: ComponentTextFieldsFragment["size"];
  public readonly text: ComponentTextFieldsFragment["text"];
  public readonly textColor: ComponentTextFieldsFragment["textColor"];
  public readonly textSize: ComponentTextFieldsFragment["textSize"];

  constructor(client: PlainGraphQLClient, data: ComponentTextFieldsFragment) {
    this._client = client;
    this._data = data;
    this.color = data.color;
    this.size = data.size;
    this.text = data.text;
    this.textColor = data.textColor;
    this.textSize = data.textSize;
  }
}

export class ComponentWorkflowButtonModel {
  protected _client: PlainGraphQLClient;
  protected _data: ComponentWorkflowButtonFieldsFragment;
  public readonly __typename = "ComponentWorkflowButton" as const;

  public readonly workflowButtonLabel: ComponentWorkflowButtonFieldsFragment["workflowButtonLabel"];
  public readonly workflowButtonWorkflowIdentifier: ComponentWorkflowButtonFieldsFragment["workflowButtonWorkflowIdentifier"];

  constructor(client: PlainGraphQLClient, data: ComponentWorkflowButtonFieldsFragment) {
    this._client = client;
    this._data = data;
    this.workflowButtonLabel = data.workflowButtonLabel;
    this.workflowButtonWorkflowIdentifier = data.workflowButtonWorkflowIdentifier;
  }
}

export class ConnectedDiscordChannelModel {
  protected _client: PlainGraphQLClient;
  protected _data: ConnectedDiscordChannelFieldsFragment;
  public readonly __typename = "ConnectedDiscordChannel" as const;

  public readonly createdAt: ConnectedDiscordChannelFieldsFragment["createdAt"];
  public readonly discordChannelId: ConnectedDiscordChannelFieldsFragment["discordChannelId"];
  public readonly discordGuildId: ConnectedDiscordChannelFieldsFragment["discordGuildId"];
  public readonly id: ConnectedDiscordChannelFieldsFragment["id"];
  public readonly isEnabled: ConnectedDiscordChannelFieldsFragment["isEnabled"];
  public readonly name: ConnectedDiscordChannelFieldsFragment["name"];
  public readonly updatedAt: ConnectedDiscordChannelFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ConnectedDiscordChannelFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.discordChannelId = data.discordChannelId;
    this.discordGuildId = data.discordGuildId;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ConnectedMSTeamsChannelModel {
  protected _client: PlainGraphQLClient;
  protected _data: ConnectedMsTeamsChannelFieldsFragment;
  public readonly __typename = "ConnectedMSTeamsChannel" as const;

  public readonly createdAt: ConnectedMsTeamsChannelFieldsFragment["createdAt"];
  public readonly id: ConnectedMsTeamsChannelFieldsFragment["id"];
  public readonly msTeamsChannelId: ConnectedMsTeamsChannelFieldsFragment["msTeamsChannelId"];
  public readonly msTeamsTeamId: ConnectedMsTeamsChannelFieldsFragment["msTeamsTeamId"];
  public readonly msTeamsTenantId: ConnectedMsTeamsChannelFieldsFragment["msTeamsTenantId"];
  public readonly name: ConnectedMsTeamsChannelFieldsFragment["name"];
  public readonly teamName: ConnectedMsTeamsChannelFieldsFragment["teamName"];
  public readonly updatedAt: ConnectedMsTeamsChannelFieldsFragment["updatedAt"];
  public readonly workspaceId: ConnectedMsTeamsChannelFieldsFragment["workspaceId"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ConnectedMsTeamsChannelFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.msTeamsChannelId = data.msTeamsChannelId;
    this.msTeamsTeamId = data.msTeamsTeamId;
    this.msTeamsTenantId = data.msTeamsTenantId;
    this.name = data.name;
    this.teamName = data.teamName;
    this.updatedAt = data.updatedAt;
    this.workspaceId = data.workspaceId;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ConnectedSlackChannelModel {
  protected _client: PlainGraphQLClient;
  protected _data: ConnectedSlackChannelFieldsFragment;
  public readonly __typename = "ConnectedSlackChannel" as const;

  public readonly channelType: ConnectedSlackChannelFieldsFragment["channelType"];
  public readonly createdAt: ConnectedSlackChannelFieldsFragment["createdAt"];
  public readonly id: ConnectedSlackChannelFieldsFragment["id"];
  public readonly isEnabled: ConnectedSlackChannelFieldsFragment["isEnabled"];
  public readonly isPrivate: ConnectedSlackChannelFieldsFragment["isPrivate"];
  public readonly name: ConnectedSlackChannelFieldsFragment["name"];
  public readonly slackChannelId: ConnectedSlackChannelFieldsFragment["slackChannelId"];
  public readonly slackTeamId: ConnectedSlackChannelFieldsFragment["slackTeamId"];
  public readonly updatedAt: ConnectedSlackChannelFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ConnectedSlackChannelFieldsFragment) {
    this._client = client;
    this._data = data;
    this.channelType = data.channelType;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.isPrivate = data.isPrivate;
    this.name = data.name;
    this.slackChannelId = data.slackChannelId;
    this.slackTeamId = data.slackTeamId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class CreditSpendItemModel {
  protected _client: PlainGraphQLClient;
  protected _data: CreditSpendItemFieldsFragment;
  public readonly __typename = "CreditSpendItem" as const;

  public readonly credits: CreditSpendItemFieldsFragment["credits"];
  public readonly discussionId: CreditSpendItemFieldsFragment["discussionId"];
  public readonly id: CreditSpendItemFieldsFragment["id"];
  public readonly kind: CreditSpendItemFieldsFragment["kind"];
  public readonly label: CreditSpendItemFieldsFragment["label"];
  public readonly resolvedAt: CreditSpendItemFieldsFragment["resolvedAt"];
  public readonly status: CreditSpendItemFieldsFragment["status"];
  public readonly threadId: CreditSpendItemFieldsFragment["threadId"];
  public readonly workflowExecutionId: CreditSpendItemFieldsFragment["workflowExecutionId"];
  public readonly workflowId: CreditSpendItemFieldsFragment["workflowId"];
  public readonly workflowName: CreditSpendItemFieldsFragment["workflowName"];
  public readonly actor: (CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: CreditSpendItemFieldsFragment) {
    this._client = client;
    this._data = data;
    this.credits = data.credits;
    this.discussionId = data.discussionId;
    this.id = data.id;
    this.kind = data.kind;
    this.label = data.label;
    this.resolvedAt = data.resolvedAt;
    this.status = data.status;
    this.threadId = data.threadId;
    this.workflowExecutionId = data.workflowExecutionId;
    this.workflowId = data.workflowId;
    this.workflowName = data.workflowName;
    this.actor = data.actor ? (() => {
    switch ((data.actor as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.actor as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.actor as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.actor as any);
      case "SystemActor": return new SystemActorModel(client, data.actor as any);
      case "UserActor": return new UserActorModel(client, data.actor as any);
      default: return data.actor as any;
    }
  })() : null;
  }
}

export class CsatCustomerSurveyTemplateModel {
  protected _client: PlainGraphQLClient;
  protected _data: CsatCustomerSurveyTemplateFieldsFragment;
  public readonly __typename = "CsatCustomerSurveyTemplate" as const;

  public readonly questionText: CsatCustomerSurveyTemplateFieldsFragment["questionText"];
  public readonly type: CsatCustomerSurveyTemplateFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: CsatCustomerSurveyTemplateFieldsFragment) {
    this._client = client;
    this._data = data;
    this.questionText = data.questionText;
    this.type = data.type;
  }
}

export class CustomEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomEntryFieldsFragment;
  public readonly __typename = "CustomEntry" as const;

  public readonly externalId: CustomEntryFieldsFragment["externalId"];
  public readonly title: CustomEntryFieldsFragment["title"];
  public readonly type: CustomEntryFieldsFragment["type"];
  public readonly components: (ComponentBadgeModel | { __typename: "ComponentContainer" } | ComponentCopyButtonModel | ComponentDateTimeModel | ComponentDividerModel | ComponentLinkButtonModel | ComponentPlainTextModel | { __typename: "ComponentRow" } | ComponentSpacerModel | ComponentTextModel | { __typename: "ComponentUser" } | ComponentWorkflowButtonModel)[];

  constructor(client: PlainGraphQLClient, data: CustomEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.externalId = data.externalId;
    this.title = data.title;
    this.type = data.type;
    this.components = ((data.components as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "ComponentBadge": return new ComponentBadgeModel(client, item as any);
      case "ComponentContainer": return item as any;
      case "ComponentCopyButton": return new ComponentCopyButtonModel(client, item as any);
      case "ComponentDateTime": return new ComponentDateTimeModel(client, item as any);
      case "ComponentDivider": return new ComponentDividerModel(client, item as any);
      case "ComponentLinkButton": return new ComponentLinkButtonModel(client, item as any);
      case "ComponentPlainText": return new ComponentPlainTextModel(client, item as any);
      case "ComponentRow": return item as any;
      case "ComponentSpacer": return new ComponentSpacerModel(client, { ...item as any, size: (item as any).componentSpacerSize } as any);
      case "ComponentText": return new ComponentTextModel(client, { ...item as any, size: (item as any).componentTextSize } as any);
      case "ComponentUser": return item as any;
      case "ComponentWorkflowButton": return new ComponentWorkflowButtonModel(client, item as any);
      default: return item as any;
    }
  })());
  }
}

export class CustomerModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerFieldsFragment;
  public readonly __typename = "Customer" as const;

  public readonly assignedAt: CustomerFieldsFragment["assignedAt"];
  public readonly assignedToUser: CustomerFieldsFragment["assignedToUser"];
  public readonly avatarUrl: CustomerFieldsFragment["avatarUrl"];
  public readonly createdAt: CustomerFieldsFragment["createdAt"];
  public readonly email: CustomerFieldsFragment["email"];
  public readonly externalId: CustomerFieldsFragment["externalId"];
  public readonly fullName: CustomerFieldsFragment["fullName"];
  public readonly id: CustomerFieldsFragment["id"];
  public readonly isAnonymous: CustomerFieldsFragment["isAnonymous"];
  public readonly isTestCustomer: CustomerFieldsFragment["isTestCustomer"];
  /** @deprecated Use Thread.statusChangedAt instead */
  public readonly lastIdleAt: CustomerFieldsFragment["lastIdleAt"];
  public readonly markedAsSpamAt: CustomerFieldsFragment["markedAsSpamAt"];
  public readonly shortName: CustomerFieldsFragment["shortName"];
  /** @deprecated Use Thread.status instead */
  public readonly status: CustomerFieldsFragment["status"];
  /** @deprecated Use Thread.statusChangedAt instead */
  public readonly statusChangedAt: CustomerFieldsFragment["statusChangedAt"];
  public readonly updatedAt: CustomerFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly identities: (DiscordCustomerIdentityModel | EmailCustomerIdentityModel | SlackCustomerIdentityModel)[];
  public readonly markedAsSpamBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerFieldsFragment) {
    this._client = client;
    this._data = data;
    this.assignedAt = data.assignedAt;
    this.assignedToUser = data.assignedToUser;
    this.avatarUrl = data.avatarUrl;
    this.createdAt = data.createdAt;
    this.email = data.email;
    this.externalId = data.externalId;
    this.fullName = data.fullName;
    this.id = data.id;
    this.isAnonymous = data.isAnonymous;
    this.isTestCustomer = data.isTestCustomer;
    this.lastIdleAt = data.lastIdleAt;
    this.markedAsSpamAt = data.markedAsSpamAt;
    this.shortName = data.shortName;
    this.status = data.status;
    this.statusChangedAt = data.statusChangedAt;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.identities = ((data.identities as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "DiscordCustomerIdentity": return new DiscordCustomerIdentityModel(client, item as any);
      case "EmailCustomerIdentity": return new EmailCustomerIdentityModel(client, item as any);
      case "SlackCustomerIdentity": return new SlackCustomerIdentityModel(client, item as any);
      default: return item as any;
    }
  })());
    this.markedAsSpamBy = data.markedAsSpamBy ? (() => {
    switch ((data.markedAsSpamBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.markedAsSpamBy as any);
      case "SystemActor": return new SystemActorModel(client, data.markedAsSpamBy as any);
      case "UserActor": return new UserActorModel(client, data.markedAsSpamBy as any);
      default: return data.markedAsSpamBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  /** @deprecated Use accountMemberships instead */
  public get company(): Promise<CompanyModel | undefined> {
    const id = this._data.company?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CompanyQuery, CompanyQueryVariables>(
      CompanyDocument,
      { companyId: id } as CompanyQueryVariables
    ).then(r => r.company ? new CompanyModel(this._client, r.company) : undefined);
  }

  async customerGroupMemberships(variables?: Omit<CustomerCustomerGroupMembershipsQueryVariables, "customerId">): Promise<PlainConnection<CustomerGroupMembershipModel>> {
    const allVars = { ...variables, customerId: this.id } as CustomerCustomerGroupMembershipsQueryVariables;
    const response = await this._client.request<CustomerCustomerGroupMembershipsQuery, CustomerCustomerGroupMembershipsQueryVariables>(
      CustomerCustomerGroupMembershipsDocument, allVars
    );
    const parent = response.customer;
    if (!parent) throw new Error("customer not found");
    const conn = parent.customerGroupMemberships;
    return new PlainConnection<CustomerGroupMembershipModel>({
      nodes: conn.edges.map(e => new CustomerGroupMembershipModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.customerGroupMemberships(paginationVariables(variables, cursor)),
    });
  }
}

export class CustomerActorModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerActorFieldsFragment;
  public readonly __typename = "CustomerActor" as const;

  public readonly customerId: CustomerActorFieldsFragment["customerId"];

  constructor(client: PlainGraphQLClient, data: CustomerActorFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
  }

  public get customer(): Promise<CustomerModel | undefined> {
    const id = this._data.customer?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerQuery, CustomerQueryVariables>(
      CustomerDocument,
      { customerId: id } as CustomerQueryVariables
    ).then(r => r.customer ? new CustomerModel(this._client, r.customer) : undefined);
  }
}

export class CustomerCardConfigModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardConfigFieldsFragment;
  public readonly __typename = "CustomerCardConfig" as const;

  public readonly apiHeaders: CustomerCardConfigFieldsFragment["apiHeaders"];
  public readonly apiUrl: CustomerCardConfigFieldsFragment["apiUrl"];
  public readonly createdAt: CustomerCardConfigFieldsFragment["createdAt"];
  public readonly defaultTimeToLiveSeconds: CustomerCardConfigFieldsFragment["defaultTimeToLiveSeconds"];
  public readonly id: CustomerCardConfigFieldsFragment["id"];
  public readonly isEnabled: CustomerCardConfigFieldsFragment["isEnabled"];
  public readonly key: CustomerCardConfigFieldsFragment["key"];
  public readonly order: CustomerCardConfigFieldsFragment["order"];
  public readonly title: CustomerCardConfigFieldsFragment["title"];
  public readonly updatedAt: CustomerCardConfigFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerCardConfigFieldsFragment) {
    this._client = client;
    this._data = data;
    this.apiHeaders = data.apiHeaders;
    this.apiUrl = data.apiUrl;
    this.createdAt = data.createdAt;
    this.defaultTimeToLiveSeconds = data.defaultTimeToLiveSeconds;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.key = data.key;
    this.order = data.order;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class CustomerCardInstanceCardTooBigErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceCardTooBigErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceCardTooBigErrorDetail" as const;

  public readonly cardKey: CustomerCardInstanceCardTooBigErrorDetailFieldsFragment["cardKey"];
  public readonly maxSizeBytes: CustomerCardInstanceCardTooBigErrorDetailFieldsFragment["maxSizeBytes"];
  public readonly message: CustomerCardInstanceCardTooBigErrorDetailFieldsFragment["message"];
  public readonly sizeBytes: CustomerCardInstanceCardTooBigErrorDetailFieldsFragment["sizeBytes"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceCardTooBigErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.cardKey = data.cardKey;
    this.maxSizeBytes = data.maxSizeBytes;
    this.message = data.message;
    this.sizeBytes = data.sizeBytes;
  }
}

export class CustomerCardInstanceErrorModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceErrorFieldsFragment;
  public readonly __typename = "CustomerCardInstanceError" as const;

  public readonly createdAt: CustomerCardInstanceErrorFieldsFragment["createdAt"];
  public readonly customerId: CustomerCardInstanceErrorFieldsFragment["customerId"];
  public readonly id: CustomerCardInstanceErrorFieldsFragment["id"];
  public readonly threadId: CustomerCardInstanceErrorFieldsFragment["threadId"];
  public readonly updatedAt: CustomerCardInstanceErrorFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly errorDetail: CustomerCardInstanceCardTooBigErrorDetailModel | CustomerCardInstanceMissingCardErrorDetailModel | CustomerCardInstanceRequestErrorDetailModel | CustomerCardInstanceResponseBodyErrorDetailModel | CustomerCardInstanceStatusCodeErrorDetailModel | CustomerCardInstanceTimeoutErrorDetailModel | CustomerCardInstanceUnknownErrorDetailModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceErrorFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerId = data.customerId;
    this.id = data.id;
    this.threadId = data.threadId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.errorDetail = (() => {
    switch ((data.errorDetail as any).__typename) {
      case "CustomerCardInstanceCardTooBigErrorDetail": return new CustomerCardInstanceCardTooBigErrorDetailModel(client, data.errorDetail as any);
      case "CustomerCardInstanceMissingCardErrorDetail": return new CustomerCardInstanceMissingCardErrorDetailModel(client, data.errorDetail as any);
      case "CustomerCardInstanceRequestErrorDetail": return new CustomerCardInstanceRequestErrorDetailModel(client, data.errorDetail as any);
      case "CustomerCardInstanceResponseBodyErrorDetail": return new CustomerCardInstanceResponseBodyErrorDetailModel(client, data.errorDetail as any);
      case "CustomerCardInstanceStatusCodeErrorDetail": return new CustomerCardInstanceStatusCodeErrorDetailModel(client, data.errorDetail as any);
      case "CustomerCardInstanceTimeoutErrorDetail": return new CustomerCardInstanceTimeoutErrorDetailModel(client, data.errorDetail as any);
      case "CustomerCardInstanceUnknownErrorDetail": return new CustomerCardInstanceUnknownErrorDetailModel(client, data.errorDetail as any);
      default: return data.errorDetail as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customerCardConfig(): Promise<CustomerCardConfigModel | undefined> {
    const id = this._data.customerCardConfig?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerCardConfigQuery, CustomerCardConfigQueryVariables>(
      CustomerCardConfigDocument,
      { customerCardConfigId: id } as CustomerCardConfigQueryVariables
    ).then(r => r.customerCardConfig ? new CustomerCardConfigModel(this._client, r.customerCardConfig) : undefined);
  }
}

export class CustomerCardInstanceLoadedModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceLoadedFieldsFragment;
  public readonly __typename = "CustomerCardInstanceLoaded" as const;

  public readonly createdAt: CustomerCardInstanceLoadedFieldsFragment["createdAt"];
  public readonly customerId: CustomerCardInstanceLoadedFieldsFragment["customerId"];
  public readonly expiresAt: CustomerCardInstanceLoadedFieldsFragment["expiresAt"];
  public readonly id: CustomerCardInstanceLoadedFieldsFragment["id"];
  public readonly loadedAt: CustomerCardInstanceLoadedFieldsFragment["loadedAt"];
  public readonly threadId: CustomerCardInstanceLoadedFieldsFragment["threadId"];
  public readonly updatedAt: CustomerCardInstanceLoadedFieldsFragment["updatedAt"];
  public readonly components: (ComponentBadgeModel | { __typename: "ComponentContainer" } | ComponentCopyButtonModel | ComponentDateTimeModel | ComponentDividerModel | ComponentLinkButtonModel | ComponentPlainTextModel | { __typename: "ComponentRow" } | ComponentSpacerModel | ComponentTextModel | { __typename: "ComponentUser" } | ComponentWorkflowButtonModel)[];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceLoadedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerId = data.customerId;
    this.expiresAt = data.expiresAt;
    this.id = data.id;
    this.loadedAt = data.loadedAt;
    this.threadId = data.threadId;
    this.updatedAt = data.updatedAt;
    this.components = ((data.components as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "ComponentBadge": return new ComponentBadgeModel(client, item as any);
      case "ComponentContainer": return item as any;
      case "ComponentCopyButton": return new ComponentCopyButtonModel(client, item as any);
      case "ComponentDateTime": return new ComponentDateTimeModel(client, item as any);
      case "ComponentDivider": return new ComponentDividerModel(client, item as any);
      case "ComponentLinkButton": return new ComponentLinkButtonModel(client, item as any);
      case "ComponentPlainText": return new ComponentPlainTextModel(client, item as any);
      case "ComponentRow": return item as any;
      case "ComponentSpacer": return new ComponentSpacerModel(client, { ...item as any, size: (item as any).componentSpacerSize } as any);
      case "ComponentText": return new ComponentTextModel(client, { ...item as any, size: (item as any).componentTextSize } as any);
      case "ComponentUser": return item as any;
      case "ComponentWorkflowButton": return new ComponentWorkflowButtonModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customerCardConfig(): Promise<CustomerCardConfigModel | undefined> {
    const id = this._data.customerCardConfig?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerCardConfigQuery, CustomerCardConfigQueryVariables>(
      CustomerCardConfigDocument,
      { customerCardConfigId: id } as CustomerCardConfigQueryVariables
    ).then(r => r.customerCardConfig ? new CustomerCardConfigModel(this._client, r.customerCardConfig) : undefined);
  }
}

export class CustomerCardInstanceLoadingModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceLoadingFieldsFragment;
  public readonly __typename = "CustomerCardInstanceLoading" as const;

  public readonly createdAt: CustomerCardInstanceLoadingFieldsFragment["createdAt"];
  public readonly customerId: CustomerCardInstanceLoadingFieldsFragment["customerId"];
  public readonly id: CustomerCardInstanceLoadingFieldsFragment["id"];
  public readonly threadId: CustomerCardInstanceLoadingFieldsFragment["threadId"];
  public readonly updatedAt: CustomerCardInstanceLoadingFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceLoadingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerId = data.customerId;
    this.id = data.id;
    this.threadId = data.threadId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customerCardConfig(): Promise<CustomerCardConfigModel | undefined> {
    const id = this._data.customerCardConfig?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerCardConfigQuery, CustomerCardConfigQueryVariables>(
      CustomerCardConfigDocument,
      { customerCardConfigId: id } as CustomerCardConfigQueryVariables
    ).then(r => r.customerCardConfig ? new CustomerCardConfigModel(this._client, r.customerCardConfig) : undefined);
  }
}

export class CustomerCardInstanceMissingCardErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceMissingCardErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceMissingCardErrorDetail" as const;

  public readonly cardKey: CustomerCardInstanceMissingCardErrorDetailFieldsFragment["cardKey"];
  public readonly message: CustomerCardInstanceMissingCardErrorDetailFieldsFragment["message"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceMissingCardErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.cardKey = data.cardKey;
    this.message = data.message;
  }
}

export class CustomerCardInstanceRequestErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceRequestErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceRequestErrorDetail" as const;

  public readonly errorCode: CustomerCardInstanceRequestErrorDetailFieldsFragment["errorCode"];
  public readonly message: CustomerCardInstanceRequestErrorDetailFieldsFragment["message"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceRequestErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.errorCode = data.errorCode;
    this.message = data.message;
  }
}

export class CustomerCardInstanceResponseBodyErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceResponseBodyErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceResponseBodyErrorDetail" as const;

  public readonly message: CustomerCardInstanceResponseBodyErrorDetailFieldsFragment["message"];
  /** @deprecated No longer supported, returns dummy data */
  public readonly responseBody: CustomerCardInstanceResponseBodyErrorDetailFieldsFragment["responseBody"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceResponseBodyErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.message = data.message;
    this.responseBody = data.responseBody;
  }
}

export class CustomerCardInstanceStatusCodeErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceStatusCodeErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceStatusCodeErrorDetail" as const;

  public readonly message: CustomerCardInstanceStatusCodeErrorDetailFieldsFragment["message"];
  /** @deprecated No longer supported, returns dummy data */
  public readonly responseBody: CustomerCardInstanceStatusCodeErrorDetailFieldsFragment["responseBody"];
  public readonly statusCode: CustomerCardInstanceStatusCodeErrorDetailFieldsFragment["statusCode"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceStatusCodeErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.message = data.message;
    this.responseBody = data.responseBody;
    this.statusCode = data.statusCode;
  }
}

export class CustomerCardInstanceTimeoutErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceTimeoutErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceTimeoutErrorDetail" as const;

  public readonly message: CustomerCardInstanceTimeoutErrorDetailFieldsFragment["message"];
  public readonly timeoutSeconds: CustomerCardInstanceTimeoutErrorDetailFieldsFragment["timeoutSeconds"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceTimeoutErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.message = data.message;
    this.timeoutSeconds = data.timeoutSeconds;
  }
}

export class CustomerCardInstanceUnknownErrorDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerCardInstanceUnknownErrorDetailFieldsFragment;
  public readonly __typename = "CustomerCardInstanceUnknownErrorDetail" as const;

  public readonly message: CustomerCardInstanceUnknownErrorDetailFieldsFragment["message"];

  constructor(client: PlainGraphQLClient, data: CustomerCardInstanceUnknownErrorDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.message = data.message;
  }
}

export class CustomerEventModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerEventFieldsFragment;
  public readonly __typename = "CustomerEvent" as const;

  public readonly createdAt: CustomerEventFieldsFragment["createdAt"];
  public readonly customerId: CustomerEventFieldsFragment["customerId"];
  public readonly id: CustomerEventFieldsFragment["id"];
  public readonly isCollapsed: CustomerEventFieldsFragment["isCollapsed"];
  public readonly title: CustomerEventFieldsFragment["title"];
  public readonly updatedAt: CustomerEventFieldsFragment["updatedAt"];
  public readonly components: (ComponentBadgeModel | { __typename: "ComponentContainer" } | ComponentCopyButtonModel | ComponentDateTimeModel | ComponentDividerModel | ComponentLinkButtonModel | ComponentPlainTextModel | { __typename: "ComponentRow" } | ComponentSpacerModel | ComponentTextModel | { __typename: "ComponentUser" } | ComponentWorkflowButtonModel)[];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerEventFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerId = data.customerId;
    this.id = data.id;
    this.isCollapsed = data.isCollapsed;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.components = ((data.components as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "ComponentBadge": return new ComponentBadgeModel(client, item as any);
      case "ComponentContainer": return item as any;
      case "ComponentCopyButton": return new ComponentCopyButtonModel(client, item as any);
      case "ComponentDateTime": return new ComponentDateTimeModel(client, item as any);
      case "ComponentDivider": return new ComponentDividerModel(client, item as any);
      case "ComponentLinkButton": return new ComponentLinkButtonModel(client, item as any);
      case "ComponentPlainText": return new ComponentPlainTextModel(client, item as any);
      case "ComponentRow": return item as any;
      case "ComponentSpacer": return new ComponentSpacerModel(client, { ...item as any, size: (item as any).componentSpacerSize } as any);
      case "ComponentText": return new ComponentTextModel(client, { ...item as any, size: (item as any).componentTextSize } as any);
      case "ComponentUser": return item as any;
      case "ComponentWorkflowButton": return new ComponentWorkflowButtonModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class CustomerEventEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerEventEntryFieldsFragment;
  public readonly __typename = "CustomerEventEntry" as const;

  public readonly customerId: CustomerEventEntryFieldsFragment["customerId"];
  public readonly externalId: CustomerEventEntryFieldsFragment["externalId"];
  public readonly isCollapsed: CustomerEventEntryFieldsFragment["isCollapsed"];
  public readonly timelineEventId: CustomerEventEntryFieldsFragment["timelineEventId"];
  public readonly title: CustomerEventEntryFieldsFragment["title"];
  public readonly components: (ComponentBadgeModel | { __typename: "ComponentContainer" } | ComponentCopyButtonModel | ComponentDateTimeModel | ComponentDividerModel | ComponentLinkButtonModel | ComponentPlainTextModel | { __typename: "ComponentRow" } | ComponentSpacerModel | ComponentTextModel | { __typename: "ComponentUser" } | ComponentWorkflowButtonModel)[];

  constructor(client: PlainGraphQLClient, data: CustomerEventEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.externalId = data.externalId;
    this.isCollapsed = data.isCollapsed;
    this.timelineEventId = data.timelineEventId;
    this.title = data.title;
    this.components = ((data.components as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "ComponentBadge": return new ComponentBadgeModel(client, item as any);
      case "ComponentContainer": return item as any;
      case "ComponentCopyButton": return new ComponentCopyButtonModel(client, item as any);
      case "ComponentDateTime": return new ComponentDateTimeModel(client, item as any);
      case "ComponentDivider": return new ComponentDividerModel(client, item as any);
      case "ComponentLinkButton": return new ComponentLinkButtonModel(client, item as any);
      case "ComponentPlainText": return new ComponentPlainTextModel(client, item as any);
      case "ComponentRow": return item as any;
      case "ComponentSpacer": return new ComponentSpacerModel(client, { ...item as any, size: (item as any).componentSpacerSize } as any);
      case "ComponentText": return new ComponentTextModel(client, { ...item as any, size: (item as any).componentTextSize } as any);
      case "ComponentUser": return item as any;
      case "ComponentWorkflowButton": return new ComponentWorkflowButtonModel(client, item as any);
      default: return item as any;
    }
  })());
  }
}

export class CustomerGroupModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerGroupFieldsFragment;
  public readonly __typename = "CustomerGroup" as const;

  public readonly color: CustomerGroupFieldsFragment["color"];
  public readonly createdAt: CustomerGroupFieldsFragment["createdAt"];
  public readonly externalId: CustomerGroupFieldsFragment["externalId"];
  public readonly id: CustomerGroupFieldsFragment["id"];
  public readonly key: CustomerGroupFieldsFragment["key"];
  public readonly name: CustomerGroupFieldsFragment["name"];
  public readonly updatedAt: CustomerGroupFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerGroupFieldsFragment) {
    this._client = client;
    this._data = data;
    this.color = data.color;
    this.createdAt = data.createdAt;
    this.externalId = data.externalId;
    this.id = data.id;
    this.key = data.key;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class CustomerGroupMembershipModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerGroupMembershipFieldsFragment;
  public readonly __typename = "CustomerGroupMembership" as const;

  public readonly createdAt: CustomerGroupMembershipFieldsFragment["createdAt"];
  public readonly customerId: CustomerGroupMembershipFieldsFragment["customerId"];
  public readonly updatedAt: CustomerGroupMembershipFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerGroupMembershipFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerId = data.customerId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customerGroup(): Promise<CustomerGroupModel | undefined> {
    const id = this._data.customerGroup?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerGroupQuery, CustomerGroupQueryVariables>(
      CustomerGroupDocument,
      { customerGroupId: id } as CustomerGroupQueryVariables
    ).then(r => r.customerGroup ? new CustomerGroupModel(this._client, r.customerGroup) : undefined);
  }
}

export class CustomerSurveyModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveyFieldsFragment;
  public readonly __typename = "CustomerSurvey" as const;

  public readonly conditionsOperator: CustomerSurveyFieldsFragment["conditionsOperator"];
  public readonly createdAt: CustomerSurveyFieldsFragment["createdAt"];
  public readonly customerIntervalDays: CustomerSurveyFieldsFragment["customerIntervalDays"];
  public readonly id: CustomerSurveyFieldsFragment["id"];
  public readonly isEnabled: CustomerSurveyFieldsFragment["isEnabled"];
  public readonly name: CustomerSurveyFieldsFragment["name"];
  public readonly order: CustomerSurveyFieldsFragment["order"];
  public readonly responseDelayMinutes: CustomerSurveyFieldsFragment["responseDelayMinutes"];
  public readonly updatedAt: CustomerSurveyFieldsFragment["updatedAt"];
  public readonly conditions: (CustomerSurveyLabelConditionModel | CustomerSurveyMessageSourceConditionModel | CustomerSurveyPrioritiesConditionModel | CustomerSurveySupportEmailsConditionModel | CustomerSurveyTiersConditionModel)[];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly template: CsatCustomerSurveyTemplateModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomerSurveyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.conditionsOperator = data.conditionsOperator;
    this.createdAt = data.createdAt;
    this.customerIntervalDays = data.customerIntervalDays;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.name = data.name;
    this.order = data.order;
    this.responseDelayMinutes = data.responseDelayMinutes;
    this.updatedAt = data.updatedAt;
    this.conditions = ((data.conditions as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "CustomerSurveyLabelCondition": return new CustomerSurveyLabelConditionModel(client, item as any);
      case "CustomerSurveyMessageSourceCondition": return new CustomerSurveyMessageSourceConditionModel(client, item as any);
      case "CustomerSurveyPrioritiesCondition": return new CustomerSurveyPrioritiesConditionModel(client, item as any);
      case "CustomerSurveySupportEmailsCondition": return new CustomerSurveySupportEmailsConditionModel(client, item as any);
      case "CustomerSurveyTiersCondition": return new CustomerSurveyTiersConditionModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.template = (() => {
    switch ((data.template as any).__typename) {
      case "CsatCustomerSurveyTemplate": return new CsatCustomerSurveyTemplateModel(client, data.template as any);
      default: return data.template as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class CustomerSurveyLabelConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveyLabelConditionFieldsFragment;
  public readonly __typename = "CustomerSurveyLabelCondition" as const;

  public readonly labelTypeIds: CustomerSurveyLabelConditionFieldsFragment["labelTypeIds"];
  public readonly operator: CustomerSurveyLabelConditionFieldsFragment["operator"];

  constructor(client: PlainGraphQLClient, data: CustomerSurveyLabelConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.labelTypeIds = data.labelTypeIds;
    this.operator = data.operator;
  }
}

export class CustomerSurveyMessageSourceConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveyMessageSourceConditionFieldsFragment;
  public readonly __typename = "CustomerSurveyMessageSourceCondition" as const;

  public readonly messageSource: CustomerSurveyMessageSourceConditionFieldsFragment["messageSource"];
  public readonly operator: CustomerSurveyMessageSourceConditionFieldsFragment["operator"];

  constructor(client: PlainGraphQLClient, data: CustomerSurveyMessageSourceConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.messageSource = data.messageSource;
    this.operator = data.operator;
  }
}

export class CustomerSurveyPrioritiesConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveyPrioritiesConditionFieldsFragment;
  public readonly __typename = "CustomerSurveyPrioritiesCondition" as const;

  public readonly operator: CustomerSurveyPrioritiesConditionFieldsFragment["operator"];
  public readonly priorities: CustomerSurveyPrioritiesConditionFieldsFragment["priorities"];

  constructor(client: PlainGraphQLClient, data: CustomerSurveyPrioritiesConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.operator = data.operator;
    this.priorities = data.priorities;
  }
}

export class CustomerSurveyRequestedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveyRequestedEntryFieldsFragment;
  public readonly __typename = "CustomerSurveyRequestedEntry" as const;

  public readonly customerId: CustomerSurveyRequestedEntryFieldsFragment["customerId"];
  public readonly customerSurveyId: CustomerSurveyRequestedEntryFieldsFragment["customerSurveyId"];
  public readonly surveyResponseId: CustomerSurveyRequestedEntryFieldsFragment["surveyResponseId"];
  public readonly surveyResponsePublicId: CustomerSurveyRequestedEntryFieldsFragment["surveyResponsePublicId"];
  public readonly threadId: CustomerSurveyRequestedEntryFieldsFragment["threadId"];

  constructor(client: PlainGraphQLClient, data: CustomerSurveyRequestedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.customerSurveyId = data.customerSurveyId;
    this.surveyResponseId = data.surveyResponseId;
    this.surveyResponsePublicId = data.surveyResponsePublicId;
    this.threadId = data.threadId;
  }
}

export class CustomerSurveySupportEmailsConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveySupportEmailsConditionFieldsFragment;
  public readonly __typename = "CustomerSurveySupportEmailsCondition" as const;

  public readonly operator: CustomerSurveySupportEmailsConditionFieldsFragment["operator"];
  public readonly supportEmailAddresses: CustomerSurveySupportEmailsConditionFieldsFragment["supportEmailAddresses"];

  constructor(client: PlainGraphQLClient, data: CustomerSurveySupportEmailsConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.operator = data.operator;
    this.supportEmailAddresses = data.supportEmailAddresses;
  }
}

export class CustomerSurveyTiersConditionModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomerSurveyTiersConditionFieldsFragment;
  public readonly __typename = "CustomerSurveyTiersCondition" as const;

  public readonly operator: CustomerSurveyTiersConditionFieldsFragment["operator"];
  public readonly tierIds: CustomerSurveyTiersConditionFieldsFragment["tierIds"];

  constructor(client: PlainGraphQLClient, data: CustomerSurveyTiersConditionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.operator = data.operator;
    this.tierIds = data.tierIds;
  }
}

export class CustomRoleModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomRoleFieldsFragment;
  public readonly __typename = "CustomRole" as const;

  public readonly createdAt: CustomRoleFieldsFragment["createdAt"];
  public readonly description: CustomRoleFieldsFragment["description"];
  public readonly id: CustomRoleFieldsFragment["id"];
  public readonly name: CustomRoleFieldsFragment["name"];
  public readonly permissionsPreset: CustomRoleFieldsFragment["permissionsPreset"];
  public readonly priority: CustomRoleFieldsFragment["priority"];
  public readonly scopeDefinitions: CustomRoleFieldsFragment["scopeDefinitions"];
  public readonly updatedAt: CustomRoleFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomRoleFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.name = data.name;
    this.permissionsPreset = data.permissionsPreset;
    this.priority = data.priority;
    this.scopeDefinitions = data.scopeDefinitions;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class CustomSidekickSkillModel {
  protected _client: PlainGraphQLClient;
  protected _data: CustomSidekickSkillFieldsFragment;
  public readonly __typename = "CustomSidekickSkill" as const;

  public readonly createdAt: CustomSidekickSkillFieldsFragment["createdAt"];
  public readonly customSkillId: CustomSidekickSkillFieldsFragment["customSkillId"];
  public readonly description: CustomSidekickSkillFieldsFragment["description"];
  public readonly displayName: CustomSidekickSkillFieldsFragment["displayName"];
  public readonly isEnabled: CustomSidekickSkillFieldsFragment["isEnabled"];
  public readonly name: CustomSidekickSkillFieldsFragment["name"];
  public readonly updatedAt: CustomSidekickSkillFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: CustomSidekickSkillFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customSkillId = data.customSkillId;
    this.description = data.description;
    this.displayName = data.displayName;
    this.isEnabled = data.isEnabled;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class DashboardModel {
  protected _client: PlainGraphQLClient;
  protected _data: DashboardFieldsFragment;
  public readonly __typename = "Dashboard" as const;

  public readonly createdAt: DashboardFieldsFragment["createdAt"];
  public readonly globalFilters: DashboardFieldsFragment["globalFilters"];
  public readonly id: DashboardFieldsFragment["id"];
  public readonly name: DashboardFieldsFragment["name"];
  public readonly updatedAt: DashboardFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly globalRange: DashboardCustomRangeModel | DashboardPresetRangeModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: DashboardFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.globalFilters = data.globalFilters;
    this.id = data.id;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.globalRange = (() => {
    switch ((data.globalRange as any).__typename) {
      case "DashboardCustomRange": return new DashboardCustomRangeModel(client, data.globalRange as any);
      case "DashboardPresetRange": return new DashboardPresetRangeModel(client, data.globalRange as any);
      default: return data.globalRange as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class DashboardCustomRangeModel {
  protected _client: PlainGraphQLClient;
  protected _data: DashboardCustomRangeFieldsFragment;
  public readonly __typename = "DashboardCustomRange" as const;

  public readonly from: DashboardCustomRangeFieldsFragment["from"];
  public readonly to: DashboardCustomRangeFieldsFragment["to"];

  constructor(client: PlainGraphQLClient, data: DashboardCustomRangeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.from = data.from;
    this.to = data.to;
  }
}

export class DashboardPresetRangeModel {
  protected _client: PlainGraphQLClient;
  protected _data: DashboardPresetRangeFieldsFragment;
  public readonly __typename = "DashboardPresetRange" as const;

  public readonly duration: DashboardPresetRangeFieldsFragment["duration"];

  constructor(client: PlainGraphQLClient, data: DashboardPresetRangeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.duration = data.duration;
  }
}

export class DefaultServiceIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: DefaultServiceIntegrationFieldsFragment;
  public readonly __typename = "DefaultServiceIntegration" as const;

  public readonly key: DefaultServiceIntegrationFieldsFragment["key"];
  public readonly name: DefaultServiceIntegrationFieldsFragment["name"];

  constructor(client: PlainGraphQLClient, data: DefaultServiceIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.key = data.key;
    this.name = data.name;
  }
}

export class DeletedCustomerActorModel {
  protected _client: PlainGraphQLClient;
  protected _data: DeletedCustomerActorFieldsFragment;
  public readonly __typename = "DeletedCustomerActor" as const;

  public readonly customerId: DeletedCustomerActorFieldsFragment["customerId"];

  constructor(client: PlainGraphQLClient, data: DeletedCustomerActorFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
  }
}

export class DeletedThreadModel {
  protected _client: PlainGraphQLClient;
  protected _data: DeletedThreadFieldsFragment;
  public readonly __typename = "DeletedThread" as const;

  public readonly deletedAt: DeletedThreadFieldsFragment["deletedAt"];
  public readonly threadId: DeletedThreadFieldsFragment["threadId"];

  constructor(client: PlainGraphQLClient, data: DeletedThreadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.deletedAt = data.deletedAt;
    this.threadId = data.threadId;
  }
}

export class DiscordCustomerIdentityModel {
  protected _client: PlainGraphQLClient;
  protected _data: DiscordCustomerIdentityFieldsFragment;
  public readonly __typename = "DiscordCustomerIdentity" as const;

  public readonly discordUserId: DiscordCustomerIdentityFieldsFragment["discordUserId"];

  constructor(client: PlainGraphQLClient, data: DiscordCustomerIdentityFieldsFragment) {
    this._client = client;
    this._data = data;
    this.discordUserId = data.discordUserId;
  }
}

export class DiscordMessageModel {
  protected _client: PlainGraphQLClient;
  protected _data: DiscordMessageFieldsFragment;
  public readonly __typename = "DiscordMessage" as const;

  public readonly createdAt: DiscordMessageFieldsFragment["createdAt"];
  public readonly deletedOnDiscordAt: DiscordMessageFieldsFragment["deletedOnDiscordAt"];
  public readonly discordMessageId: DiscordMessageFieldsFragment["discordMessageId"];
  public readonly discordMessageLink: DiscordMessageFieldsFragment["discordMessageLink"];
  public readonly lastEditedOnDiscordAt: DiscordMessageFieldsFragment["lastEditedOnDiscordAt"];
  public readonly markdownContent: DiscordMessageFieldsFragment["markdownContent"];
  public readonly updatedAt: DiscordMessageFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: DiscordMessageFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.deletedOnDiscordAt = data.deletedOnDiscordAt;
    this.discordMessageId = data.discordMessageId;
    this.discordMessageLink = data.discordMessageLink;
    this.lastEditedOnDiscordAt = data.lastEditedOnDiscordAt;
    this.markdownContent = data.markdownContent;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class DiscordMessageEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: DiscordMessageEntryFieldsFragment;
  public readonly __typename = "DiscordMessageEntry" as const;

  public readonly customerId: DiscordMessageEntryFieldsFragment["customerId"];
  public readonly deletedOnDiscordAt: DiscordMessageEntryFieldsFragment["deletedOnDiscordAt"];
  public readonly discordMessageId: DiscordMessageEntryFieldsFragment["discordMessageId"];
  public readonly discordMessageLink: DiscordMessageEntryFieldsFragment["discordMessageLink"];
  public readonly lastEditedOnDiscordAt: DiscordMessageEntryFieldsFragment["lastEditedOnDiscordAt"];
  public readonly markdownContent: DiscordMessageEntryFieldsFragment["markdownContent"];

  constructor(client: PlainGraphQLClient, data: DiscordMessageEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.deletedOnDiscordAt = data.deletedOnDiscordAt;
    this.discordMessageId = data.discordMessageId;
    this.discordMessageLink = data.discordMessageLink;
    this.lastEditedOnDiscordAt = data.lastEditedOnDiscordAt;
    this.markdownContent = data.markdownContent;
  }
}

export class DiscordThreadChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: DiscordThreadChannelDetailsFieldsFragment;
  public readonly __typename = "DiscordThreadChannelDetails" as const;

  public readonly discordChannelId: DiscordThreadChannelDetailsFieldsFragment["discordChannelId"];
  public readonly discordChannelName: DiscordThreadChannelDetailsFieldsFragment["discordChannelName"];
  public readonly discordGuildId: DiscordThreadChannelDetailsFieldsFragment["discordGuildId"];

  constructor(client: PlainGraphQLClient, data: DiscordThreadChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.discordChannelId = data.discordChannelId;
    this.discordChannelName = data.discordChannelName;
    this.discordGuildId = data.discordGuildId;
  }
}

export class DiscussionResolvedNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: DiscussionResolvedNotificationDetailFieldsFragment;
  public readonly __typename = "DiscussionResolvedNotificationDetail" as const;

  public readonly threadDiscussionId: DiscussionResolvedNotificationDetailFieldsFragment["threadDiscussionId"];
  public readonly threadId: DiscussionResolvedNotificationDetailFieldsFragment["threadId"];

  constructor(client: PlainGraphQLClient, data: DiscussionResolvedNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.threadDiscussionId = data.threadDiscussionId;
    this.threadId = data.threadId;
  }
}

export class EmailModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailFieldsFragment;
  public readonly __typename = "Email" as const;

  public readonly category: EmailFieldsFragment["category"];
  public readonly createdAt: EmailFieldsFragment["createdAt"];
  public readonly from: EmailFieldsFragment["from"];
  public readonly id: EmailFieldsFragment["id"];
  public readonly inReplyToEmailId: EmailFieldsFragment["inReplyToEmailId"];
  public readonly markdownContent: EmailFieldsFragment["markdownContent"];
  public readonly subject: EmailFieldsFragment["subject"];
  public readonly textContent: EmailFieldsFragment["textContent"];
  public readonly threadDiscussionId: EmailFieldsFragment["threadDiscussionId"];
  public readonly to: EmailFieldsFragment["to"];
  public readonly updatedAt: EmailFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: EmailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.category = data.category;
    this.createdAt = data.createdAt;
    this.from = data.from;
    this.id = data.id;
    this.inReplyToEmailId = data.inReplyToEmailId;
    this.markdownContent = data.markdownContent;
    this.subject = data.subject;
    this.textContent = data.textContent;
    this.threadDiscussionId = data.threadDiscussionId;
    this.to = data.to;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customer(): Promise<CustomerModel | undefined> {
    const id = this._data.customer?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerQuery, CustomerQueryVariables>(
      CustomerDocument,
      { customerId: id } as CustomerQueryVariables
    ).then(r => r.customer ? new CustomerModel(this._client, r.customer) : undefined);
  }

  public get thread(): Promise<ThreadModel | undefined> {
    const id = this._data.thread?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ThreadQuery, ThreadQueryVariables>(
      ThreadDocument,
      { threadId: id } as ThreadQueryVariables
    ).then(r => r.thread ? new ThreadModel(this._client, r.thread) : undefined);
  }
}

export class EmailBounceNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailBounceNotificationDetailFieldsFragment;
  public readonly __typename = "EmailBounceNotificationDetail" as const;

  public readonly threadId: EmailBounceNotificationDetailFieldsFragment["threadId"];

  constructor(client: PlainGraphQLClient, data: EmailBounceNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.threadId = data.threadId;
  }
}

export class EmailCustomerIdentityModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailCustomerIdentityFieldsFragment;
  public readonly __typename = "EmailCustomerIdentity" as const;

  public readonly email: EmailCustomerIdentityFieldsFragment["email"];

  constructor(client: PlainGraphQLClient, data: EmailCustomerIdentityFieldsFragment) {
    this._client = client;
    this._data = data;
    this.email = data.email;
  }
}

export class EmailEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailEntryFieldsFragment;
  public readonly __typename = "EmailEntry" as const;

  public readonly authenticity: EmailEntryFieldsFragment["authenticity"];
  public readonly category: EmailEntryFieldsFragment["category"];
  public readonly emailId: EmailEntryFieldsFragment["emailId"];
  public readonly from: EmailEntryFieldsFragment["from"];
  public readonly fullMarkdownContent: EmailEntryFieldsFragment["fullMarkdownContent"];
  public readonly fullTextContent: EmailEntryFieldsFragment["fullTextContent"];
  public readonly hasMoreMarkdownContent: EmailEntryFieldsFragment["hasMoreMarkdownContent"];
  public readonly hasMoreTextContent: EmailEntryFieldsFragment["hasMoreTextContent"];
  public readonly isStartOfThread: EmailEntryFieldsFragment["isStartOfThread"];
  public readonly markdownContent: EmailEntryFieldsFragment["markdownContent"];
  public readonly receivedAt: EmailEntryFieldsFragment["receivedAt"];
  public readonly sendStatus: EmailEntryFieldsFragment["sendStatus"];
  public readonly sentAt: EmailEntryFieldsFragment["sentAt"];
  public readonly subject: EmailEntryFieldsFragment["subject"];
  public readonly textContent: EmailEntryFieldsFragment["textContent"];
  public readonly to: EmailEntryFieldsFragment["to"];

  constructor(client: PlainGraphQLClient, data: EmailEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.authenticity = data.authenticity;
    this.category = data.category;
    this.emailId = data.emailId;
    this.from = data.from;
    this.fullMarkdownContent = data.fullMarkdownContent;
    this.fullTextContent = data.fullTextContent;
    this.hasMoreMarkdownContent = data.hasMoreMarkdownContent;
    this.hasMoreTextContent = data.hasMoreTextContent;
    this.isStartOfThread = data.isStartOfThread;
    this.markdownContent = data.markdownContent;
    this.receivedAt = data.receivedAt;
    this.sendStatus = data.sendStatus;
    this.sentAt = data.sentAt;
    this.subject = data.subject;
    this.textContent = data.textContent;
    this.to = data.to;
  }
}

export class EmailPreviewUrlModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailPreviewUrlFieldsFragment;
  public readonly __typename = "EmailPreviewUrl" as const;

  public readonly expiresAt: EmailPreviewUrlFieldsFragment["expiresAt"];
  public readonly previewUrl: EmailPreviewUrlFieldsFragment["previewUrl"];

  constructor(client: PlainGraphQLClient, data: EmailPreviewUrlFieldsFragment) {
    this._client = client;
    this._data = data;
    this.expiresAt = data.expiresAt;
    this.previewUrl = data.previewUrl;
  }
}

export class EmailSignatureModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailSignatureFieldsFragment;
  public readonly __typename = "EmailSignature" as const;

  public readonly createdAt: EmailSignatureFieldsFragment["createdAt"];
  public readonly markdown: EmailSignatureFieldsFragment["markdown"];
  public readonly text: EmailSignatureFieldsFragment["text"];
  public readonly updatedAt: EmailSignatureFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: EmailSignatureFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.markdown = data.markdown;
    this.text = data.text;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class EmailSuppressionModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmailSuppressionFieldsFragment;
  public readonly __typename = "EmailSuppression" as const;

  public readonly createdAt: EmailSuppressionFieldsFragment["createdAt"];
  public readonly emailAddress: EmailSuppressionFieldsFragment["emailAddress"];
  public readonly isRemovable: EmailSuppressionFieldsFragment["isRemovable"];
  public readonly reason: EmailSuppressionFieldsFragment["reason"];

  constructor(client: PlainGraphQLClient, data: EmailSuppressionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.emailAddress = data.emailAddress;
    this.isRemovable = data.isRemovable;
    this.reason = data.reason;
  }
}

export class EmbedTokenModel {
  protected _client: PlainGraphQLClient;
  protected _data: EmbedTokenFieldsFragment;
  public readonly __typename = "EmbedToken" as const;

  public readonly expiresAt: EmbedTokenFieldsFragment["expiresAt"];
  public readonly jwksUrl: EmbedTokenFieldsFragment["jwksUrl"];
  public readonly token: EmbedTokenFieldsFragment["token"];

  constructor(client: PlainGraphQLClient, data: EmbedTokenFieldsFragment) {
    this._client = client;
    this._data = data;
    this.expiresAt = data.expiresAt;
    this.jwksUrl = data.jwksUrl;
    this.token = data.token;
  }
}

export class EscalationPathModel {
  protected _client: PlainGraphQLClient;
  protected _data: EscalationPathFieldsFragment;
  public readonly __typename = "EscalationPath" as const;

  public readonly createdAt: EscalationPathFieldsFragment["createdAt"];
  public readonly description: EscalationPathFieldsFragment["description"];
  public readonly id: EscalationPathFieldsFragment["id"];
  public readonly name: EscalationPathFieldsFragment["name"];
  public readonly updatedAt: EscalationPathFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly steps: (EscalationPathStepLabelTypeModel | EscalationPathStepUserModel)[];
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: EscalationPathFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.steps = ((data.steps as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "EscalationPathStepLabelType": return new EscalationPathStepLabelTypeModel(client, item as any);
      case "EscalationPathStepUser": return new EscalationPathStepUserModel(client, item as any);
      default: return item as any;
    }
  })());
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class EscalationPathStepLabelTypeModel {
  protected _client: PlainGraphQLClient;
  protected _data: EscalationPathStepLabelTypeFieldsFragment;
  public readonly __typename = "EscalationPathStepLabelType" as const;

  public readonly id: EscalationPathStepLabelTypeFieldsFragment["id"];

  constructor(client: PlainGraphQLClient, data: EscalationPathStepLabelTypeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.id = data.id;
  }

  public get labelType(): Promise<LabelTypeModel | undefined> {
    const id = this._data.labelType?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<LabelTypeQuery, LabelTypeQueryVariables>(
      LabelTypeDocument,
      { labelTypeId: id } as LabelTypeQueryVariables
    ).then(r => r.labelType ? new LabelTypeModel(this._client, r.labelType) : undefined);
  }
}

export class EscalationPathStepUserModel {
  protected _client: PlainGraphQLClient;
  protected _data: EscalationPathStepUserFieldsFragment;
  public readonly __typename = "EscalationPathStepUser" as const;

  public readonly id: EscalationPathStepUserFieldsFragment["id"];

  constructor(client: PlainGraphQLClient, data: EscalationPathStepUserFieldsFragment) {
    this._client = client;
    this._data = data;
    this.id = data.id;
  }

  public get user(): Promise<UserModel | undefined> {
    const id = this._data.user?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<UserQuery, UserQueryVariables>(
      UserDocument,
      { userId: id } as UserQueryVariables
    ).then(r => r.user ? new UserModel(this._client, r.user) : undefined);
  }
}

export class FavoritePageModel {
  protected _client: PlainGraphQLClient;
  protected _data: FavoritePageFieldsFragment;
  public readonly __typename = "FavoritePage" as const;

  public readonly createdAt: FavoritePageFieldsFragment["createdAt"];
  public readonly id: FavoritePageFieldsFragment["id"];
  public readonly key: FavoritePageFieldsFragment["key"];
  public readonly updatedAt: FavoritePageFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: FavoritePageFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.key = data.key;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class FirstResolutionTimeServiceLevelAgreementModel {
  protected _client: PlainGraphQLClient;
  protected _data: FirstResolutionTimeServiceLevelAgreementFieldsFragment;
  public readonly __typename = "FirstResolutionTimeServiceLevelAgreement" as const;

  public readonly createdAt: FirstResolutionTimeServiceLevelAgreementFieldsFragment["createdAt"];
  public readonly firstResolutionTimeMinutes: FirstResolutionTimeServiceLevelAgreementFieldsFragment["firstResolutionTimeMinutes"];
  public readonly id: FirstResolutionTimeServiceLevelAgreementFieldsFragment["id"];
  public readonly pauseOnStatusDetailTypes: FirstResolutionTimeServiceLevelAgreementFieldsFragment["pauseOnStatusDetailTypes"];
  public readonly threadLabelTypeIdFilter: FirstResolutionTimeServiceLevelAgreementFieldsFragment["threadLabelTypeIdFilter"];
  public readonly threadPriorityFilter: FirstResolutionTimeServiceLevelAgreementFieldsFragment["threadPriorityFilter"];
  public readonly updatedAt: FirstResolutionTimeServiceLevelAgreementFieldsFragment["updatedAt"];
  public readonly useBusinessHoursOnly: FirstResolutionTimeServiceLevelAgreementFieldsFragment["useBusinessHoursOnly"];
  public readonly breachActions: (BeforeBreachActionModel)[];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: FirstResolutionTimeServiceLevelAgreementFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.firstResolutionTimeMinutes = data.firstResolutionTimeMinutes;
    this.id = data.id;
    this.pauseOnStatusDetailTypes = data.pauseOnStatusDetailTypes;
    this.threadLabelTypeIdFilter = data.threadLabelTypeIdFilter;
    this.threadPriorityFilter = data.threadPriorityFilter;
    this.updatedAt = data.updatedAt;
    this.useBusinessHoursOnly = data.useBusinessHoursOnly;
    this.breachActions = ((data.breachActions as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "BeforeBreachAction": return new BeforeBreachActionModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class FirstResponseTimeServiceLevelAgreementModel {
  protected _client: PlainGraphQLClient;
  protected _data: FirstResponseTimeServiceLevelAgreementFieldsFragment;
  public readonly __typename = "FirstResponseTimeServiceLevelAgreement" as const;

  public readonly createdAt: FirstResponseTimeServiceLevelAgreementFieldsFragment["createdAt"];
  public readonly firstResponseTimeMinutes: FirstResponseTimeServiceLevelAgreementFieldsFragment["firstResponseTimeMinutes"];
  public readonly id: FirstResponseTimeServiceLevelAgreementFieldsFragment["id"];
  public readonly threadLabelTypeIdFilter: FirstResponseTimeServiceLevelAgreementFieldsFragment["threadLabelTypeIdFilter"];
  public readonly threadPriorityFilter: FirstResponseTimeServiceLevelAgreementFieldsFragment["threadPriorityFilter"];
  public readonly updatedAt: FirstResponseTimeServiceLevelAgreementFieldsFragment["updatedAt"];
  /** @deprecated Use businessHoursSchedules to see which business hours are linked to this SLA. */
  public readonly useBusinessHoursOnly: FirstResponseTimeServiceLevelAgreementFieldsFragment["useBusinessHoursOnly"];
  public readonly breachActions: (BeforeBreachActionModel)[];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: FirstResponseTimeServiceLevelAgreementFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.firstResponseTimeMinutes = data.firstResponseTimeMinutes;
    this.id = data.id;
    this.threadLabelTypeIdFilter = data.threadLabelTypeIdFilter;
    this.threadPriorityFilter = data.threadPriorityFilter;
    this.updatedAt = data.updatedAt;
    this.useBusinessHoursOnly = data.useBusinessHoursOnly;
    this.breachActions = ((data.breachActions as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "BeforeBreachAction": return new BeforeBreachActionModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class GeneratedReplyModel {
  protected _client: PlainGraphQLClient;
  protected _data: GeneratedReplyFieldsFragment;
  public readonly __typename = "GeneratedReply" as const;

  public readonly createdAt: GeneratedReplyFieldsFragment["createdAt"];
  public readonly id: GeneratedReplyFieldsFragment["id"];
  public readonly markdown: GeneratedReplyFieldsFragment["markdown"];
  /** @deprecated Use markdown instead. */
  public readonly text: GeneratedReplyFieldsFragment["text"];
  public readonly timelineEntryId: GeneratedReplyFieldsFragment["timelineEntryId"];
  public readonly updatedAt: GeneratedReplyFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: GeneratedReplyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.markdown = data.markdown;
    this.text = data.text;
    this.timelineEntryId = data.timelineEntryId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class GenericThreadLinkModel {
  protected _client: PlainGraphQLClient;
  protected _data: GenericThreadLinkFieldsFragment;
  public readonly __typename = "GenericThreadLink" as const;

  public readonly createdAt: GenericThreadLinkFieldsFragment["createdAt"];
  public readonly description: GenericThreadLinkFieldsFragment["description"];
  public readonly id: GenericThreadLinkFieldsFragment["id"];
  public readonly linkType: GenericThreadLinkFieldsFragment["linkType"];
  public readonly sourceId: GenericThreadLinkFieldsFragment["sourceId"];
  public readonly sourceStatus: GenericThreadLinkFieldsFragment["sourceStatus"];
  public readonly sourceType: GenericThreadLinkFieldsFragment["sourceType"];
  public readonly status: GenericThreadLinkFieldsFragment["status"];
  public readonly threadId: GenericThreadLinkFieldsFragment["threadId"];
  public readonly title: GenericThreadLinkFieldsFragment["title"];
  public readonly updatedAt: GenericThreadLinkFieldsFragment["updatedAt"];
  public readonly url: GenericThreadLinkFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: GenericThreadLinkFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.linkType = data.linkType;
    this.sourceId = data.sourceId;
    this.sourceStatus = data.sourceStatus;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.threadId = data.threadId;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class GithubUserAuthIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: GithubUserAuthIntegrationFieldsFragment;
  public readonly __typename = "GithubUserAuthIntegration" as const;

  public readonly createdAt: GithubUserAuthIntegrationFieldsFragment["createdAt"];
  public readonly githubUsername: GithubUserAuthIntegrationFieldsFragment["githubUsername"];
  public readonly id: GithubUserAuthIntegrationFieldsFragment["id"];
  public readonly updatedAt: GithubUserAuthIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: GithubUserAuthIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.githubUsername = data.githubUsername;
    this.id = data.id;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class HeatmapMetricModel {
  protected _client: PlainGraphQLClient;
  protected _data: HeatmapMetricFieldsFragment;
  public readonly __typename = "HeatmapMetric" as const;

  public readonly days: HeatmapMetricFieldsFragment["days"];

  constructor(client: PlainGraphQLClient, data: HeatmapMetricFieldsFragment) {
    this._client = client;
    this._data = data;
    this.days = data.days;
  }
}

export class HelpCenterModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterFieldsFragment;
  public readonly __typename = "HelpCenter" as const;

  public readonly access: HelpCenterFieldsFragment["access"];
  public readonly articleCopyOptions: HelpCenterFieldsFragment["articleCopyOptions"];
  public readonly bodyCustomJs: HelpCenterFieldsFragment["bodyCustomJs"];
  public readonly color: HelpCenterFieldsFragment["color"];
  public readonly createdAt: HelpCenterFieldsFragment["createdAt"];
  public readonly deletedAt: HelpCenterFieldsFragment["deletedAt"];
  public readonly description: HelpCenterFieldsFragment["description"];
  public readonly domainSettings: HelpCenterFieldsFragment["domainSettings"];
  public readonly headCustomJs: HelpCenterFieldsFragment["headCustomJs"];
  public readonly id: HelpCenterFieldsFragment["id"];
  public readonly internalName: HelpCenterFieldsFragment["internalName"];
  public readonly isChatEnabled: HelpCenterFieldsFragment["isChatEnabled"];
  public readonly isCustomerFacingAiEnabled: HelpCenterFieldsFragment["isCustomerFacingAiEnabled"];
  public readonly isDeleted: HelpCenterFieldsFragment["isDeleted"];
  public readonly portalSettings: HelpCenterFieldsFragment["portalSettings"];
  public readonly publicName: HelpCenterFieldsFragment["publicName"];
  public readonly publishedAt: HelpCenterFieldsFragment["publishedAt"];
  public readonly socialPreviewImage: HelpCenterFieldsFragment["socialPreviewImage"];
  public readonly type: HelpCenterFieldsFragment["type"];
  public readonly updatedAt: HelpCenterFieldsFragment["updatedAt"];
  public readonly authMechanism: HelpCenterAuthMechanismWorkosAuthkitModel | HelpCenterAuthMechanismWorkosConnectModel;
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly publishedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: HelpCenterFieldsFragment) {
    this._client = client;
    this._data = data;
    this.access = data.access;
    this.articleCopyOptions = data.articleCopyOptions;
    this.bodyCustomJs = data.bodyCustomJs;
    this.color = data.color;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.description = data.description;
    this.domainSettings = data.domainSettings;
    this.headCustomJs = data.headCustomJs;
    this.id = data.id;
    this.internalName = data.internalName;
    this.isChatEnabled = data.isChatEnabled;
    this.isCustomerFacingAiEnabled = data.isCustomerFacingAiEnabled;
    this.isDeleted = data.isDeleted;
    this.portalSettings = data.portalSettings;
    this.publicName = data.publicName;
    this.publishedAt = data.publishedAt;
    this.socialPreviewImage = data.socialPreviewImage;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.authMechanism = (() => {
    switch ((data.authMechanism as any).__typename) {
      case "HelpCenterAuthMechanismWorkosAuthkit": return new HelpCenterAuthMechanismWorkosAuthkitModel(client, data.authMechanism as any);
      case "HelpCenterAuthMechanismWorkosConnect": return new HelpCenterAuthMechanismWorkosConnectModel(client, data.authMechanism as any);
      default: return data.authMechanism as any;
    }
  })();
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.publishedBy = data.publishedBy ? (() => {
    switch ((data.publishedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.publishedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.publishedBy as any);
      case "UserActor": return new UserActorModel(client, data.publishedBy as any);
      default: return data.publishedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  async articleGroups(variables?: Omit<HelpCenterArticleGroupsQueryVariables, "id">): Promise<PlainConnection<HelpCenterArticleGroupModel>> {
    const allVars = { ...variables, id: this.id } as HelpCenterArticleGroupsQueryVariables;
    const response = await this._client.request<HelpCenterArticleGroupsQuery, HelpCenterArticleGroupsQueryVariables>(
      HelpCenterArticleGroupsDocument, allVars
    );
    const parent = response.helpCenter;
    if (!parent) throw new Error("helpCenter not found");
    const conn = parent.articleGroups;
    return new PlainConnection<HelpCenterArticleGroupModel>({
      nodes: conn.edges.map(e => new HelpCenterArticleGroupModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.articleGroups(paginationVariables(variables, cursor)),
    });
  }

  async articles(variables?: Omit<HelpCenterArticlesQueryVariables, "id">): Promise<PlainConnection<HelpCenterArticleModel>> {
    const allVars = { ...variables, id: this.id } as HelpCenterArticlesQueryVariables;
    const response = await this._client.request<HelpCenterArticlesQuery, HelpCenterArticlesQueryVariables>(
      HelpCenterArticlesDocument, allVars
    );
    const parent = response.helpCenter;
    if (!parent) throw new Error("helpCenter not found");
    const conn = parent.articles;
    return new PlainConnection<HelpCenterArticleModel>({
      nodes: conn.edges.map(e => new HelpCenterArticleModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.articles(paginationVariables(variables, cursor)),
    });
  }
}

export class HelpCenterAiConversationModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterAiConversationFieldsFragment;
  public readonly __typename = "HelpCenterAiConversation" as const;

  public readonly createdAt: HelpCenterAiConversationFieldsFragment["createdAt"];
  public readonly id: HelpCenterAiConversationFieldsFragment["id"];
  public readonly lastMessageAt: HelpCenterAiConversationFieldsFragment["lastMessageAt"];
  public readonly messageCount: HelpCenterAiConversationFieldsFragment["messageCount"];
  public readonly title: HelpCenterAiConversationFieldsFragment["title"];
  public readonly updatedAt: HelpCenterAiConversationFieldsFragment["updatedAt"];

  constructor(client: PlainGraphQLClient, data: HelpCenterAiConversationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.lastMessageAt = data.lastMessageAt;
    this.messageCount = data.messageCount;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
  }

  public get customer(): Promise<CustomerModel | undefined> {
    const id = this._data.customer?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerQuery, CustomerQueryVariables>(
      CustomerDocument,
      { customerId: id } as CustomerQueryVariables
    ).then(r => r.customer ? new CustomerModel(this._client, r.customer) : undefined);
  }

  public get helpCenter(): Promise<HelpCenterModel | undefined> {
    const id = this._data.helpCenter?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterQuery, HelpCenterQueryVariables>(
      HelpCenterDocument,
      { id: id } as HelpCenterQueryVariables
    ).then(r => r.helpCenter ? new HelpCenterModel(this._client, r.helpCenter) : undefined);
  }

  public get thread(): Promise<ThreadModel | undefined> {
    const id = this._data.thread?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ThreadQuery, ThreadQueryVariables>(
      ThreadDocument,
      { threadId: id } as ThreadQueryVariables
    ).then(r => r.thread ? new ThreadModel(this._client, r.thread) : undefined);
  }
}

export class HelpCenterAiConversationMessageEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterAiConversationMessageEntryFieldsFragment;
  public readonly __typename = "HelpCenterAiConversationMessageEntry" as const;

  public readonly helpCenterAiConversationId: HelpCenterAiConversationMessageEntryFieldsFragment["helpCenterAiConversationId"];
  public readonly helpCenterId: HelpCenterAiConversationMessageEntryFieldsFragment["helpCenterId"];
  public readonly markdown: HelpCenterAiConversationMessageEntryFieldsFragment["markdown"];
  public readonly messageId: HelpCenterAiConversationMessageEntryFieldsFragment["messageId"];

  constructor(client: PlainGraphQLClient, data: HelpCenterAiConversationMessageEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.helpCenterAiConversationId = data.helpCenterAiConversationId;
    this.helpCenterId = data.helpCenterId;
    this.markdown = data.markdown;
    this.messageId = data.messageId;
  }
}

export class HelpCenterArticleModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterArticleFieldsFragment;
  public readonly __typename = "HelpCenterArticle" as const;

  public readonly contentHtml: HelpCenterArticleFieldsFragment["contentHtml"];
  public readonly createdAt: HelpCenterArticleFieldsFragment["createdAt"];
  public readonly description: HelpCenterArticleFieldsFragment["description"];
  public readonly icon: HelpCenterArticleFieldsFragment["icon"];
  public readonly id: HelpCenterArticleFieldsFragment["id"];
  public readonly slug: HelpCenterArticleFieldsFragment["slug"];
  public readonly status: HelpCenterArticleFieldsFragment["status"];
  public readonly statusChangedAt: HelpCenterArticleFieldsFragment["statusChangedAt"];
  public readonly title: HelpCenterArticleFieldsFragment["title"];
  public readonly updatedAt: HelpCenterArticleFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly statusChangedBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: HelpCenterArticleFieldsFragment) {
    this._client = client;
    this._data = data;
    this.contentHtml = data.contentHtml;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.icon = data.icon;
    this.id = data.id;
    this.slug = data.slug;
    this.status = data.status;
    this.statusChangedAt = data.statusChangedAt;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.statusChangedBy = (() => {
    switch ((data.statusChangedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.statusChangedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.statusChangedBy as any);
      case "UserActor": return new UserActorModel(client, data.statusChangedBy as any);
      default: return data.statusChangedBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get articleGroup(): Promise<HelpCenterArticleGroupModel | undefined> {
    const id = this._data.articleGroup?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterArticleGroupQuery, HelpCenterArticleGroupQueryVariables>(
      HelpCenterArticleGroupDocument,
      { id: id } as HelpCenterArticleGroupQueryVariables
    ).then(r => r.helpCenterArticleGroup ? new HelpCenterArticleGroupModel(this._client, r.helpCenterArticleGroup) : undefined);
  }

  public get helpCenter(): Promise<HelpCenterModel | undefined> {
    const id = this._data.helpCenter?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterQuery, HelpCenterQueryVariables>(
      HelpCenterDocument,
      { id: id } as HelpCenterQueryVariables
    ).then(r => r.helpCenter ? new HelpCenterModel(this._client, r.helpCenter) : undefined);
  }
}

export class HelpCenterArticleDocumentModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterArticleDocumentFieldsFragment;
  public readonly __typename = "HelpCenterArticleDocument" as const;

  public readonly id: HelpCenterArticleDocumentFieldsFragment["id"];

  constructor(client: PlainGraphQLClient, data: HelpCenterArticleDocumentFieldsFragment) {
    this._client = client;
    this._data = data;
    this.id = data.id;
  }

  public get article(): Promise<HelpCenterArticleModel | undefined> {
    const id = this._data.article?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterArticleQuery, HelpCenterArticleQueryVariables>(
      HelpCenterArticleDocument,
      { id: id } as HelpCenterArticleQueryVariables
    ).then(r => r.helpCenterArticle ? new HelpCenterArticleModel(this._client, r.helpCenterArticle) : undefined);
  }
}

export class HelpCenterArticleGroupModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterArticleGroupFieldsFragment;
  public readonly __typename = "HelpCenterArticleGroup" as const;

  public readonly createdAt: HelpCenterArticleGroupFieldsFragment["createdAt"];
  public readonly id: HelpCenterArticleGroupFieldsFragment["id"];
  public readonly name: HelpCenterArticleGroupFieldsFragment["name"];
  public readonly slug: HelpCenterArticleGroupFieldsFragment["slug"];
  public readonly updatedAt: HelpCenterArticleGroupFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: HelpCenterArticleGroupFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.name = data.name;
    this.slug = data.slug;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get helpCenter(): Promise<HelpCenterModel | undefined> {
    const id = this._data.helpCenter?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterQuery, HelpCenterQueryVariables>(
      HelpCenterDocument,
      { id: id } as HelpCenterQueryVariables
    ).then(r => r.helpCenter ? new HelpCenterModel(this._client, r.helpCenter) : undefined);
  }

  public get parentArticleGroup(): Promise<HelpCenterArticleGroupModel | undefined> {
    const id = this._data.parentArticleGroup?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterArticleGroupQuery, HelpCenterArticleGroupQueryVariables>(
      HelpCenterArticleGroupDocument,
      { id: id } as HelpCenterArticleGroupQueryVariables
    ).then(r => r.helpCenterArticleGroup ? new HelpCenterArticleGroupModel(this._client, r.helpCenterArticleGroup) : undefined);
  }

  async articles(variables?: Omit<HelpCenterArticleGroupArticlesQueryVariables, "id">): Promise<PlainConnection<HelpCenterArticleModel>> {
    const allVars = { ...variables, id: this.id } as HelpCenterArticleGroupArticlesQueryVariables;
    const response = await this._client.request<HelpCenterArticleGroupArticlesQuery, HelpCenterArticleGroupArticlesQueryVariables>(
      HelpCenterArticleGroupArticlesDocument, allVars
    );
    const parent = response.helpCenterArticleGroup;
    if (!parent) throw new Error("helpCenterArticleGroup not found");
    const conn = parent.articles;
    return new PlainConnection<HelpCenterArticleModel>({
      nodes: conn.edges.map(e => new HelpCenterArticleModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.articles(paginationVariables(variables, cursor)),
    });
  }

  async childArticleGroups(variables?: Omit<HelpCenterArticleGroupChildArticleGroupsQueryVariables, "id">): Promise<PlainConnection<HelpCenterArticleGroupModel>> {
    const allVars = { ...variables, id: this.id } as HelpCenterArticleGroupChildArticleGroupsQueryVariables;
    const response = await this._client.request<HelpCenterArticleGroupChildArticleGroupsQuery, HelpCenterArticleGroupChildArticleGroupsQueryVariables>(
      HelpCenterArticleGroupChildArticleGroupsDocument, allVars
    );
    const parent = response.helpCenterArticleGroup;
    if (!parent) throw new Error("helpCenterArticleGroup not found");
    const conn = parent.childArticleGroups;
    return new PlainConnection<HelpCenterArticleGroupModel>({
      nodes: conn.edges.map(e => new HelpCenterArticleGroupModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.childArticleGroups(paginationVariables(variables, cursor)),
    });
  }
}

export class HelpCenterArticleSearchResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterArticleSearchResultFieldsFragment;
  public readonly __typename = "HelpCenterArticleSearchResult" as const;

  public readonly content: HelpCenterArticleSearchResultFieldsFragment["content"];

  constructor(client: PlainGraphQLClient, data: HelpCenterArticleSearchResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.content = data.content;
  }

  public get helpCenter(): Promise<HelpCenterModel | undefined> {
    const id = this._data.helpCenter?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterQuery, HelpCenterQueryVariables>(
      HelpCenterDocument,
      { id: id } as HelpCenterQueryVariables
    ).then(r => r.helpCenter ? new HelpCenterModel(this._client, r.helpCenter) : undefined);
  }

  public get helpCenterArticle(): Promise<HelpCenterArticleModel | undefined> {
    const id = this._data.helpCenterArticle?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<HelpCenterArticleQuery, HelpCenterArticleQueryVariables>(
      HelpCenterArticleDocument,
      { id: id } as HelpCenterArticleQueryVariables
    ).then(r => r.helpCenterArticle ? new HelpCenterArticleModel(this._client, r.helpCenterArticle) : undefined);
  }
}

export class HelpCenterAuthMechanismWorkosAuthkitModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterAuthMechanismWorkosAuthkitFieldsFragment;
  public readonly __typename = "HelpCenterAuthMechanismWorkosAuthkit" as const;

  public readonly type: HelpCenterAuthMechanismWorkosAuthkitFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: HelpCenterAuthMechanismWorkosAuthkitFieldsFragment) {
    this._client = client;
    this._data = data;
    this.type = data.type;
  }
}

export class HelpCenterAuthMechanismWorkosConnectModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterAuthMechanismWorkosConnectFieldsFragment;
  public readonly __typename = "HelpCenterAuthMechanismWorkosConnect" as const;

  public readonly apiHost: HelpCenterAuthMechanismWorkosConnectFieldsFragment["apiHost"];
  public readonly appClientId: HelpCenterAuthMechanismWorkosConnectFieldsFragment["appClientId"];
  public readonly appSecretMasked: HelpCenterAuthMechanismWorkosConnectFieldsFragment["appSecretMasked"];
  public readonly type: HelpCenterAuthMechanismWorkosConnectFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: HelpCenterAuthMechanismWorkosConnectFieldsFragment) {
    this._client = client;
    this._data = data;
    this.apiHost = data.apiHost;
    this.appClientId = data.appClientId;
    this.appSecretMasked = data.appSecretMasked;
    this.type = data.type;
  }
}

export class HelpCenterIndexModel {
  protected _client: PlainGraphQLClient;
  protected _data: HelpCenterIndexFieldsFragment;
  public readonly __typename = "HelpCenterIndex" as const;

  public readonly createdAt: HelpCenterIndexFieldsFragment["createdAt"];
  public readonly hash: HelpCenterIndexFieldsFragment["hash"];
  public readonly helpCenterId: HelpCenterIndexFieldsFragment["helpCenterId"];
  public readonly navIndex: HelpCenterIndexFieldsFragment["navIndex"];
  public readonly updatedAt: HelpCenterIndexFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: HelpCenterIndexFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.hash = data.hash;
    this.helpCenterId = data.helpCenterId;
    this.navIndex = data.navIndex;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ImportBroadcastAudienceChannelsResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: ImportBroadcastAudienceChannelsResultFieldsFragment;
  public readonly __typename = "ImportBroadcastAudienceChannelsResult" as const;

  public readonly addedCount: ImportBroadcastAudienceChannelsResultFieldsFragment["addedCount"];
  public readonly alreadyInAudienceCount: ImportBroadcastAudienceChannelsResultFieldsFragment["alreadyInAudienceCount"];
  public readonly ambiguousCount: ImportBroadcastAudienceChannelsResultFieldsFragment["ambiguousCount"];
  public readonly invalidCount: ImportBroadcastAudienceChannelsResultFieldsFragment["invalidCount"];
  public readonly isDryRun: ImportBroadcastAudienceChannelsResultFieldsFragment["isDryRun"];
  public readonly notFoundCount: ImportBroadcastAudienceChannelsResultFieldsFragment["notFoundCount"];
  public readonly rows: ImportBroadcastAudienceChannelsResultFieldsFragment["rows"];

  constructor(client: PlainGraphQLClient, data: ImportBroadcastAudienceChannelsResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.addedCount = data.addedCount;
    this.alreadyInAudienceCount = data.alreadyInAudienceCount;
    this.ambiguousCount = data.ambiguousCount;
    this.invalidCount = data.invalidCount;
    this.isDryRun = data.isDryRun;
    this.notFoundCount = data.notFoundCount;
    this.rows = data.rows;
  }

  public get broadcastAudience(): Promise<BroadcastAudienceModel | undefined> {
    const id = this._data.broadcastAudience?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<BroadcastAudienceQuery, BroadcastAudienceQueryVariables>(
      BroadcastAudienceDocument,
      { broadcastAudienceId: id } as BroadcastAudienceQueryVariables
    ).then(r => r.broadcastAudience ? new BroadcastAudienceModel(this._client, r.broadcastAudience) : undefined);
  }
}

export class ImportBroadcastRecipientUnsubscribesResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: ImportBroadcastRecipientUnsubscribesResultFieldsFragment;
  public readonly __typename = "ImportBroadcastRecipientUnsubscribesResult" as const;

  public readonly alreadyUnsubscribedCount: ImportBroadcastRecipientUnsubscribesResultFieldsFragment["alreadyUnsubscribedCount"];
  public readonly ambiguousCount: ImportBroadcastRecipientUnsubscribesResultFieldsFragment["ambiguousCount"];
  public readonly createdCount: ImportBroadcastRecipientUnsubscribesResultFieldsFragment["createdCount"];
  public readonly invalidCount: ImportBroadcastRecipientUnsubscribesResultFieldsFragment["invalidCount"];
  public readonly isDryRun: ImportBroadcastRecipientUnsubscribesResultFieldsFragment["isDryRun"];
  public readonly notFoundCount: ImportBroadcastRecipientUnsubscribesResultFieldsFragment["notFoundCount"];

  constructor(client: PlainGraphQLClient, data: ImportBroadcastRecipientUnsubscribesResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.alreadyUnsubscribedCount = data.alreadyUnsubscribedCount;
    this.ambiguousCount = data.ambiguousCount;
    this.createdCount = data.createdCount;
    this.invalidCount = data.invalidCount;
    this.isDryRun = data.isDryRun;
    this.notFoundCount = data.notFoundCount;
  }
}

export class ImportJobModel {
  protected _client: PlainGraphQLClient;
  protected _data: ImportJobFieldsFragment;
  public readonly __typename = "ImportJob" as const;

  public readonly completedAt: ImportJobFieldsFragment["completedAt"];
  public readonly id: ImportJobFieldsFragment["id"];
  public readonly importRuns: ImportJobFieldsFragment["importRuns"];
  public readonly startedAt: ImportJobFieldsFragment["startedAt"];
  public readonly status: ImportJobFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: ImportJobFieldsFragment) {
    this._client = client;
    this._data = data;
    this.completedAt = data.completedAt;
    this.id = data.id;
    this.importRuns = data.importRuns;
    this.startedAt = data.startedAt;
    this.status = data.status;
  }
}

export class ImportJobDefinitionModel {
  protected _client: PlainGraphQLClient;
  protected _data: ImportJobDefinitionFieldsFragment;
  public readonly __typename = "ImportJobDefinition" as const;

  public readonly createdAt: ImportJobDefinitionFieldsFragment["createdAt"];
  public readonly enabledAt: ImportJobDefinitionFieldsFragment["enabledAt"];
  public readonly entityTypes: ImportJobDefinitionFieldsFragment["entityTypes"];
  public readonly id: ImportJobDefinitionFieldsFragment["id"];
  public readonly metadata: ImportJobDefinitionFieldsFragment["metadata"];
  public readonly mode: ImportJobDefinitionFieldsFragment["mode"];
  public readonly updatedAt: ImportJobDefinitionFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ImportJobDefinitionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.enabledAt = data.enabledAt;
    this.entityTypes = data.entityTypes;
    this.id = data.id;
    this.metadata = data.metadata;
    this.mode = data.mode;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ImportThreadChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ImportThreadChannelDetailsFieldsFragment;
  public readonly __typename = "ImportThreadChannelDetails" as const;

  public readonly importIntegrationKey: ImportThreadChannelDetailsFieldsFragment["importIntegrationKey"];
  public readonly importSourceUrl: ImportThreadChannelDetailsFieldsFragment["importSourceUrl"];

  constructor(client: PlainGraphQLClient, data: ImportThreadChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.importIntegrationKey = data.importIntegrationKey;
    this.importSourceUrl = data.importSourceUrl;
  }
}

export class ImportThreadMessageResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: ImportThreadMessageResultFieldsFragment;
  public readonly __typename = "ImportThreadMessageResult" as const;

  public readonly error: ImportThreadMessageResultFieldsFragment["error"];
  public readonly result: ImportThreadMessageResultFieldsFragment["result"];
  public readonly threadMessage: (NoteModel | TimelineEntryModel) | null;

  constructor(client: PlainGraphQLClient, data: ImportThreadMessageResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.error = data.error;
    this.result = data.result;
    this.threadMessage = data.threadMessage ? (() => {
    switch ((data.threadMessage as any).__typename) {
      case "Note": return new NoteModel(client, { ...data.threadMessage as any, createdBy: (data.threadMessage as any).noteCreatedBy } as any);
      case "TimelineEntry": return new TimelineEntryModel(client, { ...data.threadMessage as any, createdBy: (data.threadMessage as any).timelineEntryCreatedBy } as any);
      default: return data.threadMessage as any;
    }
  })() : null;
  }
}

export class IndexedDocumentModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexedDocumentFieldsFragment;
  public readonly __typename = "IndexedDocument" as const;

  public readonly createdAt: IndexedDocumentFieldsFragment["createdAt"];
  public readonly id: IndexedDocumentFieldsFragment["id"];
  public readonly knowledgeSourceId: IndexedDocumentFieldsFragment["knowledgeSourceId"];
  public readonly updatedAt: IndexedDocumentFieldsFragment["updatedAt"];
  public readonly url: IndexedDocumentFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly status: IndexedDocumentStatusFailedModel | IndexedDocumentStatusIndexedModel | IndexedDocumentStatusPendingModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: IndexedDocumentFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.knowledgeSourceId = data.knowledgeSourceId;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.status = (() => {
    switch ((data.status as any).__typename) {
      case "IndexedDocumentStatusFailed": return new IndexedDocumentStatusFailedModel(client, data.status as any);
      case "IndexedDocumentStatusIndexed": return new IndexedDocumentStatusIndexedModel(client, data.status as any);
      case "IndexedDocumentStatusPending": return new IndexedDocumentStatusPendingModel(client, data.status as any);
      default: return data.status as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class IndexedDocumentSearchResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexedDocumentSearchResultFieldsFragment;
  public readonly __typename = "IndexedDocumentSearchResult" as const;

  public readonly content: IndexedDocumentSearchResultFieldsFragment["content"];
  public readonly indexedDocument: IndexedDocumentSearchResultFieldsFragment["indexedDocument"];

  constructor(client: PlainGraphQLClient, data: IndexedDocumentSearchResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.content = data.content;
    this.indexedDocument = data.indexedDocument;
  }
}

export class IndexedDocumentStatusFailedModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexedDocumentStatusFailedFieldsFragment;
  public readonly __typename = "IndexedDocumentStatusFailed" as const;

  public readonly failedAt: IndexedDocumentStatusFailedFieldsFragment["failedAt"];
  public readonly reason: IndexedDocumentStatusFailedFieldsFragment["reason"];

  constructor(client: PlainGraphQLClient, data: IndexedDocumentStatusFailedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.failedAt = data.failedAt;
    this.reason = data.reason;
  }
}

export class IndexedDocumentStatusIndexedModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexedDocumentStatusIndexedFieldsFragment;
  public readonly __typename = "IndexedDocumentStatusIndexed" as const;

  public readonly indexedAt: IndexedDocumentStatusIndexedFieldsFragment["indexedAt"];
  public readonly indexedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: IndexedDocumentStatusIndexedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.indexedAt = data.indexedAt;
    this.indexedBy = data.indexedBy ? (() => {
    switch ((data.indexedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.indexedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.indexedBy as any);
      case "UserActor": return new UserActorModel(client, data.indexedBy as any);
      default: return data.indexedBy as any;
    }
  })() : null;
  }
}

export class IndexedDocumentStatusPendingModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexedDocumentStatusPendingFieldsFragment;
  public readonly __typename = "IndexedDocumentStatusPending" as const;

  public readonly startedAt: IndexedDocumentStatusPendingFieldsFragment["startedAt"];

  constructor(client: PlainGraphQLClient, data: IndexedDocumentStatusPendingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.startedAt = data.startedAt;
  }
}

export class IndexingStatusFailedModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexingStatusFailedFieldsFragment;
  public readonly __typename = "IndexingStatusFailed" as const;

  public readonly failedAt: IndexingStatusFailedFieldsFragment["failedAt"];
  public readonly reason: IndexingStatusFailedFieldsFragment["reason"];

  constructor(client: PlainGraphQLClient, data: IndexingStatusFailedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.failedAt = data.failedAt;
    this.reason = data.reason;
  }
}

export class IndexingStatusIndexedModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexingStatusIndexedFieldsFragment;
  public readonly __typename = "IndexingStatusIndexed" as const;

  public readonly indexedAt: IndexingStatusIndexedFieldsFragment["indexedAt"];
  public readonly indexedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: IndexingStatusIndexedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.indexedAt = data.indexedAt;
    this.indexedBy = data.indexedBy ? (() => {
    switch ((data.indexedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.indexedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.indexedBy as any);
      case "UserActor": return new UserActorModel(client, data.indexedBy as any);
      default: return data.indexedBy as any;
    }
  })() : null;
  }
}

export class IndexingStatusPendingModel {
  protected _client: PlainGraphQLClient;
  protected _data: IndexingStatusPendingFieldsFragment;
  public readonly __typename = "IndexingStatusPending" as const;

  public readonly startedAt: IndexingStatusPendingFieldsFragment["startedAt"];

  constructor(client: PlainGraphQLClient, data: IndexingStatusPendingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.startedAt = data.startedAt;
  }
}

export class IntegrationReauthRequiredNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: IntegrationReauthRequiredNotificationDetailFieldsFragment;
  public readonly __typename = "IntegrationReauthRequiredNotificationDetail" as const;

  public readonly serviceAuthorizationId: IntegrationReauthRequiredNotificationDetailFieldsFragment["serviceAuthorizationId"];
  public readonly serviceIntegrationKey: IntegrationReauthRequiredNotificationDetailFieldsFragment["serviceIntegrationKey"];

  constructor(client: PlainGraphQLClient, data: IntegrationReauthRequiredNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.serviceAuthorizationId = data.serviceAuthorizationId;
    this.serviceIntegrationKey = data.serviceIntegrationKey;
  }
}

export class InternalNotificationModel {
  protected _client: PlainGraphQLClient;
  protected _data: InternalNotificationFieldsFragment;
  public readonly __typename = "InternalNotification" as const;

  public readonly archivedAt: InternalNotificationFieldsFragment["archivedAt"];
  public readonly createdAt: InternalNotificationFieldsFragment["createdAt"];
  public readonly description: InternalNotificationFieldsFragment["description"];
  public readonly id: InternalNotificationFieldsFragment["id"];
  public readonly readAt: InternalNotificationFieldsFragment["readAt"];
  public readonly title: InternalNotificationFieldsFragment["title"];
  public readonly type: InternalNotificationFieldsFragment["type"];
  public readonly updatedAt: InternalNotificationFieldsFragment["updatedAt"];
  public readonly userId: InternalNotificationFieldsFragment["userId"];
  public readonly archivedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly details: (DiscussionResolvedNotificationDetailModel | EmailBounceNotificationDetailModel | IntegrationReauthRequiredNotificationDetailModel | KnowledgeGapNotificationDetailModel | NoteMentionNotificationDetailModel | ThreadAssignmentNotificationDetailModel | ThreadNotificationDetailModel | WebhookTargetNotificationDetailModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: InternalNotificationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.archivedAt = data.archivedAt;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.readAt = data.readAt;
    this.title = data.title;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.userId = data.userId;
    this.archivedBy = data.archivedBy ? (() => {
    switch ((data.archivedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.archivedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.archivedBy as any);
      case "UserActor": return new UserActorModel(client, data.archivedBy as any);
      default: return data.archivedBy as any;
    }
  })() : null;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.details = data.details ? (() => {
    switch ((data.details as any).__typename) {
      case "DiscussionResolvedNotificationDetail": return new DiscussionResolvedNotificationDetailModel(client, data.details as any);
      case "EmailBounceNotificationDetail": return new EmailBounceNotificationDetailModel(client, data.details as any);
      case "IntegrationReauthRequiredNotificationDetail": return new IntegrationReauthRequiredNotificationDetailModel(client, data.details as any);
      case "KnowledgeGapNotificationDetail": return new KnowledgeGapNotificationDetailModel(client, data.details as any);
      case "NoteMentionNotificationDetail": return new NoteMentionNotificationDetailModel(client, data.details as any);
      case "ThreadAssignmentNotificationDetail": return new ThreadAssignmentNotificationDetailModel(client, data.details as any);
      case "ThreadNotificationDetail": return new ThreadNotificationDetailModel(client, data.details as any);
      case "WebhookTargetNotificationDetail": return new WebhookTargetNotificationDetailModel(client, data.details as any);
      default: return data.details as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class IssueTrackerFieldModel {
  protected _client: PlainGraphQLClient;
  protected _data: IssueTrackerFieldFieldsFragment;
  public readonly __typename = "IssueTrackerField" as const;

  public readonly isRequired: IssueTrackerFieldFieldsFragment["isRequired"];
  public readonly key: IssueTrackerFieldFieldsFragment["key"];
  public readonly name: IssueTrackerFieldFieldsFragment["name"];
  public readonly options: IssueTrackerFieldFieldsFragment["options"];
  public readonly parentFieldKey: IssueTrackerFieldFieldsFragment["parentFieldKey"];
  public readonly selectedValue: IssueTrackerFieldFieldsFragment["selectedValue"];
  public readonly type: IssueTrackerFieldFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: IssueTrackerFieldFieldsFragment) {
    this._client = client;
    this._data = data;
    this.isRequired = data.isRequired;
    this.key = data.key;
    this.name = data.name;
    this.options = data.options;
    this.parentFieldKey = data.parentFieldKey;
    this.selectedValue = data.selectedValue;
    this.type = data.type;
  }
}

export class JiraIntegrationTokenModel {
  protected _client: PlainGraphQLClient;
  protected _data: JiraIntegrationTokenFieldsFragment;
  public readonly __typename = "JiraIntegrationToken" as const;

  public readonly createdAt: JiraIntegrationTokenFieldsFragment["createdAt"];
  public readonly token: JiraIntegrationTokenFieldsFragment["token"];

  constructor(client: PlainGraphQLClient, data: JiraIntegrationTokenFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.token = data.token;
  }
}

export class JiraIssueThreadLinkModel {
  protected _client: PlainGraphQLClient;
  protected _data: JiraIssueThreadLinkFieldsFragment;
  public readonly __typename = "JiraIssueThreadLink" as const;

  public readonly createdAt: JiraIssueThreadLinkFieldsFragment["createdAt"];
  public readonly description: JiraIssueThreadLinkFieldsFragment["description"];
  public readonly id: JiraIssueThreadLinkFieldsFragment["id"];
  public readonly jiraIssueId: JiraIssueThreadLinkFieldsFragment["jiraIssueId"];
  public readonly jiraIssueKey: JiraIssueThreadLinkFieldsFragment["jiraIssueKey"];
  public readonly jiraIssueType: JiraIssueThreadLinkFieldsFragment["jiraIssueType"];
  public readonly linkType: JiraIssueThreadLinkFieldsFragment["linkType"];
  public readonly sourceId: JiraIssueThreadLinkFieldsFragment["sourceId"];
  public readonly sourceType: JiraIssueThreadLinkFieldsFragment["sourceType"];
  public readonly status: JiraIssueThreadLinkFieldsFragment["status"];
  public readonly threadId: JiraIssueThreadLinkFieldsFragment["threadId"];
  public readonly title: JiraIssueThreadLinkFieldsFragment["title"];
  public readonly updatedAt: JiraIssueThreadLinkFieldsFragment["updatedAt"];
  public readonly url: JiraIssueThreadLinkFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: JiraIssueThreadLinkFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.jiraIssueId = data.jiraIssueId;
    this.jiraIssueKey = data.jiraIssueKey;
    this.jiraIssueType = data.jiraIssueType;
    this.linkType = data.linkType;
    this.sourceId = data.sourceId;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.threadId = data.threadId;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class JiraSiteIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: JiraSiteIntegrationFieldsFragment;
  public readonly __typename = "JiraSiteIntegration" as const;

  public readonly key: JiraSiteIntegrationFieldsFragment["key"];
  public readonly name: JiraSiteIntegrationFieldsFragment["name"];
  public readonly site: JiraSiteIntegrationFieldsFragment["site"];

  constructor(client: PlainGraphQLClient, data: JiraSiteIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.key = data.key;
    this.name = data.name;
    this.site = data.site;
  }
}

export class KnowledgeGapModel {
  protected _client: PlainGraphQLClient;
  protected _data: KnowledgeGapFieldsFragment;
  public readonly __typename = "KnowledgeGap" as const;

  public readonly createdAt: KnowledgeGapFieldsFragment["createdAt"];
  public readonly description: KnowledgeGapFieldsFragment["description"];
  public readonly id: KnowledgeGapFieldsFragment["id"];
  public readonly lastSeenAt: KnowledgeGapFieldsFragment["lastSeenAt"];
  public readonly title: KnowledgeGapFieldsFragment["title"];
  public readonly updatedAt: KnowledgeGapFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: KnowledgeGapFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.lastSeenAt = data.lastSeenAt;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get task(): Promise<TaskModel | undefined> {
    const id = this._data.task?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TaskQuery, TaskQueryVariables>(
      TaskDocument,
      { taskId: id } as TaskQueryVariables
    ).then(r => r.task ? new TaskModel(this._client, r.task) : undefined);
  }
}

export class KnowledgeGapFeedbackDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: KnowledgeGapFeedbackDetailsFieldsFragment;
  public readonly __typename = "KnowledgeGapFeedbackDetails" as const;

  public readonly comment: KnowledgeGapFeedbackDetailsFieldsFragment["comment"];
  public readonly knowledgeGapId: KnowledgeGapFeedbackDetailsFieldsFragment["knowledgeGapId"];
  public readonly reason: KnowledgeGapFeedbackDetailsFieldsFragment["reason"];
  public readonly sentiment: KnowledgeGapFeedbackDetailsFieldsFragment["sentiment"];

  constructor(client: PlainGraphQLClient, data: KnowledgeGapFeedbackDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.comment = data.comment;
    this.knowledgeGapId = data.knowledgeGapId;
    this.reason = data.reason;
    this.sentiment = data.sentiment;
  }
}

export class KnowledgeGapNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: KnowledgeGapNotificationDetailFieldsFragment;
  public readonly __typename = "KnowledgeGapNotificationDetail" as const;

  public readonly knowledgeGapId: KnowledgeGapNotificationDetailFieldsFragment["knowledgeGapId"];

  constructor(client: PlainGraphQLClient, data: KnowledgeGapNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.knowledgeGapId = data.knowledgeGapId;
  }
}

export class KnowledgeSourceCitationModel {
  protected _client: PlainGraphQLClient;
  protected _data: KnowledgeSourceCitationFieldsFragment;
  public readonly __typename = "KnowledgeSourceCitation" as const;

  public readonly sourceType: KnowledgeSourceCitationFieldsFragment["sourceType"];
  public readonly threadId: KnowledgeSourceCitationFieldsFragment["threadId"];
  public readonly timelineEntryId: KnowledgeSourceCitationFieldsFragment["timelineEntryId"];
  public readonly title: KnowledgeSourceCitationFieldsFragment["title"];
  public readonly url: KnowledgeSourceCitationFieldsFragment["url"];
  public readonly document: (HelpCenterArticleDocumentModel | IndexedDocumentModel) | null;

  constructor(client: PlainGraphQLClient, data: KnowledgeSourceCitationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.sourceType = data.sourceType;
    this.threadId = data.threadId;
    this.timelineEntryId = data.timelineEntryId;
    this.title = data.title;
    this.url = data.url;
    this.document = data.document ? (() => {
    switch ((data.document as any).__typename) {
      case "HelpCenterArticleDocument": return new HelpCenterArticleDocumentModel(client, data.document as any);
      case "IndexedDocument": return new IndexedDocumentModel(client, data.document as any);
      default: return data.document as any;
    }
  })() : null;
  }
}

export class KnowledgeSourceSitemapModel {
  protected _client: PlainGraphQLClient;
  protected _data: KnowledgeSourceSitemapFieldsFragment;
  public readonly __typename = "KnowledgeSourceSitemap" as const;

  public readonly createdAt: KnowledgeSourceSitemapFieldsFragment["createdAt"];
  public readonly id: KnowledgeSourceSitemapFieldsFragment["id"];
  public readonly indexedDocumentCounts: KnowledgeSourceSitemapFieldsFragment["indexedDocumentCounts"];
  public readonly type: KnowledgeSourceSitemapFieldsFragment["type"];
  public readonly updatedAt: KnowledgeSourceSitemapFieldsFragment["updatedAt"];
  public readonly url: KnowledgeSourceSitemapFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly status: IndexingStatusFailedModel | IndexingStatusIndexedModel | IndexingStatusPendingModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: KnowledgeSourceSitemapFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.indexedDocumentCounts = data.indexedDocumentCounts;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.status = (() => {
    switch ((data.status as any).__typename) {
      case "IndexingStatusFailed": return new IndexingStatusFailedModel(client, data.status as any);
      case "IndexingStatusIndexed": return new IndexingStatusIndexedModel(client, data.status as any);
      case "IndexingStatusPending": return new IndexingStatusPendingModel(client, data.status as any);
      default: return data.status as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class KnowledgeSourceUrlModel {
  protected _client: PlainGraphQLClient;
  protected _data: KnowledgeSourceUrlFieldsFragment;
  public readonly __typename = "KnowledgeSourceUrl" as const;

  public readonly createdAt: KnowledgeSourceUrlFieldsFragment["createdAt"];
  public readonly id: KnowledgeSourceUrlFieldsFragment["id"];
  public readonly type: KnowledgeSourceUrlFieldsFragment["type"];
  public readonly updatedAt: KnowledgeSourceUrlFieldsFragment["updatedAt"];
  public readonly url: KnowledgeSourceUrlFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly status: IndexingStatusFailedModel | IndexingStatusIndexedModel | IndexingStatusPendingModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: KnowledgeSourceUrlFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.status = (() => {
    switch ((data.status as any).__typename) {
      case "IndexingStatusFailed": return new IndexingStatusFailedModel(client, data.status as any);
      case "IndexingStatusIndexed": return new IndexingStatusIndexedModel(client, data.status as any);
      case "IndexingStatusPending": return new IndexingStatusPendingModel(client, data.status as any);
      default: return data.status as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class LabelModel {
  protected _client: PlainGraphQLClient;
  protected _data: LabelFieldsFragment;
  public readonly __typename = "Label" as const;

  public readonly createdAt: LabelFieldsFragment["createdAt"];
  public readonly id: LabelFieldsFragment["id"];
  public readonly updatedAt: LabelFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: LabelFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get labelType(): Promise<LabelTypeModel | undefined> {
    const id = this._data.labelType?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<LabelTypeQuery, LabelTypeQueryVariables>(
      LabelTypeDocument,
      { labelTypeId: id } as LabelTypeQueryVariables
    ).then(r => r.labelType ? new LabelTypeModel(this._client, r.labelType) : undefined);
  }
}

export class LabelTypeModel {
  protected _client: PlainGraphQLClient;
  protected _data: LabelTypeFieldsFragment;
  public readonly __typename = "LabelType" as const;

  public readonly archivedAt: LabelTypeFieldsFragment["archivedAt"];
  public readonly color: LabelTypeFieldsFragment["color"];
  public readonly createdAt: LabelTypeFieldsFragment["createdAt"];
  public readonly description: LabelTypeFieldsFragment["description"];
  public readonly externalId: LabelTypeFieldsFragment["externalId"];
  public readonly icon: LabelTypeFieldsFragment["icon"];
  public readonly id: LabelTypeFieldsFragment["id"];
  public readonly isArchived: LabelTypeFieldsFragment["isArchived"];
  public readonly isExcludedFromAi: LabelTypeFieldsFragment["isExcludedFromAi"];
  public readonly name: LabelTypeFieldsFragment["name"];
  public readonly position: LabelTypeFieldsFragment["position"];
  public readonly type: LabelTypeFieldsFragment["type"];
  public readonly updatedAt: LabelTypeFieldsFragment["updatedAt"];
  public readonly archivedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: LabelTypeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.archivedAt = data.archivedAt;
    this.color = data.color;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.externalId = data.externalId;
    this.icon = data.icon;
    this.id = data.id;
    this.isArchived = data.isArchived;
    this.isExcludedFromAi = data.isExcludedFromAi;
    this.name = data.name;
    this.position = data.position;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.archivedBy = data.archivedBy ? (() => {
    switch ((data.archivedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.archivedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.archivedBy as any);
      case "UserActor": return new UserActorModel(client, data.archivedBy as any);
      default: return data.archivedBy as any;
    }
  })() : null;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get parentLabelType(): Promise<LabelTypeModel | undefined> {
    const id = this._data.parentLabelType?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<LabelTypeQuery, LabelTypeQueryVariables>(
      LabelTypeDocument,
      { labelTypeId: id } as LabelTypeQueryVariables
    ).then(r => r.labelType ? new LabelTypeModel(this._client, r.labelType) : undefined);
  }
}

export class LinearIssueThreadLinkModel {
  protected _client: PlainGraphQLClient;
  protected _data: LinearIssueThreadLinkFieldsFragment;
  public readonly __typename = "LinearIssueThreadLink" as const;

  public readonly createdAt: LinearIssueThreadLinkFieldsFragment["createdAt"];
  public readonly description: LinearIssueThreadLinkFieldsFragment["description"];
  public readonly id: LinearIssueThreadLinkFieldsFragment["id"];
  public readonly linearIssueCreatedAt: LinearIssueThreadLinkFieldsFragment["linearIssueCreatedAt"];
  public readonly linearIssueId: LinearIssueThreadLinkFieldsFragment["linearIssueId"];
  public readonly linearIssueIdentifier: LinearIssueThreadLinkFieldsFragment["linearIssueIdentifier"];
  public readonly linearIssueState: LinearIssueThreadLinkFieldsFragment["linearIssueState"];
  public readonly linearIssueUpdatedAt: LinearIssueThreadLinkFieldsFragment["linearIssueUpdatedAt"];
  /** @deprecated Use url instead. */
  public readonly linearIssueUrl: LinearIssueThreadLinkFieldsFragment["linearIssueUrl"];
  public readonly linkType: LinearIssueThreadLinkFieldsFragment["linkType"];
  public readonly sourceId: LinearIssueThreadLinkFieldsFragment["sourceId"];
  public readonly sourceType: LinearIssueThreadLinkFieldsFragment["sourceType"];
  public readonly status: LinearIssueThreadLinkFieldsFragment["status"];
  public readonly threadId: LinearIssueThreadLinkFieldsFragment["threadId"];
  public readonly title: LinearIssueThreadLinkFieldsFragment["title"];
  public readonly updatedAt: LinearIssueThreadLinkFieldsFragment["updatedAt"];
  public readonly url: LinearIssueThreadLinkFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: LinearIssueThreadLinkFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.linearIssueCreatedAt = data.linearIssueCreatedAt;
    this.linearIssueId = data.linearIssueId;
    this.linearIssueIdentifier = data.linearIssueIdentifier;
    this.linearIssueState = data.linearIssueState;
    this.linearIssueUpdatedAt = data.linearIssueUpdatedAt;
    this.linearIssueUrl = data.linearIssueUrl;
    this.linkType = data.linkType;
    this.sourceId = data.sourceId;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.threadId = data.threadId;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class LinearIssueThreadLinkStateTransitionedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: LinearIssueThreadLinkStateTransitionedEntryFieldsFragment;
  public readonly __typename = "LinearIssueThreadLinkStateTransitionedEntry" as const;

  public readonly linearIssueId: LinearIssueThreadLinkStateTransitionedEntryFieldsFragment["linearIssueId"];
  public readonly nextLinearStateId: LinearIssueThreadLinkStateTransitionedEntryFieldsFragment["nextLinearStateId"];
  public readonly previousLinearStateId: LinearIssueThreadLinkStateTransitionedEntryFieldsFragment["previousLinearStateId"];

  constructor(client: PlainGraphQLClient, data: LinearIssueThreadLinkStateTransitionedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.linearIssueId = data.linearIssueId;
    this.nextLinearStateId = data.nextLinearStateId;
    this.previousLinearStateId = data.previousLinearStateId;
  }
}

export class MachineUserModel {
  protected _client: PlainGraphQLClient;
  protected _data: MachineUserFieldsFragment;
  public readonly __typename = "MachineUser" as const;

  public readonly avatar: MachineUserFieldsFragment["avatar"];
  public readonly createdAt: MachineUserFieldsFragment["createdAt"];
  public readonly deletedAt: MachineUserFieldsFragment["deletedAt"];
  public readonly description: MachineUserFieldsFragment["description"];
  public readonly fullName: MachineUserFieldsFragment["fullName"];
  public readonly id: MachineUserFieldsFragment["id"];
  public readonly isAssignableToThreads: MachineUserFieldsFragment["isAssignableToThreads"];
  public readonly isCustomAgent: MachineUserFieldsFragment["isCustomAgent"];
  public readonly isDeleted: MachineUserFieldsFragment["isDeleted"];
  public readonly publicName: MachineUserFieldsFragment["publicName"];
  public readonly type: MachineUserFieldsFragment["type"];
  public readonly updatedAt: MachineUserFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: MachineUserFieldsFragment) {
    this._client = client;
    this._data = data;
    this.avatar = data.avatar;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.description = data.description;
    this.fullName = data.fullName;
    this.id = data.id;
    this.isAssignableToThreads = data.isAssignableToThreads;
    this.isCustomAgent = data.isCustomAgent;
    this.isDeleted = data.isDeleted;
    this.publicName = data.publicName;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.deletedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.deletedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  async apiKeys(variables?: Omit<MachineUserApiKeysQueryVariables, "machineUserId">): Promise<PlainConnection<ApiKeyModel>> {
    const allVars = { ...variables, machineUserId: this.id } as MachineUserApiKeysQueryVariables;
    const response = await this._client.request<MachineUserApiKeysQuery, MachineUserApiKeysQueryVariables>(
      MachineUserApiKeysDocument, allVars
    );
    const parent = response.machineUser;
    if (!parent) throw new Error("machineUser not found");
    const conn = parent.apiKeys;
    return new PlainConnection<ApiKeyModel>({
      nodes: conn.edges.map(e => new ApiKeyModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.apiKeys(paginationVariables(variables, cursor)),
    });
  }
}

export class MachineUserActorModel {
  protected _client: PlainGraphQLClient;
  protected _data: MachineUserActorFieldsFragment;
  public readonly __typename = "MachineUserActor" as const;

  public readonly machineUserId: MachineUserActorFieldsFragment["machineUserId"];

  constructor(client: PlainGraphQLClient, data: MachineUserActorFieldsFragment) {
    this._client = client;
    this._data = data;
    this.machineUserId = data.machineUserId;
  }

  public get machineUser(): Promise<MachineUserModel | undefined> {
    const id = this._data.machineUser?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<MachineUserQuery, MachineUserQueryVariables>(
      MachineUserDocument,
      { machineUserId: id } as MachineUserQueryVariables
    ).then(r => r.machineUser ? new MachineUserModel(this._client, r.machineUser) : undefined);
  }
}

export class McpFeedbackDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: McpFeedbackDetailsFieldsFragment;
  public readonly __typename = "McpFeedbackDetails" as const;

  public readonly comment: McpFeedbackDetailsFieldsFragment["comment"];
  public readonly reason: McpFeedbackDetailsFieldsFragment["reason"];
  public readonly sentiment: McpFeedbackDetailsFieldsFragment["sentiment"];
  public readonly toolName: McpFeedbackDetailsFieldsFragment["toolName"];

  constructor(client: PlainGraphQLClient, data: McpFeedbackDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.comment = data.comment;
    this.reason = data.reason;
    this.sentiment = data.sentiment;
    this.toolName = data.toolName;
  }
}

export class MergedThreadMessageEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: MergedThreadMessageEntryFieldsFragment;
  public readonly __typename = "MergedThreadMessageEntry" as const;

  public readonly childThreadDetails: MergedThreadMessageEntryFieldsFragment["childThreadDetails"];
  public readonly threadLinkId: MergedThreadMessageEntryFieldsFragment["threadLinkId"];

  constructor(client: PlainGraphQLClient, data: MergedThreadMessageEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.childThreadDetails = data.childThreadDetails;
    this.threadLinkId = data.threadLinkId;
  }

  public get childTimelineEntry(): Promise<TimelineEntryModel | undefined> {
    const id = this._data.childTimelineEntry?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TimelineEntryQuery, TimelineEntryQueryVariables>(
      TimelineEntryDocument,
      { customerId: id } as TimelineEntryQueryVariables
    ).then(r => r.timelineEntry ? new TimelineEntryModel(this._client, r.timelineEntry) : undefined);
  }
}

export class MeteredFeatureEntitlementModel {
  protected _client: PlainGraphQLClient;
  protected _data: MeteredFeatureEntitlementFieldsFragment;
  public readonly __typename = "MeteredFeatureEntitlement" as const;

  public readonly current: MeteredFeatureEntitlementFieldsFragment["current"];
  public readonly feature: MeteredFeatureEntitlementFieldsFragment["feature"];
  public readonly isEntitled: MeteredFeatureEntitlementFieldsFragment["isEntitled"];
  public readonly limit: MeteredFeatureEntitlementFieldsFragment["limit"];

  constructor(client: PlainGraphQLClient, data: MeteredFeatureEntitlementFieldsFragment) {
    this._client = client;
    this._data = data;
    this.current = data.current;
    this.feature = data.feature;
    this.isEntitled = data.isEntitled;
    this.limit = data.limit;
  }
}

export class MSTeamsChannelMembersModel {
  protected _client: PlainGraphQLClient;
  protected _data: MsTeamsChannelMembersFieldsFragment;
  public readonly __typename = "MSTeamsChannelMembers" as const;

  public readonly members: MsTeamsChannelMembersFieldsFragment["members"];

  constructor(client: PlainGraphQLClient, data: MsTeamsChannelMembersFieldsFragment) {
    this._client = client;
    this._data = data;
    this.members = data.members;
  }
}

export class MSTeamsMessageModel {
  protected _client: PlainGraphQLClient;
  protected _data: MsTeamsMessageFieldsFragment;
  public readonly __typename = "MSTeamsMessage" as const;

  public readonly createdAt: MsTeamsMessageFieldsFragment["createdAt"];
  public readonly deletedOnMsTeamsAt: MsTeamsMessageFieldsFragment["deletedOnMsTeamsAt"];
  public readonly hasUnprocessedAttachments: MsTeamsMessageFieldsFragment["hasUnprocessedAttachments"];
  public readonly id: MsTeamsMessageFieldsFragment["id"];
  public readonly lastEditedOnMsTeamsAt: MsTeamsMessageFieldsFragment["lastEditedOnMsTeamsAt"];
  public readonly markdownContent: MsTeamsMessageFieldsFragment["markdownContent"];
  public readonly msTeamsConversationId: MsTeamsMessageFieldsFragment["msTeamsConversationId"];
  public readonly msTeamsMessageId: MsTeamsMessageFieldsFragment["msTeamsMessageId"];
  public readonly msTeamsMessageLink: MsTeamsMessageFieldsFragment["msTeamsMessageLink"];
  public readonly msTeamsTeamId: MsTeamsMessageFieldsFragment["msTeamsTeamId"];
  public readonly msTeamsTenantId: MsTeamsMessageFieldsFragment["msTeamsTenantId"];
  public readonly parentMessageId: MsTeamsMessageFieldsFragment["parentMessageId"];
  public readonly text: MsTeamsMessageFieldsFragment["text"];
  public readonly threadId: MsTeamsMessageFieldsFragment["threadId"];
  public readonly updatedAt: MsTeamsMessageFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: MsTeamsMessageFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.deletedOnMsTeamsAt = data.deletedOnMsTeamsAt;
    this.hasUnprocessedAttachments = data.hasUnprocessedAttachments;
    this.id = data.id;
    this.lastEditedOnMsTeamsAt = data.lastEditedOnMsTeamsAt;
    this.markdownContent = data.markdownContent;
    this.msTeamsConversationId = data.msTeamsConversationId;
    this.msTeamsMessageId = data.msTeamsMessageId;
    this.msTeamsMessageLink = data.msTeamsMessageLink;
    this.msTeamsTeamId = data.msTeamsTeamId;
    this.msTeamsTenantId = data.msTeamsTenantId;
    this.parentMessageId = data.parentMessageId;
    this.text = data.text;
    this.threadId = data.threadId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class MSTeamsMessageEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: MsTeamsMessageEntryFieldsFragment;
  public readonly __typename = "MSTeamsMessageEntry" as const;

  public readonly customerId: MsTeamsMessageEntryFieldsFragment["customerId"];
  public readonly deletedOnMsTeamsAt: MsTeamsMessageEntryFieldsFragment["deletedOnMsTeamsAt"];
  public readonly hasUnprocessedAttachments: MsTeamsMessageEntryFieldsFragment["hasUnprocessedAttachments"];
  public readonly lastEditedOnMsTeamsAt: MsTeamsMessageEntryFieldsFragment["lastEditedOnMsTeamsAt"];
  public readonly markdownContent: MsTeamsMessageEntryFieldsFragment["markdownContent"];
  public readonly msTeamsMessageId: MsTeamsMessageEntryFieldsFragment["msTeamsMessageId"];
  public readonly msTeamsMessageLink: MsTeamsMessageEntryFieldsFragment["msTeamsMessageLink"];
  public readonly text: MsTeamsMessageEntryFieldsFragment["text"];

  constructor(client: PlainGraphQLClient, data: MsTeamsMessageEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.deletedOnMsTeamsAt = data.deletedOnMsTeamsAt;
    this.hasUnprocessedAttachments = data.hasUnprocessedAttachments;
    this.lastEditedOnMsTeamsAt = data.lastEditedOnMsTeamsAt;
    this.markdownContent = data.markdownContent;
    this.msTeamsMessageId = data.msTeamsMessageId;
    this.msTeamsMessageLink = data.msTeamsMessageLink;
    this.text = data.text;
  }
}

export class MSTeamsThreadChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: MsTeamsThreadChannelDetailsFieldsFragment;
  public readonly __typename = "MSTeamsThreadChannelDetails" as const;

  public readonly msTeamsChannelId: MsTeamsThreadChannelDetailsFieldsFragment["msTeamsChannelId"];
  public readonly msTeamsChannelName: MsTeamsThreadChannelDetailsFieldsFragment["msTeamsChannelName"];
  public readonly msTeamsMessageType: MsTeamsThreadChannelDetailsFieldsFragment["msTeamsMessageType"];
  public readonly msTeamsTeamId: MsTeamsThreadChannelDetailsFieldsFragment["msTeamsTeamId"];
  public readonly msTeamsTeamName: MsTeamsThreadChannelDetailsFieldsFragment["msTeamsTeamName"];

  constructor(client: PlainGraphQLClient, data: MsTeamsThreadChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.msTeamsChannelId = data.msTeamsChannelId;
    this.msTeamsChannelName = data.msTeamsChannelName;
    this.msTeamsMessageType = data.msTeamsMessageType;
    this.msTeamsTeamId = data.msTeamsTeamId;
    this.msTeamsTeamName = data.msTeamsTeamName;
  }
}

export class NextResponseTimeServiceLevelAgreementModel {
  protected _client: PlainGraphQLClient;
  protected _data: NextResponseTimeServiceLevelAgreementFieldsFragment;
  public readonly __typename = "NextResponseTimeServiceLevelAgreement" as const;

  public readonly createdAt: NextResponseTimeServiceLevelAgreementFieldsFragment["createdAt"];
  public readonly id: NextResponseTimeServiceLevelAgreementFieldsFragment["id"];
  public readonly nextResponseTimeMinutes: NextResponseTimeServiceLevelAgreementFieldsFragment["nextResponseTimeMinutes"];
  public readonly threadLabelTypeIdFilter: NextResponseTimeServiceLevelAgreementFieldsFragment["threadLabelTypeIdFilter"];
  public readonly threadPriorityFilter: NextResponseTimeServiceLevelAgreementFieldsFragment["threadPriorityFilter"];
  public readonly updatedAt: NextResponseTimeServiceLevelAgreementFieldsFragment["updatedAt"];
  /** @deprecated Use businessHoursSchedules to see which business hours are linked to this SLA. */
  public readonly useBusinessHoursOnly: NextResponseTimeServiceLevelAgreementFieldsFragment["useBusinessHoursOnly"];
  public readonly breachActions: (BeforeBreachActionModel)[];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: NextResponseTimeServiceLevelAgreementFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.nextResponseTimeMinutes = data.nextResponseTimeMinutes;
    this.threadLabelTypeIdFilter = data.threadLabelTypeIdFilter;
    this.threadPriorityFilter = data.threadPriorityFilter;
    this.updatedAt = data.updatedAt;
    this.useBusinessHoursOnly = data.useBusinessHoursOnly;
    this.breachActions = ((data.breachActions as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "BeforeBreachAction": return new BeforeBreachActionModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class NoteModel {
  protected _client: PlainGraphQLClient;
  protected _data: NoteFieldsFragment;
  public readonly __typename = "Note" as const;

  public readonly createdAt: NoteFieldsFragment["createdAt"];
  public readonly deletedAt: NoteFieldsFragment["deletedAt"];
  public readonly editedAt: NoteFieldsFragment["editedAt"];
  public readonly externalId: NoteFieldsFragment["externalId"];
  public readonly id: NoteFieldsFragment["id"];
  public readonly isDeleted: NoteFieldsFragment["isDeleted"];
  public readonly isEdited: NoteFieldsFragment["isEdited"];
  public readonly markdown: NoteFieldsFragment["markdown"];
  public readonly text: NoteFieldsFragment["text"];
  public readonly updatedAt: NoteFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly editedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: NoteFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.editedAt = data.editedAt;
    this.externalId = data.externalId;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.isEdited = data.isEdited;
    this.markdown = data.markdown;
    this.text = data.text;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.editedBy = data.editedBy ? (() => {
    switch ((data.editedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.editedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.editedBy as any);
      case "UserActor": return new UserActorModel(client, data.editedBy as any);
      default: return data.editedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customer(): Promise<CustomerModel | undefined> {
    const id = this._data.customer?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerQuery, CustomerQueryVariables>(
      CustomerDocument,
      { customerId: id } as CustomerQueryVariables
    ).then(r => r.customer ? new CustomerModel(this._client, r.customer) : undefined);
  }
}

export class NoteEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: NoteEntryFieldsFragment;
  public readonly __typename = "NoteEntry" as const;

  public readonly editedAt: NoteEntryFieldsFragment["editedAt"];
  public readonly isEdited: NoteEntryFieldsFragment["isEdited"];
  public readonly markdown: NoteEntryFieldsFragment["markdown"];
  public readonly noteId: NoteEntryFieldsFragment["noteId"];
  public readonly text: NoteEntryFieldsFragment["text"];
  public readonly editedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: NoteEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.editedAt = data.editedAt;
    this.isEdited = data.isEdited;
    this.markdown = data.markdown;
    this.noteId = data.noteId;
    this.text = data.text;
    this.editedBy = data.editedBy ? (() => {
    switch ((data.editedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.editedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.editedBy as any);
      case "UserActor": return new UserActorModel(client, data.editedBy as any);
      default: return data.editedBy as any;
    }
  })() : null;
  }
}

export class NoteMentionNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: NoteMentionNotificationDetailFieldsFragment;
  public readonly __typename = "NoteMentionNotificationDetail" as const;

  public readonly threadId: NoteMentionNotificationDetailFieldsFragment["threadId"];
  public readonly timelineEntryId: NoteMentionNotificationDetailFieldsFragment["timelineEntryId"];
  public readonly mentionedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: NoteMentionNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.threadId = data.threadId;
    this.timelineEntryId = data.timelineEntryId;
    this.mentionedBy = (() => {
    switch ((data.mentionedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.mentionedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.mentionedBy as any);
      case "UserActor": return new UserActorModel(client, data.mentionedBy as any);
      default: return data.mentionedBy as any;
    }
  })();
  }
}

export class NumberSettingModel {
  protected _client: PlainGraphQLClient;
  protected _data: NumberSettingFieldsFragment;
  public readonly __typename = "NumberSetting" as const;

  public readonly code: NumberSettingFieldsFragment["code"];
  public readonly numberValue: NumberSettingFieldsFragment["numberValue"];
  public readonly scope: NumberSettingFieldsFragment["scope"];

  constructor(client: PlainGraphQLClient, data: NumberSettingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.code = data.code;
    this.numberValue = data.numberValue;
    this.scope = data.scope;
  }
}

export class OAuthAppModel {
  protected _client: PlainGraphQLClient;
  protected _data: OAuthAppFieldsFragment;
  public readonly __typename = "OAuthApp" as const;

  public readonly allowedOrigins: OAuthAppFieldsFragment["allowedOrigins"];
  public readonly clientId: OAuthAppFieldsFragment["clientId"];
  public readonly clientSecret: OAuthAppFieldsFragment["clientSecret"];
  public readonly createdAt: OAuthAppFieldsFragment["createdAt"];
  public readonly description: OAuthAppFieldsFragment["description"];
  public readonly id: OAuthAppFieldsFragment["id"];
  public readonly isEnabled: OAuthAppFieldsFragment["isEnabled"];
  public readonly name: OAuthAppFieldsFragment["name"];
  public readonly redirectUrls: OAuthAppFieldsFragment["redirectUrls"];
  public readonly updatedAt: OAuthAppFieldsFragment["updatedAt"];
  public readonly usesPkce: OAuthAppFieldsFragment["usesPkce"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: OAuthAppFieldsFragment) {
    this._client = client;
    this._data = data;
    this.allowedOrigins = data.allowedOrigins;
    this.clientId = data.clientId;
    this.clientSecret = data.clientSecret;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.name = data.name;
    this.redirectUrls = data.redirectUrls;
    this.updatedAt = data.updatedAt;
    this.usesPkce = data.usesPkce;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class PerSeatRecurringPriceModel {
  protected _client: PlainGraphQLClient;
  protected _data: PerSeatRecurringPriceFieldsFragment;
  public readonly __typename = "PerSeatRecurringPrice" as const;

  public readonly billingIntervalCount: PerSeatRecurringPriceFieldsFragment["billingIntervalCount"];
  public readonly billingIntervalUnit: PerSeatRecurringPriceFieldsFragment["billingIntervalUnit"];
  public readonly currency: PerSeatRecurringPriceFieldsFragment["currency"];
  public readonly perSeatAmount: PerSeatRecurringPriceFieldsFragment["perSeatAmount"];

  constructor(client: PlainGraphQLClient, data: PerSeatRecurringPriceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.billingIntervalCount = data.billingIntervalCount;
    this.billingIntervalUnit = data.billingIntervalUnit;
    this.currency = data.currency;
    this.perSeatAmount = data.perSeatAmount;
  }
}

export class PlainTaskThreadLinkModel {
  protected _client: PlainGraphQLClient;
  protected _data: PlainTaskThreadLinkFieldsFragment;
  public readonly __typename = "PlainTaskThreadLink" as const;

  public readonly createdAt: PlainTaskThreadLinkFieldsFragment["createdAt"];
  public readonly description: PlainTaskThreadLinkFieldsFragment["description"];
  public readonly id: PlainTaskThreadLinkFieldsFragment["id"];
  public readonly linkType: PlainTaskThreadLinkFieldsFragment["linkType"];
  public readonly plainTaskId: PlainTaskThreadLinkFieldsFragment["plainTaskId"];
  public readonly sourceId: PlainTaskThreadLinkFieldsFragment["sourceId"];
  public readonly sourceType: PlainTaskThreadLinkFieldsFragment["sourceType"];
  public readonly status: PlainTaskThreadLinkFieldsFragment["status"];
  public readonly threadId: PlainTaskThreadLinkFieldsFragment["threadId"];
  public readonly title: PlainTaskThreadLinkFieldsFragment["title"];
  public readonly updatedAt: PlainTaskThreadLinkFieldsFragment["updatedAt"];
  public readonly url: PlainTaskThreadLinkFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: PlainTaskThreadLinkFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.linkType = data.linkType;
    this.plainTaskId = data.plainTaskId;
    this.sourceId = data.sourceId;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.threadId = data.threadId;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class PlainThreadThreadLinkModel {
  protected _client: PlainGraphQLClient;
  protected _data: PlainThreadThreadLinkFieldsFragment;
  public readonly __typename = "PlainThreadThreadLink" as const;

  public readonly createdAt: PlainThreadThreadLinkFieldsFragment["createdAt"];
  public readonly description: PlainThreadThreadLinkFieldsFragment["description"];
  public readonly id: PlainThreadThreadLinkFieldsFragment["id"];
  public readonly linkType: PlainThreadThreadLinkFieldsFragment["linkType"];
  public readonly plainThreadId: PlainThreadThreadLinkFieldsFragment["plainThreadId"];
  public readonly plainThreadStatusDetailType: PlainThreadThreadLinkFieldsFragment["plainThreadStatusDetailType"];
  public readonly sourceId: PlainThreadThreadLinkFieldsFragment["sourceId"];
  public readonly sourceType: PlainThreadThreadLinkFieldsFragment["sourceType"];
  public readonly status: PlainThreadThreadLinkFieldsFragment["status"];
  public readonly threadId: PlainThreadThreadLinkFieldsFragment["threadId"];
  public readonly title: PlainThreadThreadLinkFieldsFragment["title"];
  public readonly updatedAt: PlainThreadThreadLinkFieldsFragment["updatedAt"];
  public readonly url: PlainThreadThreadLinkFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: PlainThreadThreadLinkFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.linkType = data.linkType;
    this.plainThreadId = data.plainThreadId;
    this.plainThreadStatusDetailType = data.plainThreadStatusDetailType;
    this.sourceId = data.sourceId;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.threadId = data.threadId;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class QueuedAgentSessionMessageModel {
  protected _client: PlainGraphQLClient;
  protected _data: QueuedAgentSessionMessageFieldsFragment;
  public readonly __typename = "QueuedAgentSessionMessage" as const;

  public readonly createdAt: QueuedAgentSessionMessageFieldsFragment["createdAt"];
  public readonly id: QueuedAgentSessionMessageFieldsFragment["id"];
  public readonly text: QueuedAgentSessionMessageFieldsFragment["text"];
  public readonly updatedAt: QueuedAgentSessionMessageFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: QueuedAgentSessionMessageFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.text = data.text;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class RoleModel {
  protected _client: PlainGraphQLClient;
  protected _data: RoleFieldsFragment;
  public readonly __typename = "Role" as const;

  /** @deprecated Don't use. Will be removed soon. */
  public readonly assignableBillingSeats: RoleFieldsFragment["assignableBillingSeats"];
  public readonly customRoleId: RoleFieldsFragment["customRoleId"];
  public readonly description: RoleFieldsFragment["description"];
  public readonly id: RoleFieldsFragment["id"];
  /** @deprecated Use isAssignableToThread instead */
  public readonly isAssignableToCustomer: RoleFieldsFragment["isAssignableToCustomer"];
  public readonly isAssignableToTask: RoleFieldsFragment["isAssignableToTask"];
  public readonly isAssignableToThread: RoleFieldsFragment["isAssignableToThread"];
  public readonly key: RoleFieldsFragment["key"];
  public readonly name: RoleFieldsFragment["name"];
  public readonly permissions: RoleFieldsFragment["permissions"];
  public readonly priority: RoleFieldsFragment["priority"];
  /** @deprecated Don't use. Will be removed soon. */
  public readonly requiresBillableSeat: RoleFieldsFragment["requiresBillableSeat"];

  constructor(client: PlainGraphQLClient, data: RoleFieldsFragment) {
    this._client = client;
    this._data = data;
    this.assignableBillingSeats = data.assignableBillingSeats;
    this.customRoleId = data.customRoleId;
    this.description = data.description;
    this.id = data.id;
    this.isAssignableToCustomer = data.isAssignableToCustomer;
    this.isAssignableToTask = data.isAssignableToTask;
    this.isAssignableToThread = data.isAssignableToThread;
    this.key = data.key;
    this.name = data.name;
    this.permissions = data.permissions;
    this.priority = data.priority;
    this.requiresBillableSeat = data.requiresBillableSeat;
  }

  public get customRole(): Promise<CustomRoleModel | undefined> {
    const id = this._data.customRole?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomRoleQuery, CustomRoleQueryVariables>(
      CustomRoleDocument,
      { customRoleId: id } as CustomRoleQueryVariables
    ).then(r => r.customRole ? new CustomRoleModel(this._client, r.customRole) : undefined);
  }
}

export class RoleChangeCostModel {
  protected _client: PlainGraphQLClient;
  protected _data: RoleChangeCostFieldsFragment;
  public readonly __typename = "RoleChangeCost" as const;

  public readonly addingSeatType: RoleChangeCostFieldsFragment["addingSeatType"];
  public readonly adjustedPrice: RoleChangeCostFieldsFragment["adjustedPrice"];
  public readonly dueNowPrice: RoleChangeCostFieldsFragment["dueNowPrice"];
  public readonly fullPrice: RoleChangeCostFieldsFragment["fullPrice"];
  public readonly intervalCount: RoleChangeCostFieldsFragment["intervalCount"];
  public readonly intervalUnit: RoleChangeCostFieldsFragment["intervalUnit"];
  public readonly quantity: RoleChangeCostFieldsFragment["quantity"];
  public readonly removingSeatType: RoleChangeCostFieldsFragment["removingSeatType"];
  public readonly totalPrice: RoleChangeCostFieldsFragment["totalPrice"];

  constructor(client: PlainGraphQLClient, data: RoleChangeCostFieldsFragment) {
    this._client = client;
    this._data = data;
    this.addingSeatType = data.addingSeatType;
    this.adjustedPrice = data.adjustedPrice;
    this.dueNowPrice = data.dueNowPrice;
    this.fullPrice = data.fullPrice;
    this.intervalCount = data.intervalCount;
    this.intervalUnit = data.intervalUnit;
    this.quantity = data.quantity;
    this.removingSeatType = data.removingSeatType;
    this.totalPrice = data.totalPrice;
  }
}

export class SavedThreadsViewModel {
  protected _client: PlainGraphQLClient;
  protected _data: SavedThreadsViewFieldsFragment;
  public readonly __typename = "SavedThreadsView" as const;

  public readonly color: SavedThreadsViewFieldsFragment["color"];
  public readonly createdAt: SavedThreadsViewFieldsFragment["createdAt"];
  public readonly icon: SavedThreadsViewFieldsFragment["icon"];
  public readonly id: SavedThreadsViewFieldsFragment["id"];
  public readonly isHidden: SavedThreadsViewFieldsFragment["isHidden"];
  public readonly name: SavedThreadsViewFieldsFragment["name"];
  public readonly threadsFilter: SavedThreadsViewFieldsFragment["threadsFilter"];
  public readonly updatedAt: SavedThreadsViewFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: SavedThreadsViewFieldsFragment) {
    this._client = client;
    this._data = data;
    this.color = data.color;
    this.createdAt = data.createdAt;
    this.icon = data.icon;
    this.id = data.id;
    this.isHidden = data.isHidden;
    this.name = data.name;
    this.threadsFilter = data.threadsFilter;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ServiceAuthorizationModel {
  protected _client: PlainGraphQLClient;
  protected _data: ServiceAuthorizationFieldsFragment;
  public readonly __typename = "ServiceAuthorization" as const;

  public readonly connectedAt: ServiceAuthorizationFieldsFragment["connectedAt"];
  public readonly createdAt: ServiceAuthorizationFieldsFragment["createdAt"];
  public readonly id: ServiceAuthorizationFieldsFragment["id"];
  public readonly isImportRunnerIntegration: ServiceAuthorizationFieldsFragment["isImportRunnerIntegration"];
  public readonly status: ServiceAuthorizationFieldsFragment["status"];
  public readonly updatedAt: ServiceAuthorizationFieldsFragment["updatedAt"];
  public readonly connectedBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly serviceIntegration: DefaultServiceIntegrationModel | JiraSiteIntegrationModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ServiceAuthorizationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.connectedAt = data.connectedAt;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isImportRunnerIntegration = data.isImportRunnerIntegration;
    this.status = data.status;
    this.updatedAt = data.updatedAt;
    this.connectedBy = (() => {
    switch ((data.connectedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.connectedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.connectedBy as any);
      case "UserActor": return new UserActorModel(client, data.connectedBy as any);
      default: return data.connectedBy as any;
    }
  })();
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.serviceIntegration = (() => {
    switch ((data.serviceIntegration as any).__typename) {
      case "DefaultServiceIntegration": return new DefaultServiceIntegrationModel(client, data.serviceIntegration as any);
      case "JiraSiteIntegration": return new JiraSiteIntegrationModel(client, data.serviceIntegration as any);
      default: return data.serviceIntegration as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ServiceLevelAgreementPolicyModel {
  protected _client: PlainGraphQLClient;
  protected _data: ServiceLevelAgreementPolicyFieldsFragment;
  public readonly __typename = "ServiceLevelAgreementPolicy" as const;

  public readonly archivedAt: ServiceLevelAgreementPolicyFieldsFragment["archivedAt"];
  public readonly createdAt: ServiceLevelAgreementPolicyFieldsFragment["createdAt"];
  public readonly description: ServiceLevelAgreementPolicyFieldsFragment["description"];
  public readonly id: ServiceLevelAgreementPolicyFieldsFragment["id"];
  public readonly isArchived: ServiceLevelAgreementPolicyFieldsFragment["isArchived"];
  public readonly name: ServiceLevelAgreementPolicyFieldsFragment["name"];
  public readonly openThreadCount: ServiceLevelAgreementPolicyFieldsFragment["openThreadCount"];
  public readonly updatedAt: ServiceLevelAgreementPolicyFieldsFragment["updatedAt"];
  public readonly archivedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ServiceLevelAgreementPolicyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.archivedAt = data.archivedAt;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.id = data.id;
    this.isArchived = data.isArchived;
    this.name = data.name;
    this.openThreadCount = data.openThreadCount;
    this.updatedAt = data.updatedAt;
    this.archivedBy = data.archivedBy ? (() => {
    switch ((data.archivedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.archivedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.archivedBy as any);
      case "UserActor": return new UserActorModel(client, data.archivedBy as any);
      default: return data.archivedBy as any;
    }
  })() : null;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ServiceLevelAgreementStatusTransitionedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ServiceLevelAgreementStatusTransitionedEntryFieldsFragment;
  public readonly __typename = "ServiceLevelAgreementStatusTransitionedEntry" as const;

  public readonly nextStatus: ServiceLevelAgreementStatusTransitionedEntryFieldsFragment["nextStatus"];
  public readonly previousStatus: ServiceLevelAgreementStatusTransitionedEntryFieldsFragment["previousStatus"];
  public readonly serviceLevelAgreement: (FirstResolutionTimeServiceLevelAgreementModel | FirstResponseTimeServiceLevelAgreementModel | NextResponseTimeServiceLevelAgreementModel | TotalResolutionTimeServiceLevelAgreementModel) | null;

  constructor(client: PlainGraphQLClient, data: ServiceLevelAgreementStatusTransitionedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.nextStatus = data.nextStatus;
    this.previousStatus = data.previousStatus;
    this.serviceLevelAgreement = data.serviceLevelAgreement ? (() => {
    switch ((data.serviceLevelAgreement as any).__typename) {
      case "FirstResolutionTimeServiceLevelAgreement": return new FirstResolutionTimeServiceLevelAgreementModel(client, data.serviceLevelAgreement as any);
      case "FirstResponseTimeServiceLevelAgreement": return new FirstResponseTimeServiceLevelAgreementModel(client, data.serviceLevelAgreement as any);
      case "NextResponseTimeServiceLevelAgreement": return new NextResponseTimeServiceLevelAgreementModel(client, data.serviceLevelAgreement as any);
      case "TotalResolutionTimeServiceLevelAgreement": return new TotalResolutionTimeServiceLevelAgreementModel(client, data.serviceLevelAgreement as any);
      default: return data.serviceLevelAgreement as any;
    }
  })() : null;
  }
}

export class SidekickAvailableToolModel {
  protected _client: PlainGraphQLClient;
  protected _data: SidekickAvailableToolFieldsFragment;
  public readonly __typename = "SidekickAvailableTool" as const;

  public readonly approvalMode: SidekickAvailableToolFieldsFragment["approvalMode"];
  public readonly configurableArgs: SidekickAvailableToolFieldsFragment["configurableArgs"];
  public readonly description: SidekickAvailableToolFieldsFragment["description"];
  public readonly displayName: SidekickAvailableToolFieldsFragment["displayName"];
  public readonly group: SidekickAvailableToolFieldsFragment["group"];
  public readonly op: SidekickAvailableToolFieldsFragment["op"];
  public readonly risk: SidekickAvailableToolFieldsFragment["risk"];
  public readonly service: SidekickAvailableToolFieldsFragment["service"];

  constructor(client: PlainGraphQLClient, data: SidekickAvailableToolFieldsFragment) {
    this._client = client;
    this._data = data;
    this.approvalMode = data.approvalMode;
    this.configurableArgs = data.configurableArgs;
    this.description = data.description;
    this.displayName = data.displayName;
    this.group = data.group;
    this.op = data.op;
    this.risk = data.risk;
    this.service = data.service;
  }
}

export class SidekickCreditBalanceModel {
  protected _client: PlainGraphQLClient;
  protected _data: SidekickCreditBalanceFieldsFragment;
  public readonly __typename = "SidekickCreditBalance" as const;

  public readonly allowance: SidekickCreditBalanceFieldsFragment["allowance"];
  public readonly status: SidekickCreditBalanceFieldsFragment["status"];
  public readonly topup: SidekickCreditBalanceFieldsFragment["topup"];

  constructor(client: PlainGraphQLClient, data: SidekickCreditBalanceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.allowance = data.allowance;
    this.status = data.status;
    this.topup = data.topup;
  }
}

export class SidekickCustomSkillModel {
  protected _client: PlainGraphQLClient;
  protected _data: SidekickCustomSkillFieldsFragment;
  public readonly __typename = "SidekickCustomSkill" as const;

  public readonly createdAt: SidekickCustomSkillFieldsFragment["createdAt"];
  public readonly description: SidekickCustomSkillFieldsFragment["description"];
  public readonly displayName: SidekickCustomSkillFieldsFragment["displayName"];
  public readonly id: SidekickCustomSkillFieldsFragment["id"];
  public readonly instructions: SidekickCustomSkillFieldsFragment["instructions"];
  public readonly isEnabled: SidekickCustomSkillFieldsFragment["isEnabled"];
  public readonly name: SidekickCustomSkillFieldsFragment["name"];
  public readonly updatedAt: SidekickCustomSkillFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: SidekickCustomSkillFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.displayName = data.displayName;
    this.id = data.id;
    this.instructions = data.instructions;
    this.isEnabled = data.isEnabled;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class SidekickGithubServiceConfigModel {
  protected _client: PlainGraphQLClient;
  protected _data: SidekickGithubServiceConfigFieldsFragment;
  public readonly __typename = "SidekickGithubServiceConfig" as const;

  public readonly operatingInstructions: SidekickGithubServiceConfigFieldsFragment["operatingInstructions"];
  public readonly selectedRepos: SidekickGithubServiceConfigFieldsFragment["selectedRepos"];

  constructor(client: PlainGraphQLClient, data: SidekickGithubServiceConfigFieldsFragment) {
    this._client = client;
    this._data = data;
    this.operatingInstructions = data.operatingInstructions;
    this.selectedRepos = data.selectedRepos;
  }
}

export class SidekickMcpServerModel {
  protected _client: PlainGraphQLClient;
  protected _data: SidekickMcpServerFieldsFragment;
  public readonly __typename = "SidekickMcpServer" as const;

  public readonly authParams: SidekickMcpServerFieldsFragment["authParams"];
  public readonly authType: SidekickMcpServerFieldsFragment["authType"];
  public readonly icons: SidekickMcpServerFieldsFragment["icons"];
  public readonly id: SidekickMcpServerFieldsFragment["id"];
  public readonly isConnected: SidekickMcpServerFieldsFragment["isConnected"];
  public readonly name: SidekickMcpServerFieldsFragment["name"];
  public readonly operatingInstructions: SidekickMcpServerFieldsFragment["operatingInstructions"];
  public readonly slug: SidekickMcpServerFieldsFragment["slug"];
  public readonly tools: SidekickMcpServerFieldsFragment["tools"];
  public readonly url: SidekickMcpServerFieldsFragment["url"];

  constructor(client: PlainGraphQLClient, data: SidekickMcpServerFieldsFragment) {
    this._client = client;
    this._data = data;
    this.authParams = data.authParams;
    this.authType = data.authType;
    this.icons = data.icons;
    this.id = data.id;
    this.isConnected = data.isConnected;
    this.name = data.name;
    this.operatingInstructions = data.operatingInstructions;
    this.slug = data.slug;
    this.tools = data.tools;
    this.url = data.url;
  }
}

export class SidekickToolArgOptionsPageModel {
  protected _client: PlainGraphQLClient;
  protected _data: SidekickToolArgOptionsPageFieldsFragment;
  public readonly __typename = "SidekickToolArgOptionsPage" as const;

  public readonly nextCursor: SidekickToolArgOptionsPageFieldsFragment["nextCursor"];
  public readonly options: SidekickToolArgOptionsPageFieldsFragment["options"];

  constructor(client: PlainGraphQLClient, data: SidekickToolArgOptionsPageFieldsFragment) {
    this._client = client;
    this._data = data;
    this.nextCursor = data.nextCursor;
    this.options = data.options;
  }
}

export class SlackAutoJoinRuleModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackAutoJoinRuleFieldsFragment;
  public readonly __typename = "SlackAutoJoinRule" as const;

  public readonly channelNamePrefix: SlackAutoJoinRuleFieldsFragment["channelNamePrefix"];
  public readonly channelNameSuffix: SlackAutoJoinRuleFieldsFragment["channelNameSuffix"];
  public readonly defaultChannelMode: SlackAutoJoinRuleFieldsFragment["defaultChannelMode"];
  public readonly defaultIngestionMode: SlackAutoJoinRuleFieldsFragment["defaultIngestionMode"];
  public readonly id: SlackAutoJoinRuleFieldsFragment["id"];
  public readonly integrationId: SlackAutoJoinRuleFieldsFragment["integrationId"];

  constructor(client: PlainGraphQLClient, data: SlackAutoJoinRuleFieldsFragment) {
    this._client = client;
    this._data = data;
    this.channelNamePrefix = data.channelNamePrefix;
    this.channelNameSuffix = data.channelNameSuffix;
    this.defaultChannelMode = data.defaultChannelMode;
    this.defaultIngestionMode = data.defaultIngestionMode;
    this.id = data.id;
    this.integrationId = data.integrationId;
  }
}

export class SlackBroadcastRecipientUnsubscribeRecipientModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackBroadcastRecipientUnsubscribeRecipientFieldsFragment;
  public readonly __typename = "SlackBroadcastRecipientUnsubscribeRecipient" as const;

  public readonly slackChannelId: SlackBroadcastRecipientUnsubscribeRecipientFieldsFragment["slackChannelId"];
  public readonly slackTeamId: SlackBroadcastRecipientUnsubscribeRecipientFieldsFragment["slackTeamId"];

  constructor(client: PlainGraphQLClient, data: SlackBroadcastRecipientUnsubscribeRecipientFieldsFragment) {
    this._client = client;
    this._data = data;
    this.slackChannelId = data.slackChannelId;
    this.slackTeamId = data.slackTeamId;
  }

  public get connectedSlackChannel(): Promise<ConnectedSlackChannelModel | undefined> {
    const id = this._data.connectedSlackChannel?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ConnectedSlackChannelQuery, ConnectedSlackChannelQueryVariables>(
      ConnectedSlackChannelDocument,
      { connectedSlackChannelId: id } as ConnectedSlackChannelQueryVariables
    ).then(r => r.connectedSlackChannel ? new ConnectedSlackChannelModel(this._client, r.connectedSlackChannel) : undefined);
  }
}

export class SlackCustomerIdentityModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackCustomerIdentityFieldsFragment;
  public readonly __typename = "SlackCustomerIdentity" as const;

  public readonly slackUserId: SlackCustomerIdentityFieldsFragment["slackUserId"];

  constructor(client: PlainGraphQLClient, data: SlackCustomerIdentityFieldsFragment) {
    this._client = client;
    this._data = data;
    this.slackUserId = data.slackUserId;
  }
}

export class SlackMessageEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackMessageEntryFieldsFragment;
  public readonly __typename = "SlackMessageEntry" as const;

  public readonly customerId: SlackMessageEntryFieldsFragment["customerId"];
  public readonly deletedOnSlackAt: SlackMessageEntryFieldsFragment["deletedOnSlackAt"];
  public readonly lastEditedOnSlackAt: SlackMessageEntryFieldsFragment["lastEditedOnSlackAt"];
  public readonly relatedThread: SlackMessageEntryFieldsFragment["relatedThread"];
  public readonly slackMessageLink: SlackMessageEntryFieldsFragment["slackMessageLink"];
  public readonly slackWebMessageLink: SlackMessageEntryFieldsFragment["slackWebMessageLink"];
  public readonly text: SlackMessageEntryFieldsFragment["text"];

  constructor(client: PlainGraphQLClient, data: SlackMessageEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.deletedOnSlackAt = data.deletedOnSlackAt;
    this.lastEditedOnSlackAt = data.lastEditedOnSlackAt;
    this.relatedThread = data.relatedThread;
    this.slackMessageLink = data.slackMessageLink;
    this.slackWebMessageLink = data.slackWebMessageLink;
    this.text = data.text;
  }
}

export class SlackReplyEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackReplyEntryFieldsFragment;
  public readonly __typename = "SlackReplyEntry" as const;

  public readonly customerId: SlackReplyEntryFieldsFragment["customerId"];
  public readonly deletedOnSlackAt: SlackReplyEntryFieldsFragment["deletedOnSlackAt"];
  public readonly lastEditedOnSlackAt: SlackReplyEntryFieldsFragment["lastEditedOnSlackAt"];
  public readonly slackMessageLink: SlackReplyEntryFieldsFragment["slackMessageLink"];
  public readonly slackWebMessageLink: SlackReplyEntryFieldsFragment["slackWebMessageLink"];
  public readonly text: SlackReplyEntryFieldsFragment["text"];

  constructor(client: PlainGraphQLClient, data: SlackReplyEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.deletedOnSlackAt = data.deletedOnSlackAt;
    this.lastEditedOnSlackAt = data.lastEditedOnSlackAt;
    this.slackMessageLink = data.slackMessageLink;
    this.slackWebMessageLink = data.slackWebMessageLink;
    this.text = data.text;
  }
}

export class SlackThreadChannelAssociationModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackThreadChannelAssociationFieldsFragment;
  public readonly __typename = "SlackThreadChannelAssociation" as const;

  public readonly accountId: SlackThreadChannelAssociationFieldsFragment["accountId"];
  public readonly accountMembershipPolicy: SlackThreadChannelAssociationFieldsFragment["accountMembershipPolicy"];
  /** @deprecated Use accountId instead */
  public readonly companyId: SlackThreadChannelAssociationFieldsFragment["companyId"];
  public readonly connectedSlackChannelId: SlackThreadChannelAssociationFieldsFragment["connectedSlackChannelId"];
  public readonly createdAt: SlackThreadChannelAssociationFieldsFragment["createdAt"];
  public readonly id: SlackThreadChannelAssociationFieldsFragment["id"];
  /** @deprecated Use accountId instead */
  public readonly tenantId: SlackThreadChannelAssociationFieldsFragment["tenantId"];
  /** @deprecated Use accountMembershipPolicy instead */
  public readonly tenantMembershipPolicy: SlackThreadChannelAssociationFieldsFragment["tenantMembershipPolicy"];
  public readonly updatedAt: SlackThreadChannelAssociationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: SlackThreadChannelAssociationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.accountId = data.accountId;
    this.accountMembershipPolicy = data.accountMembershipPolicy;
    this.companyId = data.companyId;
    this.connectedSlackChannelId = data.connectedSlackChannelId;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.tenantId = data.tenantId;
    this.tenantMembershipPolicy = data.tenantMembershipPolicy;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class SlackThreadChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackThreadChannelDetailsFieldsFragment;
  public readonly __typename = "SlackThreadChannelDetails" as const;

  public readonly slackChannelId: SlackThreadChannelDetailsFieldsFragment["slackChannelId"];
  public readonly slackChannelName: SlackThreadChannelDetailsFieldsFragment["slackChannelName"];
  public readonly slackTeamId: SlackThreadChannelDetailsFieldsFragment["slackTeamId"];
  public readonly slackTeamName: SlackThreadChannelDetailsFieldsFragment["slackTeamName"];

  constructor(client: PlainGraphQLClient, data: SlackThreadChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.slackChannelId = data.slackChannelId;
    this.slackChannelName = data.slackChannelName;
    this.slackTeamId = data.slackTeamId;
    this.slackTeamName = data.slackTeamName;
  }
}

export class SlackUserModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackUserFieldsFragment;
  public readonly __typename = "SlackUser" as const;

  public readonly createdAt: SlackUserFieldsFragment["createdAt"];
  public readonly fullName: SlackUserFieldsFragment["fullName"];
  public readonly id: SlackUserFieldsFragment["id"];
  public readonly isInChannel: SlackUserFieldsFragment["isInChannel"];
  public readonly slackAvatarUrl72px: SlackUserFieldsFragment["slackAvatarUrl72px"];
  public readonly slackHandle: SlackUserFieldsFragment["slackHandle"];
  public readonly slackUserId: SlackUserFieldsFragment["slackUserId"];
  public readonly updatedAt: SlackUserFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: SlackUserFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.fullName = data.fullName;
    this.id = data.id;
    this.isInChannel = data.isInChannel;
    this.slackAvatarUrl72px = data.slackAvatarUrl72px;
    this.slackHandle = data.slackHandle;
    this.slackUserId = data.slackUserId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class SlackUserGroupListModel {
  protected _client: PlainGraphQLClient;
  protected _data: SlackUserGroupListFieldsFragment;
  public readonly __typename = "SlackUserGroupList" as const;

  public readonly userGroups: SlackUserGroupListFieldsFragment["userGroups"];

  constructor(client: PlainGraphQLClient, data: SlackUserGroupListFieldsFragment) {
    this._client = client;
    this._data = data;
    this.userGroups = data.userGroups;
  }
}

export class SnippetModel {
  protected _client: PlainGraphQLClient;
  protected _data: SnippetFieldsFragment;
  public readonly __typename = "Snippet" as const;

  public readonly createdAt: SnippetFieldsFragment["createdAt"];
  public readonly deletedAt: SnippetFieldsFragment["deletedAt"];
  public readonly id: SnippetFieldsFragment["id"];
  public readonly isDeleted: SnippetFieldsFragment["isDeleted"];
  public readonly markdown: SnippetFieldsFragment["markdown"];
  public readonly name: SnippetFieldsFragment["name"];
  public readonly path: SnippetFieldsFragment["path"];
  public readonly text: SnippetFieldsFragment["text"];
  public readonly updatedAt: SnippetFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: SnippetFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.markdown = data.markdown;
    this.name = data.name;
    this.path = data.path;
    this.text = data.text;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class StringArraySettingModel {
  protected _client: PlainGraphQLClient;
  protected _data: StringArraySettingFieldsFragment;
  public readonly __typename = "StringArraySetting" as const;

  public readonly code: StringArraySettingFieldsFragment["code"];
  public readonly scope: StringArraySettingFieldsFragment["scope"];
  public readonly stringArrayValue: StringArraySettingFieldsFragment["stringArrayValue"];

  constructor(client: PlainGraphQLClient, data: StringArraySettingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.code = data.code;
    this.scope = data.scope;
    this.stringArrayValue = data.stringArrayValue;
  }
}

export class StringSettingModel {
  protected _client: PlainGraphQLClient;
  protected _data: StringSettingFieldsFragment;
  public readonly __typename = "StringSetting" as const;

  public readonly code: StringSettingFieldsFragment["code"];
  public readonly scope: StringSettingFieldsFragment["scope"];
  public readonly stringValue: StringSettingFieldsFragment["stringValue"];

  constructor(client: PlainGraphQLClient, data: StringSettingFieldsFragment) {
    this._client = client;
    this._data = data;
    this.code = data.code;
    this.scope = data.scope;
    this.stringValue = data.stringValue;
  }
}

export class SuggestedLabelTypeModel {
  protected _client: PlainGraphQLClient;
  protected _data: SuggestedLabelTypeFieldsFragment;
  public readonly __typename = "SuggestedLabelType" as const;

  public readonly color: SuggestedLabelTypeFieldsFragment["color"];
  public readonly createdAt: SuggestedLabelTypeFieldsFragment["createdAt"];
  public readonly description: SuggestedLabelTypeFieldsFragment["description"];
  public readonly icon: SuggestedLabelTypeFieldsFragment["icon"];
  public readonly id: SuggestedLabelTypeFieldsFragment["id"];
  public readonly isExcludedFromAi: SuggestedLabelTypeFieldsFragment["isExcludedFromAi"];
  public readonly name: SuggestedLabelTypeFieldsFragment["name"];
  public readonly source: SuggestedLabelTypeFieldsFragment["source"];
  public readonly status: SuggestedLabelTypeFieldsFragment["status"];
  public readonly type: SuggestedLabelTypeFieldsFragment["type"];
  public readonly updatedAt: SuggestedLabelTypeFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: SuggestedLabelTypeFieldsFragment) {
    this._client = client;
    this._data = data;
    this.color = data.color;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.icon = data.icon;
    this.id = data.id;
    this.isExcludedFromAi = data.isExcludedFromAi;
    this.name = data.name;
    this.source = data.source;
    this.status = data.status;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class SystemModel {
  protected _client: PlainGraphQLClient;
  protected _data: SystemFieldsFragment;
  public readonly __typename = "System" as const;

  public readonly id: SystemFieldsFragment["id"];

  constructor(client: PlainGraphQLClient, data: SystemFieldsFragment) {
    this._client = client;
    this._data = data;
    this.id = data.id;
  }
}

export class SystemActorModel {
  protected _client: PlainGraphQLClient;
  protected _data: SystemActorFieldsFragment;
  public readonly __typename = "SystemActor" as const;

  public readonly systemId: SystemActorFieldsFragment["systemId"];
  public readonly workflow: SystemActorFieldsFragment["workflow"];
  public readonly workflowExecutionId: SystemActorFieldsFragment["workflowExecutionId"];

  constructor(client: PlainGraphQLClient, data: SystemActorFieldsFragment) {
    this._client = client;
    this._data = data;
    this.systemId = data.systemId;
    this.workflow = data.workflow;
    this.workflowExecutionId = data.workflowExecutionId;
  }
}

export class SystemSidekickSkillModel {
  protected _client: PlainGraphQLClient;
  protected _data: SystemSidekickSkillFieldsFragment;
  public readonly __typename = "SystemSidekickSkill" as const;

  public readonly description: SystemSidekickSkillFieldsFragment["description"];
  public readonly displayName: SystemSidekickSkillFieldsFragment["displayName"];
  public readonly isEnabled: SystemSidekickSkillFieldsFragment["isEnabled"];
  public readonly name: SystemSidekickSkillFieldsFragment["name"];

  constructor(client: PlainGraphQLClient, data: SystemSidekickSkillFieldsFragment) {
    this._client = client;
    this._data = data;
    this.description = data.description;
    this.displayName = data.displayName;
    this.isEnabled = data.isEnabled;
    this.name = data.name;
  }
}

export class TaskModel {
  protected _client: PlainGraphQLClient;
  protected _data: TaskFieldsFragment;
  public readonly __typename = "Task" as const;

  public readonly assignedAt: TaskFieldsFragment["assignedAt"];
  public readonly createdAt: TaskFieldsFragment["createdAt"];
  public readonly deletedAt: TaskFieldsFragment["deletedAt"];
  public readonly description: TaskFieldsFragment["description"];
  public readonly id: TaskFieldsFragment["id"];
  public readonly isDeleted: TaskFieldsFragment["isDeleted"];
  public readonly priority: TaskFieldsFragment["priority"];
  public readonly ref: TaskFieldsFragment["ref"];
  public readonly status: TaskFieldsFragment["status"];
  public readonly title: TaskFieldsFragment["title"];
  public readonly updatedAt: TaskFieldsFragment["updatedAt"];
  public readonly assignedTo: (MachineUserModel | SystemModel | UserModel) | null;
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TaskFieldsFragment) {
    this._client = client;
    this._data = data;
    this.assignedAt = data.assignedAt;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.description = data.description;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.priority = data.priority;
    this.ref = data.ref;
    this.status = data.status;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.assignedTo = data.assignedTo ? (() => {
    switch ((data.assignedTo as any).__typename) {
      case "MachineUser": return new MachineUserModel(client, data.assignedTo as any);
      case "System": return new SystemModel(client, data.assignedTo as any);
      case "User": return new UserModel(client, data.assignedTo as any);
      default: return data.assignedTo as any;
    }
  })() : null;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get account(): Promise<AccountModel | undefined> {
    const id = this._data.account?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<AccountQuery, AccountQueryVariables>(
      AccountDocument,
      { accountId: id } as AccountQueryVariables
    ).then(r => r.account ? new AccountModel(this._client, r.account) : undefined);
  }

  /** @deprecated Use account instead */
  public get company(): Promise<CompanyModel | undefined> {
    const id = this._data.company?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CompanyQuery, CompanyQueryVariables>(
      CompanyDocument,
      { companyId: id } as CompanyQueryVariables
    ).then(r => r.company ? new CompanyModel(this._client, r.company) : undefined);
  }

  /** @deprecated Use account instead */
  public get tenant(): Promise<TenantModel | undefined> {
    const id = this._data.tenant?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TenantQuery, TenantQueryVariables>(
      TenantDocument,
      { tenantId: id } as TenantQueryVariables
    ).then(r => r.tenant ? new TenantModel(this._client, r.tenant) : undefined);
  }
}

export class TeamSettingsModel {
  protected _client: PlainGraphQLClient;
  protected _data: TeamSettingsFieldsFragment;
  public readonly __typename = "TeamSettings" as const;

  public readonly createdAt: TeamSettingsFieldsFragment["createdAt"];
  public readonly id: TeamSettingsFieldsFragment["id"];
  public readonly isRoundRobinEnabled: TeamSettingsFieldsFragment["isRoundRobinEnabled"];
  public readonly labelTypeId: TeamSettingsFieldsFragment["labelTypeId"];
  public readonly roundRobinMaxCapacity: TeamSettingsFieldsFragment["roundRobinMaxCapacity"];
  public readonly updatedAt: TeamSettingsFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TeamSettingsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isRoundRobinEnabled = data.isRoundRobinEnabled;
    this.labelTypeId = data.labelTypeId;
    this.roundRobinMaxCapacity = data.roundRobinMaxCapacity;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class TenantModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldsFragment;
  public readonly __typename = "Tenant" as const;

  public readonly alternateDomains: TenantFieldsFragment["alternateDomains"];
  public readonly createdAt: TenantFieldsFragment["createdAt"];
  public readonly externalId: TenantFieldsFragment["externalId"];
  public readonly id: TenantFieldsFragment["id"];
  public readonly isDomainAutoJoinEnabled: TenantFieldsFragment["isDomainAutoJoinEnabled"];
  public readonly logoUrl: TenantFieldsFragment["logoUrl"];
  public readonly name: TenantFieldsFragment["name"];
  public readonly primaryDomain: TenantFieldsFragment["primaryDomain"];
  public readonly source: TenantFieldsFragment["source"];
  public readonly updatedAt: TenantFieldsFragment["updatedAt"];
  public readonly url: TenantFieldsFragment["url"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly threadChannelAssociations: (SlackThreadChannelAssociationModel)[];
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TenantFieldsFragment) {
    this._client = client;
    this._data = data;
    this.alternateDomains = data.alternateDomains;
    this.createdAt = data.createdAt;
    this.externalId = data.externalId;
    this.id = data.id;
    this.isDomainAutoJoinEnabled = data.isDomainAutoJoinEnabled;
    this.logoUrl = data.logoUrl;
    this.name = data.name;
    this.primaryDomain = data.primaryDomain;
    this.source = data.source;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.threadChannelAssociations = ((data.threadChannelAssociations as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "SlackThreadChannelAssociation": return new SlackThreadChannelAssociationModel(client, item as any);
      default: return item as any;
    }
  })());
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get tier(): Promise<TierModel | undefined> {
    const id = this._data.tier?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TierQuery, TierQueryVariables>(
      TierDocument,
      { tierId: id } as TierQueryVariables
    ).then(r => r.tier ? new TierModel(this._client, r.tier) : undefined);
  }
}

export class TenantFieldModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldFieldsFragment;
  public readonly __typename = "TenantField" as const;

  public readonly createdAt: TenantFieldFieldsFragment["createdAt"];
  public readonly externalFieldId: TenantFieldFieldsFragment["externalFieldId"];
  public readonly id: TenantFieldFieldsFragment["id"];
  public readonly source: TenantFieldFieldsFragment["source"];
  public readonly updatedAt: TenantFieldFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly value: TenantFieldBooleanValueModel | TenantFieldDateTimeValueModel | TenantFieldNumberValueModel | TenantFieldStringArrayValueModel | TenantFieldStringValueModel | TenantFieldTenantReferenceValueModel | TenantFieldUserReferenceValueModel;

  constructor(client: PlainGraphQLClient, data: TenantFieldFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.externalFieldId = data.externalFieldId;
    this.id = data.id;
    this.source = data.source;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
    this.value = (() => {
    switch ((data.value as any).__typename) {
      case "TenantFieldBooleanValue": return new TenantFieldBooleanValueModel(client, data.value as any);
      case "TenantFieldDateTimeValue": return new TenantFieldDateTimeValueModel(client, data.value as any);
      case "TenantFieldNumberValue": return new TenantFieldNumberValueModel(client, data.value as any);
      case "TenantFieldStringArrayValue": return new TenantFieldStringArrayValueModel(client, data.value as any);
      case "TenantFieldStringValue": return new TenantFieldStringValueModel(client, data.value as any);
      case "TenantFieldTenantReferenceValue": return new TenantFieldTenantReferenceValueModel(client, data.value as any);
      case "TenantFieldUserReferenceValue": return new TenantFieldUserReferenceValueModel(client, data.value as any);
      default: return data.value as any;
    }
  })();
  }
}

export class TenantFieldBooleanValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldBooleanValueFieldsFragment;
  public readonly __typename = "TenantFieldBooleanValue" as const;

  public readonly booleanValue: TenantFieldBooleanValueFieldsFragment["booleanValue"];

  constructor(client: PlainGraphQLClient, data: TenantFieldBooleanValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.booleanValue = data.booleanValue;
  }
}

export class TenantFieldDateTimeValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldDateTimeValueFieldsFragment;
  public readonly __typename = "TenantFieldDateTimeValue" as const;

  public readonly dateValue: TenantFieldDateTimeValueFieldsFragment["dateValue"];

  constructor(client: PlainGraphQLClient, data: TenantFieldDateTimeValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.dateValue = data.dateValue;
  }
}

export class TenantFieldNumberValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldNumberValueFieldsFragment;
  public readonly __typename = "TenantFieldNumberValue" as const;

  public readonly numberValue: TenantFieldNumberValueFieldsFragment["numberValue"];

  constructor(client: PlainGraphQLClient, data: TenantFieldNumberValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.numberValue = data.numberValue;
  }
}

export class TenantFieldSchemaModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldSchemaFieldsFragment;
  public readonly __typename = "TenantFieldSchema" as const;

  public readonly createdAt: TenantFieldSchemaFieldsFragment["createdAt"];
  public readonly externalFieldId: TenantFieldSchemaFieldsFragment["externalFieldId"];
  public readonly id: TenantFieldSchemaFieldsFragment["id"];
  public readonly isVisible: TenantFieldSchemaFieldsFragment["isVisible"];
  public readonly label: TenantFieldSchemaFieldsFragment["label"];
  public readonly mapsTo: TenantFieldSchemaFieldsFragment["mapsTo"];
  public readonly options: TenantFieldSchemaFieldsFragment["options"];
  public readonly order: TenantFieldSchemaFieldsFragment["order"];
  public readonly source: TenantFieldSchemaFieldsFragment["source"];
  public readonly type: TenantFieldSchemaFieldsFragment["type"];
  public readonly updatedAt: TenantFieldSchemaFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TenantFieldSchemaFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.externalFieldId = data.externalFieldId;
    this.id = data.id;
    this.isVisible = data.isVisible;
    this.label = data.label;
    this.mapsTo = data.mapsTo;
    this.options = data.options;
    this.order = data.order;
    this.source = data.source;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class TenantFieldStringArrayValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldStringArrayValueFieldsFragment;
  public readonly __typename = "TenantFieldStringArrayValue" as const;

  public readonly arrayValue: TenantFieldStringArrayValueFieldsFragment["arrayValue"];

  constructor(client: PlainGraphQLClient, data: TenantFieldStringArrayValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.arrayValue = data.arrayValue;
  }
}

export class TenantFieldStringValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldStringValueFieldsFragment;
  public readonly __typename = "TenantFieldStringValue" as const;

  public readonly stringValue: TenantFieldStringValueFieldsFragment["stringValue"];

  constructor(client: PlainGraphQLClient, data: TenantFieldStringValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.stringValue = data.stringValue;
  }
}

export class TenantFieldTenantReferenceValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldTenantReferenceValueFieldsFragment;
  public readonly __typename = "TenantFieldTenantReferenceValue" as const;

  public readonly tenantReferenceValues: TenantFieldTenantReferenceValueFieldsFragment["tenantReferenceValues"];

  constructor(client: PlainGraphQLClient, data: TenantFieldTenantReferenceValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.tenantReferenceValues = data.tenantReferenceValues;
  }
}

export class TenantFieldUserReferenceValueModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantFieldUserReferenceValueFieldsFragment;
  public readonly __typename = "TenantFieldUserReferenceValue" as const;

  public readonly userReferenceValues: TenantFieldUserReferenceValueFieldsFragment["userReferenceValues"];

  constructor(client: PlainGraphQLClient, data: TenantFieldUserReferenceValueFieldsFragment) {
    this._client = client;
    this._data = data;
    this.userReferenceValues = data.userReferenceValues;
  }
}

export class TenantTierMembershipModel {
  protected _client: PlainGraphQLClient;
  protected _data: TenantTierMembershipFieldsFragment;
  public readonly __typename = "TenantTierMembership" as const;

  public readonly createdAt: TenantTierMembershipFieldsFragment["createdAt"];
  public readonly id: TenantTierMembershipFieldsFragment["id"];
  public readonly tenantId: TenantTierMembershipFieldsFragment["tenantId"];
  public readonly tierId: TenantTierMembershipFieldsFragment["tierId"];
  public readonly updatedAt: TenantTierMembershipFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TenantTierMembershipFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.tenantId = data.tenantId;
    this.tierId = data.tierId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ThreadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadFieldsFragment;
  public readonly __typename = "Thread" as const;

  public readonly agentStatus: ThreadFieldsFragment["agentStatus"];
  public readonly agentStatusUpdatedAt: ThreadFieldsFragment["agentStatusUpdatedAt"];
  public readonly aiAgentMode: ThreadFieldsFragment["aiAgentMode"];
  public readonly assignedAt: ThreadFieldsFragment["assignedAt"];
  public readonly catchupDetail: ThreadFieldsFragment["catchupDetail"];
  public readonly channel: ThreadFieldsFragment["channel"];
  public readonly createdAt: ThreadFieldsFragment["createdAt"];
  public readonly description: ThreadFieldsFragment["description"];
  public readonly externalId: ThreadFieldsFragment["externalId"];
  public readonly firstInboundMessageInfo: ThreadFieldsFragment["firstInboundMessageInfo"];
  public readonly firstOutboundMessageInfo: ThreadFieldsFragment["firstOutboundMessageInfo"];
  public readonly id: ThreadFieldsFragment["id"];
  public readonly importedAt: ThreadFieldsFragment["importedAt"];
  public readonly isFromPlainManagedDomain: ThreadFieldsFragment["isFromPlainManagedDomain"];
  public readonly isTestThread: ThreadFieldsFragment["isTestThread"];
  public readonly lastInboundMessageInfo: ThreadFieldsFragment["lastInboundMessageInfo"];
  public readonly lastOutboundMessageInfo: ThreadFieldsFragment["lastOutboundMessageInfo"];
  public readonly lockedAt: ThreadFieldsFragment["lockedAt"];
  public readonly previewText: ThreadFieldsFragment["previewText"];
  public readonly priority: ThreadFieldsFragment["priority"];
  public readonly ref: ThreadFieldsFragment["ref"];
  public readonly status: ThreadFieldsFragment["status"];
  public readonly statusChangedAt: ThreadFieldsFragment["statusChangedAt"];
  public readonly supportEmailAddresses: ThreadFieldsFragment["supportEmailAddresses"];
  public readonly surveyResponse: ThreadFieldsFragment["surveyResponse"];
  public readonly title: ThreadFieldsFragment["title"];
  public readonly updatedAt: ThreadFieldsFragment["updatedAt"];
  public readonly additionalAssignees: (MachineUserModel | SystemModel | UserModel)[];
  public readonly agentStatusDetail: (AgentStatusDetailHandedOffModel | AgentStatusDetailHandledModel | AgentStatusDetailInProgressModel) | null;
  public readonly agentStatusUpdatedBy: (CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly assignedTo: (MachineUserModel | SystemModel | UserModel) | null;
  public readonly channelDetails: (ChatThreadChannelDetailsModel | DiscordThreadChannelDetailsModel | ImportThreadChannelDetailsModel | MSTeamsThreadChannelDetailsModel | SlackThreadChannelDetailsModel) | null;
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly importedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly lockedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly statusChangedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly statusDetail: (ThreadStatusDetailCreatedModel | ThreadStatusDetailDoneAutomaticallySetModel | ThreadStatusDetailDoneManuallySetModel | ThreadStatusDetailIgnoredModel | ThreadStatusDetailInProgressModel | ThreadStatusDetailLinearUpdatedModel | ThreadStatusDetailNewReplyModel | ThreadStatusDetailRepliedModel | ThreadStatusDetailSnoozedModel | ThreadStatusDetailThreadDiscussionResolvedModel | ThreadStatusDetailThreadLinkUpdatedModel | ThreadStatusDetailUnsnoozedModel | ThreadStatusDetailWaitingForCustomerModel | ThreadStatusDetailWaitingForDurationModel | ThreadStatusDetailWaitingIndefinitelyModel) | null;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.agentStatus = data.agentStatus;
    this.agentStatusUpdatedAt = data.agentStatusUpdatedAt;
    this.aiAgentMode = data.aiAgentMode;
    this.assignedAt = data.assignedAt;
    this.catchupDetail = data.catchupDetail;
    this.channel = data.channel;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.externalId = data.externalId;
    this.firstInboundMessageInfo = data.firstInboundMessageInfo;
    this.firstOutboundMessageInfo = data.firstOutboundMessageInfo;
    this.id = data.id;
    this.importedAt = data.importedAt;
    this.isFromPlainManagedDomain = data.isFromPlainManagedDomain;
    this.isTestThread = data.isTestThread;
    this.lastInboundMessageInfo = data.lastInboundMessageInfo;
    this.lastOutboundMessageInfo = data.lastOutboundMessageInfo;
    this.lockedAt = data.lockedAt;
    this.previewText = data.previewText;
    this.priority = data.priority;
    this.ref = data.ref;
    this.status = data.status;
    this.statusChangedAt = data.statusChangedAt;
    this.supportEmailAddresses = data.supportEmailAddresses;
    this.surveyResponse = data.surveyResponse;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.additionalAssignees = ((data.additionalAssignees as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "MachineUser": return new MachineUserModel(client, item as any);
      case "System": return new SystemModel(client, item as any);
      case "User": return new UserModel(client, item as any);
      default: return item as any;
    }
  })());
    this.agentStatusDetail = data.agentStatusDetail ? (() => {
    switch ((data.agentStatusDetail as any).__typename) {
      case "AgentStatusDetailHandedOff": return new AgentStatusDetailHandedOffModel(client, data.agentStatusDetail as any);
      case "AgentStatusDetailHandled": return new AgentStatusDetailHandledModel(client, data.agentStatusDetail as any);
      case "AgentStatusDetailInProgress": return new AgentStatusDetailInProgressModel(client, data.agentStatusDetail as any);
      default: return data.agentStatusDetail as any;
    }
  })() : null;
    this.agentStatusUpdatedBy = data.agentStatusUpdatedBy ? (() => {
    switch ((data.agentStatusUpdatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.agentStatusUpdatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.agentStatusUpdatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.agentStatusUpdatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.agentStatusUpdatedBy as any);
      case "UserActor": return new UserActorModel(client, data.agentStatusUpdatedBy as any);
      default: return data.agentStatusUpdatedBy as any;
    }
  })() : null;
    this.assignedTo = data.assignedTo ? (() => {
    switch ((data.assignedTo as any).__typename) {
      case "MachineUser": return new MachineUserModel(client, data.assignedTo as any);
      case "System": return new SystemModel(client, data.assignedTo as any);
      case "User": return new UserModel(client, data.assignedTo as any);
      default: return data.assignedTo as any;
    }
  })() : null;
    this.channelDetails = data.channelDetails ? (() => {
    switch ((data.channelDetails as any).__typename) {
      case "ChatThreadChannelDetails": return new ChatThreadChannelDetailsModel(client, data.channelDetails as any);
      case "DiscordThreadChannelDetails": return new DiscordThreadChannelDetailsModel(client, data.channelDetails as any);
      case "ImportThreadChannelDetails": return new ImportThreadChannelDetailsModel(client, data.channelDetails as any);
      case "MSTeamsThreadChannelDetails": return new MSTeamsThreadChannelDetailsModel(client, data.channelDetails as any);
      case "SlackThreadChannelDetails": return new SlackThreadChannelDetailsModel(client, data.channelDetails as any);
      default: return data.channelDetails as any;
    }
  })() : null;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.importedBy = data.importedBy ? (() => {
    switch ((data.importedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.importedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.importedBy as any);
      case "UserActor": return new UserActorModel(client, data.importedBy as any);
      default: return data.importedBy as any;
    }
  })() : null;
    this.lockedBy = data.lockedBy ? (() => {
    switch ((data.lockedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.lockedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.lockedBy as any);
      case "UserActor": return new UserActorModel(client, data.lockedBy as any);
      default: return data.lockedBy as any;
    }
  })() : null;
    this.statusChangedBy = (() => {
    switch ((data.statusChangedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.statusChangedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.statusChangedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.statusChangedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.statusChangedBy as any);
      case "UserActor": return new UserActorModel(client, data.statusChangedBy as any);
      default: return data.statusChangedBy as any;
    }
  })();
    this.statusDetail = data.statusDetail ? (() => {
    switch ((data.statusDetail as any).__typename) {
      case "ThreadStatusDetailCreated": return new ThreadStatusDetailCreatedModel(client, data.statusDetail as any);
      case "ThreadStatusDetailDoneAutomaticallySet": return new ThreadStatusDetailDoneAutomaticallySetModel(client, data.statusDetail as any);
      case "ThreadStatusDetailDoneManuallySet": return new ThreadStatusDetailDoneManuallySetModel(client, data.statusDetail as any);
      case "ThreadStatusDetailIgnored": return new ThreadStatusDetailIgnoredModel(client, data.statusDetail as any);
      case "ThreadStatusDetailInProgress": return new ThreadStatusDetailInProgressModel(client, data.statusDetail as any);
      case "ThreadStatusDetailLinearUpdated": return new ThreadStatusDetailLinearUpdatedModel(client, { ...data.statusDetail as any, linearIssueId: (data.statusDetail as any).threadStatusDetailLinearUpdatedLinearIssueId } as any);
      case "ThreadStatusDetailNewReply": return new ThreadStatusDetailNewReplyModel(client, data.statusDetail as any);
      case "ThreadStatusDetailReplied": return new ThreadStatusDetailRepliedModel(client, data.statusDetail as any);
      case "ThreadStatusDetailSnoozed": return new ThreadStatusDetailSnoozedModel(client, data.statusDetail as any);
      case "ThreadStatusDetailThreadDiscussionResolved": return new ThreadStatusDetailThreadDiscussionResolvedModel(client, data.statusDetail as any);
      case "ThreadStatusDetailThreadLinkUpdated": return new ThreadStatusDetailThreadLinkUpdatedModel(client, data.statusDetail as any);
      case "ThreadStatusDetailUnsnoozed": return new ThreadStatusDetailUnsnoozedModel(client, data.statusDetail as any);
      case "ThreadStatusDetailWaitingForCustomer": return new ThreadStatusDetailWaitingForCustomerModel(client, data.statusDetail as any);
      case "ThreadStatusDetailWaitingForDuration": return new ThreadStatusDetailWaitingForDurationModel(client, data.statusDetail as any);
      case "ThreadStatusDetailWaitingIndefinitely": return new ThreadStatusDetailWaitingIndefinitelyModel(client, data.statusDetail as any);
      default: return data.statusDetail as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get account(): Promise<AccountModel | undefined> {
    const id = this._data.account?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<AccountQuery, AccountQueryVariables>(
      AccountDocument,
      { accountId: id } as AccountQueryVariables
    ).then(r => r.account ? new AccountModel(this._client, r.account) : undefined);
  }

  public get broadcast(): Promise<BroadcastModel | undefined> {
    const id = this._data.broadcast?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<BroadcastQuery, BroadcastQueryVariables>(
      BroadcastDocument,
      { broadcastId: id } as BroadcastQueryVariables
    ).then(r => r.broadcast ? new BroadcastModel(this._client, r.broadcast) : undefined);
  }

  public get customer(): Promise<CustomerModel | undefined> {
    const id = this._data.customer?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomerQuery, CustomerQueryVariables>(
      CustomerDocument,
      { customerId: id } as CustomerQueryVariables
    ).then(r => r.customer ? new CustomerModel(this._client, r.customer) : undefined);
  }

  public get serviceLevelAgreementPolicy(): Promise<ServiceLevelAgreementPolicyModel | undefined> {
    const id = this._data.serviceLevelAgreementPolicy?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ServiceLevelAgreementPolicyQuery, ServiceLevelAgreementPolicyQueryVariables>(
      ServiceLevelAgreementPolicyDocument,
      { serviceLevelAgreementPolicyId: id } as ServiceLevelAgreementPolicyQueryVariables
    ).then(r => r.serviceLevelAgreementPolicy ? new ServiceLevelAgreementPolicyModel(this._client, r.serviceLevelAgreementPolicy) : undefined);
  }

  /** @deprecated Use account instead */
  public get tenant(): Promise<TenantModel | undefined> {
    const id = this._data.tenant?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TenantQuery, TenantQueryVariables>(
      TenantDocument,
      { tenantId: id } as TenantQueryVariables
    ).then(r => r.tenant ? new TenantModel(this._client, r.tenant) : undefined);
  }

  public get tier(): Promise<TierModel | undefined> {
    const id = this._data.tier?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<TierQuery, TierQueryVariables>(
      TierDocument,
      { tierId: id } as TierQueryVariables
    ).then(r => r.tier ? new TierModel(this._client, r.tier) : undefined);
  }

  async timelineEntries(variables?: Omit<ThreadTimelineEntriesQueryVariables, "threadId">): Promise<PlainConnection<TimelineEntryModel>> {
    const allVars = { ...variables, threadId: this.id } as ThreadTimelineEntriesQueryVariables;
    const response = await this._client.request<ThreadTimelineEntriesQuery, ThreadTimelineEntriesQueryVariables>(
      ThreadTimelineEntriesDocument, allVars
    );
    const parent = response.thread;
    if (!parent) throw new Error("thread not found");
    const conn = parent.timelineEntries;
    return new PlainConnection<TimelineEntryModel>({
      nodes: conn.edges.map(e => new TimelineEntryModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.timelineEntries(paginationVariables(variables, cursor)),
    });
  }
}

export class ThreadAssignmentNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadAssignmentNotificationDetailFieldsFragment;
  public readonly __typename = "ThreadAssignmentNotificationDetail" as const;

  public readonly threadId: ThreadAssignmentNotificationDetailFieldsFragment["threadId"];
  public readonly assignedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadAssignmentNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.threadId = data.threadId;
    this.assignedBy = (() => {
    switch ((data.assignedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.assignedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.assignedBy as any);
      case "UserActor": return new UserActorModel(client, data.assignedBy as any);
      default: return data.assignedBy as any;
    }
  })();
  }
}

export class ThreadCatchupFeedbackDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadCatchupFeedbackDetailsFieldsFragment;
  public readonly __typename = "ThreadCatchupFeedbackDetails" as const;

  public readonly comment: ThreadCatchupFeedbackDetailsFieldsFragment["comment"];
  public readonly reason: ThreadCatchupFeedbackDetailsFieldsFragment["reason"];
  public readonly sentiment: ThreadCatchupFeedbackDetailsFieldsFragment["sentiment"];
  public readonly threadId: ThreadCatchupFeedbackDetailsFieldsFragment["threadId"];

  constructor(client: PlainGraphQLClient, data: ThreadCatchupFeedbackDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.comment = data.comment;
    this.reason = data.reason;
    this.sentiment = data.sentiment;
    this.threadId = data.threadId;
  }
}

export class ThreadClusterModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadClusterFieldsFragment;
  public readonly __typename = "ThreadCluster" as const;

  public readonly category: ThreadClusterFieldsFragment["category"];
  public readonly confidence: ThreadClusterFieldsFragment["confidence"];
  public readonly createdAt: ThreadClusterFieldsFragment["createdAt"];
  public readonly description: ThreadClusterFieldsFragment["description"];
  public readonly emoji: ThreadClusterFieldsFragment["emoji"];
  public readonly id: ThreadClusterFieldsFragment["id"];
  public readonly sentiment: ThreadClusterFieldsFragment["sentiment"];
  public readonly threads: ThreadClusterFieldsFragment["threads"];
  public readonly title: ThreadClusterFieldsFragment["title"];
  public readonly updatedAt: ThreadClusterFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadClusterFieldsFragment) {
    this._client = client;
    this._data = data;
    this.category = data.category;
    this.confidence = data.confidence;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.emoji = data.emoji;
    this.id = data.id;
    this.sentiment = data.sentiment;
    this.threads = data.threads;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ThreadClustersFeedbackDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadClustersFeedbackDetailsFieldsFragment;
  public readonly __typename = "ThreadClustersFeedbackDetails" as const;

  public readonly clusterId: ThreadClustersFeedbackDetailsFieldsFragment["clusterId"];
  public readonly comment: ThreadClustersFeedbackDetailsFieldsFragment["comment"];
  public readonly reason: ThreadClustersFeedbackDetailsFieldsFragment["reason"];
  public readonly sentiment: ThreadClustersFeedbackDetailsFieldsFragment["sentiment"];

  constructor(client: PlainGraphQLClient, data: ThreadClustersFeedbackDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.clusterId = data.clusterId;
    this.comment = data.comment;
    this.reason = data.reason;
    this.sentiment = data.sentiment;
  }
}

export class ThreadDiscussionModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionFieldsFragment;
  public readonly __typename = "ThreadDiscussion" as const;

  public readonly agentSessionId: ThreadDiscussionFieldsFragment["agentSessionId"];
  public readonly agentStatus: ThreadDiscussionFieldsFragment["agentStatus"];
  public readonly createdAt: ThreadDiscussionFieldsFragment["createdAt"];
  /** @deprecated Use channelDetails.emailRecipients instead */
  public readonly emailRecipients: ThreadDiscussionFieldsFragment["emailRecipients"];
  public readonly id: ThreadDiscussionFieldsFragment["id"];
  public readonly isUnread: ThreadDiscussionFieldsFragment["isUnread"];
  public readonly lastActivityAt: ThreadDiscussionFieldsFragment["lastActivityAt"];
  public readonly resolvedAt: ThreadDiscussionFieldsFragment["resolvedAt"];
  public readonly sidekickModelOption: ThreadDiscussionFieldsFragment["sidekickModelOption"];
  /** @deprecated Use channelDetails.slackChannelId instead */
  public readonly slackChannelId: ThreadDiscussionFieldsFragment["slackChannelId"];
  /** @deprecated Use channelDetails.slackChannelName instead */
  public readonly slackChannelName: ThreadDiscussionFieldsFragment["slackChannelName"];
  /** @deprecated Use channelDetails.slackMessageLink instead */
  public readonly slackMessageLink: ThreadDiscussionFieldsFragment["slackMessageLink"];
  /** @deprecated Use channelDetails.slackTeamId instead */
  public readonly slackTeamId: ThreadDiscussionFieldsFragment["slackTeamId"];
  public readonly sourceEntityId: ThreadDiscussionFieldsFragment["sourceEntityId"];
  public readonly sourceEntityType: ThreadDiscussionFieldsFragment["sourceEntityType"];
  public readonly sourcePageAnchor: ThreadDiscussionFieldsFragment["sourcePageAnchor"];
  public readonly sourcePageLink: ThreadDiscussionFieldsFragment["sourcePageLink"];
  public readonly sourceType: ThreadDiscussionFieldsFragment["sourceType"];
  public readonly status: ThreadDiscussionFieldsFragment["status"];
  public readonly threadId: ThreadDiscussionFieldsFragment["threadId"];
  public readonly title: ThreadDiscussionFieldsFragment["title"];
  /** @deprecated Use channelDetails instead */
  public readonly type: ThreadDiscussionFieldsFragment["type"];
  public readonly updatedAt: ThreadDiscussionFieldsFragment["updatedAt"];
  public readonly visibility: ThreadDiscussionFieldsFragment["visibility"];
  public readonly channelDetails: (ThreadDiscussionAgentSessionChannelDetailsModel | ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsModel | ThreadDiscussionEmailChannelDetailsModel | ThreadDiscussionSlackChannelDetailsModel) | null;
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.agentSessionId = data.agentSessionId;
    this.agentStatus = data.agentStatus;
    this.createdAt = data.createdAt;
    this.emailRecipients = data.emailRecipients;
    this.id = data.id;
    this.isUnread = data.isUnread;
    this.lastActivityAt = data.lastActivityAt;
    this.resolvedAt = data.resolvedAt;
    this.sidekickModelOption = data.sidekickModelOption;
    this.slackChannelId = data.slackChannelId;
    this.slackChannelName = data.slackChannelName;
    this.slackMessageLink = data.slackMessageLink;
    this.slackTeamId = data.slackTeamId;
    this.sourceEntityId = data.sourceEntityId;
    this.sourceEntityType = data.sourceEntityType;
    this.sourcePageAnchor = data.sourcePageAnchor;
    this.sourcePageLink = data.sourcePageLink;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.threadId = data.threadId;
    this.title = data.title;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.visibility = data.visibility;
    this.channelDetails = data.channelDetails ? (() => {
    switch ((data.channelDetails as any).__typename) {
      case "ThreadDiscussionAgentSessionChannelDetails": return new ThreadDiscussionAgentSessionChannelDetailsModel(client, data.channelDetails as any);
      case "ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetails": return new ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsModel(client, data.channelDetails as any);
      case "ThreadDiscussionEmailChannelDetails": return new ThreadDiscussionEmailChannelDetailsModel(client, data.channelDetails as any);
      case "ThreadDiscussionSlackChannelDetails": return new ThreadDiscussionSlackChannelDetailsModel(client, data.channelDetails as any);
      default: return data.channelDetails as any;
    }
  })() : null;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get agent(): Promise<MachineUserModel | undefined> {
    const id = this._data.agent?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<MachineUserQuery, MachineUserQueryVariables>(
      MachineUserDocument,
      { machineUserId: id } as MachineUserQueryVariables
    ).then(r => r.machineUser ? new MachineUserModel(this._client, r.machineUser) : undefined);
  }

  public get thread(): Promise<ThreadModel | undefined> {
    const id = this._data.thread?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ThreadQuery, ThreadQueryVariables>(
      ThreadDocument,
      { threadId: id } as ThreadQueryVariables
    ).then(r => r.thread ? new ThreadModel(this._client, r.thread) : undefined);
  }

  async messages(variables?: Omit<ThreadDiscussionMessagesQueryVariables, "threadDiscussionId">): Promise<PlainConnection<ThreadDiscussionMessageModel>> {
    const allVars = { ...variables, threadDiscussionId: this.id } as ThreadDiscussionMessagesQueryVariables;
    const response = await this._client.request<ThreadDiscussionMessagesQuery, ThreadDiscussionMessagesQueryVariables>(
      ThreadDiscussionMessagesDocument, allVars
    );
    const parent = response.threadDiscussion;
    if (!parent) throw new Error("threadDiscussion not found");
    const conn = parent.messages;
    return new PlainConnection<ThreadDiscussionMessageModel>({
      nodes: conn.edges.map(e => new ThreadDiscussionMessageModel(this._client, e.node)),
      pageInfo: conn.pageInfo,
      fetch: (cursor) => this.messages(paginationVariables(variables, cursor)),
    });
  }
}

export class ThreadDiscussionAgentSessionChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionAgentSessionChannelDetailsFieldsFragment;
  public readonly __typename = "ThreadDiscussionAgentSessionChannelDetails" as const;

  /** @deprecated Use ThreadDiscussion.agentSessionId instead. A discussion's session does not depend on its channel, so reading it here forces a narrow by channel type. This field still resolves. */
  public readonly agentSessionId: ThreadDiscussionAgentSessionChannelDetailsFieldsFragment["agentSessionId"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionAgentSessionChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.agentSessionId = data.agentSessionId;
  }
}

export class ThreadDiscussionApprovalRequestEntryPayloadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment;
  public readonly __typename = "ThreadDiscussionApprovalRequestEntryPayload" as const;

  public readonly approvalId: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["approvalId"];
  public readonly calls: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["calls"];
  public readonly justification: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["justification"];
  public readonly leaseId: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["leaseId"];
  public readonly resolvedAt: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["resolvedAt"];
  public readonly reviewerNote: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["reviewerNote"];
  public readonly status: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment["status"];
  public readonly resolvedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionApprovalRequestEntryPayloadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.approvalId = data.approvalId;
    this.calls = data.calls;
    this.justification = data.justification;
    this.leaseId = data.leaseId;
    this.resolvedAt = data.resolvedAt;
    this.reviewerNote = data.reviewerNote;
    this.status = data.status;
    this.resolvedBy = data.resolvedBy ? (() => {
    switch ((data.resolvedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.resolvedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.resolvedBy as any);
      case "UserActor": return new UserActorModel(client, data.resolvedBy as any);
      default: return data.resolvedBy as any;
    }
  })() : null;
  }
}

export class ThreadDiscussionConnectRequestEntryPayloadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment;
  public readonly __typename = "ThreadDiscussionConnectRequestEntryPayload" as const;

  public readonly connectRequestId: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment["connectRequestId"];
  public readonly justification: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment["justification"];
  public readonly resolvedAt: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment["resolvedAt"];
  public readonly status: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment["status"];
  public readonly tools: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment["tools"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionConnectRequestEntryPayloadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.connectRequestId = data.connectRequestId;
    this.justification = data.justification;
    this.resolvedAt = data.resolvedAt;
    this.status = data.status;
    this.tools = data.tools;
  }
}

export class ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsFieldsFragment;
  public readonly __typename = "ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetails" as const;

  public readonly cursorWorkspaceIntegrationId: ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsFieldsFragment["cursorWorkspaceIntegrationId"];
  public readonly repositoryUrl: ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsFieldsFragment["repositoryUrl"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionCursorWorkspaceBackgroundAgentChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.cursorWorkspaceIntegrationId = data.cursorWorkspaceIntegrationId;
    this.repositoryUrl = data.repositoryUrl;
  }
}

export class ThreadDiscussionEmailChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionEmailChannelDetailsFieldsFragment;
  public readonly __typename = "ThreadDiscussionEmailChannelDetails" as const;

  public readonly emailRecipients: ThreadDiscussionEmailChannelDetailsFieldsFragment["emailRecipients"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionEmailChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.emailRecipients = data.emailRecipients;
  }
}

export class ThreadDiscussionEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionEntryFieldsFragment;
  public readonly __typename = "ThreadDiscussionEntry" as const;

  public readonly customerId: ThreadDiscussionEntryFieldsFragment["customerId"];
  public readonly discussionType: ThreadDiscussionEntryFieldsFragment["discussionType"];
  public readonly emailRecipients: ThreadDiscussionEntryFieldsFragment["emailRecipients"];
  public readonly slackChannelName: ThreadDiscussionEntryFieldsFragment["slackChannelName"];
  public readonly slackMessageLink: ThreadDiscussionEntryFieldsFragment["slackMessageLink"];
  public readonly threadDiscussionId: ThreadDiscussionEntryFieldsFragment["threadDiscussionId"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.discussionType = data.discussionType;
    this.emailRecipients = data.emailRecipients;
    this.slackChannelName = data.slackChannelName;
    this.slackMessageLink = data.slackMessageLink;
    this.threadDiscussionId = data.threadDiscussionId;
  }
}

export class ThreadDiscussionMessageModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionMessageFieldsFragment;
  public readonly __typename = "ThreadDiscussionMessage" as const;

  public readonly createdAt: ThreadDiscussionMessageFieldsFragment["createdAt"];
  public readonly deletedOnSlackAt: ThreadDiscussionMessageFieldsFragment["deletedOnSlackAt"];
  public readonly entryType: ThreadDiscussionMessageFieldsFragment["entryType"];
  public readonly hasUnprocessedAttachments: ThreadDiscussionMessageFieldsFragment["hasUnprocessedAttachments"];
  public readonly id: ThreadDiscussionMessageFieldsFragment["id"];
  public readonly lastEditedOnSlackAt: ThreadDiscussionMessageFieldsFragment["lastEditedOnSlackAt"];
  public readonly slackMessageLink: ThreadDiscussionMessageFieldsFragment["slackMessageLink"];
  public readonly text: ThreadDiscussionMessageFieldsFragment["text"];
  public readonly threadDiscussionId: ThreadDiscussionMessageFieldsFragment["threadDiscussionId"];
  public readonly type: ThreadDiscussionMessageFieldsFragment["type"];
  public readonly updatedAt: ThreadDiscussionMessageFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly entry: (ThreadDiscussionApprovalRequestEntryPayloadModel | ThreadDiscussionConnectRequestEntryPayloadModel | ThreadDiscussionMessageEntryPayloadModel | ThreadDiscussionQuestionEntryPayloadModel | ThreadDiscussionToolCallApprovalEntryPayloadModel | ThreadDiscussionToolCallEntryPayloadModel | { __typename: "ThreadDiscussionTurnStoppedEntryPayload" }) | null;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionMessageFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.deletedOnSlackAt = data.deletedOnSlackAt;
    this.entryType = data.entryType;
    this.hasUnprocessedAttachments = data.hasUnprocessedAttachments;
    this.id = data.id;
    this.lastEditedOnSlackAt = data.lastEditedOnSlackAt;
    this.slackMessageLink = data.slackMessageLink;
    this.text = data.text;
    this.threadDiscussionId = data.threadDiscussionId;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.entry = data.entry ? (() => {
    switch ((data.entry as any).__typename) {
      case "ThreadDiscussionApprovalRequestEntryPayload": return new ThreadDiscussionApprovalRequestEntryPayloadModel(client, { ...data.entry as any, status: (data.entry as any).threadDiscussionApprovalRequestEntryPayloadStatus } as any);
      case "ThreadDiscussionConnectRequestEntryPayload": return new ThreadDiscussionConnectRequestEntryPayloadModel(client, { ...data.entry as any, status: (data.entry as any).threadDiscussionConnectRequestEntryPayloadStatus } as any);
      case "ThreadDiscussionMessageEntryPayload": return new ThreadDiscussionMessageEntryPayloadModel(client, data.entry as any);
      case "ThreadDiscussionQuestionEntryPayload": return new ThreadDiscussionQuestionEntryPayloadModel(client, { ...data.entry as any, status: (data.entry as any).threadDiscussionQuestionEntryPayloadStatus } as any);
      case "ThreadDiscussionToolCallApprovalEntryPayload": return new ThreadDiscussionToolCallApprovalEntryPayloadModel(client, { ...data.entry as any, status: (data.entry as any).threadDiscussionToolCallApprovalEntryPayloadStatus, toolCallId: (data.entry as any).threadDiscussionToolCallApprovalEntryPayloadToolCallId } as any);
      case "ThreadDiscussionToolCallEntryPayload": return new ThreadDiscussionToolCallEntryPayloadModel(client, { ...data.entry as any, status: (data.entry as any).threadDiscussionToolCallEntryPayloadStatus, toolCallId: (data.entry as any).threadDiscussionToolCallEntryPayloadToolCallId } as any);
      case "ThreadDiscussionTurnStoppedEntryPayload": return data.entry as any;
      default: return data.entry as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ThreadDiscussionMessageEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionMessageEntryFieldsFragment;
  public readonly __typename = "ThreadDiscussionMessageEntry" as const;

  public readonly customerId: ThreadDiscussionMessageEntryFieldsFragment["customerId"];
  public readonly deletedOnSlackAt: ThreadDiscussionMessageEntryFieldsFragment["deletedOnSlackAt"];
  public readonly discussionType: ThreadDiscussionMessageEntryFieldsFragment["discussionType"];
  public readonly hasUnprocessedAttachments: ThreadDiscussionMessageEntryFieldsFragment["hasUnprocessedAttachments"];
  public readonly lastEditedOnSlackAt: ThreadDiscussionMessageEntryFieldsFragment["lastEditedOnSlackAt"];
  public readonly resolvedText: ThreadDiscussionMessageEntryFieldsFragment["resolvedText"];
  public readonly slackMessageLink: ThreadDiscussionMessageEntryFieldsFragment["slackMessageLink"];
  public readonly slackMessageTimestamp: ThreadDiscussionMessageEntryFieldsFragment["slackMessageTimestamp"];
  public readonly text: ThreadDiscussionMessageEntryFieldsFragment["text"];
  public readonly threadDiscussionId: ThreadDiscussionMessageEntryFieldsFragment["threadDiscussionId"];
  public readonly threadDiscussionMessageId: ThreadDiscussionMessageEntryFieldsFragment["threadDiscussionMessageId"];
  public readonly type: ThreadDiscussionMessageEntryFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionMessageEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.deletedOnSlackAt = data.deletedOnSlackAt;
    this.discussionType = data.discussionType;
    this.hasUnprocessedAttachments = data.hasUnprocessedAttachments;
    this.lastEditedOnSlackAt = data.lastEditedOnSlackAt;
    this.resolvedText = data.resolvedText;
    this.slackMessageLink = data.slackMessageLink;
    this.slackMessageTimestamp = data.slackMessageTimestamp;
    this.text = data.text;
    this.threadDiscussionId = data.threadDiscussionId;
    this.threadDiscussionMessageId = data.threadDiscussionMessageId;
    this.type = data.type;
  }
}

export class ThreadDiscussionMessageEntryPayloadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionMessageEntryPayloadFieldsFragment;
  public readonly __typename = "ThreadDiscussionMessageEntryPayload" as const;

  public readonly isFinal: ThreadDiscussionMessageEntryPayloadFieldsFragment["isFinal"];
  public readonly slackBlocks: ThreadDiscussionMessageEntryPayloadFieldsFragment["slackBlocks"];
  public readonly text: ThreadDiscussionMessageEntryPayloadFieldsFragment["text"];
  public readonly type: ThreadDiscussionMessageEntryPayloadFieldsFragment["type"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionMessageEntryPayloadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.isFinal = data.isFinal;
    this.slackBlocks = data.slackBlocks;
    this.text = data.text;
    this.type = data.type;
  }
}

export class ThreadDiscussionQuestionEntryPayloadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionQuestionEntryPayloadFieldsFragment;
  public readonly __typename = "ThreadDiscussionQuestionEntryPayload" as const;

  public readonly questionRequestId: ThreadDiscussionQuestionEntryPayloadFieldsFragment["questionRequestId"];
  public readonly questions: ThreadDiscussionQuestionEntryPayloadFieldsFragment["questions"];
  public readonly resolvedAt: ThreadDiscussionQuestionEntryPayloadFieldsFragment["resolvedAt"];
  public readonly selections: ThreadDiscussionQuestionEntryPayloadFieldsFragment["selections"];
  public readonly status: ThreadDiscussionQuestionEntryPayloadFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionQuestionEntryPayloadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.questionRequestId = data.questionRequestId;
    this.questions = data.questions;
    this.resolvedAt = data.resolvedAt;
    this.selections = data.selections;
    this.status = data.status;
  }
}

export class ThreadDiscussionResolvedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionResolvedEntryFieldsFragment;
  public readonly __typename = "ThreadDiscussionResolvedEntry" as const;

  public readonly customerId: ThreadDiscussionResolvedEntryFieldsFragment["customerId"];
  public readonly discussionType: ThreadDiscussionResolvedEntryFieldsFragment["discussionType"];
  public readonly emailRecipients: ThreadDiscussionResolvedEntryFieldsFragment["emailRecipients"];
  public readonly resolvedAt: ThreadDiscussionResolvedEntryFieldsFragment["resolvedAt"];
  public readonly slackChannelName: ThreadDiscussionResolvedEntryFieldsFragment["slackChannelName"];
  public readonly slackMessageLink: ThreadDiscussionResolvedEntryFieldsFragment["slackMessageLink"];
  public readonly threadDiscussionId: ThreadDiscussionResolvedEntryFieldsFragment["threadDiscussionId"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionResolvedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.discussionType = data.discussionType;
    this.emailRecipients = data.emailRecipients;
    this.resolvedAt = data.resolvedAt;
    this.slackChannelName = data.slackChannelName;
    this.slackMessageLink = data.slackMessageLink;
    this.threadDiscussionId = data.threadDiscussionId;
  }
}

export class ThreadDiscussionSlackChannelDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionSlackChannelDetailsFieldsFragment;
  public readonly __typename = "ThreadDiscussionSlackChannelDetails" as const;

  public readonly slackChannelId: ThreadDiscussionSlackChannelDetailsFieldsFragment["slackChannelId"];
  public readonly slackChannelName: ThreadDiscussionSlackChannelDetailsFieldsFragment["slackChannelName"];
  public readonly slackMessageLink: ThreadDiscussionSlackChannelDetailsFieldsFragment["slackMessageLink"];
  public readonly slackTeamId: ThreadDiscussionSlackChannelDetailsFieldsFragment["slackTeamId"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionSlackChannelDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.slackChannelId = data.slackChannelId;
    this.slackChannelName = data.slackChannelName;
    this.slackMessageLink = data.slackMessageLink;
    this.slackTeamId = data.slackTeamId;
  }
}

export class ThreadDiscussionToolCallApprovalEntryPayloadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment;
  public readonly __typename = "ThreadDiscussionToolCallApprovalEntryPayload" as const;

  public readonly approvalId: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment["approvalId"];
  public readonly justification: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment["justification"];
  public readonly resolvedAt: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment["resolvedAt"];
  public readonly reviewerNote: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment["reviewerNote"];
  public readonly status: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment["status"];
  public readonly toolCallId: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment["toolCallId"];
  public readonly resolvedBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionToolCallApprovalEntryPayloadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.approvalId = data.approvalId;
    this.justification = data.justification;
    this.resolvedAt = data.resolvedAt;
    this.reviewerNote = data.reviewerNote;
    this.status = data.status;
    this.toolCallId = data.toolCallId;
    this.resolvedBy = data.resolvedBy ? (() => {
    switch ((data.resolvedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.resolvedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.resolvedBy as any);
      case "UserActor": return new UserActorModel(client, data.resolvedBy as any);
      default: return data.resolvedBy as any;
    }
  })() : null;
  }
}

export class ThreadDiscussionToolCallEntryPayloadModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadDiscussionToolCallEntryPayloadFieldsFragment;
  public readonly __typename = "ThreadDiscussionToolCallEntryPayload" as const;

  public readonly args: ThreadDiscussionToolCallEntryPayloadFieldsFragment["args"];
  public readonly description: ThreadDiscussionToolCallEntryPayloadFieldsFragment["description"];
  public readonly durationMs: ThreadDiscussionToolCallEntryPayloadFieldsFragment["durationMs"];
  public readonly error: ThreadDiscussionToolCallEntryPayloadFieldsFragment["error"];
  public readonly op: ThreadDiscussionToolCallEntryPayloadFieldsFragment["op"];
  public readonly response: ThreadDiscussionToolCallEntryPayloadFieldsFragment["response"];
  public readonly service: ThreadDiscussionToolCallEntryPayloadFieldsFragment["service"];
  public readonly status: ThreadDiscussionToolCallEntryPayloadFieldsFragment["status"];
  public readonly toolCallId: ThreadDiscussionToolCallEntryPayloadFieldsFragment["toolCallId"];

  constructor(client: PlainGraphQLClient, data: ThreadDiscussionToolCallEntryPayloadFieldsFragment) {
    this._client = client;
    this._data = data;
    this.args = data.args;
    this.description = data.description;
    this.durationMs = data.durationMs;
    this.error = data.error;
    this.op = data.op;
    this.response = data.response;
    this.service = data.service;
    this.status = data.status;
    this.toolCallId = data.toolCallId;
  }
}

export class ThreadEventModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadEventFieldsFragment;
  public readonly __typename = "ThreadEvent" as const;

  public readonly createdAt: ThreadEventFieldsFragment["createdAt"];
  public readonly customerId: ThreadEventFieldsFragment["customerId"];
  public readonly id: ThreadEventFieldsFragment["id"];
  public readonly isCollapsed: ThreadEventFieldsFragment["isCollapsed"];
  public readonly threadId: ThreadEventFieldsFragment["threadId"];
  public readonly title: ThreadEventFieldsFragment["title"];
  public readonly updatedAt: ThreadEventFieldsFragment["updatedAt"];
  public readonly components: (ComponentBadgeModel | { __typename: "ComponentContainer" } | ComponentCopyButtonModel | ComponentDateTimeModel | ComponentDividerModel | ComponentLinkButtonModel | ComponentPlainTextModel | { __typename: "ComponentRow" } | ComponentSpacerModel | ComponentTextModel | { __typename: "ComponentUser" } | ComponentWorkflowButtonModel)[];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadEventFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.customerId = data.customerId;
    this.id = data.id;
    this.isCollapsed = data.isCollapsed;
    this.threadId = data.threadId;
    this.title = data.title;
    this.updatedAt = data.updatedAt;
    this.components = ((data.components as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "ComponentBadge": return new ComponentBadgeModel(client, item as any);
      case "ComponentContainer": return item as any;
      case "ComponentCopyButton": return new ComponentCopyButtonModel(client, item as any);
      case "ComponentDateTime": return new ComponentDateTimeModel(client, item as any);
      case "ComponentDivider": return new ComponentDividerModel(client, item as any);
      case "ComponentLinkButton": return new ComponentLinkButtonModel(client, item as any);
      case "ComponentPlainText": return new ComponentPlainTextModel(client, item as any);
      case "ComponentRow": return item as any;
      case "ComponentSpacer": return new ComponentSpacerModel(client, { ...item as any, size: (item as any).componentSpacerSize } as any);
      case "ComponentText": return new ComponentTextModel(client, { ...item as any, size: (item as any).componentTextSize } as any);
      case "ComponentUser": return item as any;
      case "ComponentWorkflowButton": return new ComponentWorkflowButtonModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ThreadEventEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadEventEntryFieldsFragment;
  public readonly __typename = "ThreadEventEntry" as const;

  public readonly customerId: ThreadEventEntryFieldsFragment["customerId"];
  public readonly externalId: ThreadEventEntryFieldsFragment["externalId"];
  public readonly isCollapsed: ThreadEventEntryFieldsFragment["isCollapsed"];
  public readonly timelineEventId: ThreadEventEntryFieldsFragment["timelineEventId"];
  public readonly title: ThreadEventEntryFieldsFragment["title"];
  public readonly components: (ComponentBadgeModel | { __typename: "ComponentContainer" } | ComponentCopyButtonModel | ComponentDateTimeModel | ComponentDividerModel | ComponentLinkButtonModel | ComponentPlainTextModel | { __typename: "ComponentRow" } | ComponentSpacerModel | ComponentTextModel | { __typename: "ComponentUser" } | ComponentWorkflowButtonModel)[];

  constructor(client: PlainGraphQLClient, data: ThreadEventEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.externalId = data.externalId;
    this.isCollapsed = data.isCollapsed;
    this.timelineEventId = data.timelineEventId;
    this.title = data.title;
    this.components = ((data.components as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "ComponentBadge": return new ComponentBadgeModel(client, item as any);
      case "ComponentContainer": return item as any;
      case "ComponentCopyButton": return new ComponentCopyButtonModel(client, item as any);
      case "ComponentDateTime": return new ComponentDateTimeModel(client, item as any);
      case "ComponentDivider": return new ComponentDividerModel(client, item as any);
      case "ComponentLinkButton": return new ComponentLinkButtonModel(client, item as any);
      case "ComponentPlainText": return new ComponentPlainTextModel(client, item as any);
      case "ComponentRow": return item as any;
      case "ComponentSpacer": return new ComponentSpacerModel(client, { ...item as any, size: (item as any).componentSpacerSize } as any);
      case "ComponentText": return new ComponentTextModel(client, { ...item as any, size: (item as any).componentTextSize } as any);
      case "ComponentUser": return item as any;
      case "ComponentWorkflowButton": return new ComponentWorkflowButtonModel(client, item as any);
      default: return item as any;
    }
  })());
  }
}

export class ThreadFieldModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadFieldFieldsFragment;
  public readonly __typename = "ThreadField" as const;

  public readonly booleanValue: ThreadFieldFieldsFragment["booleanValue"];
  public readonly createdAt: ThreadFieldFieldsFragment["createdAt"];
  public readonly dateValue: ThreadFieldFieldsFragment["dateValue"];
  public readonly id: ThreadFieldFieldsFragment["id"];
  public readonly isAiGenerated: ThreadFieldFieldsFragment["isAiGenerated"];
  public readonly key: ThreadFieldFieldsFragment["key"];
  public readonly numberValue: ThreadFieldFieldsFragment["numberValue"];
  public readonly stringValue: ThreadFieldFieldsFragment["stringValue"];
  public readonly threadId: ThreadFieldFieldsFragment["threadId"];
  public readonly type: ThreadFieldFieldsFragment["type"];
  public readonly updatedAt: ThreadFieldFieldsFragment["updatedAt"];
  public readonly createdBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadFieldFieldsFragment) {
    this._client = client;
    this._data = data;
    this.booleanValue = data.booleanValue;
    this.createdAt = data.createdAt;
    this.dateValue = data.dateValue;
    this.id = data.id;
    this.isAiGenerated = data.isAiGenerated;
    this.key = data.key;
    this.numberValue = data.numberValue;
    this.stringValue = data.stringValue;
    this.threadId = data.threadId;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.updatedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.updatedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ThreadFieldSchemaModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadFieldSchemaFieldsFragment;
  public readonly __typename = "ThreadFieldSchema" as const;

  public readonly createdAt: ThreadFieldSchemaFieldsFragment["createdAt"];
  public readonly defaultBooleanValue: ThreadFieldSchemaFieldsFragment["defaultBooleanValue"];
  public readonly defaultDateValue: ThreadFieldSchemaFieldsFragment["defaultDateValue"];
  public readonly defaultNumberValue: ThreadFieldSchemaFieldsFragment["defaultNumberValue"];
  public readonly defaultStringValue: ThreadFieldSchemaFieldsFragment["defaultStringValue"];
  public readonly dependsOnLabels: ThreadFieldSchemaFieldsFragment["dependsOnLabels"];
  public readonly dependsOnThreadField: ThreadFieldSchemaFieldsFragment["dependsOnThreadField"];
  public readonly description: ThreadFieldSchemaFieldsFragment["description"];
  public readonly enumValues: ThreadFieldSchemaFieldsFragment["enumValues"];
  public readonly id: ThreadFieldSchemaFieldsFragment["id"];
  public readonly isAiAutoFillEnabled: ThreadFieldSchemaFieldsFragment["isAiAutoFillEnabled"];
  public readonly isAvailableToAgents: ThreadFieldSchemaFieldsFragment["isAvailableToAgents"];
  public readonly isClientReadonly: ThreadFieldSchemaFieldsFragment["isClientReadonly"];
  public readonly isRequired: ThreadFieldSchemaFieldsFragment["isRequired"];
  public readonly key: ThreadFieldSchemaFieldsFragment["key"];
  public readonly label: ThreadFieldSchemaFieldsFragment["label"];
  public readonly order: ThreadFieldSchemaFieldsFragment["order"];
  public readonly type: ThreadFieldSchemaFieldsFragment["type"];
  public readonly updatedAt: ThreadFieldSchemaFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: ThreadFieldSchemaFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.defaultBooleanValue = data.defaultBooleanValue;
    this.defaultDateValue = data.defaultDateValue;
    this.defaultNumberValue = data.defaultNumberValue;
    this.defaultStringValue = data.defaultStringValue;
    this.dependsOnLabels = data.dependsOnLabels;
    this.dependsOnThreadField = data.dependsOnThreadField;
    this.description = data.description;
    this.enumValues = data.enumValues;
    this.id = data.id;
    this.isAiAutoFillEnabled = data.isAiAutoFillEnabled;
    this.isAvailableToAgents = data.isAvailableToAgents;
    this.isClientReadonly = data.isClientReadonly;
    this.isRequired = data.isRequired;
    this.key = data.key;
    this.label = data.label;
    this.order = data.order;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class ThreadHeatmapMetricModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadHeatmapMetricFieldsFragment;
  public readonly __typename = "ThreadHeatmapMetric" as const;

  public readonly days: ThreadHeatmapMetricFieldsFragment["days"];
  public readonly machineUsers: ThreadHeatmapMetricFieldsFragment["machineUsers"];
  public readonly threadIds: ThreadHeatmapMetricFieldsFragment["threadIds"];

  constructor(client: PlainGraphQLClient, data: ThreadHeatmapMetricFieldsFragment) {
    this._client = client;
    this._data = data;
    this.days = data.days;
    this.machineUsers = data.machineUsers;
    this.threadIds = data.threadIds;
  }
}

export class ThreadLinkCandidateModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadLinkCandidateFieldsFragment;
  public readonly __typename = "ThreadLinkCandidate" as const;

  public readonly description: ThreadLinkCandidateFieldsFragment["description"];
  public readonly sourceId: ThreadLinkCandidateFieldsFragment["sourceId"];
  public readonly sourceStatus: ThreadLinkCandidateFieldsFragment["sourceStatus"];
  public readonly sourceType: ThreadLinkCandidateFieldsFragment["sourceType"];
  public readonly status: ThreadLinkCandidateFieldsFragment["status"];
  public readonly title: ThreadLinkCandidateFieldsFragment["title"];
  public readonly url: ThreadLinkCandidateFieldsFragment["url"];

  constructor(client: PlainGraphQLClient, data: ThreadLinkCandidateFieldsFragment) {
    this._client = client;
    this._data = data;
    this.description = data.description;
    this.sourceId = data.sourceId;
    this.sourceStatus = data.sourceStatus;
    this.sourceType = data.sourceType;
    this.status = data.status;
    this.title = data.title;
    this.url = data.url;
  }
}

export class ThreadLinkGroupModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadLinkGroupFieldsFragment;
  public readonly __typename = "ThreadLinkGroup" as const;

  public readonly accountMetrics: ThreadLinkGroupFieldsFragment["accountMetrics"];
  /** @deprecated Use accountMetrics instead */
  public readonly companyMetrics: ThreadLinkGroupFieldsFragment["companyMetrics"];
  public readonly currentViewRank: ThreadLinkGroupFieldsFragment["currentViewRank"];
  public readonly defaultViewRank: ThreadLinkGroupFieldsFragment["defaultViewRank"];
  public readonly id: ThreadLinkGroupFieldsFragment["id"];
  /** @deprecated Use accountMetrics instead */
  public readonly tenantMetrics: ThreadLinkGroupFieldsFragment["tenantMetrics"];
  public readonly tierMetrics: ThreadLinkGroupFieldsFragment["tierMetrics"];

  constructor(client: PlainGraphQLClient, data: ThreadLinkGroupFieldsFragment) {
    this._client = client;
    this._data = data;
    this.accountMetrics = data.accountMetrics;
    this.companyMetrics = data.companyMetrics;
    this.currentViewRank = data.currentViewRank;
    this.defaultViewRank = data.defaultViewRank;
    this.id = data.id;
    this.tenantMetrics = data.tenantMetrics;
    this.tierMetrics = data.tierMetrics;
  }
}

export class ThreadLinkTargetCreatedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadLinkTargetCreatedEntryFieldsFragment;
  public readonly __typename = "ThreadLinkTargetCreatedEntry" as const;

  public readonly sourceThread: ThreadLinkTargetCreatedEntryFieldsFragment["sourceThread"];
  public readonly threadLink: GenericThreadLinkModel | JiraIssueThreadLinkModel | LinearIssueThreadLinkModel | PlainTaskThreadLinkModel | PlainThreadThreadLinkModel;

  constructor(client: PlainGraphQLClient, data: ThreadLinkTargetCreatedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.sourceThread = data.sourceThread;
    this.threadLink = (() => {
    switch ((data.threadLink as any).__typename) {
      case "GenericThreadLink": return new GenericThreadLinkModel(client, data.threadLink as any);
      case "JiraIssueThreadLink": return new JiraIssueThreadLinkModel(client, data.threadLink as any);
      case "LinearIssueThreadLink": return new LinearIssueThreadLinkModel(client, data.threadLink as any);
      case "PlainTaskThreadLink": return new PlainTaskThreadLinkModel(client, data.threadLink as any);
      case "PlainThreadThreadLink": return new PlainThreadThreadLinkModel(client, data.threadLink as any);
      default: return data.threadLink as any;
    }
  })();
  }
}

export class ThreadLinkTargetDeletedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadLinkTargetDeletedEntryFieldsFragment;
  public readonly __typename = "ThreadLinkTargetDeletedEntry" as const;

  public readonly sourceThread: ThreadLinkTargetDeletedEntryFieldsFragment["sourceThread"];
  public readonly threadLink: GenericThreadLinkModel | JiraIssueThreadLinkModel | LinearIssueThreadLinkModel | PlainTaskThreadLinkModel | PlainThreadThreadLinkModel;

  constructor(client: PlainGraphQLClient, data: ThreadLinkTargetDeletedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.sourceThread = data.sourceThread;
    this.threadLink = (() => {
    switch ((data.threadLink as any).__typename) {
      case "GenericThreadLink": return new GenericThreadLinkModel(client, data.threadLink as any);
      case "JiraIssueThreadLink": return new JiraIssueThreadLinkModel(client, data.threadLink as any);
      case "LinearIssueThreadLink": return new LinearIssueThreadLinkModel(client, data.threadLink as any);
      case "PlainTaskThreadLink": return new PlainTaskThreadLinkModel(client, data.threadLink as any);
      case "PlainThreadThreadLink": return new PlainThreadThreadLinkModel(client, data.threadLink as any);
      default: return data.threadLink as any;
    }
  })();
  }
}

export class ThreadMetricCapabilityModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadMetricCapabilityFieldsFragment;
  public readonly __typename = "ThreadMetricCapability" as const;

  public readonly kind: ThreadMetricCapabilityFieldsFragment["kind"];
  public readonly machineUsers: ThreadMetricCapabilityFieldsFragment["machineUsers"];
  public readonly metricName: ThreadMetricCapabilityFieldsFragment["metricName"];

  constructor(client: PlainGraphQLClient, data: ThreadMetricCapabilityFieldsFragment) {
    this._client = client;
    this._data = data;
    this.kind = data.kind;
    this.machineUsers = data.machineUsers;
    this.metricName = data.metricName;
  }
}

export class ThreadNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadNotificationDetailFieldsFragment;
  public readonly __typename = "ThreadNotificationDetail" as const;

  public readonly threadId: ThreadNotificationDetailFieldsFragment["threadId"];

  constructor(client: PlainGraphQLClient, data: ThreadNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.threadId = data.threadId;
  }
}

export class ThreadPriorityChangedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadPriorityChangedEntryFieldsFragment;
  public readonly __typename = "ThreadPriorityChangedEntry" as const;

  public readonly nextPriority: ThreadPriorityChangedEntryFieldsFragment["nextPriority"];
  public readonly previousPriority: ThreadPriorityChangedEntryFieldsFragment["previousPriority"];

  constructor(client: PlainGraphQLClient, data: ThreadPriorityChangedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.nextPriority = data.nextPriority;
    this.previousPriority = data.previousPriority;
  }
}

export class ThreadServiceLevelAgreementPolicyChangedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadServiceLevelAgreementPolicyChangedEntryFieldsFragment;
  public readonly __typename = "ThreadServiceLevelAgreementPolicyChangedEntry" as const;

  public readonly nextServiceLevelAgreementPolicy: ThreadServiceLevelAgreementPolicyChangedEntryFieldsFragment["nextServiceLevelAgreementPolicy"];
  public readonly previousServiceLevelAgreementPolicy: ThreadServiceLevelAgreementPolicyChangedEntryFieldsFragment["previousServiceLevelAgreementPolicy"];

  constructor(client: PlainGraphQLClient, data: ThreadServiceLevelAgreementPolicyChangedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.nextServiceLevelAgreementPolicy = data.nextServiceLevelAgreementPolicy;
    this.previousServiceLevelAgreementPolicy = data.previousServiceLevelAgreementPolicy;
  }
}

export class ThreadSingleValueMetricModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadSingleValueMetricFieldsFragment;
  public readonly __typename = "ThreadSingleValueMetric" as const;

  public readonly machineUsers: ThreadSingleValueMetricFieldsFragment["machineUsers"];
  public readonly threadIds: ThreadSingleValueMetricFieldsFragment["threadIds"];
  public readonly values: ThreadSingleValueMetricFieldsFragment["values"];

  constructor(client: PlainGraphQLClient, data: ThreadSingleValueMetricFieldsFragment) {
    this._client = client;
    this._data = data;
    this.machineUsers = data.machineUsers;
    this.threadIds = data.threadIds;
    this.values = data.values;
  }
}

export class ThreadStatusDetailCreatedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailCreatedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailCreated" as const;

  public readonly createdAt: ThreadStatusDetailCreatedFieldsFragment["createdAt"];
  public readonly statusChangedAt: ThreadStatusDetailCreatedFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailCreatedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailDoneAutomaticallySetModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailDoneAutomaticallySetFieldsFragment;
  public readonly __typename = "ThreadStatusDetailDoneAutomaticallySet" as const;

  public readonly afterSeconds: ThreadStatusDetailDoneAutomaticallySetFieldsFragment["afterSeconds"];
  public readonly statusChangedAt: ThreadStatusDetailDoneAutomaticallySetFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailDoneAutomaticallySetFieldsFragment) {
    this._client = client;
    this._data = data;
    this.afterSeconds = data.afterSeconds;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailDoneManuallySetModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailDoneManuallySetFieldsFragment;
  public readonly __typename = "ThreadStatusDetailDoneManuallySet" as const;

  public readonly statusChangedAt: ThreadStatusDetailDoneManuallySetFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailDoneManuallySetFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailIgnoredModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailIgnoredFieldsFragment;
  public readonly __typename = "ThreadStatusDetailIgnored" as const;

  public readonly statusChangedAt: ThreadStatusDetailIgnoredFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailIgnoredFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailInProgressModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailInProgressFieldsFragment;
  public readonly __typename = "ThreadStatusDetailInProgress" as const;

  public readonly statusChangedAt: ThreadStatusDetailInProgressFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailInProgressFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailLinearUpdatedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailLinearUpdatedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailLinearUpdated" as const;

  /** @deprecated ThreadStatusDetailLinearUpdated is no longer supported, query ThreadStatusDetailThreadLinkUpdated instead. */
  public readonly linearIssueId: ThreadStatusDetailLinearUpdatedFieldsFragment["linearIssueId"];
  /** @deprecated ThreadStatusDetailLinearUpdated is no longer supported, query ThreadStatusDetailThreadLinkUpdated instead. */
  public readonly statusChangedAt: ThreadStatusDetailLinearUpdatedFieldsFragment["statusChangedAt"];
  /** @deprecated ThreadStatusDetailLinearUpdated is no longer supported, query ThreadStatusDetailThreadLinkUpdated instead. */
  public readonly updatedAt: ThreadStatusDetailLinearUpdatedFieldsFragment["updatedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailLinearUpdatedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.linearIssueId = data.linearIssueId;
    this.statusChangedAt = data.statusChangedAt;
    this.updatedAt = data.updatedAt;
  }
}

export class ThreadStatusDetailNewReplyModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailNewReplyFieldsFragment;
  public readonly __typename = "ThreadStatusDetailNewReply" as const;

  /** @deprecated newReplyAt is no longer supported, query Thread.lastInboundMessageInfo.timestamp instead. */
  public readonly newReplyAt: ThreadStatusDetailNewReplyFieldsFragment["newReplyAt"];
  public readonly statusChangedAt: ThreadStatusDetailNewReplyFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailNewReplyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.newReplyAt = data.newReplyAt;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailRepliedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailRepliedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailReplied" as const;

  /** @deprecated ThreadStatusDetailReplied is no longer supported. */
  public readonly repliedAt: ThreadStatusDetailRepliedFieldsFragment["repliedAt"];
  /** @deprecated ThreadStatusDetailReplied is no longer supported. */
  public readonly statusChangedAt: ThreadStatusDetailRepliedFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailRepliedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.repliedAt = data.repliedAt;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailSnoozedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailSnoozedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailSnoozed" as const;

  /** @deprecated ThreadStatusDetailSnoozed is no longer supported. */
  public readonly snoozedAt: ThreadStatusDetailSnoozedFieldsFragment["snoozedAt"];
  /** @deprecated ThreadStatusDetailSnoozed is no longer supported. */
  public readonly snoozedUntil: ThreadStatusDetailSnoozedFieldsFragment["snoozedUntil"];
  /** @deprecated ThreadStatusDetailSnoozed is no longer supported. */
  public readonly statusChangedAt: ThreadStatusDetailSnoozedFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailSnoozedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.snoozedAt = data.snoozedAt;
    this.snoozedUntil = data.snoozedUntil;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailThreadDiscussionResolvedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailThreadDiscussionResolvedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailThreadDiscussionResolved" as const;

  public readonly statusChangedAt: ThreadStatusDetailThreadDiscussionResolvedFieldsFragment["statusChangedAt"];
  public readonly threadDiscussionId: ThreadStatusDetailThreadDiscussionResolvedFieldsFragment["threadDiscussionId"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailThreadDiscussionResolvedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
    this.threadDiscussionId = data.threadDiscussionId;
  }
}

export class ThreadStatusDetailThreadLinkUpdatedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailThreadLinkUpdatedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailThreadLinkUpdated" as const;

  public readonly linearIssueId: ThreadStatusDetailThreadLinkUpdatedFieldsFragment["linearIssueId"];
  public readonly statusChangedAt: ThreadStatusDetailThreadLinkUpdatedFieldsFragment["statusChangedAt"];
  /** @deprecated Use statusChangedAt instead */
  public readonly updatedAt: ThreadStatusDetailThreadLinkUpdatedFieldsFragment["updatedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailThreadLinkUpdatedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.linearIssueId = data.linearIssueId;
    this.statusChangedAt = data.statusChangedAt;
    this.updatedAt = data.updatedAt;
  }
}

export class ThreadStatusDetailUnsnoozedModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailUnsnoozedFieldsFragment;
  public readonly __typename = "ThreadStatusDetailUnsnoozed" as const;

  /** @deprecated ThreadStatusDetailUnsnoozed is no longer supported. */
  public readonly snoozedAt: ThreadStatusDetailUnsnoozedFieldsFragment["snoozedAt"];
  /** @deprecated ThreadStatusDetailUnsnoozed is no longer supported. */
  public readonly statusChangedAt: ThreadStatusDetailUnsnoozedFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailUnsnoozedFieldsFragment) {
    this._client = client;
    this._data = data;
    this.snoozedAt = data.snoozedAt;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailWaitingForCustomerModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailWaitingForCustomerFieldsFragment;
  public readonly __typename = "ThreadStatusDetailWaitingForCustomer" as const;

  public readonly statusChangedAt: ThreadStatusDetailWaitingForCustomerFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailWaitingForCustomerFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusDetailWaitingForDurationModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailWaitingForDurationFieldsFragment;
  public readonly __typename = "ThreadStatusDetailWaitingForDuration" as const;

  public readonly statusChangedAt: ThreadStatusDetailWaitingForDurationFieldsFragment["statusChangedAt"];
  public readonly waitingUntil: ThreadStatusDetailWaitingForDurationFieldsFragment["waitingUntil"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailWaitingForDurationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
    this.waitingUntil = data.waitingUntil;
  }
}

export class ThreadStatusDetailWaitingIndefinitelyModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusDetailWaitingIndefinitelyFieldsFragment;
  public readonly __typename = "ThreadStatusDetailWaitingIndefinitely" as const;

  public readonly statusChangedAt: ThreadStatusDetailWaitingIndefinitelyFieldsFragment["statusChangedAt"];

  constructor(client: PlainGraphQLClient, data: ThreadStatusDetailWaitingIndefinitelyFieldsFragment) {
    this._client = client;
    this._data = data;
    this.statusChangedAt = data.statusChangedAt;
  }
}

export class ThreadStatusTransitionedEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadStatusTransitionedEntryFieldsFragment;
  public readonly __typename = "ThreadStatusTransitionedEntry" as const;

  public readonly nextStatus: ThreadStatusTransitionedEntryFieldsFragment["nextStatus"];
  public readonly previousStatus: ThreadStatusTransitionedEntryFieldsFragment["previousStatus"];
  public readonly nextStatusDetail: (ThreadStatusDetailCreatedModel | ThreadStatusDetailDoneAutomaticallySetModel | ThreadStatusDetailDoneManuallySetModel | ThreadStatusDetailIgnoredModel | ThreadStatusDetailInProgressModel | ThreadStatusDetailLinearUpdatedModel | ThreadStatusDetailNewReplyModel | ThreadStatusDetailRepliedModel | ThreadStatusDetailSnoozedModel | ThreadStatusDetailThreadDiscussionResolvedModel | ThreadStatusDetailThreadLinkUpdatedModel | ThreadStatusDetailUnsnoozedModel | ThreadStatusDetailWaitingForCustomerModel | ThreadStatusDetailWaitingForDurationModel | ThreadStatusDetailWaitingIndefinitelyModel) | null;
  public readonly previousStatusDetail: (ThreadStatusDetailCreatedModel | ThreadStatusDetailDoneAutomaticallySetModel | ThreadStatusDetailDoneManuallySetModel | ThreadStatusDetailIgnoredModel | ThreadStatusDetailInProgressModel | ThreadStatusDetailLinearUpdatedModel | ThreadStatusDetailNewReplyModel | ThreadStatusDetailRepliedModel | ThreadStatusDetailSnoozedModel | ThreadStatusDetailThreadDiscussionResolvedModel | ThreadStatusDetailThreadLinkUpdatedModel | ThreadStatusDetailUnsnoozedModel | ThreadStatusDetailWaitingForCustomerModel | ThreadStatusDetailWaitingForDurationModel | ThreadStatusDetailWaitingIndefinitelyModel) | null;

  constructor(client: PlainGraphQLClient, data: ThreadStatusTransitionedEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.nextStatus = data.nextStatus;
    this.previousStatus = data.previousStatus;
    this.nextStatusDetail = data.nextStatusDetail ? (() => {
    switch ((data.nextStatusDetail as any).__typename) {
      case "ThreadStatusDetailCreated": return new ThreadStatusDetailCreatedModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailDoneAutomaticallySet": return new ThreadStatusDetailDoneAutomaticallySetModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailDoneManuallySet": return new ThreadStatusDetailDoneManuallySetModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailIgnored": return new ThreadStatusDetailIgnoredModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailInProgress": return new ThreadStatusDetailInProgressModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailLinearUpdated": return new ThreadStatusDetailLinearUpdatedModel(client, { ...data.nextStatusDetail as any, linearIssueId: (data.nextStatusDetail as any).threadStatusDetailLinearUpdatedLinearIssueId } as any);
      case "ThreadStatusDetailNewReply": return new ThreadStatusDetailNewReplyModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailReplied": return new ThreadStatusDetailRepliedModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailSnoozed": return new ThreadStatusDetailSnoozedModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailThreadDiscussionResolved": return new ThreadStatusDetailThreadDiscussionResolvedModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailThreadLinkUpdated": return new ThreadStatusDetailThreadLinkUpdatedModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailUnsnoozed": return new ThreadStatusDetailUnsnoozedModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailWaitingForCustomer": return new ThreadStatusDetailWaitingForCustomerModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailWaitingForDuration": return new ThreadStatusDetailWaitingForDurationModel(client, data.nextStatusDetail as any);
      case "ThreadStatusDetailWaitingIndefinitely": return new ThreadStatusDetailWaitingIndefinitelyModel(client, data.nextStatusDetail as any);
      default: return data.nextStatusDetail as any;
    }
  })() : null;
    this.previousStatusDetail = data.previousStatusDetail ? (() => {
    switch ((data.previousStatusDetail as any).__typename) {
      case "ThreadStatusDetailCreated": return new ThreadStatusDetailCreatedModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailDoneAutomaticallySet": return new ThreadStatusDetailDoneAutomaticallySetModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailDoneManuallySet": return new ThreadStatusDetailDoneManuallySetModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailIgnored": return new ThreadStatusDetailIgnoredModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailInProgress": return new ThreadStatusDetailInProgressModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailLinearUpdated": return new ThreadStatusDetailLinearUpdatedModel(client, { ...data.previousStatusDetail as any, linearIssueId: (data.previousStatusDetail as any).threadStatusDetailLinearUpdatedLinearIssueId } as any);
      case "ThreadStatusDetailNewReply": return new ThreadStatusDetailNewReplyModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailReplied": return new ThreadStatusDetailRepliedModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailSnoozed": return new ThreadStatusDetailSnoozedModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailThreadDiscussionResolved": return new ThreadStatusDetailThreadDiscussionResolvedModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailThreadLinkUpdated": return new ThreadStatusDetailThreadLinkUpdatedModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailUnsnoozed": return new ThreadStatusDetailUnsnoozedModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailWaitingForCustomer": return new ThreadStatusDetailWaitingForCustomerModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailWaitingForDuration": return new ThreadStatusDetailWaitingForDurationModel(client, data.previousStatusDetail as any);
      case "ThreadStatusDetailWaitingIndefinitely": return new ThreadStatusDetailWaitingIndefinitelyModel(client, data.previousStatusDetail as any);
      default: return data.previousStatusDetail as any;
    }
  })() : null;
  }
}

export class ThreadTimeSeriesMetricModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadTimeSeriesMetricFieldsFragment;
  public readonly __typename = "ThreadTimeSeriesMetric" as const;

  public readonly machineUsers: ThreadTimeSeriesMetricFieldsFragment["machineUsers"];
  public readonly series: ThreadTimeSeriesMetricFieldsFragment["series"];
  public readonly threadIds: ThreadTimeSeriesMetricFieldsFragment["threadIds"];
  public readonly timestamps: ThreadTimeSeriesMetricFieldsFragment["timestamps"];

  constructor(client: PlainGraphQLClient, data: ThreadTimeSeriesMetricFieldsFragment) {
    this._client = client;
    this._data = data;
    this.machineUsers = data.machineUsers;
    this.series = data.series;
    this.threadIds = data.threadIds;
    this.timestamps = data.timestamps;
  }
}

export class ThreadWithDistanceModel {
  protected _client: PlainGraphQLClient;
  protected _data: ThreadWithDistanceFieldsFragment;
  public readonly __typename = "ThreadWithDistance" as const;

  public readonly distance: ThreadWithDistanceFieldsFragment["distance"];

  constructor(client: PlainGraphQLClient, data: ThreadWithDistanceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.distance = data.distance;
  }

  public get thread(): Promise<ThreadModel | undefined> {
    const id = this._data.thread?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<ThreadQuery, ThreadQueryVariables>(
      ThreadDocument,
      { threadId: id } as ThreadQueryVariables
    ).then(r => r.thread ? new ThreadModel(this._client, r.thread) : undefined);
  }
}

export class TierModel {
  protected _client: PlainGraphQLClient;
  protected _data: TierFieldsFragment;
  public readonly __typename = "Tier" as const;

  public readonly color: TierFieldsFragment["color"];
  public readonly createdAt: TierFieldsFragment["createdAt"];
  /** @deprecated Use defaultThreadPriority instead. */
  public readonly defaultPriority: TierFieldsFragment["defaultPriority"];
  public readonly defaultThreadPriority: TierFieldsFragment["defaultThreadPriority"];
  public readonly externalId: TierFieldsFragment["externalId"];
  public readonly id: TierFieldsFragment["id"];
  public readonly isDefault: TierFieldsFragment["isDefault"];
  public readonly isMachineTier: TierFieldsFragment["isMachineTier"];
  public readonly name: TierFieldsFragment["name"];
  public readonly updatedAt: TierFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly serviceLevelAgreements: (FirstResolutionTimeServiceLevelAgreementModel | FirstResponseTimeServiceLevelAgreementModel | NextResponseTimeServiceLevelAgreementModel | TotalResolutionTimeServiceLevelAgreementModel)[];
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TierFieldsFragment) {
    this._client = client;
    this._data = data;
    this.color = data.color;
    this.createdAt = data.createdAt;
    this.defaultPriority = data.defaultPriority;
    this.defaultThreadPriority = data.defaultThreadPriority;
    this.externalId = data.externalId;
    this.id = data.id;
    this.isDefault = data.isDefault;
    this.isMachineTier = data.isMachineTier;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.serviceLevelAgreements = ((data.serviceLevelAgreements as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "FirstResolutionTimeServiceLevelAgreement": return new FirstResolutionTimeServiceLevelAgreementModel(client, item as any);
      case "FirstResponseTimeServiceLevelAgreement": return new FirstResponseTimeServiceLevelAgreementModel(client, item as any);
      case "NextResponseTimeServiceLevelAgreement": return new NextResponseTimeServiceLevelAgreementModel(client, item as any);
      case "TotalResolutionTimeServiceLevelAgreement": return new TotalResolutionTimeServiceLevelAgreementModel(client, item as any);
      default: return item as any;
    }
  })());
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class TieredRecurringPriceModel {
  protected _client: PlainGraphQLClient;
  protected _data: TieredRecurringPriceFieldsFragment;
  public readonly __typename = "TieredRecurringPrice" as const;

  public readonly billingIntervalCount: TieredRecurringPriceFieldsFragment["billingIntervalCount"];
  public readonly billingIntervalUnit: TieredRecurringPriceFieldsFragment["billingIntervalUnit"];
  public readonly currency: TieredRecurringPriceFieldsFragment["currency"];
  public readonly tiers: TieredRecurringPriceFieldsFragment["tiers"];

  constructor(client: PlainGraphQLClient, data: TieredRecurringPriceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.billingIntervalCount = data.billingIntervalCount;
    this.billingIntervalUnit = data.billingIntervalUnit;
    this.currency = data.currency;
    this.tiers = data.tiers;
  }
}

export class TimelineEntryModel {
  protected _client: PlainGraphQLClient;
  protected _data: TimelineEntryFieldsFragment;
  public readonly __typename = "TimelineEntry" as const;

  public readonly customerId: TimelineEntryFieldsFragment["customerId"];
  public readonly id: TimelineEntryFieldsFragment["id"];
  public readonly llmText: TimelineEntryFieldsFragment["llmText"];
  public readonly threadId: TimelineEntryFieldsFragment["threadId"];
  public readonly timestamp: TimelineEntryFieldsFragment["timestamp"];
  public readonly actor: CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly createdBy: (CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly entry: ChatEntryModel | CustomEntryModel | CustomerEventEntryModel | CustomerSurveyRequestedEntryModel | DiscordMessageEntryModel | EmailEntryModel | HelpCenterAiConversationMessageEntryModel | LinearIssueThreadLinkStateTransitionedEntryModel | MSTeamsMessageEntryModel | MergedThreadMessageEntryModel | NoteEntryModel | ServiceLevelAgreementStatusTransitionedEntryModel | SlackMessageEntryModel | SlackReplyEntryModel | { __typename: "ThreadAdditionalAssigneesTransitionedEntry" } | { __typename: "ThreadAssignmentTransitionedEntry" } | ThreadDiscussionEntryModel | ThreadDiscussionMessageEntryModel | ThreadDiscussionResolvedEntryModel | ThreadEventEntryModel | { __typename: "ThreadLabelsChangedEntry" } | { __typename: "ThreadLinkCreatedEntry" } | { __typename: "ThreadLinkDeletedEntry" } | ThreadLinkTargetCreatedEntryModel | ThreadLinkTargetDeletedEntryModel | { __typename: "ThreadLinkUpdatedEntry" } | ThreadPriorityChangedEntryModel | ThreadServiceLevelAgreementPolicyChangedEntryModel | ThreadStatusTransitionedEntryModel;

  constructor(client: PlainGraphQLClient, data: TimelineEntryFieldsFragment) {
    this._client = client;
    this._data = data;
    this.customerId = data.customerId;
    this.id = data.id;
    this.llmText = data.llmText;
    this.threadId = data.threadId;
    this.timestamp = data.timestamp;
    this.actor = (() => {
    switch ((data.actor as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.actor as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.actor as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.actor as any);
      case "SystemActor": return new SystemActorModel(client, data.actor as any);
      case "UserActor": return new UserActorModel(client, data.actor as any);
      default: return data.actor as any;
    }
  })();
    this.createdBy = data.createdBy ? (() => {
    switch ((data.createdBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.createdBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.createdBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })() : null;
    this.entry = (() => {
    switch ((data.entry as any).__typename) {
      case "ChatEntry": return new ChatEntryModel(client, { ...data.entry as any, text: (data.entry as any).chatEntryText } as any);
      case "CustomEntry": return new CustomEntryModel(client, { ...data.entry as any, components: (data.entry as any).customEntryComponents, type: (data.entry as any).customEntryType } as any);
      case "CustomerEventEntry": return new CustomerEventEntryModel(client, { ...data.entry as any, components: (data.entry as any).customerEventEntryComponents } as any);
      case "CustomerSurveyRequestedEntry": return new CustomerSurveyRequestedEntryModel(client, data.entry as any);
      case "DiscordMessageEntry": return new DiscordMessageEntryModel(client, data.entry as any);
      case "EmailEntry": return new EmailEntryModel(client, data.entry as any);
      case "HelpCenterAiConversationMessageEntry": return new HelpCenterAiConversationMessageEntryModel(client, { ...data.entry as any, markdown: (data.entry as any).helpCenterAiConversationMessageEntryMarkdown } as any);
      case "LinearIssueThreadLinkStateTransitionedEntry": return new LinearIssueThreadLinkStateTransitionedEntryModel(client, data.entry as any);
      case "MSTeamsMessageEntry": return new MSTeamsMessageEntryModel(client, { ...data.entry as any, text: (data.entry as any).mSTeamsMessageEntryText } as any);
      case "MergedThreadMessageEntry": return new MergedThreadMessageEntryModel(client, data.entry as any);
      case "NoteEntry": return new NoteEntryModel(client, { ...data.entry as any, text: (data.entry as any).noteEntryText, markdown: (data.entry as any).noteEntryMarkdown } as any);
      case "ServiceLevelAgreementStatusTransitionedEntry": return new ServiceLevelAgreementStatusTransitionedEntryModel(client, { ...data.entry as any, nextStatus: (data.entry as any).serviceLevelAgreementStatusTransitionedEntryNextStatus, previousStatus: (data.entry as any).serviceLevelAgreementStatusTransitionedEntryPreviousStatus } as any);
      case "SlackMessageEntry": return new SlackMessageEntryModel(client, { ...data.entry as any, text: (data.entry as any).slackMessageEntryText, reactions: (data.entry as any).slackMessageEntryReactions } as any);
      case "SlackReplyEntry": return new SlackReplyEntryModel(client, { ...data.entry as any, text: (data.entry as any).slackReplyEntryText, reactions: (data.entry as any).slackReplyEntryReactions } as any);
      case "ThreadAdditionalAssigneesTransitionedEntry": return data.entry as any;
      case "ThreadAssignmentTransitionedEntry": return data.entry as any;
      case "ThreadDiscussionEntry": return new ThreadDiscussionEntryModel(client, data.entry as any);
      case "ThreadDiscussionMessageEntry": return new ThreadDiscussionMessageEntryModel(client, { ...data.entry as any, text: (data.entry as any).threadDiscussionMessageEntryText, reactions: (data.entry as any).threadDiscussionMessageEntryReactions, type: (data.entry as any).threadDiscussionMessageEntryType } as any);
      case "ThreadDiscussionResolvedEntry": return new ThreadDiscussionResolvedEntryModel(client, data.entry as any);
      case "ThreadEventEntry": return new ThreadEventEntryModel(client, { ...data.entry as any, components: (data.entry as any).threadEventEntryComponents } as any);
      case "ThreadLabelsChangedEntry": return data.entry as any;
      case "ThreadLinkCreatedEntry": return data.entry as any;
      case "ThreadLinkDeletedEntry": return data.entry as any;
      case "ThreadLinkTargetCreatedEntry": return new ThreadLinkTargetCreatedEntryModel(client, data.entry as any);
      case "ThreadLinkTargetDeletedEntry": return new ThreadLinkTargetDeletedEntryModel(client, data.entry as any);
      case "ThreadLinkUpdatedEntry": return data.entry as any;
      case "ThreadPriorityChangedEntry": return new ThreadPriorityChangedEntryModel(client, data.entry as any);
      case "ThreadServiceLevelAgreementPolicyChangedEntry": return new ThreadServiceLevelAgreementPolicyChangedEntryModel(client, data.entry as any);
      case "ThreadStatusTransitionedEntry": return new ThreadStatusTransitionedEntryModel(client, { ...data.entry as any, nextStatus: (data.entry as any).threadStatusTransitionedEntryNextStatus, previousStatus: (data.entry as any).threadStatusTransitionedEntryPreviousStatus } as any);
      default: return data.entry as any;
    }
  })();
  }
}

export class TimeSeriesMetricModel {
  protected _client: PlainGraphQLClient;
  protected _data: TimeSeriesMetricFieldsFragment;
  public readonly __typename = "TimeSeriesMetric" as const;

  public readonly series: TimeSeriesMetricFieldsFragment["series"];
  public readonly timestamps: TimeSeriesMetricFieldsFragment["timestamps"];

  constructor(client: PlainGraphQLClient, data: TimeSeriesMetricFieldsFragment) {
    this._client = client;
    this._data = data;
    this.series = data.series;
    this.timestamps = data.timestamps;
  }
}

export class ToggleFeatureEntitlementModel {
  protected _client: PlainGraphQLClient;
  protected _data: ToggleFeatureEntitlementFieldsFragment;
  public readonly __typename = "ToggleFeatureEntitlement" as const;

  public readonly feature: ToggleFeatureEntitlementFieldsFragment["feature"];
  public readonly isEntitled: ToggleFeatureEntitlementFieldsFragment["isEntitled"];

  constructor(client: PlainGraphQLClient, data: ToggleFeatureEntitlementFieldsFragment) {
    this._client = client;
    this._data = data;
    this.feature = data.feature;
    this.isEntitled = data.isEntitled;
  }
}

export class ToneRuleFeedbackDetailsModel {
  protected _client: PlainGraphQLClient;
  protected _data: ToneRuleFeedbackDetailsFieldsFragment;
  public readonly __typename = "ToneRuleFeedbackDetails" as const;

  public readonly comment: ToneRuleFeedbackDetailsFieldsFragment["comment"];
  public readonly reason: ToneRuleFeedbackDetailsFieldsFragment["reason"];
  public readonly sentiment: ToneRuleFeedbackDetailsFieldsFragment["sentiment"];
  public readonly toneRuleDescription: ToneRuleFeedbackDetailsFieldsFragment["toneRuleDescription"];
  public readonly toneRuleId: ToneRuleFeedbackDetailsFieldsFragment["toneRuleId"];
  public readonly toneRuleInput: ToneRuleFeedbackDetailsFieldsFragment["toneRuleInput"];

  constructor(client: PlainGraphQLClient, data: ToneRuleFeedbackDetailsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.comment = data.comment;
    this.reason = data.reason;
    this.sentiment = data.sentiment;
    this.toneRuleDescription = data.toneRuleDescription;
    this.toneRuleId = data.toneRuleId;
    this.toneRuleInput = data.toneRuleInput;
  }
}

export class TotalResolutionTimeServiceLevelAgreementModel {
  protected _client: PlainGraphQLClient;
  protected _data: TotalResolutionTimeServiceLevelAgreementFieldsFragment;
  public readonly __typename = "TotalResolutionTimeServiceLevelAgreement" as const;

  public readonly createdAt: TotalResolutionTimeServiceLevelAgreementFieldsFragment["createdAt"];
  public readonly id: TotalResolutionTimeServiceLevelAgreementFieldsFragment["id"];
  public readonly pauseOnStatusDetailTypes: TotalResolutionTimeServiceLevelAgreementFieldsFragment["pauseOnStatusDetailTypes"];
  public readonly threadLabelTypeIdFilter: TotalResolutionTimeServiceLevelAgreementFieldsFragment["threadLabelTypeIdFilter"];
  public readonly threadPriorityFilter: TotalResolutionTimeServiceLevelAgreementFieldsFragment["threadPriorityFilter"];
  public readonly totalResolutionTimeMinutes: TotalResolutionTimeServiceLevelAgreementFieldsFragment["totalResolutionTimeMinutes"];
  public readonly updatedAt: TotalResolutionTimeServiceLevelAgreementFieldsFragment["updatedAt"];
  public readonly useBusinessHoursOnly: TotalResolutionTimeServiceLevelAgreementFieldsFragment["useBusinessHoursOnly"];
  public readonly breachActions: (BeforeBreachActionModel)[];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: TotalResolutionTimeServiceLevelAgreementFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.pauseOnStatusDetailTypes = data.pauseOnStatusDetailTypes;
    this.threadLabelTypeIdFilter = data.threadLabelTypeIdFilter;
    this.threadPriorityFilter = data.threadPriorityFilter;
    this.totalResolutionTimeMinutes = data.totalResolutionTimeMinutes;
    this.updatedAt = data.updatedAt;
    this.useBusinessHoursOnly = data.useBusinessHoursOnly;
    this.breachActions = ((data.breachActions as any[]) ?? []).map((item: any) => (() => {
    switch ((item as any).__typename) {
      case "BeforeBreachAction": return new BeforeBreachActionModel(client, item as any);
      default: return item as any;
    }
  })());
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class UserModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserFieldsFragment;
  public readonly __typename = "User" as const;

  public readonly avatar: UserFieldsFragment["avatar"];
  public readonly avatarUrl: UserFieldsFragment["avatarUrl"];
  public readonly createdAt: UserFieldsFragment["createdAt"];
  public readonly deletedAt: UserFieldsFragment["deletedAt"];
  public readonly email: UserFieldsFragment["email"];
  public readonly fullName: UserFieldsFragment["fullName"];
  public readonly id: UserFieldsFragment["id"];
  public readonly isDeleted: UserFieldsFragment["isDeleted"];
  public readonly isManagedByDirectory: UserFieldsFragment["isManagedByDirectory"];
  public readonly publicName: UserFieldsFragment["publicName"];
  public readonly role: UserFieldsFragment["role"];
  public readonly slackIdentities: UserFieldsFragment["slackIdentities"];
  public readonly status: UserFieldsFragment["status"];
  public readonly statusChangedAt: UserFieldsFragment["statusChangedAt"];
  public readonly updatedAt: UserFieldsFragment["updatedAt"];
  public readonly workingHours: UserFieldsFragment["workingHours"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly deletedBy: (CustomerActorModel | DeletedCustomerActorModel | MachineUserActorModel | SystemActorModel | UserActorModel) | null;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserFieldsFragment) {
    this._client = client;
    this._data = data;
    this.avatar = data.avatar;
    this.avatarUrl = data.avatarUrl;
    this.createdAt = data.createdAt;
    this.deletedAt = data.deletedAt;
    this.email = data.email;
    this.fullName = data.fullName;
    this.id = data.id;
    this.isDeleted = data.isDeleted;
    this.isManagedByDirectory = data.isManagedByDirectory;
    this.publicName = data.publicName;
    this.role = data.role;
    this.slackIdentities = data.slackIdentities;
    this.status = data.status;
    this.statusChangedAt = data.statusChangedAt;
    this.updatedAt = data.updatedAt;
    this.workingHours = data.workingHours;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.deletedBy = data.deletedBy ? (() => {
    switch ((data.deletedBy as any).__typename) {
      case "CustomerActor": return new CustomerActorModel(client, data.deletedBy as any);
      case "DeletedCustomerActor": return new DeletedCustomerActorModel(client, data.deletedBy as any);
      case "MachineUserActor": return new MachineUserActorModel(client, data.deletedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.deletedBy as any);
      case "UserActor": return new UserActorModel(client, data.deletedBy as any);
      default: return data.deletedBy as any;
    }
  })() : null;
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get defaultSavedThreadsView(): Promise<SavedThreadsViewModel | undefined> {
    const id = this._data.defaultSavedThreadsView?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<SavedThreadsViewQuery, SavedThreadsViewQueryVariables>(
      SavedThreadsViewDocument,
      { savedThreadsViewId: id } as SavedThreadsViewQueryVariables
    ).then(r => r.savedThreadsView ? new SavedThreadsViewModel(this._client, r.savedThreadsView) : undefined);
  }
}

export class UserActorModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserActorFieldsFragment;
  public readonly __typename = "UserActor" as const;

  public readonly userId: UserActorFieldsFragment["userId"];

  constructor(client: PlainGraphQLClient, data: UserActorFieldsFragment) {
    this._client = client;
    this._data = data;
    this.userId = data.userId;
  }

  public get user(): Promise<UserModel | undefined> {
    const id = this._data.user?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<UserQuery, UserQueryVariables>(
      UserDocument,
      { userId: id } as UserQueryVariables
    ).then(r => r.user ? new UserModel(this._client, r.user) : undefined);
  }
}

export class UserAuthDiscordChannelIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserAuthDiscordChannelIntegrationFieldsFragment;
  public readonly __typename = "UserAuthDiscordChannelIntegration" as const;

  public readonly createdAt: UserAuthDiscordChannelIntegrationFieldsFragment["createdAt"];
  public readonly discordGlobalName: UserAuthDiscordChannelIntegrationFieldsFragment["discordGlobalName"];
  public readonly discordGuildId: UserAuthDiscordChannelIntegrationFieldsFragment["discordGuildId"];
  public readonly discordUserEmail: UserAuthDiscordChannelIntegrationFieldsFragment["discordUserEmail"];
  public readonly discordUserId: UserAuthDiscordChannelIntegrationFieldsFragment["discordUserId"];
  public readonly discordUsername: UserAuthDiscordChannelIntegrationFieldsFragment["discordUsername"];
  public readonly id: UserAuthDiscordChannelIntegrationFieldsFragment["id"];
  public readonly updatedAt: UserAuthDiscordChannelIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserAuthDiscordChannelIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.discordGlobalName = data.discordGlobalName;
    this.discordGuildId = data.discordGuildId;
    this.discordUserEmail = data.discordUserEmail;
    this.discordUserId = data.discordUserId;
    this.discordUsername = data.discordUsername;
    this.id = data.id;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class UserAuthSlackIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserAuthSlackIntegrationFieldsFragment;
  public readonly __typename = "UserAuthSlackIntegration" as const;

  public readonly createdAt: UserAuthSlackIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: UserAuthSlackIntegrationFieldsFragment["integrationId"];
  public readonly isReinstallRequired: UserAuthSlackIntegrationFieldsFragment["isReinstallRequired"];
  public readonly slackTeamId: UserAuthSlackIntegrationFieldsFragment["slackTeamId"];
  public readonly slackTeamName: UserAuthSlackIntegrationFieldsFragment["slackTeamName"];
  public readonly updatedAt: UserAuthSlackIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserAuthSlackIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.isReinstallRequired = data.isReinstallRequired;
    this.slackTeamId = data.slackTeamId;
    this.slackTeamName = data.slackTeamName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class UserLinearIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserLinearIntegrationFieldsFragment;
  public readonly __typename = "UserLinearIntegration" as const;

  public readonly createdAt: UserLinearIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: UserLinearIntegrationFieldsFragment["integrationId"];
  public readonly linearOrganisationId: UserLinearIntegrationFieldsFragment["linearOrganisationId"];
  public readonly linearOrganisationName: UserLinearIntegrationFieldsFragment["linearOrganisationName"];
  public readonly updatedAt: UserLinearIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserLinearIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.linearOrganisationId = data.linearOrganisationId;
    this.linearOrganisationName = data.linearOrganisationName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class UserMSTeamsIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserMsTeamsIntegrationFieldsFragment;
  public readonly __typename = "UserMSTeamsIntegration" as const;

  public readonly createdAt: UserMsTeamsIntegrationFieldsFragment["createdAt"];
  public readonly id: UserMsTeamsIntegrationFieldsFragment["id"];
  public readonly isReinstallRequired: UserMsTeamsIntegrationFieldsFragment["isReinstallRequired"];
  public readonly msTeamsPreferredUsername: UserMsTeamsIntegrationFieldsFragment["msTeamsPreferredUsername"];
  public readonly msTeamsTenantId: UserMsTeamsIntegrationFieldsFragment["msTeamsTenantId"];
  public readonly updatedAt: UserMsTeamsIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserMsTeamsIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isReinstallRequired = data.isReinstallRequired;
    this.msTeamsPreferredUsername = data.msTeamsPreferredUsername;
    this.msTeamsTenantId = data.msTeamsTenantId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class UserSlackIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserSlackIntegrationFieldsFragment;
  public readonly __typename = "UserSlackIntegration" as const;

  public readonly createdAt: UserSlackIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: UserSlackIntegrationFieldsFragment["integrationId"];
  public readonly isReinstallRequired: UserSlackIntegrationFieldsFragment["isReinstallRequired"];
  public readonly slackTeamName: UserSlackIntegrationFieldsFragment["slackTeamName"];
  public readonly updatedAt: UserSlackIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserSlackIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.isReinstallRequired = data.isReinstallRequired;
    this.slackTeamName = data.slackTeamName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class UserWorkingHoursModel {
  protected _client: PlainGraphQLClient;
  protected _data: UserWorkingHoursFieldsFragment;
  public readonly __typename = "UserWorkingHours" as const;

  public readonly createdAt: UserWorkingHoursFieldsFragment["createdAt"];
  public readonly id: UserWorkingHoursFieldsFragment["id"];
  public readonly isEnabled: UserWorkingHoursFieldsFragment["isEnabled"];
  public readonly nextStatusTransitionAt: UserWorkingHoursFieldsFragment["nextStatusTransitionAt"];
  public readonly nextStatusTransitionTo: UserWorkingHoursFieldsFragment["nextStatusTransitionTo"];
  public readonly slots: UserWorkingHoursFieldsFragment["slots"];
  public readonly timezone: UserWorkingHoursFieldsFragment["timezone"];
  public readonly updatedAt: UserWorkingHoursFieldsFragment["updatedAt"];
  public readonly userId: UserWorkingHoursFieldsFragment["userId"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: UserWorkingHoursFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.nextStatusTransitionAt = data.nextStatusTransitionAt;
    this.nextStatusTransitionTo = data.nextStatusTransitionTo;
    this.slots = data.slots;
    this.timezone = data.timezone;
    this.updatedAt = data.updatedAt;
    this.userId = data.userId;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WebhookDeliveryAttemptModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookDeliveryAttemptFieldsFragment;
  public readonly __typename = "WebhookDeliveryAttempt" as const;

  public readonly attemptedAt: WebhookDeliveryAttemptFieldsFragment["attemptedAt"];
  public readonly durationInMilliseconds: WebhookDeliveryAttemptFieldsFragment["durationInMilliseconds"];
  public readonly id: WebhookDeliveryAttemptFieldsFragment["id"];
  public readonly publicEventEventType: WebhookDeliveryAttemptFieldsFragment["publicEventEventType"];
  public readonly publicEventId: WebhookDeliveryAttemptFieldsFragment["publicEventId"];
  public readonly webhookTargetId: WebhookDeliveryAttemptFieldsFragment["webhookTargetId"];
  public readonly result: WebhookDeliveryAttemptErrorResultModel | WebhookDeliveryAttemptFailedResultModel | WebhookDeliveryAttemptRejectedResultModel | WebhookDeliveryAttemptSchemaValidationFailedResultModel | WebhookDeliveryAttemptSuccessfulResultModel;

  constructor(client: PlainGraphQLClient, data: WebhookDeliveryAttemptFieldsFragment) {
    this._client = client;
    this._data = data;
    this.attemptedAt = data.attemptedAt;
    this.durationInMilliseconds = data.durationInMilliseconds;
    this.id = data.id;
    this.publicEventEventType = data.publicEventEventType;
    this.publicEventId = data.publicEventId;
    this.webhookTargetId = data.webhookTargetId;
    this.result = (() => {
    switch ((data.result as any).__typename) {
      case "WebhookDeliveryAttemptErrorResult": return new WebhookDeliveryAttemptErrorResultModel(client, data.result as any);
      case "WebhookDeliveryAttemptFailedResult": return new WebhookDeliveryAttemptFailedResultModel(client, data.result as any);
      case "WebhookDeliveryAttemptRejectedResult": return new WebhookDeliveryAttemptRejectedResultModel(client, data.result as any);
      case "WebhookDeliveryAttemptSchemaValidationFailedResult": return new WebhookDeliveryAttemptSchemaValidationFailedResultModel(client, data.result as any);
      case "WebhookDeliveryAttemptSuccessfulResult": return new WebhookDeliveryAttemptSuccessfulResultModel(client, data.result as any);
      default: return data.result as any;
    }
  })();
  }
}

export class WebhookDeliveryAttemptErrorResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookDeliveryAttemptErrorResultFieldsFragment;
  public readonly __typename = "WebhookDeliveryAttemptErrorResult" as const;

  public readonly errorCode: WebhookDeliveryAttemptErrorResultFieldsFragment["errorCode"];
  public readonly errorMessage: WebhookDeliveryAttemptErrorResultFieldsFragment["errorMessage"];
  public readonly status: WebhookDeliveryAttemptErrorResultFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: WebhookDeliveryAttemptErrorResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.errorCode = data.errorCode;
    this.errorMessage = data.errorMessage;
    this.status = data.status;
  }
}

export class WebhookDeliveryAttemptFailedResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookDeliveryAttemptFailedResultFieldsFragment;
  public readonly __typename = "WebhookDeliveryAttemptFailedResult" as const;

  public readonly httpStatusCode: WebhookDeliveryAttemptFailedResultFieldsFragment["httpStatusCode"];
  public readonly status: WebhookDeliveryAttemptFailedResultFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: WebhookDeliveryAttemptFailedResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.httpStatusCode = data.httpStatusCode;
    this.status = data.status;
  }
}

export class WebhookDeliveryAttemptRejectedResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookDeliveryAttemptRejectedResultFieldsFragment;
  public readonly __typename = "WebhookDeliveryAttemptRejectedResult" as const;

  public readonly rejectedMessage: WebhookDeliveryAttemptRejectedResultFieldsFragment["rejectedMessage"];
  public readonly status: WebhookDeliveryAttemptRejectedResultFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: WebhookDeliveryAttemptRejectedResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.rejectedMessage = data.rejectedMessage;
    this.status = data.status;
  }
}

export class WebhookDeliveryAttemptSchemaValidationFailedResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookDeliveryAttemptSchemaValidationFailedResultFieldsFragment;
  public readonly __typename = "WebhookDeliveryAttemptSchemaValidationFailedResult" as const;

  public readonly errorMessage: WebhookDeliveryAttemptSchemaValidationFailedResultFieldsFragment["errorMessage"];
  public readonly status: WebhookDeliveryAttemptSchemaValidationFailedResultFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: WebhookDeliveryAttemptSchemaValidationFailedResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.errorMessage = data.errorMessage;
    this.status = data.status;
  }
}

export class WebhookDeliveryAttemptSuccessfulResultModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookDeliveryAttemptSuccessfulResultFieldsFragment;
  public readonly __typename = "WebhookDeliveryAttemptSuccessfulResult" as const;

  public readonly httpStatusCode: WebhookDeliveryAttemptSuccessfulResultFieldsFragment["httpStatusCode"];
  public readonly status: WebhookDeliveryAttemptSuccessfulResultFieldsFragment["status"];

  constructor(client: PlainGraphQLClient, data: WebhookDeliveryAttemptSuccessfulResultFieldsFragment) {
    this._client = client;
    this._data = data;
    this.httpStatusCode = data.httpStatusCode;
    this.status = data.status;
  }
}

export class WebhookTargetModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookTargetFieldsFragment;
  public readonly __typename = "WebhookTarget" as const;

  public readonly createdAt: WebhookTargetFieldsFragment["createdAt"];
  public readonly description: WebhookTargetFieldsFragment["description"];
  public readonly eventSubscriptions: WebhookTargetFieldsFragment["eventSubscriptions"];
  public readonly headers: WebhookTargetFieldsFragment["headers"];
  public readonly id: WebhookTargetFieldsFragment["id"];
  public readonly isEnabled: WebhookTargetFieldsFragment["isEnabled"];
  public readonly updatedAt: WebhookTargetFieldsFragment["updatedAt"];
  public readonly url: WebhookTargetFieldsFragment["url"];
  public readonly version: WebhookTargetFieldsFragment["version"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WebhookTargetFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.description = data.description;
    this.eventSubscriptions = data.eventSubscriptions;
    this.headers = data.headers;
    this.id = data.id;
    this.isEnabled = data.isEnabled;
    this.updatedAt = data.updatedAt;
    this.url = data.url;
    this.version = data.version;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WebhookTargetNotificationDetailModel {
  protected _client: PlainGraphQLClient;
  protected _data: WebhookTargetNotificationDetailFieldsFragment;
  public readonly __typename = "WebhookTargetNotificationDetail" as const;

  public readonly webhookTargetId: WebhookTargetNotificationDetailFieldsFragment["webhookTargetId"];

  constructor(client: PlainGraphQLClient, data: WebhookTargetNotificationDetailFieldsFragment) {
    this._client = client;
    this._data = data;
    this.webhookTargetId = data.webhookTargetId;
  }
}

export class WorkflowModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkflowFieldsFragment;
  public readonly __typename = "Workflow" as const;

  public readonly createdAt: WorkflowFieldsFragment["createdAt"];
  public readonly id: WorkflowFieldsFragment["id"];
  public readonly lastTriggeredAt: WorkflowFieldsFragment["lastTriggeredAt"];
  public readonly name: WorkflowFieldsFragment["name"];
  public readonly order: WorkflowFieldsFragment["order"];
  public readonly position: WorkflowFieldsFragment["position"];
  public readonly publishedAt: WorkflowFieldsFragment["publishedAt"];
  public readonly references: WorkflowFieldsFragment["references"];
  public readonly sourceTemplateId: WorkflowFieldsFragment["sourceTemplateId"];
  public readonly startStepId: WorkflowFieldsFragment["startStepId"];
  public readonly trigger: WorkflowFieldsFragment["trigger"];
  public readonly updatedAt: WorkflowFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkflowFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.lastTriggeredAt = data.lastTriggeredAt;
    this.name = data.name;
    this.order = data.order;
    this.position = data.position;
    this.publishedAt = data.publishedAt;
    this.references = data.references;
    this.sourceTemplateId = data.sourceTemplateId;
    this.startStepId = data.startStepId;
    this.trigger = data.trigger;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkflowExecutionModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkflowExecutionFieldsFragment;
  public readonly __typename = "WorkflowExecution" as const;

  public readonly completedAt: WorkflowExecutionFieldsFragment["completedAt"];
  public readonly credits: WorkflowExecutionFieldsFragment["credits"];
  public readonly entityId: WorkflowExecutionFieldsFragment["entityId"];
  public readonly entityType: WorkflowExecutionFieldsFragment["entityType"];
  public readonly errorMessage: WorkflowExecutionFieldsFragment["errorMessage"];
  public readonly executionDurationMs: WorkflowExecutionFieldsFragment["executionDurationMs"];
  public readonly executionStatus: WorkflowExecutionFieldsFragment["executionStatus"];
  public readonly id: WorkflowExecutionFieldsFragment["id"];
  public readonly startedAt: WorkflowExecutionFieldsFragment["startedAt"];
  public readonly stepExecutions: WorkflowExecutionFieldsFragment["stepExecutions"];
  public readonly triggeredBy: WorkflowExecutionFieldsFragment["triggeredBy"];
  public readonly workflowId: WorkflowExecutionFieldsFragment["workflowId"];
  public readonly manuallyTriggeredBy: (MachineUserActorModel | SystemActorModel | UserActorModel) | null;

  constructor(client: PlainGraphQLClient, data: WorkflowExecutionFieldsFragment) {
    this._client = client;
    this._data = data;
    this.completedAt = data.completedAt;
    this.credits = data.credits;
    this.entityId = data.entityId;
    this.entityType = data.entityType;
    this.errorMessage = data.errorMessage;
    this.executionDurationMs = data.executionDurationMs;
    this.executionStatus = data.executionStatus;
    this.id = data.id;
    this.startedAt = data.startedAt;
    this.stepExecutions = data.stepExecutions;
    this.triggeredBy = data.triggeredBy;
    this.workflowId = data.workflowId;
    this.manuallyTriggeredBy = data.manuallyTriggeredBy ? (() => {
    switch ((data.manuallyTriggeredBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.manuallyTriggeredBy as any);
      case "SystemActor": return new SystemActorModel(client, data.manuallyTriggeredBy as any);
      case "UserActor": return new UserActorModel(client, data.manuallyTriggeredBy as any);
      default: return data.manuallyTriggeredBy as any;
    }
  })() : null;
  }

  public get workflow(): Promise<WorkflowModel | undefined> {
    const id = this._data.workflow?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<WorkflowQuery, WorkflowQueryVariables>(
      WorkflowDocument,
      { workflowId: id } as WorkflowQueryVariables
    ).then(r => r.workflow ? new WorkflowModel(this._client, r.workflow) : undefined);
  }
}

export class WorkflowShareLinkModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkflowShareLinkFieldsFragment;
  public readonly __typename = "WorkflowShareLink" as const;

  public readonly name: WorkflowShareLinkFieldsFragment["name"];
  public readonly startStepId: WorkflowShareLinkFieldsFragment["startStepId"];
  public readonly steps: WorkflowShareLinkFieldsFragment["steps"];
  public readonly trigger: WorkflowShareLinkFieldsFragment["trigger"];

  constructor(client: PlainGraphQLClient, data: WorkflowShareLinkFieldsFragment) {
    this._client = client;
    this._data = data;
    this.name = data.name;
    this.startStepId = data.startStepId;
    this.steps = data.steps;
    this.trigger = data.trigger;
  }
}

export class WorkflowStepModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkflowStepFieldsFragment;
  public readonly __typename = "WorkflowStep" as const;

  public readonly createdAt: WorkflowStepFieldsFragment["createdAt"];
  public readonly id: WorkflowStepFieldsFragment["id"];
  public readonly name: WorkflowStepFieldsFragment["name"];
  public readonly payload: WorkflowStepFieldsFragment["payload"];
  public readonly positionX: WorkflowStepFieldsFragment["positionX"];
  public readonly positionY: WorkflowStepFieldsFragment["positionY"];
  public readonly transitions: WorkflowStepFieldsFragment["transitions"];
  public readonly type: WorkflowStepFieldsFragment["type"];
  public readonly updatedAt: WorkflowStepFieldsFragment["updatedAt"];
  public readonly workflowId: WorkflowStepFieldsFragment["workflowId"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkflowStepFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.name = data.name;
    this.payload = data.payload;
    this.positionX = data.positionX;
    this.positionY = data.positionY;
    this.transitions = data.transitions;
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.workflowId = data.workflowId;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkflowTemplateModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkflowTemplateFieldsFragment;
  public readonly __typename = "WorkflowTemplate" as const;

  public readonly author: WorkflowTemplateFieldsFragment["author"];
  public readonly authorDomain: WorkflowTemplateFieldsFragment["authorDomain"];
  public readonly content: WorkflowTemplateFieldsFragment["content"];
  public readonly dependencies: WorkflowTemplateFieldsFragment["dependencies"];
  public readonly id: WorkflowTemplateFieldsFragment["id"];
  public readonly isFeatured: WorkflowTemplateFieldsFragment["isFeatured"];
  public readonly tags: WorkflowTemplateFieldsFragment["tags"];
  public readonly title: WorkflowTemplateFieldsFragment["title"];
  public readonly workflows: WorkflowTemplateFieldsFragment["workflows"];

  constructor(client: PlainGraphQLClient, data: WorkflowTemplateFieldsFragment) {
    this._client = client;
    this._data = data;
    this.author = data.author;
    this.authorDomain = data.authorDomain;
    this.content = data.content;
    this.dependencies = data.dependencies;
    this.id = data.id;
    this.isFeatured = data.isFeatured;
    this.tags = data.tags;
    this.title = data.title;
    this.workflows = data.workflows;
  }
}

export class WorkflowTemplateGalleryItemModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkflowTemplateGalleryItemFieldsFragment;
  public readonly __typename = "WorkflowTemplateGalleryItem" as const;

  public readonly author: WorkflowTemplateGalleryItemFieldsFragment["author"];
  public readonly authorDomain: WorkflowTemplateGalleryItemFieldsFragment["authorDomain"];
  public readonly content: WorkflowTemplateGalleryItemFieldsFragment["content"];
  public readonly dependencies: WorkflowTemplateGalleryItemFieldsFragment["dependencies"];
  public readonly id: WorkflowTemplateGalleryItemFieldsFragment["id"];
  public readonly isFeatured: WorkflowTemplateGalleryItemFieldsFragment["isFeatured"];
  public readonly tags: WorkflowTemplateGalleryItemFieldsFragment["tags"];
  public readonly title: WorkflowTemplateGalleryItemFieldsFragment["title"];

  constructor(client: PlainGraphQLClient, data: WorkflowTemplateGalleryItemFieldsFragment) {
    this._client = client;
    this._data = data;
    this.author = data.author;
    this.authorDomain = data.authorDomain;
    this.content = data.content;
    this.dependencies = data.dependencies;
    this.id = data.id;
    this.isFeatured = data.isFeatured;
    this.tags = data.tags;
    this.title = data.title;
  }
}

export class WorkspaceModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceFieldsFragment;
  public readonly __typename = "Workspace" as const;

  public readonly createdAt: WorkspaceFieldsFragment["createdAt"];
  /** @deprecated Use domainNames instead */
  public readonly domainName: WorkspaceFieldsFragment["domainName"];
  public readonly domainNames: WorkspaceFieldsFragment["domainNames"];
  public readonly id: WorkspaceFieldsFragment["id"];
  public readonly isDemoWorkspace: WorkspaceFieldsFragment["isDemoWorkspace"];
  public readonly isDirectoryEnabled: WorkspaceFieldsFragment["isDirectoryEnabled"];
  public readonly isSSOEnabled: WorkspaceFieldsFragment["isSSOEnabled"];
  public readonly logo: WorkspaceFieldsFragment["logo"];
  public readonly name: WorkspaceFieldsFragment["name"];
  public readonly publicName: WorkspaceFieldsFragment["publicName"];
  public readonly updatedAt: WorkspaceFieldsFragment["updatedAt"];
  public readonly workOSHubOrganizationId: WorkspaceFieldsFragment["workOSHubOrganizationId"];
  public readonly workOSOrganizationId: WorkspaceFieldsFragment["workOSOrganizationId"];
  public readonly workspaceChatSettings: WorkspaceFieldsFragment["workspaceChatSettings"];
  public readonly workspaceEmailSettings: WorkspaceFieldsFragment["workspaceEmailSettings"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.domainName = data.domainName;
    this.domainNames = data.domainNames;
    this.id = data.id;
    this.isDemoWorkspace = data.isDemoWorkspace;
    this.isDirectoryEnabled = data.isDirectoryEnabled;
    this.isSSOEnabled = data.isSSOEnabled;
    this.logo = data.logo;
    this.name = data.name;
    this.publicName = data.publicName;
    this.updatedAt = data.updatedAt;
    this.workOSHubOrganizationId = data.workOSHubOrganizationId;
    this.workOSOrganizationId = data.workOSOrganizationId;
    this.workspaceChatSettings = data.workspaceChatSettings;
    this.workspaceEmailSettings = data.workspaceEmailSettings;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceCursorIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceCursorIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceCursorIntegration" as const;

  public readonly createdAt: WorkspaceCursorIntegrationFieldsFragment["createdAt"];
  public readonly id: WorkspaceCursorIntegrationFieldsFragment["id"];
  public readonly tokenPreview: WorkspaceCursorIntegrationFieldsFragment["tokenPreview"];
  public readonly updatedAt: WorkspaceCursorIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceCursorIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.tokenPreview = data.tokenPreview;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceDiscordChannelIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceDiscordChannelIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceDiscordChannelIntegration" as const;

  public readonly createdAt: WorkspaceDiscordChannelIntegrationFieldsFragment["createdAt"];
  public readonly discordGuildId: WorkspaceDiscordChannelIntegrationFieldsFragment["discordGuildId"];
  public readonly discordGuildName: WorkspaceDiscordChannelIntegrationFieldsFragment["discordGuildName"];
  public readonly id: WorkspaceDiscordChannelIntegrationFieldsFragment["id"];
  public readonly updatedAt: WorkspaceDiscordChannelIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceDiscordChannelIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.discordGuildId = data.discordGuildId;
    this.discordGuildName = data.discordGuildName;
    this.id = data.id;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceDiscordIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceDiscordIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceDiscordIntegration" as const;

  public readonly createdAt: WorkspaceDiscordIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: WorkspaceDiscordIntegrationFieldsFragment["integrationId"];
  public readonly name: WorkspaceDiscordIntegrationFieldsFragment["name"];
  public readonly updatedAt: WorkspaceDiscordIntegrationFieldsFragment["updatedAt"];
  public readonly webhookUrl: WorkspaceDiscordIntegrationFieldsFragment["webhookUrl"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceDiscordIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.name = data.name;
    this.updatedAt = data.updatedAt;
    this.webhookUrl = data.webhookUrl;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceEmailDomainSettingsModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceEmailDomainSettingsFieldsFragment;
  public readonly __typename = "WorkspaceEmailDomainSettings" as const;

  public readonly alternateSupportEmailAddresses: WorkspaceEmailDomainSettingsFieldsFragment["alternateSupportEmailAddresses"];
  public readonly dkimDnsRecord: WorkspaceEmailDomainSettingsFieldsFragment["dkimDnsRecord"];
  public readonly domainName: WorkspaceEmailDomainSettingsFieldsFragment["domainName"];
  public readonly inboundForwardingEmail: WorkspaceEmailDomainSettingsFieldsFragment["inboundForwardingEmail"];
  public readonly isDomainConfigured: WorkspaceEmailDomainSettingsFieldsFragment["isDomainConfigured"];
  public readonly isForwardingConfigured: WorkspaceEmailDomainSettingsFieldsFragment["isForwardingConfigured"];
  public readonly isPlainManagedDomain: WorkspaceEmailDomainSettingsFieldsFragment["isPlainManagedDomain"];
  public readonly returnPathDnsRecord: WorkspaceEmailDomainSettingsFieldsFragment["returnPathDnsRecord"];
  public readonly supportEmailAddress: WorkspaceEmailDomainSettingsFieldsFragment["supportEmailAddress"];

  constructor(client: PlainGraphQLClient, data: WorkspaceEmailDomainSettingsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.alternateSupportEmailAddresses = data.alternateSupportEmailAddresses;
    this.dkimDnsRecord = data.dkimDnsRecord;
    this.domainName = data.domainName;
    this.inboundForwardingEmail = data.inboundForwardingEmail;
    this.isDomainConfigured = data.isDomainConfigured;
    this.isForwardingConfigured = data.isForwardingConfigured;
    this.isPlainManagedDomain = data.isPlainManagedDomain;
    this.returnPathDnsRecord = data.returnPathDnsRecord;
    this.supportEmailAddress = data.supportEmailAddress;
  }
}

export class WorkspaceEmailSettingsModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceEmailSettingsFieldsFragment;
  public readonly __typename = "WorkspaceEmailSettings" as const;

  public readonly bccEmailAddresses: WorkspaceEmailSettingsFieldsFragment["bccEmailAddresses"];
  public readonly isEnabled: WorkspaceEmailSettingsFieldsFragment["isEnabled"];
  public readonly workspaceEmailDomainSettings: WorkspaceEmailSettingsFieldsFragment["workspaceEmailDomainSettings"];

  constructor(client: PlainGraphQLClient, data: WorkspaceEmailSettingsFieldsFragment) {
    this._client = client;
    this._data = data;
    this.bccEmailAddresses = data.bccEmailAddresses;
    this.isEnabled = data.isEnabled;
    this.workspaceEmailDomainSettings = data.workspaceEmailDomainSettings;
  }
}

export class WorkspaceFileDownloadUrlModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceFileDownloadUrlFieldsFragment;
  public readonly __typename = "WorkspaceFileDownloadUrl" as const;

  public readonly downloadUrl: WorkspaceFileDownloadUrlFieldsFragment["downloadUrl"];
  public readonly expiresAt: WorkspaceFileDownloadUrlFieldsFragment["expiresAt"];

  constructor(client: PlainGraphQLClient, data: WorkspaceFileDownloadUrlFieldsFragment) {
    this._client = client;
    this._data = data;
    this.downloadUrl = data.downloadUrl;
    this.expiresAt = data.expiresAt;
  }
}

export class WorkspaceFileUploadUrlModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceFileUploadUrlFieldsFragment;
  public readonly __typename = "WorkspaceFileUploadUrl" as const;

  public readonly expiresAt: WorkspaceFileUploadUrlFieldsFragment["expiresAt"];
  public readonly uploadFormData: WorkspaceFileUploadUrlFieldsFragment["uploadFormData"];
  public readonly uploadFormUrl: WorkspaceFileUploadUrlFieldsFragment["uploadFormUrl"];
  public readonly workspaceFile: WorkspaceFileUploadUrlFieldsFragment["workspaceFile"];

  constructor(client: PlainGraphQLClient, data: WorkspaceFileUploadUrlFieldsFragment) {
    this._client = client;
    this._data = data;
    this.expiresAt = data.expiresAt;
    this.uploadFormData = data.uploadFormData;
    this.uploadFormUrl = data.uploadFormUrl;
    this.workspaceFile = data.workspaceFile;
  }
}

export class WorkspaceHmacModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceHmacFieldsFragment;
  public readonly __typename = "WorkspaceHmac" as const;

  public readonly createdAt: WorkspaceHmacFieldsFragment["createdAt"];
  public readonly hmacSecret: WorkspaceHmacFieldsFragment["hmacSecret"];
  public readonly updatedAt: WorkspaceHmacFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceHmacFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.hmacSecret = data.hmacSecret;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceInviteModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceInviteFieldsFragment;
  public readonly __typename = "WorkspaceInvite" as const;

  public readonly createdAt: WorkspaceInviteFieldsFragment["createdAt"];
  public readonly email: WorkspaceInviteFieldsFragment["email"];
  public readonly id: WorkspaceInviteFieldsFragment["id"];
  public readonly isAccepted: WorkspaceInviteFieldsFragment["isAccepted"];
  public readonly role: WorkspaceInviteFieldsFragment["role"];
  public readonly updatedAt: WorkspaceInviteFieldsFragment["updatedAt"];
  public readonly usingBillingRotaSeat: WorkspaceInviteFieldsFragment["usingBillingRotaSeat"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceInviteFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.email = data.email;
    this.id = data.id;
    this.isAccepted = data.isAccepted;
    this.role = data.role;
    this.updatedAt = data.updatedAt;
    this.usingBillingRotaSeat = data.usingBillingRotaSeat;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }

  public get customRole(): Promise<CustomRoleModel | undefined> {
    const id = this._data.customRole?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<CustomRoleQuery, CustomRoleQueryVariables>(
      CustomRoleDocument,
      { customRoleId: id } as CustomRoleQueryVariables
    ).then(r => r.customRole ? new CustomRoleModel(this._client, r.customRole) : undefined);
  }

  public get workspace(): Promise<WorkspaceModel | undefined> {
    const id = this._data.workspace?.id;
    if (!id) return Promise.resolve(undefined);
    return this._client.request<WorkspaceQuery, WorkspaceQueryVariables>(
      WorkspaceDocument,
      { workspaceId: id } as WorkspaceQueryVariables
    ).then(r => r.workspace ? new WorkspaceModel(this._client, r.workspace) : undefined);
  }
}

export class WorkspaceLinearIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceLinearIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceLinearIntegration" as const;

  public readonly createdAt: WorkspaceLinearIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: WorkspaceLinearIntegrationFieldsFragment["integrationId"];
  public readonly linearOrganisationId: WorkspaceLinearIntegrationFieldsFragment["linearOrganisationId"];
  public readonly linearOrganisationName: WorkspaceLinearIntegrationFieldsFragment["linearOrganisationName"];
  public readonly updatedAt: WorkspaceLinearIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceLinearIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.linearOrganisationId = data.linearOrganisationId;
    this.linearOrganisationName = data.linearOrganisationName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceMSTeamsIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceMsTeamsIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceMSTeamsIntegration" as const;

  public readonly createdAt: WorkspaceMsTeamsIntegrationFieldsFragment["createdAt"];
  public readonly id: WorkspaceMsTeamsIntegrationFieldsFragment["id"];
  public readonly isReinstallRequired: WorkspaceMsTeamsIntegrationFieldsFragment["isReinstallRequired"];
  public readonly msTeamsTenantId: WorkspaceMsTeamsIntegrationFieldsFragment["msTeamsTenantId"];
  public readonly updatedAt: WorkspaceMsTeamsIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceMsTeamsIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.id = data.id;
    this.isReinstallRequired = data.isReinstallRequired;
    this.msTeamsTenantId = data.msTeamsTenantId;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceSetupModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceSetupFieldsFragment;
  public readonly __typename = "WorkspaceSetup" as const;

  public readonly connectedChannelKeys: WorkspaceSetupFieldsFragment["connectedChannelKeys"];
  public readonly connectedSidekickToolKeys: WorkspaceSetupFieldsFragment["connectedSidekickToolKeys"];
  public readonly hasConnectedChannel: WorkspaceSetupFieldsFragment["hasConnectedChannel"];
  public readonly hasConnectedSidekickTools: WorkspaceSetupFieldsFragment["hasConnectedSidekickTools"];
  public readonly hasInvitedTeammates: WorkspaceSetupFieldsFragment["hasInvitedTeammates"];
  public readonly hasLabelTypes: WorkspaceSetupFieldsFragment["hasLabelTypes"];
  public readonly hasTiers: WorkspaceSetupFieldsFragment["hasTiers"];
  public readonly labelTypeCount: WorkspaceSetupFieldsFragment["labelTypeCount"];
  public readonly steps: WorkspaceSetupFieldsFragment["steps"];
  public readonly tierCount: WorkspaceSetupFieldsFragment["tierCount"];
  public readonly userCount: WorkspaceSetupFieldsFragment["userCount"];
  public readonly workflowStatus: WorkspaceSetupFieldsFragment["workflowStatus"];

  constructor(client: PlainGraphQLClient, data: WorkspaceSetupFieldsFragment) {
    this._client = client;
    this._data = data;
    this.connectedChannelKeys = data.connectedChannelKeys;
    this.connectedSidekickToolKeys = data.connectedSidekickToolKeys;
    this.hasConnectedChannel = data.hasConnectedChannel;
    this.hasConnectedSidekickTools = data.hasConnectedSidekickTools;
    this.hasInvitedTeammates = data.hasInvitedTeammates;
    this.hasLabelTypes = data.hasLabelTypes;
    this.hasTiers = data.hasTiers;
    this.labelTypeCount = data.labelTypeCount;
    this.steps = data.steps;
    this.tierCount = data.tierCount;
    this.userCount = data.userCount;
    this.workflowStatus = data.workflowStatus;
  }
}

export class WorkspaceSlackChannelIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceSlackChannelIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceSlackChannelIntegration" as const;

  public readonly createdAt: WorkspaceSlackChannelIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: WorkspaceSlackChannelIntegrationFieldsFragment["integrationId"];
  public readonly isReinstallRequired: WorkspaceSlackChannelIntegrationFieldsFragment["isReinstallRequired"];
  public readonly slackTeamId: WorkspaceSlackChannelIntegrationFieldsFragment["slackTeamId"];
  public readonly slackTeamImageUrl68px: WorkspaceSlackChannelIntegrationFieldsFragment["slackTeamImageUrl68px"];
  public readonly slackTeamName: WorkspaceSlackChannelIntegrationFieldsFragment["slackTeamName"];
  public readonly updatedAt: WorkspaceSlackChannelIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceSlackChannelIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.isReinstallRequired = data.isReinstallRequired;
    this.slackTeamId = data.slackTeamId;
    this.slackTeamImageUrl68px = data.slackTeamImageUrl68px;
    this.slackTeamName = data.slackTeamName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceSlackIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceSlackIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceSlackIntegration" as const;

  public readonly createdAt: WorkspaceSlackIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: WorkspaceSlackIntegrationFieldsFragment["integrationId"];
  public readonly isReinstallRequired: WorkspaceSlackIntegrationFieldsFragment["isReinstallRequired"];
  public readonly slackChannelName: WorkspaceSlackIntegrationFieldsFragment["slackChannelName"];
  public readonly slackTeamId: WorkspaceSlackIntegrationFieldsFragment["slackTeamId"];
  public readonly slackTeamImageUrl68px: WorkspaceSlackIntegrationFieldsFragment["slackTeamImageUrl68px"];
  public readonly slackTeamName: WorkspaceSlackIntegrationFieldsFragment["slackTeamName"];
  public readonly updatedAt: WorkspaceSlackIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceSlackIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.isReinstallRequired = data.isReinstallRequired;
    this.slackChannelName = data.slackChannelName;
    this.slackTeamId = data.slackTeamId;
    this.slackTeamImageUrl68px = data.slackTeamImageUrl68px;
    this.slackTeamName = data.slackTeamName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export class WorkspaceSlackSidekickIntegrationModel {
  protected _client: PlainGraphQLClient;
  protected _data: WorkspaceSlackSidekickIntegrationFieldsFragment;
  public readonly __typename = "WorkspaceSlackSidekickIntegration" as const;

  public readonly askSidekickSlackChannelId: WorkspaceSlackSidekickIntegrationFieldsFragment["askSidekickSlackChannelId"];
  public readonly askSidekickSlackChannelName: WorkspaceSlackSidekickIntegrationFieldsFragment["askSidekickSlackChannelName"];
  public readonly createdAt: WorkspaceSlackSidekickIntegrationFieldsFragment["createdAt"];
  public readonly integrationId: WorkspaceSlackSidekickIntegrationFieldsFragment["integrationId"];
  public readonly isReinstallRequired: WorkspaceSlackSidekickIntegrationFieldsFragment["isReinstallRequired"];
  public readonly operatingInstructions: WorkspaceSlackSidekickIntegrationFieldsFragment["operatingInstructions"];
  public readonly slackTeamId: WorkspaceSlackSidekickIntegrationFieldsFragment["slackTeamId"];
  public readonly slackTeamName: WorkspaceSlackSidekickIntegrationFieldsFragment["slackTeamName"];
  public readonly updatedAt: WorkspaceSlackSidekickIntegrationFieldsFragment["updatedAt"];
  public readonly createdBy: MachineUserActorModel | SystemActorModel | UserActorModel;
  public readonly updatedBy: MachineUserActorModel | SystemActorModel | UserActorModel;

  constructor(client: PlainGraphQLClient, data: WorkspaceSlackSidekickIntegrationFieldsFragment) {
    this._client = client;
    this._data = data;
    this.askSidekickSlackChannelId = data.askSidekickSlackChannelId;
    this.askSidekickSlackChannelName = data.askSidekickSlackChannelName;
    this.createdAt = data.createdAt;
    this.integrationId = data.integrationId;
    this.isReinstallRequired = data.isReinstallRequired;
    this.operatingInstructions = data.operatingInstructions;
    this.slackTeamId = data.slackTeamId;
    this.slackTeamName = data.slackTeamName;
    this.updatedAt = data.updatedAt;
    this.createdBy = (() => {
    switch ((data.createdBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.createdBy as any);
      case "SystemActor": return new SystemActorModel(client, data.createdBy as any);
      case "UserActor": return new UserActorModel(client, data.createdBy as any);
      default: return data.createdBy as any;
    }
  })();
    this.updatedBy = (() => {
    switch ((data.updatedBy as any).__typename) {
      case "MachineUserActor": return new MachineUserActorModel(client, data.updatedBy as any);
      case "SystemActor": return new SystemActorModel(client, data.updatedBy as any);
      case "UserActor": return new UserActorModel(client, data.updatedBy as any);
      default: return data.updatedBy as any;
    }
  })();
  }
}

export interface PlainSdkQueries {
  account(variables: AccountQueryVariables): Promise<AccountModel>;
  accountFieldSchemas(variables: AccountFieldSchemasQueryVariables): Promise<PlainConnection<AccountFieldSchemaModel>>;
  accounts(variables: AccountsQueryVariables): Promise<PlainConnection<AccountModel>>;
  activeThreadCluster(variables: ActiveThreadClusterQueryVariables): Promise<ThreadClusterModel>;
  agentSandboxToolPolicies(variables: AgentSandboxToolPoliciesQueryVariables): Promise<AgentSandboxToolPoliciesQuery["agentSandboxToolPolicies"]>;
  aiFeedback(variables: AiFeedbackQueryVariables): Promise<PlainConnection<AiFeedbackModel>>;
  aiToneRules(variables: AiToneRulesQueryVariables): Promise<PlainConnection<AiToneRuleModel>>;
  autoresponder(variables: AutoresponderQueryVariables): Promise<AutoresponderModel>;
  autoresponders(variables: AutorespondersQueryVariables): Promise<PlainConnection<AutoresponderModel>>;
  billingPlans(variables: BillingPlansQueryVariables): Promise<PlainConnection<BillingPlanModel>>;
  broadcast(variables: BroadcastQueryVariables): Promise<BroadcastModel>;
  broadcastAudience(variables: BroadcastAudienceQueryVariables): Promise<BroadcastAudienceModel>;
  broadcastAudiences(variables: BroadcastAudiencesQueryVariables): Promise<PlainConnection<BroadcastAudienceModel>>;
  broadcastRecipientUnsubscribes(variables: BroadcastRecipientUnsubscribesQueryVariables): Promise<PlainConnection<BroadcastRecipientUnsubscribeModel>>;
  broadcastSendTargetRecipients(variables: BroadcastSendTargetRecipientsQueryVariables): Promise<BroadcastSendTargetRecipientsModel>;
  broadcasts(variables: BroadcastsQueryVariables): Promise<PlainConnection<BroadcastModel>>;
  /** @deprecated Use businessHoursSchedules instead. */
  businessHours(): Promise<BusinessHoursModel>;
  businessHoursOverride(variables: BusinessHoursOverrideQueryVariables): Promise<BusinessHoursOverrideModel>;
  businessHoursOverrides(variables: BusinessHoursOverridesQueryVariables): Promise<PlainConnection<BusinessHoursOverrideModel>>;
  businessHoursSchedule(variables: BusinessHoursScheduleQueryVariables): Promise<BusinessHoursScheduleModel>;
  businessHoursSchedules(variables: BusinessHoursSchedulesQueryVariables): Promise<PlainConnection<BusinessHoursScheduleModel>>;
  /** @deprecated Use businessHoursSchedules instead. */
  businessHoursSlots(): Promise<BusinessHoursSlotModel[]>;
  chatApp(variables: ChatAppQueryVariables): Promise<ChatAppModel>;
  chatAppSecret(variables: ChatAppSecretQueryVariables): Promise<ChatAppHiddenSecretModel>;
  chatApps(variables: ChatAppsQueryVariables): Promise<PlainConnection<ChatAppModel>>;
  /** @deprecated Use accounts instead */
  companies(variables: CompaniesQueryVariables): Promise<PlainConnection<CompanyModel>>;
  /** @deprecated Use account instead */
  company(variables: CompanyQueryVariables): Promise<CompanyModel>;
  connectedDiscordChannels(variables: ConnectedDiscordChannelsQueryVariables): Promise<PlainConnection<ConnectedDiscordChannelModel>>;
  connectedMSTeamsChannels(variables: ConnectedMsTeamsChannelsQueryVariables): Promise<PlainConnection<ConnectedMSTeamsChannelModel>>;
  connectedSlackChannel(variables: ConnectedSlackChannelQueryVariables): Promise<ConnectedSlackChannelModel>;
  connectedSlackChannelIngestionSettings(variables: ConnectedSlackChannelIngestionSettingsQueryVariables): Promise<NonNullable<ConnectedSlackChannelIngestionSettingsQuery["connectedSlackChannelIngestionSettings"]>>;
  connectedSlackChannels(variables: ConnectedSlackChannelsQueryVariables): Promise<PlainConnection<ConnectedSlackChannelModel>>;
  creditSpend(variables: CreditSpendQueryVariables): Promise<PlainConnection<CreditSpendItemModel>>;
  cursorRepositories(variables: CursorRepositoriesQueryVariables): Promise<CursorRepositoriesQuery["cursorRepositories"]>;
  customRole(variables: CustomRoleQueryVariables): Promise<CustomRoleModel>;
  customRoles(variables: CustomRolesQueryVariables): Promise<PlainConnection<CustomRoleModel>>;
  customer(variables: CustomerQueryVariables): Promise<CustomerModel>;
  customerByEmail(variables: CustomerByEmailQueryVariables): Promise<CustomerModel>;
  customerByExternalId(variables: CustomerByExternalIdQueryVariables): Promise<CustomerModel>;
  customerCardConfig(variables: CustomerCardConfigQueryVariables): Promise<CustomerCardConfigModel>;
  customerCardConfigs(): Promise<CustomerCardConfigModel[]>;
  customerCardInstances(variables: CustomerCardInstancesQueryVariables): Promise<CustomerCardInstancesQuery["customerCardInstances"]>;
  customerGroup(variables: CustomerGroupQueryVariables): Promise<CustomerGroupModel>;
  customerGroups(variables: CustomerGroupsQueryVariables): Promise<PlainConnection<CustomerGroupModel>>;
  customerSurvey(variables: CustomerSurveyQueryVariables): Promise<CustomerSurveyModel>;
  customerSurveys(variables: CustomerSurveysQueryVariables): Promise<PlainConnection<CustomerSurveyModel>>;
  customers(variables: CustomersQueryVariables): Promise<PlainConnection<CustomerModel>>;
  dashboard(variables: DashboardQueryVariables): Promise<DashboardModel>;
  dashboards(variables: DashboardsQueryVariables): Promise<PlainConnection<DashboardModel>>;
  deletedThreads(variables: DeletedThreadsQueryVariables): Promise<PlainConnection<DeletedThreadModel>>;
  discussion(variables: DiscussionQueryVariables): Promise<ThreadDiscussionModel>;
  discussions(variables: DiscussionsQueryVariables): Promise<PlainConnection<ThreadDiscussionModel>>;
  emailSuppression(variables: EmailSuppressionQueryVariables): Promise<EmailSuppressionModel>;
  enabledAiToneRulesText(): Promise<NonNullable<EnabledAiToneRulesTextQuery["enabledAiToneRulesText"]>>;
  escalationPath(variables: EscalationPathQueryVariables): Promise<EscalationPathModel>;
  escalationPaths(variables: EscalationPathsQueryVariables): Promise<PlainConnection<EscalationPathModel>>;
  generatedReplies(variables: GeneratedRepliesQueryVariables): Promise<GeneratedReplyModel[]>;
  generatedReplyState(variables: GeneratedReplyStateQueryVariables): Promise<NonNullable<GeneratedReplyStateQuery["generatedReplyState"]>>;
  getMSTeamsMembersForChannel(variables: GetMsTeamsMembersForChannelQueryVariables): Promise<MSTeamsChannelMembersModel>;
  githubUserAuthIntegration(): Promise<GithubUserAuthIntegrationModel>;
  /** @deprecated Use `threadHeatmapMetric` instead — it supports filtering and group-by. */
  heatmapMetric(variables: HeatmapMetricQueryVariables): Promise<HeatmapMetricModel>;
  helpCenter(variables: HelpCenterQueryVariables): Promise<HelpCenterModel>;
  helpCenterAiConversation(variables: HelpCenterAiConversationQueryVariables): Promise<HelpCenterAiConversationModel>;
  helpCenterAiConversations(variables: HelpCenterAiConversationsQueryVariables): Promise<PlainConnection<HelpCenterAiConversationModel>>;
  helpCenterArticle(variables: HelpCenterArticleQueryVariables): Promise<HelpCenterArticleModel>;
  helpCenterArticleBySlug(variables: HelpCenterArticleBySlugQueryVariables): Promise<HelpCenterArticleModel>;
  helpCenterArticleGroup(variables: HelpCenterArticleGroupQueryVariables): Promise<HelpCenterArticleGroupModel>;
  helpCenterArticleGroupBySlug(variables: HelpCenterArticleGroupBySlugQueryVariables): Promise<HelpCenterArticleGroupModel>;
  helpCenterIndex(variables: HelpCenterIndexQueryVariables): Promise<HelpCenterIndexModel>;
  helpCenters(variables: HelpCentersQueryVariables): Promise<PlainConnection<HelpCenterModel>>;
  importJobDefinition(variables: ImportJobDefinitionQueryVariables): Promise<ImportJobDefinitionModel>;
  importJobs(variables: ImportJobsQueryVariables): Promise<PlainConnection<ImportJobModel>>;
  importerAccountLists(variables: ImporterAccountListsQueryVariables): Promise<ImporterAccountListsQuery["importerAccountLists"]>;
  /** @deprecated Use importerAccountLists instead */
  importerTenantLists(variables: ImporterTenantListsQueryVariables): Promise<ImporterTenantListsQuery["importerTenantLists"]>;
  indexedDocuments(variables: IndexedDocumentsQueryVariables): Promise<PlainConnection<IndexedDocumentModel>>;
  interpolationVariables(): Promise<InterpolationVariablesQuery["interpolationVariables"]>;
  issueTrackerFields(variables: IssueTrackerFieldsQueryVariables): Promise<IssueTrackerFieldModel[]>;
  knowledgeGap(variables: KnowledgeGapQueryVariables): Promise<KnowledgeGapModel>;
  knowledgeGaps(variables: KnowledgeGapsQueryVariables): Promise<PlainConnection<KnowledgeGapModel>>;
  knowledgeSource(variables: KnowledgeSourceQueryVariables): Promise<NonNullable<KnowledgeSourceQuery["knowledgeSource"]>>;
  knowledgeSourceCitationsByThread(variables: KnowledgeSourceCitationsByThreadQueryVariables): Promise<KnowledgeSourceCitationModel[]>;
  knowledgeSources(variables: KnowledgeSourcesQueryVariables): Promise<KnowledgeSourcesQuery["knowledgeSources"]>;
  labelType(variables: LabelTypeQueryVariables): Promise<LabelTypeModel>;
  labelTypeByExternalId(variables: LabelTypeByExternalIdQueryVariables): Promise<LabelTypeModel>;
  labelTypes(variables: LabelTypesQueryVariables): Promise<PlainConnection<LabelTypeModel>>;
  linearAppIntegration(): Promise<WorkspaceLinearIntegrationModel>;
  machineUser(variables: MachineUserQueryVariables): Promise<MachineUserModel>;
  machineUsers(variables: MachineUsersQueryVariables): Promise<PlainConnection<MachineUserModel>>;
  myBillingRota(): Promise<NonNullable<MyBillingRotaQuery["myBillingRota"]>>;
  myBillingSubscription(): Promise<BillingSubscriptionModel>;
  myEmailSignature(): Promise<EmailSignatureModel>;
  myFavoritePages(variables: MyFavoritePagesQueryVariables): Promise<PlainConnection<FavoritePageModel>>;
  myInternalNotifications(variables: MyInternalNotificationsQueryVariables): Promise<PlainConnection<InternalNotificationModel>>;
  myJiraIntegrationToken(): Promise<JiraIntegrationTokenModel>;
  myLinearInstallationInfo(variables: MyLinearInstallationInfoQueryVariables): Promise<MyLinearInstallationInfoQuery["myLinearInstallationInfo"]>;
  myLinearIntegration(): Promise<UserLinearIntegrationModel>;
  myLinearIntegrationToken(): Promise<NonNullable<MyLinearIntegrationTokenQuery["myLinearIntegrationToken"]>>;
  myMSTeamsInstallationInfo(variables: MyMsTeamsInstallationInfoQueryVariables): Promise<MyMsTeamsInstallationInfoQuery["myMSTeamsInstallationInfo"]>;
  myMSTeamsIntegration(): Promise<UserMSTeamsIntegrationModel>;
  myMachineUser(): Promise<MachineUserModel>;
  myPermissions(): Promise<MyPermissionsQuery["myPermissions"]>;
  mySlackInstallationInfo(variables: MySlackInstallationInfoQueryVariables): Promise<MySlackInstallationInfoQuery["mySlackInstallationInfo"]>;
  mySlackIntegration(): Promise<UserSlackIntegrationModel>;
  myUser(): Promise<UserModel>;
  myUserAccount(): Promise<NonNullable<MyUserAccountQuery["myUserAccount"]>>;
  myWorkspace(): Promise<WorkspaceModel>;
  myWorkspaceInvites(variables: MyWorkspaceInvitesQueryVariables): Promise<PlainConnection<WorkspaceInviteModel>>;
  myWorkspaces(variables: MyWorkspacesQueryVariables): Promise<PlainConnection<WorkspaceModel>>;
  oauthApp(variables: OauthAppQueryVariables): Promise<OAuthAppModel>;
  oauthApps(variables: OauthAppsQueryVariables): Promise<PlainConnection<OAuthAppModel>>;
  permissions(): Promise<PermissionsQuery["permissions"]>;
  publicEventRequestBody(variables: PublicEventRequestBodyQueryVariables): Promise<NonNullable<PublicEventRequestBodyQuery["publicEventRequestBody"]>>;
  relatedThreads(variables: RelatedThreadsQueryVariables): Promise<ThreadWithDistanceModel[]>;
  roles(variables: RolesQueryVariables): Promise<PlainConnection<RoleModel>>;
  savedThreadsView(variables: SavedThreadsViewQueryVariables): Promise<SavedThreadsViewModel>;
  savedThreadsViews(variables: SavedThreadsViewsQueryVariables): Promise<PlainConnection<SavedThreadsViewModel>>;
  searchAccounts(variables: SearchAccountsQueryVariables): Promise<SearchAccountsQuery["searchAccounts"]>;
  searchBroadcasts(variables: SearchBroadcastsQueryVariables): Promise<PlainConnection<BroadcastModel>>;
  /** @deprecated Use searchAccounts instead */
  searchCompanies(variables: SearchCompaniesQueryVariables): Promise<SearchCompaniesQuery["searchCompanies"]>;
  searchCustomers(variables: SearchCustomersQueryVariables): Promise<PlainConnection<CustomerModel>>;
  searchKnowledgeSources(variables: SearchKnowledgeSourcesQueryVariables): Promise<SearchKnowledgeSourcesQuery["searchKnowledgeSources"]>;
  searchPlainHelpCenter(variables: SearchPlainHelpCenterQueryVariables): Promise<SearchPlainHelpCenterQuery["searchPlainHelpCenter"]>;
  searchSlackUsers(variables: SearchSlackUsersQueryVariables): Promise<PlainConnection<SlackUserModel>>;
  /** @deprecated Use searchAccounts instead */
  searchTenants(variables: SearchTenantsQueryVariables): Promise<SearchTenantsQuery["searchTenants"]>;
  searchThreadLinkCandidates(variables: SearchThreadLinkCandidatesQueryVariables): Promise<PlainConnection<ThreadLinkCandidateModel>>;
  searchThreadSlackUsers(variables: SearchThreadSlackUsersQueryVariables): Promise<PlainConnection<SlackUserModel>>;
  searchThreads(variables: SearchThreadsQueryVariables): Promise<SearchThreadsQuery["searchThreads"]>;
  serviceAuthorization(variables: ServiceAuthorizationQueryVariables): Promise<ServiceAuthorizationModel>;
  serviceAuthorizations(variables: ServiceAuthorizationsQueryVariables): Promise<PlainConnection<ServiceAuthorizationModel>>;
  serviceLevelAgreementPolicies(variables: ServiceLevelAgreementPoliciesQueryVariables): Promise<PlainConnection<ServiceLevelAgreementPolicyModel>>;
  serviceLevelAgreementPolicy(variables: ServiceLevelAgreementPolicyQueryVariables): Promise<ServiceLevelAgreementPolicyModel>;
  setting(variables: SettingQueryVariables): Promise<NonNullable<SettingQuery["setting"]>>;
  sidekickAvailableTools(): Promise<SidekickAvailableToolModel[]>;
  sidekickCreditBalance(): Promise<SidekickCreditBalanceModel>;
  sidekickCreditUsageByDay(variables: SidekickCreditUsageByDayQueryVariables): Promise<SidekickCreditUsageByDayQuery["sidekickCreditUsageByDay"]>;
  sidekickCustomSkill(variables: SidekickCustomSkillQueryVariables): Promise<SidekickCustomSkillModel>;
  sidekickGithubAccessibleRepos(variables: SidekickGithubAccessibleReposQueryVariables): Promise<SidekickGithubAccessibleReposQuery["sidekickGithubAccessibleRepos"]>;
  sidekickGithubServiceConfig(variables: SidekickGithubServiceConfigQueryVariables): Promise<SidekickGithubServiceConfigModel>;
  sidekickMcpServer(variables: SidekickMcpServerQueryVariables): Promise<SidekickMcpServerModel>;
  sidekickMcpServers(): Promise<SidekickMcpServerModel[]>;
  sidekickPosthogServiceConfig(variables: SidekickPosthogServiceConfigQueryVariables): Promise<NonNullable<SidekickPosthogServiceConfigQuery["sidekickPosthogServiceConfig"]>>;
  sidekickServiceConfig(variables: SidekickServiceConfigQueryVariables): Promise<NonNullable<SidekickServiceConfigQuery["sidekickServiceConfig"]>>;
  sidekickSettings(): Promise<SidekickSettingsQuery["sidekickSettings"]>;
  sidekickSkills(): Promise<SidekickSkillsQuery["sidekickSkills"]>;
  sidekickToolArgOptions(variables: SidekickToolArgOptionsQueryVariables): Promise<SidekickToolArgOptionsPageModel>;
  /** @deprecated Use `threadSingleValueMetric` instead — it supports filtering and group-by. */
  singleValueMetric(variables: SingleValueMetricQueryVariables): Promise<NonNullable<SingleValueMetricQuery["singleValueMetric"]>>;
  slackAutoJoinRules(variables: SlackAutoJoinRulesQueryVariables): Promise<SlackAutoJoinRuleModel[]>;
  slackUser(variables: SlackUserQueryVariables): Promise<SlackUserModel>;
  slackUserGroups(variables: SlackUserGroupsQueryVariables): Promise<SlackUserGroupListModel>;
  snippet(variables: SnippetQueryVariables): Promise<SnippetModel>;
  snippets(variables: SnippetsQueryVariables): Promise<PlainConnection<SnippetModel>>;
  subscriptionEventTypes(): Promise<SubscriptionEventTypesQuery["subscriptionEventTypes"]>;
  suggestedLabelTypes(): Promise<SuggestedLabelTypeModel[]>;
  suggestedSlackTeammates(variables: SuggestedSlackTeammatesQueryVariables): Promise<SuggestedSlackTeammatesQuery["suggestedSlackTeammates"]>;
  task(variables: TaskQueryVariables): Promise<TaskModel>;
  taskByRef(variables: TaskByRefQueryVariables): Promise<TaskModel>;
  tasks(variables: TasksQueryVariables): Promise<PlainConnection<TaskModel>>;
  teamSettings(variables: TeamSettingsQueryVariables): Promise<TeamSettingsModel>;
  /** @deprecated Use account instead */
  tenant(variables: TenantQueryVariables): Promise<TenantModel>;
  /** @deprecated Use accountFieldSchemas instead */
  tenantFieldSchemas(variables: TenantFieldSchemasQueryVariables): Promise<PlainConnection<TenantFieldSchemaModel>>;
  /** @deprecated Use accounts instead */
  tenants(variables: TenantsQueryVariables): Promise<PlainConnection<TenantModel>>;
  testChannel(variables: TestChannelQueryVariables): Promise<ConnectedSlackChannelModel>;
  testThreads(): Promise<ThreadModel[]>;
  thread(variables: ThreadQueryVariables): Promise<ThreadModel>;
  threadByExternalId(variables: ThreadByExternalIdQueryVariables): Promise<ThreadModel>;
  threadByMSTeamsMessage(variables: ThreadByMsTeamsMessageQueryVariables): Promise<ThreadModel>;
  threadByRef(variables: ThreadByRefQueryVariables): Promise<ThreadModel>;
  threadBySlackMessage(variables: ThreadBySlackMessageQueryVariables): Promise<ThreadModel>;
  threadBySlackPermalink(variables: ThreadBySlackPermalinkQueryVariables): Promise<ThreadModel>;
  threadCluster(variables: ThreadClusterQueryVariables): Promise<ThreadClusterModel>;
  threadClusters(variables: ThreadClustersQueryVariables): Promise<ThreadClusterModel[]>;
  threadClustersPaginated(variables: ThreadClustersPaginatedQueryVariables): Promise<PlainConnection<ThreadClusterModel>>;
  threadDiscussion(variables: ThreadDiscussionQueryVariables): Promise<ThreadDiscussionModel>;
  threadFieldSchema(variables: ThreadFieldSchemaQueryVariables): Promise<ThreadFieldSchemaModel>;
  threadFieldSchemas(variables: ThreadFieldSchemasQueryVariables): Promise<PlainConnection<ThreadFieldSchemaModel>>;
  threadHeatmapMetric(variables: ThreadHeatmapMetricQueryVariables): Promise<ThreadHeatmapMetricModel>;
  threadLinkGroups(variables: ThreadLinkGroupsQueryVariables): Promise<PlainConnection<ThreadLinkGroupModel>>;
  threadMetricCapabilities(): Promise<ThreadMetricCapabilityModel[]>;
  threadSingleValueMetric(variables: ThreadSingleValueMetricQueryVariables): Promise<ThreadSingleValueMetricModel>;
  threadSlackUser(variables: ThreadSlackUserQueryVariables): Promise<SlackUserModel>;
  threadTimeSeriesMetric(variables: ThreadTimeSeriesMetricQueryVariables): Promise<ThreadTimeSeriesMetricModel>;
  threadTimelineEntry(variables: ThreadTimelineEntryQueryVariables): Promise<TimelineEntryModel>;
  threads(variables: ThreadsQueryVariables): Promise<PlainConnection<ThreadModel>>;
  threadsByExternalId(variables: ThreadsByExternalIdQueryVariables): Promise<PlainConnection<ThreadModel>>;
  tier(variables: TierQueryVariables): Promise<TierModel>;
  tiers(variables: TiersQueryVariables): Promise<PlainConnection<TierModel>>;
  /** @deprecated Use `threadTimeSeriesMetric` instead — it supports filtering and group-by. */
  timeSeriesMetric(variables: TimeSeriesMetricQueryVariables): Promise<TimeSeriesMetricModel>;
  timelineEntries(variables: TimelineEntriesQueryVariables): Promise<PlainConnection<TimelineEntryModel>>;
  timelineEntry(variables: TimelineEntryQueryVariables): Promise<TimelineEntryModel>;
  user(variables: UserQueryVariables): Promise<UserModel>;
  userAuthDiscordChannelInstallationInfo(variables: UserAuthDiscordChannelInstallationInfoQueryVariables): Promise<UserAuthDiscordChannelInstallationInfoQuery["userAuthDiscordChannelInstallationInfo"]>;
  userAuthDiscordChannelIntegration(variables: UserAuthDiscordChannelIntegrationQueryVariables): Promise<UserAuthDiscordChannelIntegrationModel>;
  userAuthDiscordChannelIntegrations(variables: UserAuthDiscordChannelIntegrationsQueryVariables): Promise<PlainConnection<UserAuthDiscordChannelIntegrationModel>>;
  userAuthSlackInstallationInfo(variables: UserAuthSlackInstallationInfoQueryVariables): Promise<UserAuthSlackInstallationInfoQuery["userAuthSlackInstallationInfo"]>;
  userAuthSlackIntegration(variables: UserAuthSlackIntegrationQueryVariables): Promise<UserAuthSlackIntegrationModel>;
  userAuthSlackIntegrationByThreadId(variables: UserAuthSlackIntegrationByThreadIdQueryVariables): Promise<UserAuthSlackIntegrationModel>;
  userByEmail(variables: UserByEmailQueryVariables): Promise<UserModel>;
  userSlackChannelMemberships(variables: UserSlackChannelMembershipsQueryVariables): Promise<UserSlackChannelMembershipsQuery["userSlackChannelMemberships"]>;
  users(variables: UsersQueryVariables): Promise<PlainConnection<UserModel>>;
  webhookDeliveryAttempts(variables: WebhookDeliveryAttemptsQueryVariables): Promise<PlainConnection<WebhookDeliveryAttemptModel>>;
  webhookTarget(variables: WebhookTargetQueryVariables): Promise<WebhookTargetModel>;
  webhookTargets(variables: WebhookTargetsQueryVariables): Promise<PlainConnection<WebhookTargetModel>>;
  webhookVersions(variables: WebhookVersionsQueryVariables): Promise<WebhookVersionsQuery["webhookVersions"]>;
  workOSConfiguration(): Promise<NonNullable<WorkOsConfigurationQuery["workOSConfiguration"]>>;
  workflow(variables: WorkflowQueryVariables): Promise<WorkflowModel>;
  workflowBuilderGuide(): Promise<WorkflowBuilderGuideQuery["workflowBuilderGuide"]>;
  workflowCapabilities(variables: WorkflowCapabilitiesQueryVariables): Promise<WorkflowCapabilitiesQuery["workflowCapabilities"]>;
  workflowExecution(variables: WorkflowExecutionQueryVariables): Promise<WorkflowExecutionModel>;
  workflowExecutions(variables: WorkflowExecutionsQueryVariables): Promise<PlainConnection<WorkflowExecutionModel>>;
  workflowExecutionsByEntity(variables: WorkflowExecutionsByEntityQueryVariables): Promise<PlainConnection<WorkflowExecutionModel>>;
  workflowExecutionsForWorkspace(variables: WorkflowExecutionsForWorkspaceQueryVariables): Promise<PlainConnection<WorkflowExecutionModel>>;
  workflowShareLink(variables: WorkflowShareLinkQueryVariables): Promise<WorkflowShareLinkModel>;
  workflowTemplate(variables: WorkflowTemplateQueryVariables): Promise<WorkflowTemplateModel>;
  workflowTemplateGallery(): Promise<WorkflowTemplateGalleryItemModel[]>;
  workflows(variables: WorkflowsQueryVariables): Promise<PlainConnection<WorkflowModel>>;
  workspace(variables: WorkspaceQueryVariables): Promise<WorkspaceModel>;
  workspaceChatSettings(): Promise<WorkspaceChatSettingsQuery["workspaceChatSettings"]>;
  workspaceCursorIntegration(): Promise<WorkspaceCursorIntegrationModel>;
  workspaceDiscordChannelInstallationInfo(variables: WorkspaceDiscordChannelInstallationInfoQueryVariables): Promise<WorkspaceDiscordChannelInstallationInfoQuery["workspaceDiscordChannelInstallationInfo"]>;
  workspaceDiscordChannelIntegration(variables: WorkspaceDiscordChannelIntegrationQueryVariables): Promise<WorkspaceDiscordChannelIntegrationModel>;
  workspaceDiscordChannelIntegrations(variables: WorkspaceDiscordChannelIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceDiscordChannelIntegrationModel>>;
  workspaceDiscordIntegration(variables: WorkspaceDiscordIntegrationQueryVariables): Promise<WorkspaceDiscordIntegrationModel>;
  workspaceDiscordIntegrations(variables: WorkspaceDiscordIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceDiscordIntegrationModel>>;
  workspaceEmailSettings(): Promise<WorkspaceEmailSettingsModel>;
  workspaceHmac(): Promise<WorkspaceHmacModel>;
  workspaceInvites(variables: WorkspaceInvitesQueryVariables): Promise<PlainConnection<WorkspaceInviteModel>>;
  workspaceLinearInstallationInfo(variables: WorkspaceLinearInstallationInfoQueryVariables): Promise<WorkspaceLinearInstallationInfoQuery["workspaceLinearInstallationInfo"]>;
  workspaceMSTeamsInstallationInfo(variables: WorkspaceMsTeamsInstallationInfoQueryVariables): Promise<WorkspaceMsTeamsInstallationInfoQuery["workspaceMSTeamsInstallationInfo"]>;
  workspaceMSTeamsIntegration(): Promise<WorkspaceMSTeamsIntegrationModel>;
  workspaceSetup(): Promise<WorkspaceSetupModel>;
  workspaceSlackChannelInstallationInfo(variables: WorkspaceSlackChannelInstallationInfoQueryVariables): Promise<WorkspaceSlackChannelInstallationInfoQuery["workspaceSlackChannelInstallationInfo"]>;
  workspaceSlackChannelIntegration(variables: WorkspaceSlackChannelIntegrationQueryVariables): Promise<WorkspaceSlackChannelIntegrationModel>;
  workspaceSlackChannelIntegrations(variables: WorkspaceSlackChannelIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceSlackChannelIntegrationModel>>;
  workspaceSlackInstallationInfo(variables: WorkspaceSlackInstallationInfoQueryVariables): Promise<WorkspaceSlackInstallationInfoQuery["workspaceSlackInstallationInfo"]>;
  workspaceSlackIntegration(variables: WorkspaceSlackIntegrationQueryVariables): Promise<WorkspaceSlackIntegrationModel>;
  workspaceSlackIntegrations(variables: WorkspaceSlackIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceSlackIntegrationModel>>;
  workspaceSlackSidekickInstallationInfo(variables: WorkspaceSlackSidekickInstallationInfoQueryVariables): Promise<WorkspaceSlackSidekickInstallationInfoQuery["workspaceSlackSidekickInstallationInfo"]>;
  workspaceSlackSidekickIntegration(): Promise<WorkspaceSlackSidekickIntegrationModel>;
}

export interface PlainSdkMutations {
  acceptSuggestedLabelTypes(variables: AcceptSuggestedLabelTypesMutationVariables): Promise<AcceptSuggestedLabelTypesMutation["acceptSuggestedLabelTypes"]>;
  acceptWorkspaceInvite(variables: AcceptWorkspaceInviteMutationVariables): Promise<AcceptWorkspaceInviteMutation["acceptWorkspaceInvite"]>;
  addAdditionalAssignees(variables: AddAdditionalAssigneesMutationVariables): Promise<AddAdditionalAssigneesMutation["addAdditionalAssignees"]>;
  addCustomerToAccounts(variables: AddCustomerToAccountsMutationVariables): Promise<AddCustomerToAccountsMutation["addCustomerToAccounts"]>;
  addCustomerToCustomerGroups(variables: AddCustomerToCustomerGroupsMutationVariables): Promise<AddCustomerToCustomerGroupsMutation["addCustomerToCustomerGroups"]>;
  /** @deprecated Use addCustomerToAccounts instead */
  addCustomerToTenants(variables: AddCustomerToTenantsMutationVariables): Promise<AddCustomerToTenantsMutation["addCustomerToTenants"]>;
  addGeneratedReply(variables: AddGeneratedReplyMutationVariables): Promise<AddGeneratedReplyMutation["addGeneratedReply"]>;
  addLabels(variables: AddLabelsMutationVariables): Promise<AddLabelsMutation["addLabels"]>;
  addLabelsToUser(variables: AddLabelsToUserMutationVariables): Promise<AddLabelsToUserMutation["addLabelsToUser"]>;
  addMembersToTier(variables: AddMembersToTierMutationVariables): Promise<AddMembersToTierMutation["addMembersToTier"]>;
  addUserToActiveBillingRota(variables: AddUserToActiveBillingRotaMutationVariables): Promise<AddUserToActiveBillingRotaMutation["addUserToActiveBillingRota"]>;
  addWorkspaceAlternateSupportEmailAddress(variables: AddWorkspaceAlternateSupportEmailAddressMutationVariables): Promise<AddWorkspaceAlternateSupportEmailAddressMutation["addWorkspaceAlternateSupportEmailAddress"]>;
  answerSidekickQuestion(variables: AnswerSidekickQuestionMutationVariables): Promise<AnswerSidekickQuestionMutation["answerSidekickQuestion"]>;
  archiveLabelType(variables: ArchiveLabelTypeMutationVariables): Promise<ArchiveLabelTypeMutation["archiveLabelType"]>;
  archiveServiceLevelAgreementPolicy(variables: ArchiveServiceLevelAgreementPolicyMutationVariables): Promise<ArchiveServiceLevelAgreementPolicyMutation["archiveServiceLevelAgreementPolicy"]>;
  assignRolesToUser(variables: AssignRolesToUserMutationVariables): Promise<AssignRolesToUserMutation["assignRolesToUser"]>;
  assignThread(variables: AssignThreadMutationVariables): Promise<AssignThreadMutation["assignThread"]>;
  bulkCreateThreadLinks(variables: BulkCreateThreadLinksMutationVariables): Promise<BulkCreateThreadLinksMutation["bulkCreateThreadLinks"]>;
  bulkDeleteThreadLinks(variables: BulkDeleteThreadLinksMutationVariables): Promise<BulkDeleteThreadLinksMutation["bulkDeleteThreadLinks"]>;
  bulkJoinSlackChannels(variables: BulkJoinSlackChannelsMutationVariables): Promise<BulkJoinSlackChannelsMutation["bulkJoinSlackChannels"]>;
  bulkUpdateConnectedSlackChannels(variables: BulkUpdateConnectedSlackChannelsMutationVariables): Promise<BulkUpdateConnectedSlackChannelsMutation["bulkUpdateConnectedSlackChannels"]>;
  bulkUpdateSlackChannelSettings(variables: BulkUpdateSlackChannelSettingsMutationVariables): Promise<BulkUpdateSlackChannelSettingsMutation["bulkUpdateSlackChannelSettings"]>;
  bulkUpsertThreadFields(variables: BulkUpsertThreadFieldsMutationVariables): Promise<BulkUpsertThreadFieldsMutation["bulkUpsertThreadFields"]>;
  bulkUpsertWorkflowSteps(variables: BulkUpsertWorkflowStepsMutationVariables): Promise<BulkUpsertWorkflowStepsMutation["bulkUpsertWorkflowSteps"]>;
  calculateRoleChangeCost(variables: CalculateRoleChangeCostMutationVariables): Promise<CalculateRoleChangeCostMutation["calculateRoleChangeCost"]>;
  cancelHyperlineSubscription(): Promise<CancelHyperlineSubscriptionMutation["cancelHyperlineSubscription"]>;
  cancelPendingWorkflowExecutions(variables: CancelPendingWorkflowExecutionsMutationVariables): Promise<CancelPendingWorkflowExecutionsMutation["cancelPendingWorkflowExecutions"]>;
  cancelWorkflowExecution(variables: CancelWorkflowExecutionMutationVariables): Promise<CancelWorkflowExecutionMutation["cancelWorkflowExecution"]>;
  changeBillingPlan(variables: ChangeBillingPlanMutationVariables): Promise<ChangeBillingPlanMutation["changeBillingPlan"]>;
  changeThreadCustomer(variables: ChangeThreadCustomerMutationVariables): Promise<ChangeThreadCustomerMutation["changeThreadCustomer"]>;
  changeThreadDiscussionStatus(variables: ChangeThreadDiscussionStatusMutationVariables): Promise<ChangeThreadDiscussionStatusMutation["changeThreadDiscussionStatus"]>;
  changeThreadPriority(variables: ChangeThreadPriorityMutationVariables): Promise<ChangeThreadPriorityMutation["changeThreadPriority"]>;
  changeUserStatus(variables: ChangeUserStatusMutationVariables): Promise<ChangeUserStatusMutation["changeUserStatus"]>;
  completeServiceAuthorization(variables: CompleteServiceAuthorizationMutationVariables): Promise<CompleteServiceAuthorizationMutation["completeServiceAuthorization"]>;
  completeSidekickMcpServerConnection(variables: CompleteSidekickMcpServerConnectionMutationVariables): Promise<CompleteSidekickMcpServerConnectionMutation["completeSidekickMcpServerConnection"]>;
  createAccount(variables: CreateAccountMutationVariables): Promise<CreateAccountMutation["createAccount"]>;
  /** @deprecated Use createAiFeedback instead */
  createAiFeatureFeedback(variables: CreateAiFeatureFeedbackMutationVariables): Promise<CreateAiFeatureFeedbackMutation["createAiFeatureFeedback"]>;
  createAiFeedback(variables: CreateAiFeedbackMutationVariables): Promise<CreateAiFeedbackMutation["createAiFeedback"]>;
  createAiToneRule(variables: CreateAiToneRuleMutationVariables): Promise<CreateAiToneRuleMutation["createAiToneRule"]>;
  createAllTestThreads(): Promise<CreateAllTestThreadsMutation["createAllTestThreads"]>;
  createApiKey(variables: CreateApiKeyMutationVariables): Promise<CreateApiKeyMutation["createApiKey"]>;
  createAttachmentDownloadUrl(variables: CreateAttachmentDownloadUrlMutationVariables): Promise<CreateAttachmentDownloadUrlMutation["createAttachmentDownloadUrl"]>;
  createAttachmentUploadUrl(variables: CreateAttachmentUploadUrlMutationVariables): Promise<CreateAttachmentUploadUrlMutation["createAttachmentUploadUrl"]>;
  createAutoresponder(variables: CreateAutoresponderMutationVariables): Promise<CreateAutoresponderMutation["createAutoresponder"]>;
  createBroadcast(variables: CreateBroadcastMutationVariables): Promise<CreateBroadcastMutation["createBroadcast"]>;
  createBroadcastAudience(variables: CreateBroadcastAudienceMutationVariables): Promise<CreateBroadcastAudienceMutation["createBroadcastAudience"]>;
  createBusinessHoursOverride(variables: CreateBusinessHoursOverrideMutationVariables): Promise<CreateBusinessHoursOverrideMutation["createBusinessHoursOverride"]>;
  createBusinessHoursSchedule(variables: CreateBusinessHoursScheduleMutationVariables): Promise<CreateBusinessHoursScheduleMutation["createBusinessHoursSchedule"]>;
  createChatApp(variables: CreateChatAppMutationVariables): Promise<CreateChatAppMutation["createChatApp"]>;
  createChatAppSecret(variables: CreateChatAppSecretMutationVariables): Promise<CreateChatAppSecretMutation["createChatAppSecret"]>;
  createCustomRole(variables: CreateCustomRoleMutationVariables): Promise<CreateCustomRoleMutation["createCustomRole"]>;
  createCustomerCardConfig(variables: CreateCustomerCardConfigMutationVariables): Promise<CreateCustomerCardConfigMutation["createCustomerCardConfig"]>;
  createCustomerEvent(variables: CreateCustomerEventMutationVariables): Promise<CreateCustomerEventMutation["createCustomerEvent"]>;
  createCustomerGroup(variables: CreateCustomerGroupMutationVariables): Promise<CreateCustomerGroupMutation["createCustomerGroup"]>;
  createCustomerSurvey(variables: CreateCustomerSurveyMutationVariables): Promise<CreateCustomerSurveyMutation["createCustomerSurvey"]>;
  createDashboard(variables: CreateDashboardMutationVariables): Promise<CreateDashboardMutation["createDashboard"]>;
  createDiscussion(variables: CreateDiscussionMutationVariables): Promise<CreateDiscussionMutation["createDiscussion"]>;
  createEmailPreviewUrl(variables: CreateEmailPreviewUrlMutationVariables): Promise<CreateEmailPreviewUrlMutation["createEmailPreviewUrl"]>;
  createEscalationPath(variables: CreateEscalationPathMutationVariables): Promise<CreateEscalationPathMutation["createEscalationPath"]>;
  createGithubUserAuthIntegration(variables: CreateGithubUserAuthIntegrationMutationVariables): Promise<CreateGithubUserAuthIntegrationMutation["createGithubUserAuthIntegration"]>;
  createHelpCenter(variables: CreateHelpCenterMutationVariables): Promise<CreateHelpCenterMutation["createHelpCenter"]>;
  createHelpCenterArticleGroup(variables: CreateHelpCenterArticleGroupMutationVariables): Promise<CreateHelpCenterArticleGroupMutation["createHelpCenterArticleGroup"]>;
  createHyperlineBillingPortalSession(): Promise<CreateHyperlineBillingPortalSessionMutation["createHyperlineBillingPortalSession"]>;
  createHyperlineCheckoutSession(variables: CreateHyperlineCheckoutSessionMutationVariables): Promise<CreateHyperlineCheckoutSessionMutation["createHyperlineCheckoutSession"]>;
  createHyperlineComponentsAuthToken(): Promise<CreateHyperlineComponentsAuthTokenMutation["createHyperlineComponentsAuthToken"]>;
  createImportSync(variables: CreateImportSyncMutationVariables): Promise<CreateImportSyncMutation["createImportSync"]>;
  createIndexedDocument(variables: CreateIndexedDocumentMutationVariables): Promise<CreateIndexedDocumentMutation["createIndexedDocument"]>;
  createIssueTrackerIssue(variables: CreateIssueTrackerIssueMutationVariables): Promise<CreateIssueTrackerIssueMutation["createIssueTrackerIssue"]>;
  createKnowledgeSource(variables: CreateKnowledgeSourceMutationVariables): Promise<CreateKnowledgeSourceMutation["createKnowledgeSource"]>;
  createLabelType(variables: CreateLabelTypeMutationVariables): Promise<CreateLabelTypeMutation["createLabelType"]>;
  createLinearAppIntegration(variables: CreateLinearAppIntegrationMutationVariables): Promise<CreateLinearAppIntegrationMutation["createLinearAppIntegration"]>;
  createMachineUser(variables: CreateMachineUserMutationVariables): Promise<CreateMachineUserMutation["createMachineUser"]>;
  createMcpFeedback(variables: CreateMcpFeedbackMutationVariables): Promise<CreateMcpFeedbackMutation["createMcpFeedback"]>;
  createMyFavoritePage(variables: CreateMyFavoritePageMutationVariables): Promise<CreateMyFavoritePageMutation["createMyFavoritePage"]>;
  createMyLinearIntegration(variables: CreateMyLinearIntegrationMutationVariables): Promise<CreateMyLinearIntegrationMutation["createMyLinearIntegration"]>;
  createMyMSTeamsIntegration(variables: CreateMyMsTeamsIntegrationMutationVariables): Promise<CreateMyMsTeamsIntegrationMutation["createMyMSTeamsIntegration"]>;
  createMySlackIntegration(variables: CreateMySlackIntegrationMutationVariables): Promise<CreateMySlackIntegrationMutation["createMySlackIntegration"]>;
  createNote(variables: CreateNoteMutationVariables): Promise<CreateNoteMutation["createNote"]>;
  createOAuthApp(variables: CreateOAuthAppMutationVariables): Promise<CreateOAuthAppMutation["createOAuthApp"]>;
  createSavedThreadsView(variables: CreateSavedThreadsViewMutationVariables): Promise<CreateSavedThreadsViewMutation["createSavedThreadsView"]>;
  createServiceLevelAgreement(variables: CreateServiceLevelAgreementMutationVariables): Promise<CreateServiceLevelAgreementMutation["createServiceLevelAgreement"]>;
  createServiceLevelAgreementPolicy(variables: CreateServiceLevelAgreementPolicyMutationVariables): Promise<CreateServiceLevelAgreementPolicyMutation["createServiceLevelAgreementPolicy"]>;
  createSidekickCustomSkill(variables: CreateSidekickCustomSkillMutationVariables): Promise<CreateSidekickCustomSkillMutation["createSidekickCustomSkill"]>;
  createSidekickMcpServer(variables: CreateSidekickMcpServerMutationVariables): Promise<CreateSidekickMcpServerMutation["createSidekickMcpServer"]>;
  createSnippet(variables: CreateSnippetMutationVariables): Promise<CreateSnippetMutation["createSnippet"]>;
  createTask(variables: CreateTaskMutationVariables): Promise<CreateTaskMutation["createTask"]>;
  /** @deprecated Use createAccount instead */
  createTenant(variables: CreateTenantMutationVariables): Promise<CreateTenantMutation["createTenant"]>;
  createTestThread(variables?: CreateTestThreadMutationVariables): Promise<CreateTestThreadMutation["createTestThread"]>;
  createThread(variables: CreateThreadMutationVariables): Promise<CreateThreadMutation["createThread"]>;
  createThreadChannelAssociation(variables: CreateThreadChannelAssociationMutationVariables): Promise<CreateThreadChannelAssociationMutation["createThreadChannelAssociation"]>;
  createThreadDiscussion(variables: CreateThreadDiscussionMutationVariables): Promise<CreateThreadDiscussionMutation["createThreadDiscussion"]>;
  createThreadEvent(variables: CreateThreadEventMutationVariables): Promise<CreateThreadEventMutation["createThreadEvent"]>;
  createThreadFieldSchema(variables: CreateThreadFieldSchemaMutationVariables): Promise<CreateThreadFieldSchemaMutation["createThreadFieldSchema"]>;
  createThreadFromMSTeamsMessage(variables: CreateThreadFromMsTeamsMessageMutationVariables): Promise<CreateThreadFromMsTeamsMessageMutation["createThreadFromMSTeamsMessage"]>;
  createThreadFromSlackMessage(variables: CreateThreadFromSlackMessageMutationVariables): Promise<CreateThreadFromSlackMessageMutation["createThreadFromSlackMessage"]>;
  createThreadLink(variables: CreateThreadLinkMutationVariables): Promise<CreateThreadLinkMutation["createThreadLink"]>;
  createTier(variables: CreateTierMutationVariables): Promise<CreateTierMutation["createTier"]>;
  createUserAccount(variables: CreateUserAccountMutationVariables): Promise<CreateUserAccountMutation["createUserAccount"]>;
  createUserAuthDiscordChannelIntegration(variables: CreateUserAuthDiscordChannelIntegrationMutationVariables): Promise<CreateUserAuthDiscordChannelIntegrationMutation["createUserAuthDiscordChannelIntegration"]>;
  createUserAuthSlackIntegration(variables: CreateUserAuthSlackIntegrationMutationVariables): Promise<CreateUserAuthSlackIntegrationMutation["createUserAuthSlackIntegration"]>;
  createWebhookTarget(variables: CreateWebhookTargetMutationVariables): Promise<CreateWebhookTargetMutation["createWebhookTarget"]>;
  createWorkflow(variables: CreateWorkflowMutationVariables): Promise<CreateWorkflowMutation["createWorkflow"]>;
  createWorkflowShareLink(variables: CreateWorkflowShareLinkMutationVariables): Promise<CreateWorkflowShareLinkMutation["createWorkflowShareLink"]>;
  createWorkflowStep(variables: CreateWorkflowStepMutationVariables): Promise<CreateWorkflowStepMutation["createWorkflowStep"]>;
  createWorkspace(variables: CreateWorkspaceMutationVariables): Promise<CreateWorkspaceMutation["createWorkspace"]>;
  createWorkspaceCursorIntegration(variables: CreateWorkspaceCursorIntegrationMutationVariables): Promise<CreateWorkspaceCursorIntegrationMutation["createWorkspaceCursorIntegration"]>;
  createWorkspaceDiscordChannelIntegration(variables: CreateWorkspaceDiscordChannelIntegrationMutationVariables): Promise<CreateWorkspaceDiscordChannelIntegrationMutation["createWorkspaceDiscordChannelIntegration"]>;
  createWorkspaceDiscordIntegration(variables: CreateWorkspaceDiscordIntegrationMutationVariables): Promise<CreateWorkspaceDiscordIntegrationMutation["createWorkspaceDiscordIntegration"]>;
  createWorkspaceEmailDomainSettings(variables: CreateWorkspaceEmailDomainSettingsMutationVariables): Promise<CreateWorkspaceEmailDomainSettingsMutation["createWorkspaceEmailDomainSettings"]>;
  createWorkspaceFileDownloadUrl(variables: CreateWorkspaceFileDownloadUrlMutationVariables): Promise<CreateWorkspaceFileDownloadUrlMutation["createWorkspaceFileDownloadUrl"]>;
  createWorkspaceFileUploadUrl(variables: CreateWorkspaceFileUploadUrlMutationVariables): Promise<CreateWorkspaceFileUploadUrlMutation["createWorkspaceFileUploadUrl"]>;
  createWorkspaceMSTeamsIntegration(variables: CreateWorkspaceMsTeamsIntegrationMutationVariables): Promise<CreateWorkspaceMsTeamsIntegrationMutation["createWorkspaceMSTeamsIntegration"]>;
  createWorkspaceSlackChannelIntegration(variables: CreateWorkspaceSlackChannelIntegrationMutationVariables): Promise<CreateWorkspaceSlackChannelIntegrationMutation["createWorkspaceSlackChannelIntegration"]>;
  createWorkspaceSlackIntegration(variables: CreateWorkspaceSlackIntegrationMutationVariables): Promise<CreateWorkspaceSlackIntegrationMutation["createWorkspaceSlackIntegration"]>;
  createWorkspaceSlackIntegrationFromAuth(variables: CreateWorkspaceSlackIntegrationFromAuthMutationVariables): Promise<CreateWorkspaceSlackIntegrationFromAuthMutation["createWorkspaceSlackIntegrationFromAuth"]>;
  createWorkspaceSlackSidekickIntegration(variables: CreateWorkspaceSlackSidekickIntegrationMutationVariables): Promise<CreateWorkspaceSlackSidekickIntegrationMutation["createWorkspaceSlackSidekickIntegration"]>;
  deleteAccount(variables: DeleteAccountMutationVariables): Promise<DeleteAccountMutation["deleteAccount"]>;
  deleteAccountField(variables: DeleteAccountFieldMutationVariables): Promise<DeleteAccountFieldMutation["deleteAccountField"]>;
  deleteAccountFieldSchema(variables: DeleteAccountFieldSchemaMutationVariables): Promise<DeleteAccountFieldSchemaMutation["deleteAccountFieldSchema"]>;
  deleteAiToneRules(variables: DeleteAiToneRulesMutationVariables): Promise<DeleteAiToneRulesMutation["deleteAiToneRules"]>;
  deleteAllTestThreads(): Promise<DeleteAllTestThreadsMutation["deleteAllTestThreads"]>;
  deleteApiKey(variables: DeleteApiKeyMutationVariables): Promise<DeleteApiKeyMutation["deleteApiKey"]>;
  deleteAutoresponder(variables: DeleteAutoresponderMutationVariables): Promise<DeleteAutoresponderMutation["deleteAutoresponder"]>;
  deleteBroadcast(variables: DeleteBroadcastMutationVariables): Promise<DeleteBroadcastMutation["deleteBroadcast"]>;
  deleteBroadcastAudience(variables: DeleteBroadcastAudienceMutationVariables): Promise<DeleteBroadcastAudienceMutation["deleteBroadcastAudience"]>;
  /** @deprecated Use deleteBusinessHoursSchedule instead. */
  deleteBusinessHours(): Promise<DeleteBusinessHoursMutation["deleteBusinessHours"]>;
  deleteBusinessHoursOverride(variables: DeleteBusinessHoursOverrideMutationVariables): Promise<DeleteBusinessHoursOverrideMutation["deleteBusinessHoursOverride"]>;
  deleteBusinessHoursSchedule(variables: DeleteBusinessHoursScheduleMutationVariables): Promise<DeleteBusinessHoursScheduleMutation["deleteBusinessHoursSchedule"]>;
  deleteChatApp(variables: DeleteChatAppMutationVariables): Promise<DeleteChatAppMutation["deleteChatApp"]>;
  deleteChatAppSecret(variables: DeleteChatAppSecretMutationVariables): Promise<DeleteChatAppSecretMutation["deleteChatAppSecret"]>;
  /** @deprecated Use deleteAccount instead */
  deleteCompany(variables: DeleteCompanyMutationVariables): Promise<DeleteCompanyMutation["deleteCompany"]>;
  deleteCustomRole(variables: DeleteCustomRoleMutationVariables): Promise<DeleteCustomRoleMutation["deleteCustomRole"]>;
  deleteCustomer(variables: DeleteCustomerMutationVariables): Promise<DeleteCustomerMutation["deleteCustomer"]>;
  deleteCustomerCardConfig(variables: DeleteCustomerCardConfigMutationVariables): Promise<DeleteCustomerCardConfigMutation["deleteCustomerCardConfig"]>;
  deleteCustomerGroup(variables: DeleteCustomerGroupMutationVariables): Promise<DeleteCustomerGroupMutation["deleteCustomerGroup"]>;
  deleteCustomerSurvey(variables: DeleteCustomerSurveyMutationVariables): Promise<DeleteCustomerSurveyMutation["deleteCustomerSurvey"]>;
  deleteDashboard(variables: DeleteDashboardMutationVariables): Promise<DeleteDashboardMutation["deleteDashboard"]>;
  deleteEmailSuppression(variables: DeleteEmailSuppressionMutationVariables): Promise<DeleteEmailSuppressionMutation["deleteEmailSuppression"]>;
  deleteEscalationPath(variables: DeleteEscalationPathMutationVariables): Promise<DeleteEscalationPathMutation["deleteEscalationPath"]>;
  deleteGithubUserAuthIntegration(): Promise<DeleteGithubUserAuthIntegrationMutation["deleteGithubUserAuthIntegration"]>;
  deleteHelpCenter(variables: DeleteHelpCenterMutationVariables): Promise<DeleteHelpCenterMutation["deleteHelpCenter"]>;
  deleteHelpCenterArticle(variables: DeleteHelpCenterArticleMutationVariables): Promise<DeleteHelpCenterArticleMutation["deleteHelpCenterArticle"]>;
  deleteHelpCenterArticleGroup(variables: DeleteHelpCenterArticleGroupMutationVariables): Promise<DeleteHelpCenterArticleGroupMutation["deleteHelpCenterArticleGroup"]>;
  deleteKnowledgeSource(variables: DeleteKnowledgeSourceMutationVariables): Promise<DeleteKnowledgeSourceMutation["deleteKnowledgeSource"]>;
  deleteLinearAppIntegration(): Promise<DeleteLinearAppIntegrationMutation["deleteLinearAppIntegration"]>;
  deleteMachineUser(variables: DeleteMachineUserMutationVariables): Promise<DeleteMachineUserMutation["deleteMachineUser"]>;
  deleteMyFavoritePage(variables: DeleteMyFavoritePageMutationVariables): Promise<DeleteMyFavoritePageMutation["deleteMyFavoritePage"]>;
  deleteMyLinearIntegration(): Promise<DeleteMyLinearIntegrationMutation["deleteMyLinearIntegration"]>;
  deleteMyMSTeamsIntegration(): Promise<DeleteMyMsTeamsIntegrationMutation["deleteMyMSTeamsIntegration"]>;
  deleteMyServiceAuthorization(variables: DeleteMyServiceAuthorizationMutationVariables): Promise<DeleteMyServiceAuthorizationMutation["deleteMyServiceAuthorization"]>;
  deleteMySlackIntegration(): Promise<DeleteMySlackIntegrationMutation["deleteMySlackIntegration"]>;
  deleteNote(variables: DeleteNoteMutationVariables): Promise<DeleteNoteMutation["deleteNote"]>;
  deleteOAuthApp(variables: DeleteOAuthAppMutationVariables): Promise<DeleteOAuthAppMutation["deleteOAuthApp"]>;
  deleteQueuedAgentSessionMessage(variables: DeleteQueuedAgentSessionMessageMutationVariables): Promise<DeleteQueuedAgentSessionMessageMutation["deleteQueuedAgentSessionMessage"]>;
  deleteSavedThreadsView(variables: DeleteSavedThreadsViewMutationVariables): Promise<DeleteSavedThreadsViewMutation["deleteSavedThreadsView"]>;
  deleteServiceAuthorization(variables: DeleteServiceAuthorizationMutationVariables): Promise<DeleteServiceAuthorizationMutation["deleteServiceAuthorization"]>;
  deleteServiceLevelAgreement(variables: DeleteServiceLevelAgreementMutationVariables): Promise<DeleteServiceLevelAgreementMutation["deleteServiceLevelAgreement"]>;
  deleteServiceLevelAgreementPolicy(variables: DeleteServiceLevelAgreementPolicyMutationVariables): Promise<DeleteServiceLevelAgreementPolicyMutation["deleteServiceLevelAgreementPolicy"]>;
  deleteSetting(variables: DeleteSettingMutationVariables): Promise<DeleteSettingMutation["deleteSetting"]>;
  deleteSidekickCustomSkill(variables: DeleteSidekickCustomSkillMutationVariables): Promise<DeleteSidekickCustomSkillMutation["deleteSidekickCustomSkill"]>;
  deleteSidekickMcpServer(variables: DeleteSidekickMcpServerMutationVariables): Promise<DeleteSidekickMcpServerMutation["deleteSidekickMcpServer"]>;
  deleteSnippet(variables: DeleteSnippetMutationVariables): Promise<DeleteSnippetMutation["deleteSnippet"]>;
  deleteTask(variables: DeleteTaskMutationVariables): Promise<DeleteTaskMutation["deleteTask"]>;
  /** @deprecated Use deleteAccount instead */
  deleteTenant(variables: DeleteTenantMutationVariables): Promise<DeleteTenantMutation["deleteTenant"]>;
  /** @deprecated Use deleteAccountField instead */
  deleteTenantField(variables: DeleteTenantFieldMutationVariables): Promise<DeleteTenantFieldMutation["deleteTenantField"]>;
  /** @deprecated Use deleteAccountFieldSchema instead */
  deleteTenantFieldSchema(variables: DeleteTenantFieldSchemaMutationVariables): Promise<DeleteTenantFieldSchemaMutation["deleteTenantFieldSchema"]>;
  deleteTestThread(variables: DeleteTestThreadMutationVariables): Promise<DeleteTestThreadMutation["deleteTestThread"]>;
  deleteThread(variables: DeleteThreadMutationVariables): Promise<DeleteThreadMutation["deleteThread"]>;
  deleteThreadChannelAssociation(variables: DeleteThreadChannelAssociationMutationVariables): Promise<DeleteThreadChannelAssociationMutation["deleteThreadChannelAssociation"]>;
  deleteThreadDiscussion(variables: DeleteThreadDiscussionMutationVariables): Promise<DeleteThreadDiscussionMutation["deleteThreadDiscussion"]>;
  deleteThreadField(variables: DeleteThreadFieldMutationVariables): Promise<DeleteThreadFieldMutation["deleteThreadField"]>;
  deleteThreadFieldSchema(variables: DeleteThreadFieldSchemaMutationVariables): Promise<DeleteThreadFieldSchemaMutation["deleteThreadFieldSchema"]>;
  deleteThreadLink(variables: DeleteThreadLinkMutationVariables): Promise<DeleteThreadLinkMutation["deleteThreadLink"]>;
  deleteTier(variables: DeleteTierMutationVariables): Promise<DeleteTierMutation["deleteTier"]>;
  deleteUser(variables: DeleteUserMutationVariables): Promise<DeleteUserMutation["deleteUser"]>;
  deleteUserAuthDiscordChannelIntegration(variables: DeleteUserAuthDiscordChannelIntegrationMutationVariables): Promise<DeleteUserAuthDiscordChannelIntegrationMutation["deleteUserAuthDiscordChannelIntegration"]>;
  deleteUserAuthSlackIntegration(variables: DeleteUserAuthSlackIntegrationMutationVariables): Promise<DeleteUserAuthSlackIntegrationMutation["deleteUserAuthSlackIntegration"]>;
  deleteWebhookTarget(variables: DeleteWebhookTargetMutationVariables): Promise<DeleteWebhookTargetMutation["deleteWebhookTarget"]>;
  deleteWorkflow(variables: DeleteWorkflowMutationVariables): Promise<DeleteWorkflowMutation["deleteWorkflow"]>;
  deleteWorkflowStep(variables: DeleteWorkflowStepMutationVariables): Promise<DeleteWorkflowStepMutation["deleteWorkflowStep"]>;
  deleteWorkspaceCursorIntegration(variables: DeleteWorkspaceCursorIntegrationMutationVariables): Promise<DeleteWorkspaceCursorIntegrationMutation["deleteWorkspaceCursorIntegration"]>;
  deleteWorkspaceDiscordChannelIntegration(variables: DeleteWorkspaceDiscordChannelIntegrationMutationVariables): Promise<DeleteWorkspaceDiscordChannelIntegrationMutation["deleteWorkspaceDiscordChannelIntegration"]>;
  deleteWorkspaceDiscordIntegration(variables: DeleteWorkspaceDiscordIntegrationMutationVariables): Promise<DeleteWorkspaceDiscordIntegrationMutation["deleteWorkspaceDiscordIntegration"]>;
  deleteWorkspaceEmailDomainSettings(): Promise<DeleteWorkspaceEmailDomainSettingsMutation["deleteWorkspaceEmailDomainSettings"]>;
  deleteWorkspaceFile(variables: DeleteWorkspaceFileMutationVariables): Promise<DeleteWorkspaceFileMutation["deleteWorkspaceFile"]>;
  deleteWorkspaceInvite(variables: DeleteWorkspaceInviteMutationVariables): Promise<DeleteWorkspaceInviteMutation["deleteWorkspaceInvite"]>;
  deleteWorkspaceMSTeamsIntegration(variables: DeleteWorkspaceMsTeamsIntegrationMutationVariables): Promise<DeleteWorkspaceMsTeamsIntegrationMutation["deleteWorkspaceMSTeamsIntegration"]>;
  deleteWorkspaceSlackChannelIntegration(variables: DeleteWorkspaceSlackChannelIntegrationMutationVariables): Promise<DeleteWorkspaceSlackChannelIntegrationMutation["deleteWorkspaceSlackChannelIntegration"]>;
  deleteWorkspaceSlackIntegration(variables: DeleteWorkspaceSlackIntegrationMutationVariables): Promise<DeleteWorkspaceSlackIntegrationMutation["deleteWorkspaceSlackIntegration"]>;
  deleteWorkspaceSlackSidekickIntegration(): Promise<DeleteWorkspaceSlackSidekickIntegrationMutation["deleteWorkspaceSlackSidekickIntegration"]>;
  disableOAuthApp(variables: DisableOAuthAppMutationVariables): Promise<DisableOAuthAppMutation["disableOAuthApp"]>;
  dismissGeneratedReply(variables: DismissGeneratedReplyMutationVariables): Promise<DismissGeneratedReplyMutation["dismissGeneratedReply"]>;
  dismissSidekickQuestion(variables: DismissSidekickQuestionMutationVariables): Promise<DismissSidekickQuestionMutation["dismissSidekickQuestion"]>;
  dismissSuggestedLabelTypes(variables: DismissSuggestedLabelTypesMutationVariables): Promise<DismissSuggestedLabelTypesMutation["dismissSuggestedLabelTypes"]>;
  duplicateBroadcast(variables: DuplicateBroadcastMutationVariables): Promise<DuplicateBroadcastMutation["duplicateBroadcast"]>;
  editQueuedAgentSessionMessage(variables: EditQueuedAgentSessionMessageMutationVariables): Promise<EditQueuedAgentSessionMessageMutation["editQueuedAgentSessionMessage"]>;
  enableOAuthApp(variables: EnableOAuthAppMutationVariables): Promise<EnableOAuthAppMutation["enableOAuthApp"]>;
  escalateThread(variables: EscalateThreadMutationVariables): Promise<EscalateThreadMutation["escalateThread"]>;
  exportWorkflowTemplate(variables: ExportWorkflowTemplateMutationVariables): Promise<ExportWorkflowTemplateMutation["exportWorkflowTemplate"]>;
  forkThread(variables: ForkThreadMutationVariables): Promise<ForkThreadMutation["forkThread"]>;
  generateAiToneRulesFromDescription(variables: GenerateAiToneRulesFromDescriptionMutationVariables): Promise<GenerateAiToneRulesFromDescriptionMutation["generateAiToneRulesFromDescription"]>;
  generateHelpCenterArticle(variables: GenerateHelpCenterArticleMutationVariables): Promise<GenerateHelpCenterArticleMutation["generateHelpCenterArticle"]>;
  importAccountFieldSchemas(variables: ImportAccountFieldSchemasMutationVariables): Promise<ImportAccountFieldSchemasMutation["importAccountFieldSchemas"]>;
  importAccountFieldSchemasFromService(variables: ImportAccountFieldSchemasFromServiceMutationVariables): Promise<ImportAccountFieldSchemasFromServiceMutation["importAccountFieldSchemasFromService"]>;
  importAccounts(variables: ImportAccountsMutationVariables): Promise<ImportAccountsMutation["importAccounts"]>;
  importBroadcastAudienceChannels(variables: ImportBroadcastAudienceChannelsMutationVariables): Promise<ImportBroadcastAudienceChannelsMutation["importBroadcastAudienceChannels"]>;
  importBroadcastRecipientUnsubscribes(variables: ImportBroadcastRecipientUnsubscribesMutationVariables): Promise<ImportBroadcastRecipientUnsubscribesMutation["importBroadcastRecipientUnsubscribes"]>;
  importCustomers(variables: ImportCustomersMutationVariables): Promise<ImportCustomersMutation["importCustomers"]>;
  /** @deprecated Use importAccountFieldSchemas instead */
  importTenantFieldSchemas(variables: ImportTenantFieldSchemasMutationVariables): Promise<ImportTenantFieldSchemasMutation["importTenantFieldSchemas"]>;
  /** @deprecated Use importAccountFieldSchemasFromService instead */
  importTenantFieldSchemasFromService(variables: ImportTenantFieldSchemasFromServiceMutationVariables): Promise<ImportTenantFieldSchemasFromServiceMutation["importTenantFieldSchemasFromService"]>;
  /** @deprecated Use importAccounts instead */
  importTenants(variables: ImportTenantsMutationVariables): Promise<ImportTenantsMutation["importTenants"]>;
  importThread(variables: ImportThreadMutationVariables): Promise<ImportThreadMutation["importThread"]>;
  importThreadDiscussion(variables: ImportThreadDiscussionMutationVariables): Promise<ImportThreadDiscussionMutation["importThreadDiscussion"]>;
  importThreadMessages(variables: ImportThreadMessagesMutationVariables): Promise<ImportThreadMessagesMutation["importThreadMessages"]>;
  inviteUserToWorkspace(variables: InviteUserToWorkspaceMutationVariables): Promise<InviteUserToWorkspaceMutation["inviteUserToWorkspace"]>;
  lockThread(variables: LockThreadMutationVariables): Promise<LockThreadMutation["lockThread"]>;
  markCustomerAsSpam(variables: MarkCustomerAsSpamMutationVariables): Promise<MarkCustomerAsSpamMutation["markCustomerAsSpam"]>;
  markThreadAsDone(variables: MarkThreadAsDoneMutationVariables): Promise<MarkThreadAsDoneMutation["markThreadAsDone"]>;
  markThreadAsTodo(variables: MarkThreadAsTodoMutationVariables): Promise<MarkThreadAsTodoMutation["markThreadAsTodo"]>;
  markThreadDiscussionRead(variables: MarkThreadDiscussionReadMutationVariables): Promise<MarkThreadDiscussionReadMutation["markThreadDiscussionRead"]>;
  mintEmbedToken(variables: MintEmbedTokenMutationVariables): Promise<MintEmbedTokenMutation["mintEmbedToken"]>;
  moveLabelType(variables: MoveLabelTypeMutationVariables): Promise<MoveLabelTypeMutation["moveLabelType"]>;
  moveWorkflow(variables: MoveWorkflowMutationVariables): Promise<MoveWorkflowMutation["moveWorkflow"]>;
  previewBillingPlanChange(variables: PreviewBillingPlanChangeMutationVariables): Promise<PreviewBillingPlanChangeMutation["previewBillingPlanChange"]>;
  purchaseCredits(variables: PurchaseCreditsMutationVariables): Promise<PurchaseCreditsMutation["purchaseCredits"]>;
  rearrangeLabelTypes(variables: RearrangeLabelTypesMutationVariables): Promise<RearrangeLabelTypesMutation["rearrangeLabelTypes"]>;
  refreshConnectedDiscordChannels(variables: RefreshConnectedDiscordChannelsMutationVariables): Promise<RefreshConnectedDiscordChannelsMutation["refreshConnectedDiscordChannels"]>;
  refreshSidekickMcpServerTools(variables: RefreshSidekickMcpServerToolsMutationVariables): Promise<RefreshSidekickMcpServerToolsMutation["refreshSidekickMcpServerTools"]>;
  refreshWorkspaceSlackChannelIntegration(variables: RefreshWorkspaceSlackChannelIntegrationMutationVariables): Promise<RefreshWorkspaceSlackChannelIntegrationMutation["refreshWorkspaceSlackChannelIntegration"]>;
  refreshWorkspaceSlackSidekickIntegration(variables: RefreshWorkspaceSlackSidekickIntegrationMutationVariables): Promise<RefreshWorkspaceSlackSidekickIntegrationMutation["refreshWorkspaceSlackSidekickIntegration"]>;
  regenerateWorkspaceHmac(): Promise<RegenerateWorkspaceHmacMutation["regenerateWorkspaceHmac"]>;
  reindexKnowledgeSource(variables: ReindexKnowledgeSourceMutationVariables): Promise<ReindexKnowledgeSourceMutation["reindexKnowledgeSource"]>;
  reloadCustomerCardInstance(variables: ReloadCustomerCardInstanceMutationVariables): Promise<ReloadCustomerCardInstanceMutation["reloadCustomerCardInstance"]>;
  removeAccountFieldSchemaMapping(variables: RemoveAccountFieldSchemaMappingMutationVariables): Promise<RemoveAccountFieldSchemaMappingMutation["removeAccountFieldSchemaMapping"]>;
  removeAdditionalAssignees(variables: RemoveAdditionalAssigneesMutationVariables): Promise<RemoveAdditionalAssigneesMutation["removeAdditionalAssignees"]>;
  removeCustomerFromAccounts(variables: RemoveCustomerFromAccountsMutationVariables): Promise<RemoveCustomerFromAccountsMutation["removeCustomerFromAccounts"]>;
  removeCustomerFromCustomerGroups(variables: RemoveCustomerFromCustomerGroupsMutationVariables): Promise<RemoveCustomerFromCustomerGroupsMutation["removeCustomerFromCustomerGroups"]>;
  /** @deprecated Use removeCustomerFromAccounts instead */
  removeCustomerFromTenants(variables: RemoveCustomerFromTenantsMutationVariables): Promise<RemoveCustomerFromTenantsMutation["removeCustomerFromTenants"]>;
  removeLabels(variables: RemoveLabelsMutationVariables): Promise<RemoveLabelsMutation["removeLabels"]>;
  removeLabelsFromUser(variables: RemoveLabelsFromUserMutationVariables): Promise<RemoveLabelsFromUserMutation["removeLabelsFromUser"]>;
  removeMembersFromTier(variables: RemoveMembersFromTierMutationVariables): Promise<RemoveMembersFromTierMutation["removeMembersFromTier"]>;
  /** @deprecated Use removeAccountFieldSchemaMapping instead */
  removeTenantFieldSchemaMapping(variables: RemoveTenantFieldSchemaMappingMutationVariables): Promise<RemoveTenantFieldSchemaMappingMutation["removeTenantFieldSchemaMapping"]>;
  removeUserFromActiveBillingRota(variables: RemoveUserFromActiveBillingRotaMutationVariables): Promise<RemoveUserFromActiveBillingRotaMutation["removeUserFromActiveBillingRota"]>;
  removeWorkspaceAlternateSupportEmailAddress(variables: RemoveWorkspaceAlternateSupportEmailAddressMutationVariables): Promise<RemoveWorkspaceAlternateSupportEmailAddressMutation["removeWorkspaceAlternateSupportEmailAddress"]>;
  reorderAutoresponders(variables: ReorderAutorespondersMutationVariables): Promise<ReorderAutorespondersMutation["reorderAutoresponders"]>;
  reorderCustomerCardConfigs(variables: ReorderCustomerCardConfigsMutationVariables): Promise<ReorderCustomerCardConfigsMutation["reorderCustomerCardConfigs"]>;
  reorderCustomerSurveys(variables: ReorderCustomerSurveysMutationVariables): Promise<ReorderCustomerSurveysMutation["reorderCustomerSurveys"]>;
  reorderThreadFieldSchemas(variables: ReorderThreadFieldSchemasMutationVariables): Promise<ReorderThreadFieldSchemasMutation["reorderThreadFieldSchemas"]>;
  replyToEmail(variables: ReplyToEmailMutationVariables): Promise<ReplyToEmailMutation["replyToEmail"]>;
  replyToThread(variables: ReplyToThreadMutationVariables): Promise<ReplyToThreadMutation["replyToThread"]>;
  requestDiscussionQuestion(variables: RequestDiscussionQuestionMutationVariables): Promise<RequestDiscussionQuestionMutation["requestDiscussionQuestion"]>;
  requestDiscussionToolCallApproval(variables: RequestDiscussionToolCallApprovalMutationVariables): Promise<RequestDiscussionToolCallApprovalMutation["requestDiscussionToolCallApproval"]>;
  requestGeneratedReply(variables: RequestGeneratedReplyMutationVariables): Promise<RequestGeneratedReplyMutation["requestGeneratedReply"]>;
  resolveAgentApproval(variables: ResolveAgentApprovalMutationVariables): Promise<ResolveAgentApprovalMutation["resolveAgentApproval"]>;
  resolveCustomerForMSTeamsChannel(variables: ResolveCustomerForMsTeamsChannelMutationVariables): Promise<ResolveCustomerForMsTeamsChannelMutation["resolveCustomerForMSTeamsChannel"]>;
  resolveCustomerForSlackChannel(variables: ResolveCustomerForSlackChannelMutationVariables): Promise<ResolveCustomerForSlackChannelMutation["resolveCustomerForSlackChannel"]>;
  resolveDiscussionApproval(variables: ResolveDiscussionApprovalMutationVariables): Promise<ResolveDiscussionApprovalMutation["resolveDiscussionApproval"]>;
  resubscribeBroadcastRecipient(variables: ResubscribeBroadcastRecipientMutationVariables): Promise<ResubscribeBroadcastRecipientMutation["resubscribeBroadcastRecipient"]>;
  scheduleBroadcast(variables: ScheduleBroadcastMutationVariables): Promise<ScheduleBroadcastMutation["scheduleBroadcast"]>;
  sendBulkEmail(variables: SendBulkEmailMutationVariables): Promise<SendBulkEmailMutation["sendBulkEmail"]>;
  sendChat(variables: SendChatMutationVariables): Promise<SendChatMutation["sendChat"]>;
  sendCustomerChat(variables: SendCustomerChatMutationVariables): Promise<SendCustomerChatMutation["sendCustomerChat"]>;
  sendDiscordMessage(variables: SendDiscordMessageMutationVariables): Promise<SendDiscordMessageMutation["sendDiscordMessage"]>;
  sendDiscussionMessage(variables: SendDiscussionMessageMutationVariables): Promise<SendDiscussionMessageMutation["sendDiscussionMessage"]>;
  sendMSTeamsMessage(variables: SendMsTeamsMessageMutationVariables): Promise<SendMsTeamsMessageMutation["sendMSTeamsMessage"]>;
  sendNewEmail(variables: SendNewEmailMutationVariables): Promise<SendNewEmailMutation["sendNewEmail"]>;
  sendSlackMessage(variables: SendSlackMessageMutationVariables): Promise<SendSlackMessageMutation["sendSlackMessage"]>;
  sendTestBroadcast(variables: SendTestBroadcastMutationVariables): Promise<SendTestBroadcastMutation["sendTestBroadcast"]>;
  sendThreadDiscussionMessage(variables: SendThreadDiscussionMessageMutationVariables): Promise<SendThreadDiscussionMessageMutation["sendThreadDiscussionMessage"]>;
  setCustomerAccounts(variables: SetCustomerAccountsMutationVariables): Promise<SetCustomerAccountsMutation["setCustomerAccounts"]>;
  /** @deprecated Use setCustomerAccounts instead */
  setCustomerTenants(variables: SetCustomerTenantsMutationVariables): Promise<SetCustomerTenantsMutation["setCustomerTenants"]>;
  setSlackAutoJoinRules(variables: SetSlackAutoJoinRulesMutationVariables): Promise<SetSlackAutoJoinRulesMutation["setSlackAutoJoinRules"]>;
  setupAccountFieldSchemaMapping(variables: SetupAccountFieldSchemaMappingMutationVariables): Promise<SetupAccountFieldSchemaMappingMutation["setupAccountFieldSchemaMapping"]>;
  /** @deprecated Use setupAccountFieldSchemaMapping instead */
  setupTenantFieldSchemaMapping(variables: SetupTenantFieldSchemaMappingMutationVariables): Promise<SetupTenantFieldSchemaMappingMutation["setupTenantFieldSchemaMapping"]>;
  shareThreadToUserInSlack(variables: ShareThreadToUserInSlackMutationVariables): Promise<ShareThreadToUserInSlackMutation["shareThreadToUserInSlack"]>;
  snoozeThread(variables: SnoozeThreadMutationVariables): Promise<SnoozeThreadMutation["snoozeThread"]>;
  startServiceAuthorization(variables: StartServiceAuthorizationMutationVariables): Promise<StartServiceAuthorizationMutation["startServiceAuthorization"]>;
  stopAgentSessionTurn(variables: StopAgentSessionTurnMutationVariables): Promise<StopAgentSessionTurnMutation["stopAgentSessionTurn"]>;
  stopDiscussionTurn(variables: StopDiscussionTurnMutationVariables): Promise<StopDiscussionTurnMutation["stopDiscussionTurn"]>;
  /** @deprecated Use createBusinessHoursSchedule or updateBusinessHoursSchedule instead. */
  syncBusinessHoursSlots(variables: SyncBusinessHoursSlotsMutationVariables): Promise<SyncBusinessHoursSlotsMutation["syncBusinessHoursSlots"]>;
  syncUserWorkingHours(variables: SyncUserWorkingHoursMutationVariables): Promise<SyncUserWorkingHoursMutation["syncUserWorkingHours"]>;
  toggleSlackMessageReaction(variables: ToggleSlackMessageReactionMutationVariables): Promise<ToggleSlackMessageReactionMutation["toggleSlackMessageReaction"]>;
  triggerWorkflow(variables: TriggerWorkflowMutationVariables): Promise<TriggerWorkflowMutation["triggerWorkflow"]>;
  unarchiveLabelType(variables: UnarchiveLabelTypeMutationVariables): Promise<UnarchiveLabelTypeMutation["unarchiveLabelType"]>;
  unarchiveServiceLevelAgreementPolicy(variables: UnarchiveServiceLevelAgreementPolicyMutationVariables): Promise<UnarchiveServiceLevelAgreementPolicyMutation["unarchiveServiceLevelAgreementPolicy"]>;
  unassignThread(variables: UnassignThreadMutationVariables): Promise<UnassignThreadMutation["unassignThread"]>;
  unmarkCustomerAsSpam(variables: UnmarkCustomerAsSpamMutationVariables): Promise<UnmarkCustomerAsSpamMutation["unmarkCustomerAsSpam"]>;
  unsubscribeBroadcastRecipient(variables: UnsubscribeBroadcastRecipientMutationVariables): Promise<UnsubscribeBroadcastRecipientMutation["unsubscribeBroadcastRecipient"]>;
  updateAccountTier(variables: UpdateAccountTierMutationVariables): Promise<UpdateAccountTierMutation["updateAccountTier"]>;
  updateActiveBillingRota(variables: UpdateActiveBillingRotaMutationVariables): Promise<UpdateActiveBillingRotaMutation["updateActiveBillingRota"]>;
  updateAgentSandboxToolPolicy(variables: UpdateAgentSandboxToolPolicyMutationVariables): Promise<UpdateAgentSandboxToolPolicyMutation["updateAgentSandboxToolPolicy"]>;
  updateAiToneRules(variables: UpdateAiToneRulesMutationVariables): Promise<UpdateAiToneRulesMutation["updateAiToneRules"]>;
  updateAllMyInternalNotifications(variables: UpdateAllMyInternalNotificationsMutationVariables): Promise<UpdateAllMyInternalNotificationsMutation["updateAllMyInternalNotifications"]>;
  updateApiKey(variables: UpdateApiKeyMutationVariables): Promise<UpdateApiKeyMutation["updateApiKey"]>;
  updateAutoresponder(variables: UpdateAutoresponderMutationVariables): Promise<UpdateAutoresponderMutation["updateAutoresponder"]>;
  updateBroadcast(variables: UpdateBroadcastMutationVariables): Promise<UpdateBroadcastMutation["updateBroadcast"]>;
  updateBroadcastAudience(variables: UpdateBroadcastAudienceMutationVariables): Promise<UpdateBroadcastAudienceMutation["updateBroadcastAudience"]>;
  updateBusinessHoursOverride(variables: UpdateBusinessHoursOverrideMutationVariables): Promise<UpdateBusinessHoursOverrideMutation["updateBusinessHoursOverride"]>;
  updateBusinessHoursSchedule(variables: UpdateBusinessHoursScheduleMutationVariables): Promise<UpdateBusinessHoursScheduleMutation["updateBusinessHoursSchedule"]>;
  updateChatApp(variables: UpdateChatAppMutationVariables): Promise<UpdateChatAppMutation["updateChatApp"]>;
  /** @deprecated Use updateAccountTier instead */
  updateCompanyTier(variables: UpdateCompanyTierMutationVariables): Promise<UpdateCompanyTierMutation["updateCompanyTier"]>;
  updateConnectedDiscordChannel(variables: UpdateConnectedDiscordChannelMutationVariables): Promise<UpdateConnectedDiscordChannelMutation["updateConnectedDiscordChannel"]>;
  updateConnectedSlackChannel(variables: UpdateConnectedSlackChannelMutationVariables): Promise<UpdateConnectedSlackChannelMutation["updateConnectedSlackChannel"]>;
  updateCustomRole(variables: UpdateCustomRoleMutationVariables): Promise<UpdateCustomRoleMutation["updateCustomRole"]>;
  updateCustomerCardConfig(variables: UpdateCustomerCardConfigMutationVariables): Promise<UpdateCustomerCardConfigMutation["updateCustomerCardConfig"]>;
  /** @deprecated Use setCustomerAccounts instead */
  updateCustomerCompany(variables: UpdateCustomerCompanyMutationVariables): Promise<UpdateCustomerCompanyMutation["updateCustomerCompany"]>;
  updateCustomerGroup(variables: UpdateCustomerGroupMutationVariables): Promise<UpdateCustomerGroupMutation["updateCustomerGroup"]>;
  updateCustomerSurvey(variables: UpdateCustomerSurveyMutationVariables): Promise<UpdateCustomerSurveyMutation["updateCustomerSurvey"]>;
  updateDashboard(variables: UpdateDashboardMutationVariables): Promise<UpdateDashboardMutation["updateDashboard"]>;
  updateDiscussionAgentStatus(variables: UpdateDiscussionAgentStatusMutationVariables): Promise<UpdateDiscussionAgentStatusMutation["updateDiscussionAgentStatus"]>;
  updateEscalationPath(variables: UpdateEscalationPathMutationVariables): Promise<UpdateEscalationPathMutation["updateEscalationPath"]>;
  updateGeneratedReply(variables: UpdateGeneratedReplyMutationVariables): Promise<UpdateGeneratedReplyMutation["updateGeneratedReply"]>;
  updateHelpCenter(variables: UpdateHelpCenterMutationVariables): Promise<UpdateHelpCenterMutation["updateHelpCenter"]>;
  updateHelpCenterArticleGroup(variables: UpdateHelpCenterArticleGroupMutationVariables): Promise<UpdateHelpCenterArticleGroupMutation["updateHelpCenterArticleGroup"]>;
  updateHelpCenterCustomDomainName(variables: UpdateHelpCenterCustomDomainNameMutationVariables): Promise<UpdateHelpCenterCustomDomainNameMutation["updateHelpCenterCustomDomainName"]>;
  updateHelpCenterIndex(variables: UpdateHelpCenterIndexMutationVariables): Promise<UpdateHelpCenterIndexMutation["updateHelpCenterIndex"]>;
  updateImportJobDefinition(variables: UpdateImportJobDefinitionMutationVariables): Promise<UpdateImportJobDefinitionMutation["updateImportJobDefinition"]>;
  updateInternalNotifications(variables: UpdateInternalNotificationsMutationVariables): Promise<UpdateInternalNotificationsMutation["updateInternalNotifications"]>;
  updateLabelType(variables: UpdateLabelTypeMutationVariables): Promise<UpdateLabelTypeMutation["updateLabelType"]>;
  updateMachineUser(variables: UpdateMachineUserMutationVariables): Promise<UpdateMachineUserMutation["updateMachineUser"]>;
  updateMyUser(variables: UpdateMyUserMutationVariables): Promise<UpdateMyUserMutation["updateMyUser"]>;
  updateNote(variables: UpdateNoteMutationVariables): Promise<UpdateNoteMutation["updateNote"]>;
  updateOAuthApp(variables: UpdateOAuthAppMutationVariables): Promise<UpdateOAuthAppMutation["updateOAuthApp"]>;
  updateRolePriorityOrder(variables: UpdateRolePriorityOrderMutationVariables): Promise<UpdateRolePriorityOrderMutation["updateRolePriorityOrder"]>;
  updateSavedThreadsView(variables: UpdateSavedThreadsViewMutationVariables): Promise<UpdateSavedThreadsViewMutation["updateSavedThreadsView"]>;
  updateServiceLevelAgreement(variables: UpdateServiceLevelAgreementMutationVariables): Promise<UpdateServiceLevelAgreementMutation["updateServiceLevelAgreement"]>;
  updateServiceLevelAgreementPolicy(variables: UpdateServiceLevelAgreementPolicyMutationVariables): Promise<UpdateServiceLevelAgreementPolicyMutation["updateServiceLevelAgreementPolicy"]>;
  updateSetting(variables: UpdateSettingMutationVariables): Promise<UpdateSettingMutation["updateSetting"]>;
  updateSidekickCustomSkill(variables: UpdateSidekickCustomSkillMutationVariables): Promise<UpdateSidekickCustomSkillMutation["updateSidekickCustomSkill"]>;
  updateSidekickGithubConfig(variables: UpdateSidekickGithubConfigMutationVariables): Promise<UpdateSidekickGithubConfigMutation["updateSidekickGithubConfig"]>;
  updateSidekickMcpServer(variables: UpdateSidekickMcpServerMutationVariables): Promise<UpdateSidekickMcpServerMutation["updateSidekickMcpServer"]>;
  updateSidekickPosthogConfig(variables: UpdateSidekickPosthogConfigMutationVariables): Promise<UpdateSidekickPosthogConfigMutation["updateSidekickPosthogConfig"]>;
  updateSidekickServiceConfig(variables: UpdateSidekickServiceConfigMutationVariables): Promise<UpdateSidekickServiceConfigMutation["updateSidekickServiceConfig"]>;
  updateSidekickSettings(variables: UpdateSidekickSettingsMutationVariables): Promise<UpdateSidekickSettingsMutation["updateSidekickSettings"]>;
  updateSidekickSlackConfig(variables: UpdateSidekickSlackConfigMutationVariables): Promise<UpdateSidekickSlackConfigMutation["updateSidekickSlackConfig"]>;
  updateSnippet(variables: UpdateSnippetMutationVariables): Promise<UpdateSnippetMutation["updateSnippet"]>;
  updateTask(variables: UpdateTaskMutationVariables): Promise<UpdateTaskMutation["updateTask"]>;
  /** @deprecated Use updateAccountTier instead */
  updateTenantTier(variables: UpdateTenantTierMutationVariables): Promise<UpdateTenantTierMutation["updateTenantTier"]>;
  updateThreadAccount(variables: UpdateThreadAccountMutationVariables): Promise<UpdateThreadAccountMutation["updateThreadAccount"]>;
  updateThreadAgentStatus(variables: UpdateThreadAgentStatusMutationVariables): Promise<UpdateThreadAgentStatusMutation["updateThreadAgentStatus"]>;
  updateThreadChannelAssociationAccountMembershipPolicy(variables: UpdateThreadChannelAssociationAccountMembershipPolicyMutationVariables): Promise<UpdateThreadChannelAssociationAccountMembershipPolicyMutation["updateThreadChannelAssociationAccountMembershipPolicy"]>;
  /** @deprecated Use updateThreadChannelAssociationAccountMembershipPolicy instead */
  updateThreadChannelAssociationTenantMembershipPolicy(variables: UpdateThreadChannelAssociationTenantMembershipPolicyMutationVariables): Promise<UpdateThreadChannelAssociationTenantMembershipPolicyMutation["updateThreadChannelAssociationTenantMembershipPolicy"]>;
  updateThreadEscalationPath(variables: UpdateThreadEscalationPathMutationVariables): Promise<UpdateThreadEscalationPathMutation["updateThreadEscalationPath"]>;
  updateThreadExternalId(variables: UpdateThreadExternalIdMutationVariables): Promise<UpdateThreadExternalIdMutation["updateThreadExternalId"]>;
  updateThreadFieldSchema(variables: UpdateThreadFieldSchemaMutationVariables): Promise<UpdateThreadFieldSchemaMutation["updateThreadFieldSchema"]>;
  updateThreadServiceLevelAgreementPolicy(variables: UpdateThreadServiceLevelAgreementPolicyMutationVariables): Promise<UpdateThreadServiceLevelAgreementPolicyMutation["updateThreadServiceLevelAgreementPolicy"]>;
  updateThreadSuggestedActionStatus(variables: UpdateThreadSuggestedActionStatusMutationVariables): Promise<UpdateThreadSuggestedActionStatusMutation["updateThreadSuggestedActionStatus"]>;
  /** @deprecated Use updateThreadAccount instead */
  updateThreadTenant(variables: UpdateThreadTenantMutationVariables): Promise<UpdateThreadTenantMutation["updateThreadTenant"]>;
  updateThreadTier(variables: UpdateThreadTierMutationVariables): Promise<UpdateThreadTierMutation["updateThreadTier"]>;
  updateThreadTitle(variables: UpdateThreadTitleMutationVariables): Promise<UpdateThreadTitleMutation["updateThreadTitle"]>;
  updateTier(variables: UpdateTierMutationVariables): Promise<UpdateTierMutation["updateTier"]>;
  updateUserDefaultSavedThreadsView(variables: UpdateUserDefaultSavedThreadsViewMutationVariables): Promise<UpdateUserDefaultSavedThreadsViewMutation["updateUserDefaultSavedThreadsView"]>;
  updateWebhookTarget(variables: UpdateWebhookTargetMutationVariables): Promise<UpdateWebhookTargetMutation["updateWebhookTarget"]>;
  updateWorkflow(variables: UpdateWorkflowMutationVariables): Promise<UpdateWorkflowMutation["updateWorkflow"]>;
  updateWorkflowStep(variables: UpdateWorkflowStepMutationVariables): Promise<UpdateWorkflowStepMutation["updateWorkflowStep"]>;
  updateWorkspace(variables: UpdateWorkspaceMutationVariables): Promise<UpdateWorkspaceMutation["updateWorkspace"]>;
  updateWorkspaceEmailSettings(variables: UpdateWorkspaceEmailSettingsMutationVariables): Promise<UpdateWorkspaceEmailSettingsMutation["updateWorkspaceEmailSettings"]>;
  upsertAccount(variables: UpsertAccountMutationVariables): Promise<UpsertAccountMutation["upsertAccount"]>;
  upsertAccountField(variables: UpsertAccountFieldMutationVariables): Promise<UpsertAccountFieldMutation["upsertAccountField"]>;
  upsertAccountFieldSchema(variables: UpsertAccountFieldSchemaMutationVariables): Promise<UpsertAccountFieldSchemaMutation["upsertAccountFieldSchema"]>;
  /** @deprecated Use createBusinessHoursSchedule or updateBusinessHoursSchedule instead. */
  upsertBusinessHours(variables: UpsertBusinessHoursMutationVariables): Promise<UpsertBusinessHoursMutation["upsertBusinessHours"]>;
  /** @deprecated Use upsertAccount instead */
  upsertCompany(variables: UpsertCompanyMutationVariables): Promise<UpsertCompanyMutation["upsertCompany"]>;
  upsertCustomer(variables: UpsertCustomerMutationVariables): Promise<UpsertCustomerMutation["upsertCustomer"]>;
  upsertCustomerGroup(variables: UpsertCustomerGroupMutationVariables): Promise<UpsertCustomerGroupMutation["upsertCustomerGroup"]>;
  upsertDiscussionToolCall(variables: UpsertDiscussionToolCallMutationVariables): Promise<UpsertDiscussionToolCallMutation["upsertDiscussionToolCall"]>;
  upsertHelpCenterArticle(variables: UpsertHelpCenterArticleMutationVariables): Promise<UpsertHelpCenterArticleMutation["upsertHelpCenterArticle"]>;
  upsertMyEmailSignature(variables: UpsertMyEmailSignatureMutationVariables): Promise<UpsertMyEmailSignatureMutation["upsertMyEmailSignature"]>;
  upsertRoleScopes(variables: UpsertRoleScopesMutationVariables): Promise<UpsertRoleScopesMutation["upsertRoleScopes"]>;
  upsertTeamSettings(variables: UpsertTeamSettingsMutationVariables): Promise<UpsertTeamSettingsMutation["upsertTeamSettings"]>;
  /** @deprecated Use upsertAccount instead */
  upsertTenant(variables: UpsertTenantMutationVariables): Promise<UpsertTenantMutation["upsertTenant"]>;
  /** @deprecated Use upsertAccountField instead */
  upsertTenantField(variables: UpsertTenantFieldMutationVariables): Promise<UpsertTenantFieldMutation["upsertTenantField"]>;
  /** @deprecated Use upsertAccountFieldSchema instead */
  upsertTenantFieldSchema(variables: UpsertTenantFieldSchemaMutationVariables): Promise<UpsertTenantFieldSchemaMutation["upsertTenantFieldSchema"]>;
  upsertThreadField(variables: UpsertThreadFieldMutationVariables): Promise<UpsertThreadFieldMutation["upsertThreadField"]>;
  verifyHelpCenterCustomDomainName(variables: VerifyHelpCenterCustomDomainNameMutationVariables): Promise<VerifyHelpCenterCustomDomainNameMutation["verifyHelpCenterCustomDomainName"]>;
  verifyWorkspaceEmailDnsSettings(variables: VerifyWorkspaceEmailDnsSettingsMutationVariables): Promise<VerifyWorkspaceEmailDnsSettingsMutation["verifyWorkspaceEmailDnsSettings"]>;
  verifyWorkspaceEmailForwardingSettings(variables: VerifyWorkspaceEmailForwardingSettingsMutationVariables): Promise<VerifyWorkspaceEmailForwardingSettingsMutation["verifyWorkspaceEmailForwardingSettings"]>;
}

export class PlainSdk {
  public readonly query: PlainSdkQueries;
  public readonly mutation: PlainSdkMutations;

  constructor(client: PlainGraphQLClient) {
    const _client = client;

    const query: PlainSdkQueries = {
    async account(variables: AccountQueryVariables): Promise<AccountModel> {
      const response = await _client.request<AccountQuery, AccountQueryVariables>(
        AccountDocument, variables
      );
      if (!response.account) {
        throw new Error("account not found");
      }
      return new AccountModel(_client, response.account);
    },

    async accountFieldSchemas(variables: AccountFieldSchemasQueryVariables): Promise<PlainConnection<AccountFieldSchemaModel>> {
      const response = await _client.request<AccountFieldSchemasQuery, AccountFieldSchemasQueryVariables>(
        AccountFieldSchemasDocument, variables
      );
      const conn = response.accountFieldSchemas;
      return new PlainConnection<AccountFieldSchemaModel>({
        nodes: conn.edges.map(e => new AccountFieldSchemaModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.accountFieldSchemas(paginationVariables(variables, cursor) as AccountFieldSchemasQueryVariables),
      });
    },

    async accounts(variables: AccountsQueryVariables): Promise<PlainConnection<AccountModel>> {
      const response = await _client.request<AccountsQuery, AccountsQueryVariables>(
        AccountsDocument, variables
      );
      const conn = response.accounts;
      return new PlainConnection<AccountModel>({
        nodes: conn.edges.map(e => new AccountModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.accounts(paginationVariables(variables, cursor) as AccountsQueryVariables),
      });
    },

    async activeThreadCluster(variables: ActiveThreadClusterQueryVariables): Promise<ThreadClusterModel> {
      const response = await _client.request<ActiveThreadClusterQuery, ActiveThreadClusterQueryVariables>(
        ActiveThreadClusterDocument, variables
      );
      if (!response.activeThreadCluster) {
        throw new Error("activeThreadCluster not found");
      }
      return new ThreadClusterModel(_client, response.activeThreadCluster);
    },

    async agentSandboxToolPolicies(variables: AgentSandboxToolPoliciesQueryVariables): Promise<AgentSandboxToolPoliciesQuery["agentSandboxToolPolicies"]> {
      const response = await _client.request<AgentSandboxToolPoliciesQuery, AgentSandboxToolPoliciesQueryVariables>(
        AgentSandboxToolPoliciesDocument, variables
      );
      return response.agentSandboxToolPolicies;
    },

    async aiFeedback(variables: AiFeedbackQueryVariables): Promise<PlainConnection<AiFeedbackModel>> {
      const response = await _client.request<AiFeedbackQuery, AiFeedbackQueryVariables>(
        AiFeedbackDocument, variables
      );
      const conn = response.aiFeedback;
      return new PlainConnection<AiFeedbackModel>({
        nodes: conn.edges.map(e => new AiFeedbackModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.aiFeedback(paginationVariables(variables, cursor) as AiFeedbackQueryVariables),
      });
    },

    async aiToneRules(variables: AiToneRulesQueryVariables): Promise<PlainConnection<AiToneRuleModel>> {
      const response = await _client.request<AiToneRulesQuery, AiToneRulesQueryVariables>(
        AiToneRulesDocument, variables
      );
      const conn = response.aiToneRules;
      return new PlainConnection<AiToneRuleModel>({
        nodes: conn.edges.map(e => new AiToneRuleModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.aiToneRules(paginationVariables(variables, cursor) as AiToneRulesQueryVariables),
      });
    },

    async autoresponder(variables: AutoresponderQueryVariables): Promise<AutoresponderModel> {
      const response = await _client.request<AutoresponderQuery, AutoresponderQueryVariables>(
        AutoresponderDocument, variables
      );
      if (!response.autoresponder) {
        throw new Error("autoresponder not found");
      }
      return new AutoresponderModel(_client, response.autoresponder);
    },

    async autoresponders(variables: AutorespondersQueryVariables): Promise<PlainConnection<AutoresponderModel>> {
      const response = await _client.request<AutorespondersQuery, AutorespondersQueryVariables>(
        AutorespondersDocument, variables
      );
      const conn = response.autoresponders;
      return new PlainConnection<AutoresponderModel>({
        nodes: conn.edges.map(e => new AutoresponderModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.autoresponders(paginationVariables(variables, cursor) as AutorespondersQueryVariables),
      });
    },

    async billingPlans(variables: BillingPlansQueryVariables): Promise<PlainConnection<BillingPlanModel>> {
      const response = await _client.request<BillingPlansQuery, BillingPlansQueryVariables>(
        BillingPlansDocument, variables
      );
      const conn = response.billingPlans;
      return new PlainConnection<BillingPlanModel>({
        nodes: conn.edges.map(e => new BillingPlanModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.billingPlans(paginationVariables(variables, cursor) as BillingPlansQueryVariables),
      });
    },

    async broadcast(variables: BroadcastQueryVariables): Promise<BroadcastModel> {
      const response = await _client.request<BroadcastQuery, BroadcastQueryVariables>(
        BroadcastDocument, variables
      );
      if (!response.broadcast) {
        throw new Error("broadcast not found");
      }
      return new BroadcastModel(_client, response.broadcast);
    },

    async broadcastAudience(variables: BroadcastAudienceQueryVariables): Promise<BroadcastAudienceModel> {
      const response = await _client.request<BroadcastAudienceQuery, BroadcastAudienceQueryVariables>(
        BroadcastAudienceDocument, variables
      );
      if (!response.broadcastAudience) {
        throw new Error("broadcastAudience not found");
      }
      return new BroadcastAudienceModel(_client, response.broadcastAudience);
    },

    async broadcastAudiences(variables: BroadcastAudiencesQueryVariables): Promise<PlainConnection<BroadcastAudienceModel>> {
      const response = await _client.request<BroadcastAudiencesQuery, BroadcastAudiencesQueryVariables>(
        BroadcastAudiencesDocument, variables
      );
      const conn = response.broadcastAudiences;
      return new PlainConnection<BroadcastAudienceModel>({
        nodes: conn.edges.map(e => new BroadcastAudienceModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.broadcastAudiences(paginationVariables(variables, cursor) as BroadcastAudiencesQueryVariables),
      });
    },

    async broadcastRecipientUnsubscribes(variables: BroadcastRecipientUnsubscribesQueryVariables): Promise<PlainConnection<BroadcastRecipientUnsubscribeModel>> {
      const response = await _client.request<BroadcastRecipientUnsubscribesQuery, BroadcastRecipientUnsubscribesQueryVariables>(
        BroadcastRecipientUnsubscribesDocument, variables
      );
      const conn = response.broadcastRecipientUnsubscribes;
      return new PlainConnection<BroadcastRecipientUnsubscribeModel>({
        nodes: conn.edges.map(e => new BroadcastRecipientUnsubscribeModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.broadcastRecipientUnsubscribes(paginationVariables(variables, cursor) as BroadcastRecipientUnsubscribesQueryVariables),
      });
    },

    async broadcastSendTargetRecipients(variables: BroadcastSendTargetRecipientsQueryVariables): Promise<BroadcastSendTargetRecipientsModel> {
      const response = await _client.request<BroadcastSendTargetRecipientsQuery, BroadcastSendTargetRecipientsQueryVariables>(
        BroadcastSendTargetRecipientsDocument, variables
      );
      return new BroadcastSendTargetRecipientsModel(_client, response.broadcastSendTargetRecipients);
    },

    async broadcasts(variables: BroadcastsQueryVariables): Promise<PlainConnection<BroadcastModel>> {
      const response = await _client.request<BroadcastsQuery, BroadcastsQueryVariables>(
        BroadcastsDocument, variables
      );
      const conn = response.broadcasts;
      return new PlainConnection<BroadcastModel>({
        nodes: conn.edges.map(e => new BroadcastModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.broadcasts(paginationVariables(variables, cursor) as BroadcastsQueryVariables),
      });
    },

    /** @deprecated Use businessHoursSchedules instead. */
    async businessHours(): Promise<BusinessHoursModel> {
      const response = await _client.request<BusinessHoursQuery, Record<string, never>>(
        BusinessHoursDocument
      );
      if (!response.businessHours) {
        throw new Error("businessHours not found");
      }
      return new BusinessHoursModel(_client, response.businessHours);
    },

    async businessHoursOverride(variables: BusinessHoursOverrideQueryVariables): Promise<BusinessHoursOverrideModel> {
      const response = await _client.request<BusinessHoursOverrideQuery, BusinessHoursOverrideQueryVariables>(
        BusinessHoursOverrideDocument, variables
      );
      if (!response.businessHoursOverride) {
        throw new Error("businessHoursOverride not found");
      }
      return new BusinessHoursOverrideModel(_client, response.businessHoursOverride);
    },

    async businessHoursOverrides(variables: BusinessHoursOverridesQueryVariables): Promise<PlainConnection<BusinessHoursOverrideModel>> {
      const response = await _client.request<BusinessHoursOverridesQuery, BusinessHoursOverridesQueryVariables>(
        BusinessHoursOverridesDocument, variables
      );
      const conn = response.businessHoursOverrides;
      return new PlainConnection<BusinessHoursOverrideModel>({
        nodes: conn.edges.map(e => new BusinessHoursOverrideModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.businessHoursOverrides(paginationVariables(variables, cursor) as BusinessHoursOverridesQueryVariables),
      });
    },

    async businessHoursSchedule(variables: BusinessHoursScheduleQueryVariables): Promise<BusinessHoursScheduleModel> {
      const response = await _client.request<BusinessHoursScheduleQuery, BusinessHoursScheduleQueryVariables>(
        BusinessHoursScheduleDocument, variables
      );
      if (!response.businessHoursSchedule) {
        throw new Error("businessHoursSchedule not found");
      }
      return new BusinessHoursScheduleModel(_client, response.businessHoursSchedule);
    },

    async businessHoursSchedules(variables: BusinessHoursSchedulesQueryVariables): Promise<PlainConnection<BusinessHoursScheduleModel>> {
      const response = await _client.request<BusinessHoursSchedulesQuery, BusinessHoursSchedulesQueryVariables>(
        BusinessHoursSchedulesDocument, variables
      );
      const conn = response.businessHoursSchedules;
      return new PlainConnection<BusinessHoursScheduleModel>({
        nodes: conn.edges.map(e => new BusinessHoursScheduleModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.businessHoursSchedules(paginationVariables(variables, cursor) as BusinessHoursSchedulesQueryVariables),
      });
    },

    /** @deprecated Use businessHoursSchedules instead. */
    async businessHoursSlots(): Promise<BusinessHoursSlotModel[]> {
      const response = await _client.request<BusinessHoursSlotsQuery, Record<string, never>>(
        BusinessHoursSlotsDocument
      );
      return (response.businessHoursSlots ?? []).map(d => new BusinessHoursSlotModel(_client, d));
    },

    async chatApp(variables: ChatAppQueryVariables): Promise<ChatAppModel> {
      const response = await _client.request<ChatAppQuery, ChatAppQueryVariables>(
        ChatAppDocument, variables
      );
      if (!response.chatApp) {
        throw new Error("chatApp not found");
      }
      return new ChatAppModel(_client, response.chatApp);
    },

    async chatAppSecret(variables: ChatAppSecretQueryVariables): Promise<ChatAppHiddenSecretModel> {
      const response = await _client.request<ChatAppSecretQuery, ChatAppSecretQueryVariables>(
        ChatAppSecretDocument, variables
      );
      if (!response.chatAppSecret) {
        throw new Error("chatAppSecret not found");
      }
      return new ChatAppHiddenSecretModel(_client, response.chatAppSecret);
    },

    async chatApps(variables: ChatAppsQueryVariables): Promise<PlainConnection<ChatAppModel>> {
      const response = await _client.request<ChatAppsQuery, ChatAppsQueryVariables>(
        ChatAppsDocument, variables
      );
      const conn = response.chatApps;
      return new PlainConnection<ChatAppModel>({
        nodes: conn.edges.map(e => new ChatAppModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.chatApps(paginationVariables(variables, cursor) as ChatAppsQueryVariables),
      });
    },

    /** @deprecated Use accounts instead */
    async companies(variables: CompaniesQueryVariables): Promise<PlainConnection<CompanyModel>> {
      const response = await _client.request<CompaniesQuery, CompaniesQueryVariables>(
        CompaniesDocument, variables
      );
      const conn = response.companies;
      return new PlainConnection<CompanyModel>({
        nodes: conn.edges.map(e => new CompanyModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.companies(paginationVariables(variables, cursor) as CompaniesQueryVariables),
      });
    },

    /** @deprecated Use account instead */
    async company(variables: CompanyQueryVariables): Promise<CompanyModel> {
      const response = await _client.request<CompanyQuery, CompanyQueryVariables>(
        CompanyDocument, variables
      );
      if (!response.company) {
        throw new Error("company not found");
      }
      return new CompanyModel(_client, response.company);
    },

    async connectedDiscordChannels(variables: ConnectedDiscordChannelsQueryVariables): Promise<PlainConnection<ConnectedDiscordChannelModel>> {
      const response = await _client.request<ConnectedDiscordChannelsQuery, ConnectedDiscordChannelsQueryVariables>(
        ConnectedDiscordChannelsDocument, variables
      );
      const conn = response.connectedDiscordChannels;
      return new PlainConnection<ConnectedDiscordChannelModel>({
        nodes: conn.edges.map(e => new ConnectedDiscordChannelModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.connectedDiscordChannels(paginationVariables(variables, cursor) as ConnectedDiscordChannelsQueryVariables),
      });
    },

    async connectedMSTeamsChannels(variables: ConnectedMsTeamsChannelsQueryVariables): Promise<PlainConnection<ConnectedMSTeamsChannelModel>> {
      const response = await _client.request<ConnectedMsTeamsChannelsQuery, ConnectedMsTeamsChannelsQueryVariables>(
        ConnectedMsTeamsChannelsDocument, variables
      );
      const conn = response.connectedMSTeamsChannels;
      return new PlainConnection<ConnectedMSTeamsChannelModel>({
        nodes: conn.edges.map(e => new ConnectedMSTeamsChannelModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.connectedMSTeamsChannels(paginationVariables(variables, cursor) as ConnectedMsTeamsChannelsQueryVariables),
      });
    },

    async connectedSlackChannel(variables: ConnectedSlackChannelQueryVariables): Promise<ConnectedSlackChannelModel> {
      const response = await _client.request<ConnectedSlackChannelQuery, ConnectedSlackChannelQueryVariables>(
        ConnectedSlackChannelDocument, variables
      );
      if (!response.connectedSlackChannel) {
        throw new Error("connectedSlackChannel not found");
      }
      return new ConnectedSlackChannelModel(_client, response.connectedSlackChannel);
    },

    async connectedSlackChannelIngestionSettings(variables: ConnectedSlackChannelIngestionSettingsQueryVariables): Promise<NonNullable<ConnectedSlackChannelIngestionSettingsQuery["connectedSlackChannelIngestionSettings"]>> {
      const response = await _client.request<ConnectedSlackChannelIngestionSettingsQuery, ConnectedSlackChannelIngestionSettingsQueryVariables>(
        ConnectedSlackChannelIngestionSettingsDocument, variables
      );
      if (!response.connectedSlackChannelIngestionSettings) {
        throw new Error("connectedSlackChannelIngestionSettings not found");
      }
      return response.connectedSlackChannelIngestionSettings;
    },

    async connectedSlackChannels(variables: ConnectedSlackChannelsQueryVariables): Promise<PlainConnection<ConnectedSlackChannelModel>> {
      const response = await _client.request<ConnectedSlackChannelsQuery, ConnectedSlackChannelsQueryVariables>(
        ConnectedSlackChannelsDocument, variables
      );
      const conn = response.connectedSlackChannels;
      return new PlainConnection<ConnectedSlackChannelModel>({
        nodes: conn.edges.map(e => new ConnectedSlackChannelModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.connectedSlackChannels(paginationVariables(variables, cursor) as ConnectedSlackChannelsQueryVariables),
      });
    },

    async creditSpend(variables: CreditSpendQueryVariables): Promise<PlainConnection<CreditSpendItemModel>> {
      const response = await _client.request<CreditSpendQuery, CreditSpendQueryVariables>(
        CreditSpendDocument, variables
      );
      const conn = response.creditSpend;
      return new PlainConnection<CreditSpendItemModel>({
        nodes: conn.edges.map(e => new CreditSpendItemModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.creditSpend(paginationVariables(variables, cursor) as CreditSpendQueryVariables),
      });
    },

    async cursorRepositories(variables: CursorRepositoriesQueryVariables): Promise<CursorRepositoriesQuery["cursorRepositories"]> {
      const response = await _client.request<CursorRepositoriesQuery, CursorRepositoriesQueryVariables>(
        CursorRepositoriesDocument, variables
      );
      return response.cursorRepositories;
    },

    async customRole(variables: CustomRoleQueryVariables): Promise<CustomRoleModel> {
      const response = await _client.request<CustomRoleQuery, CustomRoleQueryVariables>(
        CustomRoleDocument, variables
      );
      if (!response.customRole) {
        throw new Error("customRole not found");
      }
      return new CustomRoleModel(_client, response.customRole);
    },

    async customRoles(variables: CustomRolesQueryVariables): Promise<PlainConnection<CustomRoleModel>> {
      const response = await _client.request<CustomRolesQuery, CustomRolesQueryVariables>(
        CustomRolesDocument, variables
      );
      const conn = response.customRoles;
      return new PlainConnection<CustomRoleModel>({
        nodes: conn.edges.map(e => new CustomRoleModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.customRoles(paginationVariables(variables, cursor) as CustomRolesQueryVariables),
      });
    },

    async customer(variables: CustomerQueryVariables): Promise<CustomerModel> {
      const response = await _client.request<CustomerQuery, CustomerQueryVariables>(
        CustomerDocument, variables
      );
      if (!response.customer) {
        throw new Error("customer not found");
      }
      return new CustomerModel(_client, response.customer);
    },

    async customerByEmail(variables: CustomerByEmailQueryVariables): Promise<CustomerModel> {
      const response = await _client.request<CustomerByEmailQuery, CustomerByEmailQueryVariables>(
        CustomerByEmailDocument, variables
      );
      if (!response.customerByEmail) {
        throw new Error("customerByEmail not found");
      }
      return new CustomerModel(_client, response.customerByEmail);
    },

    async customerByExternalId(variables: CustomerByExternalIdQueryVariables): Promise<CustomerModel> {
      const response = await _client.request<CustomerByExternalIdQuery, CustomerByExternalIdQueryVariables>(
        CustomerByExternalIdDocument, variables
      );
      if (!response.customerByExternalId) {
        throw new Error("customerByExternalId not found");
      }
      return new CustomerModel(_client, response.customerByExternalId);
    },

    async customerCardConfig(variables: CustomerCardConfigQueryVariables): Promise<CustomerCardConfigModel> {
      const response = await _client.request<CustomerCardConfigQuery, CustomerCardConfigQueryVariables>(
        CustomerCardConfigDocument, variables
      );
      if (!response.customerCardConfig) {
        throw new Error("customerCardConfig not found");
      }
      return new CustomerCardConfigModel(_client, response.customerCardConfig);
    },

    async customerCardConfigs(): Promise<CustomerCardConfigModel[]> {
      const response = await _client.request<CustomerCardConfigsQuery, Record<string, never>>(
        CustomerCardConfigsDocument
      );
      return (response.customerCardConfigs ?? []).map(d => new CustomerCardConfigModel(_client, d));
    },

    async customerCardInstances(variables: CustomerCardInstancesQueryVariables): Promise<CustomerCardInstancesQuery["customerCardInstances"]> {
      const response = await _client.request<CustomerCardInstancesQuery, CustomerCardInstancesQueryVariables>(
        CustomerCardInstancesDocument, variables
      );
      return response.customerCardInstances;
    },

    async customerGroup(variables: CustomerGroupQueryVariables): Promise<CustomerGroupModel> {
      const response = await _client.request<CustomerGroupQuery, CustomerGroupQueryVariables>(
        CustomerGroupDocument, variables
      );
      if (!response.customerGroup) {
        throw new Error("customerGroup not found");
      }
      return new CustomerGroupModel(_client, response.customerGroup);
    },

    async customerGroups(variables: CustomerGroupsQueryVariables): Promise<PlainConnection<CustomerGroupModel>> {
      const response = await _client.request<CustomerGroupsQuery, CustomerGroupsQueryVariables>(
        CustomerGroupsDocument, variables
      );
      const conn = response.customerGroups;
      return new PlainConnection<CustomerGroupModel>({
        nodes: conn.edges.map(e => new CustomerGroupModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.customerGroups(paginationVariables(variables, cursor) as CustomerGroupsQueryVariables),
      });
    },

    async customerSurvey(variables: CustomerSurveyQueryVariables): Promise<CustomerSurveyModel> {
      const response = await _client.request<CustomerSurveyQuery, CustomerSurveyQueryVariables>(
        CustomerSurveyDocument, variables
      );
      if (!response.customerSurvey) {
        throw new Error("customerSurvey not found");
      }
      return new CustomerSurveyModel(_client, response.customerSurvey);
    },

    async customerSurveys(variables: CustomerSurveysQueryVariables): Promise<PlainConnection<CustomerSurveyModel>> {
      const response = await _client.request<CustomerSurveysQuery, CustomerSurveysQueryVariables>(
        CustomerSurveysDocument, variables
      );
      const conn = response.customerSurveys;
      return new PlainConnection<CustomerSurveyModel>({
        nodes: conn.edges.map(e => new CustomerSurveyModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.customerSurveys(paginationVariables(variables, cursor) as CustomerSurveysQueryVariables),
      });
    },

    async customers(variables: CustomersQueryVariables): Promise<PlainConnection<CustomerModel>> {
      const response = await _client.request<CustomersQuery, CustomersQueryVariables>(
        CustomersDocument, variables
      );
      const conn = response.customers;
      return new PlainConnection<CustomerModel>({
        nodes: conn.edges.map(e => new CustomerModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.customers(paginationVariables(variables, cursor) as CustomersQueryVariables),
      });
    },

    async dashboard(variables: DashboardQueryVariables): Promise<DashboardModel> {
      const response = await _client.request<DashboardQuery, DashboardQueryVariables>(
        DashboardDocument, variables
      );
      if (!response.dashboard) {
        throw new Error("dashboard not found");
      }
      return new DashboardModel(_client, response.dashboard);
    },

    async dashboards(variables: DashboardsQueryVariables): Promise<PlainConnection<DashboardModel>> {
      const response = await _client.request<DashboardsQuery, DashboardsQueryVariables>(
        DashboardsDocument, variables
      );
      const conn = response.dashboards;
      return new PlainConnection<DashboardModel>({
        nodes: conn.edges.map(e => new DashboardModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.dashboards(paginationVariables(variables, cursor) as DashboardsQueryVariables),
      });
    },

    async deletedThreads(variables: DeletedThreadsQueryVariables): Promise<PlainConnection<DeletedThreadModel>> {
      const response = await _client.request<DeletedThreadsQuery, DeletedThreadsQueryVariables>(
        DeletedThreadsDocument, variables
      );
      const conn = response.deletedThreads;
      return new PlainConnection<DeletedThreadModel>({
        nodes: conn.edges.map(e => new DeletedThreadModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.deletedThreads(paginationVariables(variables, cursor) as DeletedThreadsQueryVariables),
      });
    },

    async discussion(variables: DiscussionQueryVariables): Promise<ThreadDiscussionModel> {
      const response = await _client.request<DiscussionQuery, DiscussionQueryVariables>(
        DiscussionDocument, variables
      );
      if (!response.discussion) {
        throw new Error("discussion not found");
      }
      return new ThreadDiscussionModel(_client, response.discussion);
    },

    async discussions(variables: DiscussionsQueryVariables): Promise<PlainConnection<ThreadDiscussionModel>> {
      const response = await _client.request<DiscussionsQuery, DiscussionsQueryVariables>(
        DiscussionsDocument, variables
      );
      const conn = response.discussions;
      return new PlainConnection<ThreadDiscussionModel>({
        nodes: conn.edges.map(e => new ThreadDiscussionModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.discussions(paginationVariables(variables, cursor) as DiscussionsQueryVariables),
      });
    },

    async emailSuppression(variables: EmailSuppressionQueryVariables): Promise<EmailSuppressionModel> {
      const response = await _client.request<EmailSuppressionQuery, EmailSuppressionQueryVariables>(
        EmailSuppressionDocument, variables
      );
      if (!response.emailSuppression) {
        throw new Error("emailSuppression not found");
      }
      return new EmailSuppressionModel(_client, response.emailSuppression);
    },

    async enabledAiToneRulesText(): Promise<NonNullable<EnabledAiToneRulesTextQuery["enabledAiToneRulesText"]>> {
      const response = await _client.request<EnabledAiToneRulesTextQuery, Record<string, never>>(
        EnabledAiToneRulesTextDocument
      );
      if (!response.enabledAiToneRulesText) {
        throw new Error("enabledAiToneRulesText not found");
      }
      return response.enabledAiToneRulesText;
    },

    async escalationPath(variables: EscalationPathQueryVariables): Promise<EscalationPathModel> {
      const response = await _client.request<EscalationPathQuery, EscalationPathQueryVariables>(
        EscalationPathDocument, variables
      );
      if (!response.escalationPath) {
        throw new Error("escalationPath not found");
      }
      return new EscalationPathModel(_client, response.escalationPath);
    },

    async escalationPaths(variables: EscalationPathsQueryVariables): Promise<PlainConnection<EscalationPathModel>> {
      const response = await _client.request<EscalationPathsQuery, EscalationPathsQueryVariables>(
        EscalationPathsDocument, variables
      );
      const conn = response.escalationPaths;
      return new PlainConnection<EscalationPathModel>({
        nodes: conn.edges.map(e => new EscalationPathModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.escalationPaths(paginationVariables(variables, cursor) as EscalationPathsQueryVariables),
      });
    },

    async generatedReplies(variables: GeneratedRepliesQueryVariables): Promise<GeneratedReplyModel[]> {
      const response = await _client.request<GeneratedRepliesQuery, GeneratedRepliesQueryVariables>(
        GeneratedRepliesDocument, variables
      );
      return (response.generatedReplies ?? []).map(d => new GeneratedReplyModel(_client, d));
    },

    async generatedReplyState(variables: GeneratedReplyStateQueryVariables): Promise<NonNullable<GeneratedReplyStateQuery["generatedReplyState"]>> {
      const response = await _client.request<GeneratedReplyStateQuery, GeneratedReplyStateQueryVariables>(
        GeneratedReplyStateDocument, variables
      );
      if (!response.generatedReplyState) {
        throw new Error("generatedReplyState not found");
      }
      return response.generatedReplyState;
    },

    async getMSTeamsMembersForChannel(variables: GetMsTeamsMembersForChannelQueryVariables): Promise<MSTeamsChannelMembersModel> {
      const response = await _client.request<GetMsTeamsMembersForChannelQuery, GetMsTeamsMembersForChannelQueryVariables>(
        GetMsTeamsMembersForChannelDocument, variables
      );
      return new MSTeamsChannelMembersModel(_client, response.getMSTeamsMembersForChannel);
    },

    async githubUserAuthIntegration(): Promise<GithubUserAuthIntegrationModel> {
      const response = await _client.request<GithubUserAuthIntegrationQuery, Record<string, never>>(
        GithubUserAuthIntegrationDocument
      );
      if (!response.githubUserAuthIntegration) {
        throw new Error("githubUserAuthIntegration not found");
      }
      return new GithubUserAuthIntegrationModel(_client, response.githubUserAuthIntegration);
    },

    /** @deprecated Use `threadHeatmapMetric` instead — it supports filtering and group-by. */
    async heatmapMetric(variables: HeatmapMetricQueryVariables): Promise<HeatmapMetricModel> {
      const response = await _client.request<HeatmapMetricQuery, HeatmapMetricQueryVariables>(
        HeatmapMetricDocument, variables
      );
      if (!response.heatmapMetric) {
        throw new Error("heatmapMetric not found");
      }
      return new HeatmapMetricModel(_client, response.heatmapMetric);
    },

    async helpCenter(variables: HelpCenterQueryVariables): Promise<HelpCenterModel> {
      const response = await _client.request<HelpCenterQuery, HelpCenterQueryVariables>(
        HelpCenterDocument, variables
      );
      if (!response.helpCenter) {
        throw new Error("helpCenter not found");
      }
      return new HelpCenterModel(_client, response.helpCenter);
    },

    async helpCenterAiConversation(variables: HelpCenterAiConversationQueryVariables): Promise<HelpCenterAiConversationModel> {
      const response = await _client.request<HelpCenterAiConversationQuery, HelpCenterAiConversationQueryVariables>(
        HelpCenterAiConversationDocument, variables
      );
      if (!response.helpCenterAiConversation) {
        throw new Error("helpCenterAiConversation not found");
      }
      return new HelpCenterAiConversationModel(_client, response.helpCenterAiConversation);
    },

    async helpCenterAiConversations(variables: HelpCenterAiConversationsQueryVariables): Promise<PlainConnection<HelpCenterAiConversationModel>> {
      const response = await _client.request<HelpCenterAiConversationsQuery, HelpCenterAiConversationsQueryVariables>(
        HelpCenterAiConversationsDocument, variables
      );
      const conn = response.helpCenterAiConversations;
      return new PlainConnection<HelpCenterAiConversationModel>({
        nodes: conn.edges.map(e => new HelpCenterAiConversationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.helpCenterAiConversations(paginationVariables(variables, cursor) as HelpCenterAiConversationsQueryVariables),
      });
    },

    async helpCenterArticle(variables: HelpCenterArticleQueryVariables): Promise<HelpCenterArticleModel> {
      const response = await _client.request<HelpCenterArticleQuery, HelpCenterArticleQueryVariables>(
        HelpCenterArticleDocument, variables
      );
      if (!response.helpCenterArticle) {
        throw new Error("helpCenterArticle not found");
      }
      return new HelpCenterArticleModel(_client, response.helpCenterArticle);
    },

    async helpCenterArticleBySlug(variables: HelpCenterArticleBySlugQueryVariables): Promise<HelpCenterArticleModel> {
      const response = await _client.request<HelpCenterArticleBySlugQuery, HelpCenterArticleBySlugQueryVariables>(
        HelpCenterArticleBySlugDocument, variables
      );
      if (!response.helpCenterArticleBySlug) {
        throw new Error("helpCenterArticleBySlug not found");
      }
      return new HelpCenterArticleModel(_client, response.helpCenterArticleBySlug);
    },

    async helpCenterArticleGroup(variables: HelpCenterArticleGroupQueryVariables): Promise<HelpCenterArticleGroupModel> {
      const response = await _client.request<HelpCenterArticleGroupQuery, HelpCenterArticleGroupQueryVariables>(
        HelpCenterArticleGroupDocument, variables
      );
      if (!response.helpCenterArticleGroup) {
        throw new Error("helpCenterArticleGroup not found");
      }
      return new HelpCenterArticleGroupModel(_client, response.helpCenterArticleGroup);
    },

    async helpCenterArticleGroupBySlug(variables: HelpCenterArticleGroupBySlugQueryVariables): Promise<HelpCenterArticleGroupModel> {
      const response = await _client.request<HelpCenterArticleGroupBySlugQuery, HelpCenterArticleGroupBySlugQueryVariables>(
        HelpCenterArticleGroupBySlugDocument, variables
      );
      if (!response.helpCenterArticleGroupBySlug) {
        throw new Error("helpCenterArticleGroupBySlug not found");
      }
      return new HelpCenterArticleGroupModel(_client, response.helpCenterArticleGroupBySlug);
    },

    async helpCenterIndex(variables: HelpCenterIndexQueryVariables): Promise<HelpCenterIndexModel> {
      const response = await _client.request<HelpCenterIndexQuery, HelpCenterIndexQueryVariables>(
        HelpCenterIndexDocument, variables
      );
      if (!response.helpCenterIndex) {
        throw new Error("helpCenterIndex not found");
      }
      return new HelpCenterIndexModel(_client, response.helpCenterIndex);
    },

    async helpCenters(variables: HelpCentersQueryVariables): Promise<PlainConnection<HelpCenterModel>> {
      const response = await _client.request<HelpCentersQuery, HelpCentersQueryVariables>(
        HelpCentersDocument, variables
      );
      const conn = response.helpCenters;
      return new PlainConnection<HelpCenterModel>({
        nodes: conn.edges.map(e => new HelpCenterModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.helpCenters(paginationVariables(variables, cursor) as HelpCentersQueryVariables),
      });
    },

    async importJobDefinition(variables: ImportJobDefinitionQueryVariables): Promise<ImportJobDefinitionModel> {
      const response = await _client.request<ImportJobDefinitionQuery, ImportJobDefinitionQueryVariables>(
        ImportJobDefinitionDocument, variables
      );
      if (!response.importJobDefinition) {
        throw new Error("importJobDefinition not found");
      }
      return new ImportJobDefinitionModel(_client, response.importJobDefinition);
    },

    async importJobs(variables: ImportJobsQueryVariables): Promise<PlainConnection<ImportJobModel>> {
      const response = await _client.request<ImportJobsQuery, ImportJobsQueryVariables>(
        ImportJobsDocument, variables
      );
      const conn = response.importJobs;
      return new PlainConnection<ImportJobModel>({
        nodes: conn.edges.map(e => new ImportJobModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.importJobs(paginationVariables(variables, cursor) as ImportJobsQueryVariables),
      });
    },

    async importerAccountLists(variables: ImporterAccountListsQueryVariables): Promise<ImporterAccountListsQuery["importerAccountLists"]> {
      const response = await _client.request<ImporterAccountListsQuery, ImporterAccountListsQueryVariables>(
        ImporterAccountListsDocument, variables
      );
      return response.importerAccountLists;
    },

    /** @deprecated Use importerAccountLists instead */
    async importerTenantLists(variables: ImporterTenantListsQueryVariables): Promise<ImporterTenantListsQuery["importerTenantLists"]> {
      const response = await _client.request<ImporterTenantListsQuery, ImporterTenantListsQueryVariables>(
        ImporterTenantListsDocument, variables
      );
      return response.importerTenantLists;
    },

    async indexedDocuments(variables: IndexedDocumentsQueryVariables): Promise<PlainConnection<IndexedDocumentModel>> {
      const response = await _client.request<IndexedDocumentsQuery, IndexedDocumentsQueryVariables>(
        IndexedDocumentsDocument, variables
      );
      const conn = response.indexedDocuments;
      return new PlainConnection<IndexedDocumentModel>({
        nodes: conn.edges.map(e => new IndexedDocumentModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.indexedDocuments(paginationVariables(variables, cursor) as IndexedDocumentsQueryVariables),
      });
    },

    async interpolationVariables(): Promise<InterpolationVariablesQuery["interpolationVariables"]> {
      const response = await _client.request<InterpolationVariablesQuery, Record<string, never>>(
        InterpolationVariablesDocument
      );
      return response.interpolationVariables;
    },

    async issueTrackerFields(variables: IssueTrackerFieldsQueryVariables): Promise<IssueTrackerFieldModel[]> {
      const response = await _client.request<IssueTrackerFieldsQuery, IssueTrackerFieldsQueryVariables>(
        IssueTrackerFieldsDocument, variables
      );
      return (response.issueTrackerFields ?? []).map(d => new IssueTrackerFieldModel(_client, d));
    },

    async knowledgeGap(variables: KnowledgeGapQueryVariables): Promise<KnowledgeGapModel> {
      const response = await _client.request<KnowledgeGapQuery, KnowledgeGapQueryVariables>(
        KnowledgeGapDocument, variables
      );
      if (!response.knowledgeGap) {
        throw new Error("knowledgeGap not found");
      }
      return new KnowledgeGapModel(_client, response.knowledgeGap);
    },

    async knowledgeGaps(variables: KnowledgeGapsQueryVariables): Promise<PlainConnection<KnowledgeGapModel>> {
      const response = await _client.request<KnowledgeGapsQuery, KnowledgeGapsQueryVariables>(
        KnowledgeGapsDocument, variables
      );
      const conn = response.knowledgeGaps;
      return new PlainConnection<KnowledgeGapModel>({
        nodes: conn.edges.map(e => new KnowledgeGapModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.knowledgeGaps(paginationVariables(variables, cursor) as KnowledgeGapsQueryVariables),
      });
    },

    async knowledgeSource(variables: KnowledgeSourceQueryVariables): Promise<NonNullable<KnowledgeSourceQuery["knowledgeSource"]>> {
      const response = await _client.request<KnowledgeSourceQuery, KnowledgeSourceQueryVariables>(
        KnowledgeSourceDocument, variables
      );
      if (!response.knowledgeSource) {
        throw new Error("knowledgeSource not found");
      }
      return response.knowledgeSource;
    },

    async knowledgeSourceCitationsByThread(variables: KnowledgeSourceCitationsByThreadQueryVariables): Promise<KnowledgeSourceCitationModel[]> {
      const response = await _client.request<KnowledgeSourceCitationsByThreadQuery, KnowledgeSourceCitationsByThreadQueryVariables>(
        KnowledgeSourceCitationsByThreadDocument, variables
      );
      return (response.knowledgeSourceCitationsByThread ?? []).map(d => new KnowledgeSourceCitationModel(_client, d));
    },

    async knowledgeSources(variables: KnowledgeSourcesQueryVariables): Promise<KnowledgeSourcesQuery["knowledgeSources"]> {
      const response = await _client.request<KnowledgeSourcesQuery, KnowledgeSourcesQueryVariables>(
        KnowledgeSourcesDocument, variables
      );
      return response.knowledgeSources;
    },

    async labelType(variables: LabelTypeQueryVariables): Promise<LabelTypeModel> {
      const response = await _client.request<LabelTypeQuery, LabelTypeQueryVariables>(
        LabelTypeDocument, variables
      );
      if (!response.labelType) {
        throw new Error("labelType not found");
      }
      return new LabelTypeModel(_client, response.labelType);
    },

    async labelTypeByExternalId(variables: LabelTypeByExternalIdQueryVariables): Promise<LabelTypeModel> {
      const response = await _client.request<LabelTypeByExternalIdQuery, LabelTypeByExternalIdQueryVariables>(
        LabelTypeByExternalIdDocument, variables
      );
      if (!response.labelTypeByExternalId) {
        throw new Error("labelTypeByExternalId not found");
      }
      return new LabelTypeModel(_client, response.labelTypeByExternalId);
    },

    async labelTypes(variables: LabelTypesQueryVariables): Promise<PlainConnection<LabelTypeModel>> {
      const response = await _client.request<LabelTypesQuery, LabelTypesQueryVariables>(
        LabelTypesDocument, variables
      );
      const conn = response.labelTypes;
      return new PlainConnection<LabelTypeModel>({
        nodes: conn.edges.map(e => new LabelTypeModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.labelTypes(paginationVariables(variables, cursor) as LabelTypesQueryVariables),
      });
    },

    async linearAppIntegration(): Promise<WorkspaceLinearIntegrationModel> {
      const response = await _client.request<LinearAppIntegrationQuery, Record<string, never>>(
        LinearAppIntegrationDocument
      );
      if (!response.linearAppIntegration) {
        throw new Error("linearAppIntegration not found");
      }
      return new WorkspaceLinearIntegrationModel(_client, response.linearAppIntegration);
    },

    async machineUser(variables: MachineUserQueryVariables): Promise<MachineUserModel> {
      const response = await _client.request<MachineUserQuery, MachineUserQueryVariables>(
        MachineUserDocument, variables
      );
      if (!response.machineUser) {
        throw new Error("machineUser not found");
      }
      return new MachineUserModel(_client, response.machineUser);
    },

    async machineUsers(variables: MachineUsersQueryVariables): Promise<PlainConnection<MachineUserModel>> {
      const response = await _client.request<MachineUsersQuery, MachineUsersQueryVariables>(
        MachineUsersDocument, variables
      );
      const conn = response.machineUsers;
      return new PlainConnection<MachineUserModel>({
        nodes: conn.edges.map(e => new MachineUserModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.machineUsers(paginationVariables(variables, cursor) as MachineUsersQueryVariables),
      });
    },

    async myBillingRota(): Promise<NonNullable<MyBillingRotaQuery["myBillingRota"]>> {
      const response = await _client.request<MyBillingRotaQuery, Record<string, never>>(
        MyBillingRotaDocument
      );
      if (!response.myBillingRota) {
        throw new Error("myBillingRota not found");
      }
      return response.myBillingRota;
    },

    async myBillingSubscription(): Promise<BillingSubscriptionModel> {
      const response = await _client.request<MyBillingSubscriptionQuery, Record<string, never>>(
        MyBillingSubscriptionDocument
      );
      if (!response.myBillingSubscription) {
        throw new Error("myBillingSubscription not found");
      }
      return new BillingSubscriptionModel(_client, response.myBillingSubscription);
    },

    async myEmailSignature(): Promise<EmailSignatureModel> {
      const response = await _client.request<MyEmailSignatureQuery, Record<string, never>>(
        MyEmailSignatureDocument
      );
      if (!response.myEmailSignature) {
        throw new Error("myEmailSignature not found");
      }
      return new EmailSignatureModel(_client, response.myEmailSignature);
    },

    async myFavoritePages(variables: MyFavoritePagesQueryVariables): Promise<PlainConnection<FavoritePageModel>> {
      const response = await _client.request<MyFavoritePagesQuery, MyFavoritePagesQueryVariables>(
        MyFavoritePagesDocument, variables
      );
      const conn = response.myFavoritePages;
      return new PlainConnection<FavoritePageModel>({
        nodes: conn.edges.map(e => new FavoritePageModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.myFavoritePages(paginationVariables(variables, cursor) as MyFavoritePagesQueryVariables),
      });
    },

    async myInternalNotifications(variables: MyInternalNotificationsQueryVariables): Promise<PlainConnection<InternalNotificationModel>> {
      const response = await _client.request<MyInternalNotificationsQuery, MyInternalNotificationsQueryVariables>(
        MyInternalNotificationsDocument, variables
      );
      const conn = response.myInternalNotifications;
      return new PlainConnection<InternalNotificationModel>({
        nodes: conn.edges.map(e => new InternalNotificationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.myInternalNotifications(paginationVariables(variables, cursor) as MyInternalNotificationsQueryVariables),
      });
    },

    async myJiraIntegrationToken(): Promise<JiraIntegrationTokenModel> {
      const response = await _client.request<MyJiraIntegrationTokenQuery, Record<string, never>>(
        MyJiraIntegrationTokenDocument
      );
      if (!response.myJiraIntegrationToken) {
        throw new Error("myJiraIntegrationToken not found");
      }
      return new JiraIntegrationTokenModel(_client, response.myJiraIntegrationToken);
    },

    async myLinearInstallationInfo(variables: MyLinearInstallationInfoQueryVariables): Promise<MyLinearInstallationInfoQuery["myLinearInstallationInfo"]> {
      const response = await _client.request<MyLinearInstallationInfoQuery, MyLinearInstallationInfoQueryVariables>(
        MyLinearInstallationInfoDocument, variables
      );
      return response.myLinearInstallationInfo;
    },

    async myLinearIntegration(): Promise<UserLinearIntegrationModel> {
      const response = await _client.request<MyLinearIntegrationQuery, Record<string, never>>(
        MyLinearIntegrationDocument
      );
      if (!response.myLinearIntegration) {
        throw new Error("myLinearIntegration not found");
      }
      return new UserLinearIntegrationModel(_client, response.myLinearIntegration);
    },

    async myLinearIntegrationToken(): Promise<NonNullable<MyLinearIntegrationTokenQuery["myLinearIntegrationToken"]>> {
      const response = await _client.request<MyLinearIntegrationTokenQuery, Record<string, never>>(
        MyLinearIntegrationTokenDocument
      );
      if (!response.myLinearIntegrationToken) {
        throw new Error("myLinearIntegrationToken not found");
      }
      return response.myLinearIntegrationToken;
    },

    async myMSTeamsInstallationInfo(variables: MyMsTeamsInstallationInfoQueryVariables): Promise<MyMsTeamsInstallationInfoQuery["myMSTeamsInstallationInfo"]> {
      const response = await _client.request<MyMsTeamsInstallationInfoQuery, MyMsTeamsInstallationInfoQueryVariables>(
        MyMsTeamsInstallationInfoDocument, variables
      );
      return response.myMSTeamsInstallationInfo;
    },

    async myMSTeamsIntegration(): Promise<UserMSTeamsIntegrationModel> {
      const response = await _client.request<MyMsTeamsIntegrationQuery, Record<string, never>>(
        MyMsTeamsIntegrationDocument
      );
      if (!response.myMSTeamsIntegration) {
        throw new Error("myMSTeamsIntegration not found");
      }
      return new UserMSTeamsIntegrationModel(_client, response.myMSTeamsIntegration);
    },

    async myMachineUser(): Promise<MachineUserModel> {
      const response = await _client.request<MyMachineUserQuery, Record<string, never>>(
        MyMachineUserDocument
      );
      if (!response.myMachineUser) {
        throw new Error("myMachineUser not found");
      }
      return new MachineUserModel(_client, response.myMachineUser);
    },

    async myPermissions(): Promise<MyPermissionsQuery["myPermissions"]> {
      const response = await _client.request<MyPermissionsQuery, Record<string, never>>(
        MyPermissionsDocument
      );
      return response.myPermissions;
    },

    async mySlackInstallationInfo(variables: MySlackInstallationInfoQueryVariables): Promise<MySlackInstallationInfoQuery["mySlackInstallationInfo"]> {
      const response = await _client.request<MySlackInstallationInfoQuery, MySlackInstallationInfoQueryVariables>(
        MySlackInstallationInfoDocument, variables
      );
      return response.mySlackInstallationInfo;
    },

    async mySlackIntegration(): Promise<UserSlackIntegrationModel> {
      const response = await _client.request<MySlackIntegrationQuery, Record<string, never>>(
        MySlackIntegrationDocument
      );
      if (!response.mySlackIntegration) {
        throw new Error("mySlackIntegration not found");
      }
      return new UserSlackIntegrationModel(_client, response.mySlackIntegration);
    },

    async myUser(): Promise<UserModel> {
      const response = await _client.request<MyUserQuery, Record<string, never>>(
        MyUserDocument
      );
      if (!response.myUser) {
        throw new Error("myUser not found");
      }
      return new UserModel(_client, response.myUser);
    },

    async myUserAccount(): Promise<NonNullable<MyUserAccountQuery["myUserAccount"]>> {
      const response = await _client.request<MyUserAccountQuery, Record<string, never>>(
        MyUserAccountDocument
      );
      if (!response.myUserAccount) {
        throw new Error("myUserAccount not found");
      }
      return response.myUserAccount;
    },

    async myWorkspace(): Promise<WorkspaceModel> {
      const response = await _client.request<MyWorkspaceQuery, Record<string, never>>(
        MyWorkspaceDocument
      );
      if (!response.myWorkspace) {
        throw new Error("myWorkspace not found");
      }
      return new WorkspaceModel(_client, response.myWorkspace);
    },

    async myWorkspaceInvites(variables: MyWorkspaceInvitesQueryVariables): Promise<PlainConnection<WorkspaceInviteModel>> {
      const response = await _client.request<MyWorkspaceInvitesQuery, MyWorkspaceInvitesQueryVariables>(
        MyWorkspaceInvitesDocument, variables
      );
      const conn = response.myWorkspaceInvites;
      return new PlainConnection<WorkspaceInviteModel>({
        nodes: conn.edges.map(e => new WorkspaceInviteModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.myWorkspaceInvites(paginationVariables(variables, cursor) as MyWorkspaceInvitesQueryVariables),
      });
    },

    async myWorkspaces(variables: MyWorkspacesQueryVariables): Promise<PlainConnection<WorkspaceModel>> {
      const response = await _client.request<MyWorkspacesQuery, MyWorkspacesQueryVariables>(
        MyWorkspacesDocument, variables
      );
      const conn = response.myWorkspaces;
      return new PlainConnection<WorkspaceModel>({
        nodes: conn.edges.map(e => new WorkspaceModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.myWorkspaces(paginationVariables(variables, cursor) as MyWorkspacesQueryVariables),
      });
    },

    async oauthApp(variables: OauthAppQueryVariables): Promise<OAuthAppModel> {
      const response = await _client.request<OauthAppQuery, OauthAppQueryVariables>(
        OauthAppDocument, variables
      );
      if (!response.oauthApp) {
        throw new Error("oauthApp not found");
      }
      return new OAuthAppModel(_client, response.oauthApp);
    },

    async oauthApps(variables: OauthAppsQueryVariables): Promise<PlainConnection<OAuthAppModel>> {
      const response = await _client.request<OauthAppsQuery, OauthAppsQueryVariables>(
        OauthAppsDocument, variables
      );
      const conn = response.oauthApps;
      return new PlainConnection<OAuthAppModel>({
        nodes: conn.edges.map(e => new OAuthAppModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.oauthApps(paginationVariables(variables, cursor) as OauthAppsQueryVariables),
      });
    },

    async permissions(): Promise<PermissionsQuery["permissions"]> {
      const response = await _client.request<PermissionsQuery, Record<string, never>>(
        PermissionsDocument
      );
      return response.permissions;
    },

    async publicEventRequestBody(variables: PublicEventRequestBodyQueryVariables): Promise<NonNullable<PublicEventRequestBodyQuery["publicEventRequestBody"]>> {
      const response = await _client.request<PublicEventRequestBodyQuery, PublicEventRequestBodyQueryVariables>(
        PublicEventRequestBodyDocument, variables
      );
      if (!response.publicEventRequestBody) {
        throw new Error("publicEventRequestBody not found");
      }
      return response.publicEventRequestBody;
    },

    async relatedThreads(variables: RelatedThreadsQueryVariables): Promise<ThreadWithDistanceModel[]> {
      const response = await _client.request<RelatedThreadsQuery, RelatedThreadsQueryVariables>(
        RelatedThreadsDocument, variables
      );
      return (response.relatedThreads ?? []).map(d => new ThreadWithDistanceModel(_client, d));
    },

    async roles(variables: RolesQueryVariables): Promise<PlainConnection<RoleModel>> {
      const response = await _client.request<RolesQuery, RolesQueryVariables>(
        RolesDocument, variables
      );
      const conn = response.roles;
      return new PlainConnection<RoleModel>({
        nodes: conn.edges.map(e => new RoleModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.roles(paginationVariables(variables, cursor) as RolesQueryVariables),
      });
    },

    async savedThreadsView(variables: SavedThreadsViewQueryVariables): Promise<SavedThreadsViewModel> {
      const response = await _client.request<SavedThreadsViewQuery, SavedThreadsViewQueryVariables>(
        SavedThreadsViewDocument, variables
      );
      if (!response.savedThreadsView) {
        throw new Error("savedThreadsView not found");
      }
      return new SavedThreadsViewModel(_client, response.savedThreadsView);
    },

    async savedThreadsViews(variables: SavedThreadsViewsQueryVariables): Promise<PlainConnection<SavedThreadsViewModel>> {
      const response = await _client.request<SavedThreadsViewsQuery, SavedThreadsViewsQueryVariables>(
        SavedThreadsViewsDocument, variables
      );
      const conn = response.savedThreadsViews;
      return new PlainConnection<SavedThreadsViewModel>({
        nodes: conn.edges.map(e => new SavedThreadsViewModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.savedThreadsViews(paginationVariables(variables, cursor) as SavedThreadsViewsQueryVariables),
      });
    },

    async searchAccounts(variables: SearchAccountsQueryVariables): Promise<SearchAccountsQuery["searchAccounts"]> {
      const response = await _client.request<SearchAccountsQuery, SearchAccountsQueryVariables>(
        SearchAccountsDocument, variables
      );
      return response.searchAccounts;
    },

    async searchBroadcasts(variables: SearchBroadcastsQueryVariables): Promise<PlainConnection<BroadcastModel>> {
      const response = await _client.request<SearchBroadcastsQuery, SearchBroadcastsQueryVariables>(
        SearchBroadcastsDocument, variables
      );
      const conn = response.searchBroadcasts;
      return new PlainConnection<BroadcastModel>({
        nodes: conn.edges.map(e => new BroadcastModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.searchBroadcasts(paginationVariables(variables, cursor) as SearchBroadcastsQueryVariables),
      });
    },

    /** @deprecated Use searchAccounts instead */
    async searchCompanies(variables: SearchCompaniesQueryVariables): Promise<SearchCompaniesQuery["searchCompanies"]> {
      const response = await _client.request<SearchCompaniesQuery, SearchCompaniesQueryVariables>(
        SearchCompaniesDocument, variables
      );
      return response.searchCompanies;
    },

    async searchCustomers(variables: SearchCustomersQueryVariables): Promise<PlainConnection<CustomerModel>> {
      const response = await _client.request<SearchCustomersQuery, SearchCustomersQueryVariables>(
        SearchCustomersDocument, variables
      );
      const conn = response.searchCustomers;
      return new PlainConnection<CustomerModel>({
        nodes: conn.edges.map(e => new CustomerModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.searchCustomers(paginationVariables(variables, cursor) as SearchCustomersQueryVariables),
      });
    },

    async searchKnowledgeSources(variables: SearchKnowledgeSourcesQueryVariables): Promise<SearchKnowledgeSourcesQuery["searchKnowledgeSources"]> {
      const response = await _client.request<SearchKnowledgeSourcesQuery, SearchKnowledgeSourcesQueryVariables>(
        SearchKnowledgeSourcesDocument, variables
      );
      return response.searchKnowledgeSources;
    },

    async searchPlainHelpCenter(variables: SearchPlainHelpCenterQueryVariables): Promise<SearchPlainHelpCenterQuery["searchPlainHelpCenter"]> {
      const response = await _client.request<SearchPlainHelpCenterQuery, SearchPlainHelpCenterQueryVariables>(
        SearchPlainHelpCenterDocument, variables
      );
      return response.searchPlainHelpCenter;
    },

    async searchSlackUsers(variables: SearchSlackUsersQueryVariables): Promise<PlainConnection<SlackUserModel>> {
      const response = await _client.request<SearchSlackUsersQuery, SearchSlackUsersQueryVariables>(
        SearchSlackUsersDocument, variables
      );
      const conn = response.searchSlackUsers;
      return new PlainConnection<SlackUserModel>({
        nodes: conn.edges.map(e => new SlackUserModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.searchSlackUsers(paginationVariables(variables, cursor) as SearchSlackUsersQueryVariables),
      });
    },

    /** @deprecated Use searchAccounts instead */
    async searchTenants(variables: SearchTenantsQueryVariables): Promise<SearchTenantsQuery["searchTenants"]> {
      const response = await _client.request<SearchTenantsQuery, SearchTenantsQueryVariables>(
        SearchTenantsDocument, variables
      );
      return response.searchTenants;
    },

    async searchThreadLinkCandidates(variables: SearchThreadLinkCandidatesQueryVariables): Promise<PlainConnection<ThreadLinkCandidateModel>> {
      const response = await _client.request<SearchThreadLinkCandidatesQuery, SearchThreadLinkCandidatesQueryVariables>(
        SearchThreadLinkCandidatesDocument, variables
      );
      const conn = response.searchThreadLinkCandidates;
      return new PlainConnection<ThreadLinkCandidateModel>({
        nodes: conn.edges.map(e => new ThreadLinkCandidateModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.searchThreadLinkCandidates(paginationVariables(variables, cursor) as SearchThreadLinkCandidatesQueryVariables),
      });
    },

    async searchThreadSlackUsers(variables: SearchThreadSlackUsersQueryVariables): Promise<PlainConnection<SlackUserModel>> {
      const response = await _client.request<SearchThreadSlackUsersQuery, SearchThreadSlackUsersQueryVariables>(
        SearchThreadSlackUsersDocument, variables
      );
      const conn = response.searchThreadSlackUsers;
      return new PlainConnection<SlackUserModel>({
        nodes: conn.edges.map(e => new SlackUserModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.searchThreadSlackUsers(paginationVariables(variables, cursor) as SearchThreadSlackUsersQueryVariables),
      });
    },

    async searchThreads(variables: SearchThreadsQueryVariables): Promise<SearchThreadsQuery["searchThreads"]> {
      const response = await _client.request<SearchThreadsQuery, SearchThreadsQueryVariables>(
        SearchThreadsDocument, variables
      );
      return response.searchThreads;
    },

    async serviceAuthorization(variables: ServiceAuthorizationQueryVariables): Promise<ServiceAuthorizationModel> {
      const response = await _client.request<ServiceAuthorizationQuery, ServiceAuthorizationQueryVariables>(
        ServiceAuthorizationDocument, variables
      );
      if (!response.serviceAuthorization) {
        throw new Error("serviceAuthorization not found");
      }
      return new ServiceAuthorizationModel(_client, response.serviceAuthorization);
    },

    async serviceAuthorizations(variables: ServiceAuthorizationsQueryVariables): Promise<PlainConnection<ServiceAuthorizationModel>> {
      const response = await _client.request<ServiceAuthorizationsQuery, ServiceAuthorizationsQueryVariables>(
        ServiceAuthorizationsDocument, variables
      );
      const conn = response.serviceAuthorizations;
      return new PlainConnection<ServiceAuthorizationModel>({
        nodes: conn.edges.map(e => new ServiceAuthorizationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.serviceAuthorizations(paginationVariables(variables, cursor) as ServiceAuthorizationsQueryVariables),
      });
    },

    async serviceLevelAgreementPolicies(variables: ServiceLevelAgreementPoliciesQueryVariables): Promise<PlainConnection<ServiceLevelAgreementPolicyModel>> {
      const response = await _client.request<ServiceLevelAgreementPoliciesQuery, ServiceLevelAgreementPoliciesQueryVariables>(
        ServiceLevelAgreementPoliciesDocument, variables
      );
      const conn = response.serviceLevelAgreementPolicies;
      return new PlainConnection<ServiceLevelAgreementPolicyModel>({
        nodes: conn.edges.map(e => new ServiceLevelAgreementPolicyModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.serviceLevelAgreementPolicies(paginationVariables(variables, cursor) as ServiceLevelAgreementPoliciesQueryVariables),
      });
    },

    async serviceLevelAgreementPolicy(variables: ServiceLevelAgreementPolicyQueryVariables): Promise<ServiceLevelAgreementPolicyModel> {
      const response = await _client.request<ServiceLevelAgreementPolicyQuery, ServiceLevelAgreementPolicyQueryVariables>(
        ServiceLevelAgreementPolicyDocument, variables
      );
      if (!response.serviceLevelAgreementPolicy) {
        throw new Error("serviceLevelAgreementPolicy not found");
      }
      return new ServiceLevelAgreementPolicyModel(_client, response.serviceLevelAgreementPolicy);
    },

    async setting(variables: SettingQueryVariables): Promise<NonNullable<SettingQuery["setting"]>> {
      const response = await _client.request<SettingQuery, SettingQueryVariables>(
        SettingDocument, variables
      );
      if (!response.setting) {
        throw new Error("setting not found");
      }
      return response.setting;
    },

    async sidekickAvailableTools(): Promise<SidekickAvailableToolModel[]> {
      const response = await _client.request<SidekickAvailableToolsQuery, Record<string, never>>(
        SidekickAvailableToolsDocument
      );
      return (response.sidekickAvailableTools ?? []).map(d => new SidekickAvailableToolModel(_client, d));
    },

    async sidekickCreditBalance(): Promise<SidekickCreditBalanceModel> {
      const response = await _client.request<SidekickCreditBalanceQuery, Record<string, never>>(
        SidekickCreditBalanceDocument
      );
      return new SidekickCreditBalanceModel(_client, response.sidekickCreditBalance);
    },

    async sidekickCreditUsageByDay(variables: SidekickCreditUsageByDayQueryVariables): Promise<SidekickCreditUsageByDayQuery["sidekickCreditUsageByDay"]> {
      const response = await _client.request<SidekickCreditUsageByDayQuery, SidekickCreditUsageByDayQueryVariables>(
        SidekickCreditUsageByDayDocument, variables
      );
      return response.sidekickCreditUsageByDay;
    },

    async sidekickCustomSkill(variables: SidekickCustomSkillQueryVariables): Promise<SidekickCustomSkillModel> {
      const response = await _client.request<SidekickCustomSkillQuery, SidekickCustomSkillQueryVariables>(
        SidekickCustomSkillDocument, variables
      );
      if (!response.sidekickCustomSkill) {
        throw new Error("sidekickCustomSkill not found");
      }
      return new SidekickCustomSkillModel(_client, response.sidekickCustomSkill);
    },

    async sidekickGithubAccessibleRepos(variables: SidekickGithubAccessibleReposQueryVariables): Promise<SidekickGithubAccessibleReposQuery["sidekickGithubAccessibleRepos"]> {
      const response = await _client.request<SidekickGithubAccessibleReposQuery, SidekickGithubAccessibleReposQueryVariables>(
        SidekickGithubAccessibleReposDocument, variables
      );
      return response.sidekickGithubAccessibleRepos;
    },

    async sidekickGithubServiceConfig(variables: SidekickGithubServiceConfigQueryVariables): Promise<SidekickGithubServiceConfigModel> {
      const response = await _client.request<SidekickGithubServiceConfigQuery, SidekickGithubServiceConfigQueryVariables>(
        SidekickGithubServiceConfigDocument, variables
      );
      if (!response.sidekickGithubServiceConfig) {
        throw new Error("sidekickGithubServiceConfig not found");
      }
      return new SidekickGithubServiceConfigModel(_client, response.sidekickGithubServiceConfig);
    },

    async sidekickMcpServer(variables: SidekickMcpServerQueryVariables): Promise<SidekickMcpServerModel> {
      const response = await _client.request<SidekickMcpServerQuery, SidekickMcpServerQueryVariables>(
        SidekickMcpServerDocument, variables
      );
      if (!response.sidekickMcpServer) {
        throw new Error("sidekickMcpServer not found");
      }
      return new SidekickMcpServerModel(_client, response.sidekickMcpServer);
    },

    async sidekickMcpServers(): Promise<SidekickMcpServerModel[]> {
      const response = await _client.request<SidekickMcpServersQuery, Record<string, never>>(
        SidekickMcpServersDocument
      );
      return (response.sidekickMcpServers ?? []).map(d => new SidekickMcpServerModel(_client, d));
    },

    async sidekickPosthogServiceConfig(variables: SidekickPosthogServiceConfigQueryVariables): Promise<NonNullable<SidekickPosthogServiceConfigQuery["sidekickPosthogServiceConfig"]>> {
      const response = await _client.request<SidekickPosthogServiceConfigQuery, SidekickPosthogServiceConfigQueryVariables>(
        SidekickPosthogServiceConfigDocument, variables
      );
      if (!response.sidekickPosthogServiceConfig) {
        throw new Error("sidekickPosthogServiceConfig not found");
      }
      return response.sidekickPosthogServiceConfig;
    },

    async sidekickServiceConfig(variables: SidekickServiceConfigQueryVariables): Promise<NonNullable<SidekickServiceConfigQuery["sidekickServiceConfig"]>> {
      const response = await _client.request<SidekickServiceConfigQuery, SidekickServiceConfigQueryVariables>(
        SidekickServiceConfigDocument, variables
      );
      if (!response.sidekickServiceConfig) {
        throw new Error("sidekickServiceConfig not found");
      }
      return response.sidekickServiceConfig;
    },

    async sidekickSettings(): Promise<SidekickSettingsQuery["sidekickSettings"]> {
      const response = await _client.request<SidekickSettingsQuery, Record<string, never>>(
        SidekickSettingsDocument
      );
      return response.sidekickSettings;
    },

    async sidekickSkills(): Promise<SidekickSkillsQuery["sidekickSkills"]> {
      const response = await _client.request<SidekickSkillsQuery, Record<string, never>>(
        SidekickSkillsDocument
      );
      return response.sidekickSkills;
    },

    async sidekickToolArgOptions(variables: SidekickToolArgOptionsQueryVariables): Promise<SidekickToolArgOptionsPageModel> {
      const response = await _client.request<SidekickToolArgOptionsQuery, SidekickToolArgOptionsQueryVariables>(
        SidekickToolArgOptionsDocument, variables
      );
      return new SidekickToolArgOptionsPageModel(_client, response.sidekickToolArgOptions);
    },

    /** @deprecated Use `threadSingleValueMetric` instead — it supports filtering and group-by. */
    async singleValueMetric(variables: SingleValueMetricQueryVariables): Promise<NonNullable<SingleValueMetricQuery["singleValueMetric"]>> {
      const response = await _client.request<SingleValueMetricQuery, SingleValueMetricQueryVariables>(
        SingleValueMetricDocument, variables
      );
      if (!response.singleValueMetric) {
        throw new Error("singleValueMetric not found");
      }
      return response.singleValueMetric;
    },

    async slackAutoJoinRules(variables: SlackAutoJoinRulesQueryVariables): Promise<SlackAutoJoinRuleModel[]> {
      const response = await _client.request<SlackAutoJoinRulesQuery, SlackAutoJoinRulesQueryVariables>(
        SlackAutoJoinRulesDocument, variables
      );
      return (response.slackAutoJoinRules ?? []).map(d => new SlackAutoJoinRuleModel(_client, d));
    },

    async slackUser(variables: SlackUserQueryVariables): Promise<SlackUserModel> {
      const response = await _client.request<SlackUserQuery, SlackUserQueryVariables>(
        SlackUserDocument, variables
      );
      if (!response.slackUser) {
        throw new Error("slackUser not found");
      }
      return new SlackUserModel(_client, response.slackUser);
    },

    async slackUserGroups(variables: SlackUserGroupsQueryVariables): Promise<SlackUserGroupListModel> {
      const response = await _client.request<SlackUserGroupsQuery, SlackUserGroupsQueryVariables>(
        SlackUserGroupsDocument, variables
      );
      return new SlackUserGroupListModel(_client, response.slackUserGroups);
    },

    async snippet(variables: SnippetQueryVariables): Promise<SnippetModel> {
      const response = await _client.request<SnippetQuery, SnippetQueryVariables>(
        SnippetDocument, variables
      );
      if (!response.snippet) {
        throw new Error("snippet not found");
      }
      return new SnippetModel(_client, response.snippet);
    },

    async snippets(variables: SnippetsQueryVariables): Promise<PlainConnection<SnippetModel>> {
      const response = await _client.request<SnippetsQuery, SnippetsQueryVariables>(
        SnippetsDocument, variables
      );
      const conn = response.snippets;
      return new PlainConnection<SnippetModel>({
        nodes: conn.edges.map(e => new SnippetModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.snippets(paginationVariables(variables, cursor) as SnippetsQueryVariables),
      });
    },

    async subscriptionEventTypes(): Promise<SubscriptionEventTypesQuery["subscriptionEventTypes"]> {
      const response = await _client.request<SubscriptionEventTypesQuery, Record<string, never>>(
        SubscriptionEventTypesDocument
      );
      return response.subscriptionEventTypes;
    },

    async suggestedLabelTypes(): Promise<SuggestedLabelTypeModel[]> {
      const response = await _client.request<SuggestedLabelTypesQuery, Record<string, never>>(
        SuggestedLabelTypesDocument
      );
      return (response.suggestedLabelTypes ?? []).map(d => new SuggestedLabelTypeModel(_client, d));
    },

    async suggestedSlackTeammates(variables: SuggestedSlackTeammatesQueryVariables): Promise<SuggestedSlackTeammatesQuery["suggestedSlackTeammates"]> {
      const response = await _client.request<SuggestedSlackTeammatesQuery, SuggestedSlackTeammatesQueryVariables>(
        SuggestedSlackTeammatesDocument, variables
      );
      return response.suggestedSlackTeammates;
    },

    async task(variables: TaskQueryVariables): Promise<TaskModel> {
      const response = await _client.request<TaskQuery, TaskQueryVariables>(
        TaskDocument, variables
      );
      if (!response.task) {
        throw new Error("task not found");
      }
      return new TaskModel(_client, response.task);
    },

    async taskByRef(variables: TaskByRefQueryVariables): Promise<TaskModel> {
      const response = await _client.request<TaskByRefQuery, TaskByRefQueryVariables>(
        TaskByRefDocument, variables
      );
      if (!response.taskByRef) {
        throw new Error("taskByRef not found");
      }
      return new TaskModel(_client, response.taskByRef);
    },

    async tasks(variables: TasksQueryVariables): Promise<PlainConnection<TaskModel>> {
      const response = await _client.request<TasksQuery, TasksQueryVariables>(
        TasksDocument, variables
      );
      const conn = response.tasks;
      return new PlainConnection<TaskModel>({
        nodes: conn.edges.map(e => new TaskModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.tasks(paginationVariables(variables, cursor) as TasksQueryVariables),
      });
    },

    async teamSettings(variables: TeamSettingsQueryVariables): Promise<TeamSettingsModel> {
      const response = await _client.request<TeamSettingsQuery, TeamSettingsQueryVariables>(
        TeamSettingsDocument, variables
      );
      if (!response.teamSettings) {
        throw new Error("teamSettings not found");
      }
      return new TeamSettingsModel(_client, response.teamSettings);
    },

    /** @deprecated Use account instead */
    async tenant(variables: TenantQueryVariables): Promise<TenantModel> {
      const response = await _client.request<TenantQuery, TenantQueryVariables>(
        TenantDocument, variables
      );
      if (!response.tenant) {
        throw new Error("tenant not found");
      }
      return new TenantModel(_client, response.tenant);
    },

    /** @deprecated Use accountFieldSchemas instead */
    async tenantFieldSchemas(variables: TenantFieldSchemasQueryVariables): Promise<PlainConnection<TenantFieldSchemaModel>> {
      const response = await _client.request<TenantFieldSchemasQuery, TenantFieldSchemasQueryVariables>(
        TenantFieldSchemasDocument, variables
      );
      const conn = response.tenantFieldSchemas;
      return new PlainConnection<TenantFieldSchemaModel>({
        nodes: conn.edges.map(e => new TenantFieldSchemaModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.tenantFieldSchemas(paginationVariables(variables, cursor) as TenantFieldSchemasQueryVariables),
      });
    },

    /** @deprecated Use accounts instead */
    async tenants(variables: TenantsQueryVariables): Promise<PlainConnection<TenantModel>> {
      const response = await _client.request<TenantsQuery, TenantsQueryVariables>(
        TenantsDocument, variables
      );
      const conn = response.tenants;
      return new PlainConnection<TenantModel>({
        nodes: conn.edges.map(e => new TenantModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.tenants(paginationVariables(variables, cursor) as TenantsQueryVariables),
      });
    },

    async testChannel(variables: TestChannelQueryVariables): Promise<ConnectedSlackChannelModel> {
      const response = await _client.request<TestChannelQuery, TestChannelQueryVariables>(
        TestChannelDocument, variables
      );
      if (!response.testChannel) {
        throw new Error("testChannel not found");
      }
      return new ConnectedSlackChannelModel(_client, response.testChannel);
    },

    async testThreads(): Promise<ThreadModel[]> {
      const response = await _client.request<TestThreadsQuery, Record<string, never>>(
        TestThreadsDocument
      );
      return (response.testThreads ?? []).map(d => new ThreadModel(_client, d));
    },

    async thread(variables: ThreadQueryVariables): Promise<ThreadModel> {
      const response = await _client.request<ThreadQuery, ThreadQueryVariables>(
        ThreadDocument, variables
      );
      if (!response.thread) {
        throw new Error("thread not found");
      }
      return new ThreadModel(_client, response.thread);
    },

    async threadByExternalId(variables: ThreadByExternalIdQueryVariables): Promise<ThreadModel> {
      const response = await _client.request<ThreadByExternalIdQuery, ThreadByExternalIdQueryVariables>(
        ThreadByExternalIdDocument, variables
      );
      if (!response.threadByExternalId) {
        throw new Error("threadByExternalId not found");
      }
      return new ThreadModel(_client, response.threadByExternalId);
    },

    async threadByMSTeamsMessage(variables: ThreadByMsTeamsMessageQueryVariables): Promise<ThreadModel> {
      const response = await _client.request<ThreadByMsTeamsMessageQuery, ThreadByMsTeamsMessageQueryVariables>(
        ThreadByMsTeamsMessageDocument, variables
      );
      if (!response.threadByMSTeamsMessage) {
        throw new Error("threadByMSTeamsMessage not found");
      }
      return new ThreadModel(_client, response.threadByMSTeamsMessage);
    },

    async threadByRef(variables: ThreadByRefQueryVariables): Promise<ThreadModel> {
      const response = await _client.request<ThreadByRefQuery, ThreadByRefQueryVariables>(
        ThreadByRefDocument, variables
      );
      if (!response.threadByRef) {
        throw new Error("threadByRef not found");
      }
      return new ThreadModel(_client, response.threadByRef);
    },

    async threadBySlackMessage(variables: ThreadBySlackMessageQueryVariables): Promise<ThreadModel> {
      const response = await _client.request<ThreadBySlackMessageQuery, ThreadBySlackMessageQueryVariables>(
        ThreadBySlackMessageDocument, variables
      );
      if (!response.threadBySlackMessage) {
        throw new Error("threadBySlackMessage not found");
      }
      return new ThreadModel(_client, response.threadBySlackMessage);
    },

    async threadBySlackPermalink(variables: ThreadBySlackPermalinkQueryVariables): Promise<ThreadModel> {
      const response = await _client.request<ThreadBySlackPermalinkQuery, ThreadBySlackPermalinkQueryVariables>(
        ThreadBySlackPermalinkDocument, variables
      );
      if (!response.threadBySlackPermalink) {
        throw new Error("threadBySlackPermalink not found");
      }
      return new ThreadModel(_client, response.threadBySlackPermalink);
    },

    async threadCluster(variables: ThreadClusterQueryVariables): Promise<ThreadClusterModel> {
      const response = await _client.request<ThreadClusterQuery, ThreadClusterQueryVariables>(
        ThreadClusterDocument, variables
      );
      if (!response.threadCluster) {
        throw new Error("threadCluster not found");
      }
      return new ThreadClusterModel(_client, response.threadCluster);
    },

    async threadClusters(variables: ThreadClustersQueryVariables): Promise<ThreadClusterModel[]> {
      const response = await _client.request<ThreadClustersQuery, ThreadClustersQueryVariables>(
        ThreadClustersDocument, variables
      );
      return (response.threadClusters ?? []).map(d => new ThreadClusterModel(_client, d));
    },

    async threadClustersPaginated(variables: ThreadClustersPaginatedQueryVariables): Promise<PlainConnection<ThreadClusterModel>> {
      const response = await _client.request<ThreadClustersPaginatedQuery, ThreadClustersPaginatedQueryVariables>(
        ThreadClustersPaginatedDocument, variables
      );
      const conn = response.threadClustersPaginated;
      return new PlainConnection<ThreadClusterModel>({
        nodes: conn.edges.map(e => new ThreadClusterModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.threadClustersPaginated(paginationVariables(variables, cursor) as ThreadClustersPaginatedQueryVariables),
      });
    },

    async threadDiscussion(variables: ThreadDiscussionQueryVariables): Promise<ThreadDiscussionModel> {
      const response = await _client.request<ThreadDiscussionQuery, ThreadDiscussionQueryVariables>(
        ThreadDiscussionDocument, variables
      );
      if (!response.threadDiscussion) {
        throw new Error("threadDiscussion not found");
      }
      return new ThreadDiscussionModel(_client, response.threadDiscussion);
    },

    async threadFieldSchema(variables: ThreadFieldSchemaQueryVariables): Promise<ThreadFieldSchemaModel> {
      const response = await _client.request<ThreadFieldSchemaQuery, ThreadFieldSchemaQueryVariables>(
        ThreadFieldSchemaDocument, variables
      );
      if (!response.threadFieldSchema) {
        throw new Error("threadFieldSchema not found");
      }
      return new ThreadFieldSchemaModel(_client, response.threadFieldSchema);
    },

    async threadFieldSchemas(variables: ThreadFieldSchemasQueryVariables): Promise<PlainConnection<ThreadFieldSchemaModel>> {
      const response = await _client.request<ThreadFieldSchemasQuery, ThreadFieldSchemasQueryVariables>(
        ThreadFieldSchemasDocument, variables
      );
      const conn = response.threadFieldSchemas;
      return new PlainConnection<ThreadFieldSchemaModel>({
        nodes: conn.edges.map(e => new ThreadFieldSchemaModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.threadFieldSchemas(paginationVariables(variables, cursor) as ThreadFieldSchemasQueryVariables),
      });
    },

    async threadHeatmapMetric(variables: ThreadHeatmapMetricQueryVariables): Promise<ThreadHeatmapMetricModel> {
      const response = await _client.request<ThreadHeatmapMetricQuery, ThreadHeatmapMetricQueryVariables>(
        ThreadHeatmapMetricDocument, variables
      );
      return new ThreadHeatmapMetricModel(_client, response.threadHeatmapMetric);
    },

    async threadLinkGroups(variables: ThreadLinkGroupsQueryVariables): Promise<PlainConnection<ThreadLinkGroupModel>> {
      const response = await _client.request<ThreadLinkGroupsQuery, ThreadLinkGroupsQueryVariables>(
        ThreadLinkGroupsDocument, variables
      );
      const conn = response.threadLinkGroups;
      return new PlainConnection<ThreadLinkGroupModel>({
        nodes: conn.edges.map(e => new ThreadLinkGroupModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.threadLinkGroups(paginationVariables(variables, cursor) as ThreadLinkGroupsQueryVariables),
      });
    },

    async threadMetricCapabilities(): Promise<ThreadMetricCapabilityModel[]> {
      const response = await _client.request<ThreadMetricCapabilitiesQuery, Record<string, never>>(
        ThreadMetricCapabilitiesDocument
      );
      return (response.threadMetricCapabilities ?? []).map(d => new ThreadMetricCapabilityModel(_client, d));
    },

    async threadSingleValueMetric(variables: ThreadSingleValueMetricQueryVariables): Promise<ThreadSingleValueMetricModel> {
      const response = await _client.request<ThreadSingleValueMetricQuery, ThreadSingleValueMetricQueryVariables>(
        ThreadSingleValueMetricDocument, variables
      );
      return new ThreadSingleValueMetricModel(_client, response.threadSingleValueMetric);
    },

    async threadSlackUser(variables: ThreadSlackUserQueryVariables): Promise<SlackUserModel> {
      const response = await _client.request<ThreadSlackUserQuery, ThreadSlackUserQueryVariables>(
        ThreadSlackUserDocument, variables
      );
      if (!response.threadSlackUser) {
        throw new Error("threadSlackUser not found");
      }
      return new SlackUserModel(_client, response.threadSlackUser);
    },

    async threadTimeSeriesMetric(variables: ThreadTimeSeriesMetricQueryVariables): Promise<ThreadTimeSeriesMetricModel> {
      const response = await _client.request<ThreadTimeSeriesMetricQuery, ThreadTimeSeriesMetricQueryVariables>(
        ThreadTimeSeriesMetricDocument, variables
      );
      return new ThreadTimeSeriesMetricModel(_client, response.threadTimeSeriesMetric);
    },

    async threadTimelineEntry(variables: ThreadTimelineEntryQueryVariables): Promise<TimelineEntryModel> {
      const response = await _client.request<ThreadTimelineEntryQuery, ThreadTimelineEntryQueryVariables>(
        ThreadTimelineEntryDocument, variables
      );
      if (!response.threadTimelineEntry) {
        throw new Error("threadTimelineEntry not found");
      }
      return new TimelineEntryModel(_client, response.threadTimelineEntry);
    },

    async threads(variables: ThreadsQueryVariables): Promise<PlainConnection<ThreadModel>> {
      const response = await _client.request<ThreadsQuery, ThreadsQueryVariables>(
        ThreadsDocument, variables
      );
      const conn = response.threads;
      return new PlainConnection<ThreadModel>({
        nodes: conn.edges.map(e => new ThreadModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        totalCount: conn.totalCount,
        fetch: (cursor) => query.threads(paginationVariables(variables, cursor) as ThreadsQueryVariables),
      });
    },

    async threadsByExternalId(variables: ThreadsByExternalIdQueryVariables): Promise<PlainConnection<ThreadModel>> {
      const response = await _client.request<ThreadsByExternalIdQuery, ThreadsByExternalIdQueryVariables>(
        ThreadsByExternalIdDocument, variables
      );
      const conn = response.threadsByExternalId;
      return new PlainConnection<ThreadModel>({
        nodes: conn.edges.map(e => new ThreadModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.threadsByExternalId(paginationVariables(variables, cursor) as ThreadsByExternalIdQueryVariables),
      });
    },

    async tier(variables: TierQueryVariables): Promise<TierModel> {
      const response = await _client.request<TierQuery, TierQueryVariables>(
        TierDocument, variables
      );
      if (!response.tier) {
        throw new Error("tier not found");
      }
      return new TierModel(_client, response.tier);
    },

    async tiers(variables: TiersQueryVariables): Promise<PlainConnection<TierModel>> {
      const response = await _client.request<TiersQuery, TiersQueryVariables>(
        TiersDocument, variables
      );
      const conn = response.tiers;
      return new PlainConnection<TierModel>({
        nodes: conn.edges.map(e => new TierModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.tiers(paginationVariables(variables, cursor) as TiersQueryVariables),
      });
    },

    /** @deprecated Use `threadTimeSeriesMetric` instead — it supports filtering and group-by. */
    async timeSeriesMetric(variables: TimeSeriesMetricQueryVariables): Promise<TimeSeriesMetricModel> {
      const response = await _client.request<TimeSeriesMetricQuery, TimeSeriesMetricQueryVariables>(
        TimeSeriesMetricDocument, variables
      );
      if (!response.timeSeriesMetric) {
        throw new Error("timeSeriesMetric not found");
      }
      return new TimeSeriesMetricModel(_client, response.timeSeriesMetric);
    },

    async timelineEntries(variables: TimelineEntriesQueryVariables): Promise<PlainConnection<TimelineEntryModel>> {
      const response = await _client.request<TimelineEntriesQuery, TimelineEntriesQueryVariables>(
        TimelineEntriesDocument, variables
      );
      const conn = response.timelineEntries;
      return new PlainConnection<TimelineEntryModel>({
        nodes: conn.edges.map(e => new TimelineEntryModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.timelineEntries(paginationVariables(variables, cursor) as TimelineEntriesQueryVariables),
      });
    },

    async timelineEntry(variables: TimelineEntryQueryVariables): Promise<TimelineEntryModel> {
      const response = await _client.request<TimelineEntryQuery, TimelineEntryQueryVariables>(
        TimelineEntryDocument, variables
      );
      if (!response.timelineEntry) {
        throw new Error("timelineEntry not found");
      }
      return new TimelineEntryModel(_client, response.timelineEntry);
    },

    async user(variables: UserQueryVariables): Promise<UserModel> {
      const response = await _client.request<UserQuery, UserQueryVariables>(
        UserDocument, variables
      );
      if (!response.user) {
        throw new Error("user not found");
      }
      return new UserModel(_client, response.user);
    },

    async userAuthDiscordChannelInstallationInfo(variables: UserAuthDiscordChannelInstallationInfoQueryVariables): Promise<UserAuthDiscordChannelInstallationInfoQuery["userAuthDiscordChannelInstallationInfo"]> {
      const response = await _client.request<UserAuthDiscordChannelInstallationInfoQuery, UserAuthDiscordChannelInstallationInfoQueryVariables>(
        UserAuthDiscordChannelInstallationInfoDocument, variables
      );
      return response.userAuthDiscordChannelInstallationInfo;
    },

    async userAuthDiscordChannelIntegration(variables: UserAuthDiscordChannelIntegrationQueryVariables): Promise<UserAuthDiscordChannelIntegrationModel> {
      const response = await _client.request<UserAuthDiscordChannelIntegrationQuery, UserAuthDiscordChannelIntegrationQueryVariables>(
        UserAuthDiscordChannelIntegrationDocument, variables
      );
      if (!response.userAuthDiscordChannelIntegration) {
        throw new Error("userAuthDiscordChannelIntegration not found");
      }
      return new UserAuthDiscordChannelIntegrationModel(_client, response.userAuthDiscordChannelIntegration);
    },

    async userAuthDiscordChannelIntegrations(variables: UserAuthDiscordChannelIntegrationsQueryVariables): Promise<PlainConnection<UserAuthDiscordChannelIntegrationModel>> {
      const response = await _client.request<UserAuthDiscordChannelIntegrationsQuery, UserAuthDiscordChannelIntegrationsQueryVariables>(
        UserAuthDiscordChannelIntegrationsDocument, variables
      );
      const conn = response.userAuthDiscordChannelIntegrations;
      return new PlainConnection<UserAuthDiscordChannelIntegrationModel>({
        nodes: conn.edges.map(e => new UserAuthDiscordChannelIntegrationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.userAuthDiscordChannelIntegrations(paginationVariables(variables, cursor) as UserAuthDiscordChannelIntegrationsQueryVariables),
      });
    },

    async userAuthSlackInstallationInfo(variables: UserAuthSlackInstallationInfoQueryVariables): Promise<UserAuthSlackInstallationInfoQuery["userAuthSlackInstallationInfo"]> {
      const response = await _client.request<UserAuthSlackInstallationInfoQuery, UserAuthSlackInstallationInfoQueryVariables>(
        UserAuthSlackInstallationInfoDocument, variables
      );
      return response.userAuthSlackInstallationInfo;
    },

    async userAuthSlackIntegration(variables: UserAuthSlackIntegrationQueryVariables): Promise<UserAuthSlackIntegrationModel> {
      const response = await _client.request<UserAuthSlackIntegrationQuery, UserAuthSlackIntegrationQueryVariables>(
        UserAuthSlackIntegrationDocument, variables
      );
      if (!response.userAuthSlackIntegration) {
        throw new Error("userAuthSlackIntegration not found");
      }
      return new UserAuthSlackIntegrationModel(_client, response.userAuthSlackIntegration);
    },

    async userAuthSlackIntegrationByThreadId(variables: UserAuthSlackIntegrationByThreadIdQueryVariables): Promise<UserAuthSlackIntegrationModel> {
      const response = await _client.request<UserAuthSlackIntegrationByThreadIdQuery, UserAuthSlackIntegrationByThreadIdQueryVariables>(
        UserAuthSlackIntegrationByThreadIdDocument, variables
      );
      if (!response.userAuthSlackIntegrationByThreadId) {
        throw new Error("userAuthSlackIntegrationByThreadId not found");
      }
      return new UserAuthSlackIntegrationModel(_client, response.userAuthSlackIntegrationByThreadId);
    },

    async userByEmail(variables: UserByEmailQueryVariables): Promise<UserModel> {
      const response = await _client.request<UserByEmailQuery, UserByEmailQueryVariables>(
        UserByEmailDocument, variables
      );
      if (!response.userByEmail) {
        throw new Error("userByEmail not found");
      }
      return new UserModel(_client, response.userByEmail);
    },

    async userSlackChannelMemberships(variables: UserSlackChannelMembershipsQueryVariables): Promise<UserSlackChannelMembershipsQuery["userSlackChannelMemberships"]> {
      const response = await _client.request<UserSlackChannelMembershipsQuery, UserSlackChannelMembershipsQueryVariables>(
        UserSlackChannelMembershipsDocument, variables
      );
      return response.userSlackChannelMemberships;
    },

    async users(variables: UsersQueryVariables): Promise<PlainConnection<UserModel>> {
      const response = await _client.request<UsersQuery, UsersQueryVariables>(
        UsersDocument, variables
      );
      const conn = response.users;
      return new PlainConnection<UserModel>({
        nodes: conn.edges.map(e => new UserModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.users(paginationVariables(variables, cursor) as UsersQueryVariables),
      });
    },

    async webhookDeliveryAttempts(variables: WebhookDeliveryAttemptsQueryVariables): Promise<PlainConnection<WebhookDeliveryAttemptModel>> {
      const response = await _client.request<WebhookDeliveryAttemptsQuery, WebhookDeliveryAttemptsQueryVariables>(
        WebhookDeliveryAttemptsDocument, variables
      );
      const conn = response.webhookDeliveryAttempts;
      return new PlainConnection<WebhookDeliveryAttemptModel>({
        nodes: conn.edges.map(e => new WebhookDeliveryAttemptModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.webhookDeliveryAttempts(paginationVariables(variables, cursor) as WebhookDeliveryAttemptsQueryVariables),
      });
    },

    async webhookTarget(variables: WebhookTargetQueryVariables): Promise<WebhookTargetModel> {
      const response = await _client.request<WebhookTargetQuery, WebhookTargetQueryVariables>(
        WebhookTargetDocument, variables
      );
      if (!response.webhookTarget) {
        throw new Error("webhookTarget not found");
      }
      return new WebhookTargetModel(_client, response.webhookTarget);
    },

    async webhookTargets(variables: WebhookTargetsQueryVariables): Promise<PlainConnection<WebhookTargetModel>> {
      const response = await _client.request<WebhookTargetsQuery, WebhookTargetsQueryVariables>(
        WebhookTargetsDocument, variables
      );
      const conn = response.webhookTargets;
      return new PlainConnection<WebhookTargetModel>({
        nodes: conn.edges.map(e => new WebhookTargetModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.webhookTargets(paginationVariables(variables, cursor) as WebhookTargetsQueryVariables),
      });
    },

    async webhookVersions(variables: WebhookVersionsQueryVariables): Promise<WebhookVersionsQuery["webhookVersions"]> {
      const response = await _client.request<WebhookVersionsQuery, WebhookVersionsQueryVariables>(
        WebhookVersionsDocument, variables
      );
      return response.webhookVersions;
    },

    async workOSConfiguration(): Promise<NonNullable<WorkOsConfigurationQuery["workOSConfiguration"]>> {
      const response = await _client.request<WorkOsConfigurationQuery, Record<string, never>>(
        WorkOsConfigurationDocument
      );
      if (!response.workOSConfiguration) {
        throw new Error("workOSConfiguration not found");
      }
      return response.workOSConfiguration;
    },

    async workflow(variables: WorkflowQueryVariables): Promise<WorkflowModel> {
      const response = await _client.request<WorkflowQuery, WorkflowQueryVariables>(
        WorkflowDocument, variables
      );
      if (!response.workflow) {
        throw new Error("workflow not found");
      }
      return new WorkflowModel(_client, response.workflow);
    },

    async workflowBuilderGuide(): Promise<WorkflowBuilderGuideQuery["workflowBuilderGuide"]> {
      const response = await _client.request<WorkflowBuilderGuideQuery, Record<string, never>>(
        WorkflowBuilderGuideDocument
      );
      return response.workflowBuilderGuide;
    },

    async workflowCapabilities(variables: WorkflowCapabilitiesQueryVariables): Promise<WorkflowCapabilitiesQuery["workflowCapabilities"]> {
      const response = await _client.request<WorkflowCapabilitiesQuery, WorkflowCapabilitiesQueryVariables>(
        WorkflowCapabilitiesDocument, variables
      );
      return response.workflowCapabilities;
    },

    async workflowExecution(variables: WorkflowExecutionQueryVariables): Promise<WorkflowExecutionModel> {
      const response = await _client.request<WorkflowExecutionQuery, WorkflowExecutionQueryVariables>(
        WorkflowExecutionDocument, variables
      );
      if (!response.workflowExecution) {
        throw new Error("workflowExecution not found");
      }
      return new WorkflowExecutionModel(_client, response.workflowExecution);
    },

    async workflowExecutions(variables: WorkflowExecutionsQueryVariables): Promise<PlainConnection<WorkflowExecutionModel>> {
      const response = await _client.request<WorkflowExecutionsQuery, WorkflowExecutionsQueryVariables>(
        WorkflowExecutionsDocument, variables
      );
      const conn = response.workflowExecutions;
      return new PlainConnection<WorkflowExecutionModel>({
        nodes: conn.edges.map(e => new WorkflowExecutionModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workflowExecutions(paginationVariables(variables, cursor) as WorkflowExecutionsQueryVariables),
      });
    },

    async workflowExecutionsByEntity(variables: WorkflowExecutionsByEntityQueryVariables): Promise<PlainConnection<WorkflowExecutionModel>> {
      const response = await _client.request<WorkflowExecutionsByEntityQuery, WorkflowExecutionsByEntityQueryVariables>(
        WorkflowExecutionsByEntityDocument, variables
      );
      const conn = response.workflowExecutionsByEntity;
      return new PlainConnection<WorkflowExecutionModel>({
        nodes: conn.edges.map(e => new WorkflowExecutionModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workflowExecutionsByEntity(paginationVariables(variables, cursor) as WorkflowExecutionsByEntityQueryVariables),
      });
    },

    async workflowExecutionsForWorkspace(variables: WorkflowExecutionsForWorkspaceQueryVariables): Promise<PlainConnection<WorkflowExecutionModel>> {
      const response = await _client.request<WorkflowExecutionsForWorkspaceQuery, WorkflowExecutionsForWorkspaceQueryVariables>(
        WorkflowExecutionsForWorkspaceDocument, variables
      );
      const conn = response.workflowExecutionsForWorkspace;
      return new PlainConnection<WorkflowExecutionModel>({
        nodes: conn.edges.map(e => new WorkflowExecutionModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workflowExecutionsForWorkspace(paginationVariables(variables, cursor) as WorkflowExecutionsForWorkspaceQueryVariables),
      });
    },

    async workflowShareLink(variables: WorkflowShareLinkQueryVariables): Promise<WorkflowShareLinkModel> {
      const response = await _client.request<WorkflowShareLinkQuery, WorkflowShareLinkQueryVariables>(
        WorkflowShareLinkDocument, variables
      );
      if (!response.workflowShareLink) {
        throw new Error("workflowShareLink not found");
      }
      return new WorkflowShareLinkModel(_client, response.workflowShareLink);
    },

    async workflowTemplate(variables: WorkflowTemplateQueryVariables): Promise<WorkflowTemplateModel> {
      const response = await _client.request<WorkflowTemplateQuery, WorkflowTemplateQueryVariables>(
        WorkflowTemplateDocument, variables
      );
      if (!response.workflowTemplate) {
        throw new Error("workflowTemplate not found");
      }
      return new WorkflowTemplateModel(_client, response.workflowTemplate);
    },

    async workflowTemplateGallery(): Promise<WorkflowTemplateGalleryItemModel[]> {
      const response = await _client.request<WorkflowTemplateGalleryQuery, Record<string, never>>(
        WorkflowTemplateGalleryDocument
      );
      return (response.workflowTemplateGallery ?? []).map(d => new WorkflowTemplateGalleryItemModel(_client, d));
    },

    async workflows(variables: WorkflowsQueryVariables): Promise<PlainConnection<WorkflowModel>> {
      const response = await _client.request<WorkflowsQuery, WorkflowsQueryVariables>(
        WorkflowsDocument, variables
      );
      const conn = response.workflows;
      return new PlainConnection<WorkflowModel>({
        nodes: conn.edges.map(e => new WorkflowModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workflows(paginationVariables(variables, cursor) as WorkflowsQueryVariables),
      });
    },

    async workspace(variables: WorkspaceQueryVariables): Promise<WorkspaceModel> {
      const response = await _client.request<WorkspaceQuery, WorkspaceQueryVariables>(
        WorkspaceDocument, variables
      );
      if (!response.workspace) {
        throw new Error("workspace not found");
      }
      return new WorkspaceModel(_client, response.workspace);
    },

    async workspaceChatSettings(): Promise<WorkspaceChatSettingsQuery["workspaceChatSettings"]> {
      const response = await _client.request<WorkspaceChatSettingsQuery, Record<string, never>>(
        WorkspaceChatSettingsDocument
      );
      return response.workspaceChatSettings;
    },

    async workspaceCursorIntegration(): Promise<WorkspaceCursorIntegrationModel> {
      const response = await _client.request<WorkspaceCursorIntegrationQuery, Record<string, never>>(
        WorkspaceCursorIntegrationDocument
      );
      if (!response.workspaceCursorIntegration) {
        throw new Error("workspaceCursorIntegration not found");
      }
      return new WorkspaceCursorIntegrationModel(_client, response.workspaceCursorIntegration);
    },

    async workspaceDiscordChannelInstallationInfo(variables: WorkspaceDiscordChannelInstallationInfoQueryVariables): Promise<WorkspaceDiscordChannelInstallationInfoQuery["workspaceDiscordChannelInstallationInfo"]> {
      const response = await _client.request<WorkspaceDiscordChannelInstallationInfoQuery, WorkspaceDiscordChannelInstallationInfoQueryVariables>(
        WorkspaceDiscordChannelInstallationInfoDocument, variables
      );
      return response.workspaceDiscordChannelInstallationInfo;
    },

    async workspaceDiscordChannelIntegration(variables: WorkspaceDiscordChannelIntegrationQueryVariables): Promise<WorkspaceDiscordChannelIntegrationModel> {
      const response = await _client.request<WorkspaceDiscordChannelIntegrationQuery, WorkspaceDiscordChannelIntegrationQueryVariables>(
        WorkspaceDiscordChannelIntegrationDocument, variables
      );
      if (!response.workspaceDiscordChannelIntegration) {
        throw new Error("workspaceDiscordChannelIntegration not found");
      }
      return new WorkspaceDiscordChannelIntegrationModel(_client, response.workspaceDiscordChannelIntegration);
    },

    async workspaceDiscordChannelIntegrations(variables: WorkspaceDiscordChannelIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceDiscordChannelIntegrationModel>> {
      const response = await _client.request<WorkspaceDiscordChannelIntegrationsQuery, WorkspaceDiscordChannelIntegrationsQueryVariables>(
        WorkspaceDiscordChannelIntegrationsDocument, variables
      );
      const conn = response.workspaceDiscordChannelIntegrations;
      return new PlainConnection<WorkspaceDiscordChannelIntegrationModel>({
        nodes: conn.edges.map(e => new WorkspaceDiscordChannelIntegrationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workspaceDiscordChannelIntegrations(paginationVariables(variables, cursor) as WorkspaceDiscordChannelIntegrationsQueryVariables),
      });
    },

    async workspaceDiscordIntegration(variables: WorkspaceDiscordIntegrationQueryVariables): Promise<WorkspaceDiscordIntegrationModel> {
      const response = await _client.request<WorkspaceDiscordIntegrationQuery, WorkspaceDiscordIntegrationQueryVariables>(
        WorkspaceDiscordIntegrationDocument, variables
      );
      if (!response.workspaceDiscordIntegration) {
        throw new Error("workspaceDiscordIntegration not found");
      }
      return new WorkspaceDiscordIntegrationModel(_client, response.workspaceDiscordIntegration);
    },

    async workspaceDiscordIntegrations(variables: WorkspaceDiscordIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceDiscordIntegrationModel>> {
      const response = await _client.request<WorkspaceDiscordIntegrationsQuery, WorkspaceDiscordIntegrationsQueryVariables>(
        WorkspaceDiscordIntegrationsDocument, variables
      );
      const conn = response.workspaceDiscordIntegrations;
      return new PlainConnection<WorkspaceDiscordIntegrationModel>({
        nodes: conn.edges.map(e => new WorkspaceDiscordIntegrationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workspaceDiscordIntegrations(paginationVariables(variables, cursor) as WorkspaceDiscordIntegrationsQueryVariables),
      });
    },

    async workspaceEmailSettings(): Promise<WorkspaceEmailSettingsModel> {
      const response = await _client.request<WorkspaceEmailSettingsQuery, Record<string, never>>(
        WorkspaceEmailSettingsDocument
      );
      return new WorkspaceEmailSettingsModel(_client, response.workspaceEmailSettings);
    },

    async workspaceHmac(): Promise<WorkspaceHmacModel> {
      const response = await _client.request<WorkspaceHmacQuery, Record<string, never>>(
        WorkspaceHmacDocument
      );
      if (!response.workspaceHmac) {
        throw new Error("workspaceHmac not found");
      }
      return new WorkspaceHmacModel(_client, response.workspaceHmac);
    },

    async workspaceInvites(variables: WorkspaceInvitesQueryVariables): Promise<PlainConnection<WorkspaceInviteModel>> {
      const response = await _client.request<WorkspaceInvitesQuery, WorkspaceInvitesQueryVariables>(
        WorkspaceInvitesDocument, variables
      );
      const conn = response.workspaceInvites;
      return new PlainConnection<WorkspaceInviteModel>({
        nodes: conn.edges.map(e => new WorkspaceInviteModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workspaceInvites(paginationVariables(variables, cursor) as WorkspaceInvitesQueryVariables),
      });
    },

    async workspaceLinearInstallationInfo(variables: WorkspaceLinearInstallationInfoQueryVariables): Promise<WorkspaceLinearInstallationInfoQuery["workspaceLinearInstallationInfo"]> {
      const response = await _client.request<WorkspaceLinearInstallationInfoQuery, WorkspaceLinearInstallationInfoQueryVariables>(
        WorkspaceLinearInstallationInfoDocument, variables
      );
      return response.workspaceLinearInstallationInfo;
    },

    async workspaceMSTeamsInstallationInfo(variables: WorkspaceMsTeamsInstallationInfoQueryVariables): Promise<WorkspaceMsTeamsInstallationInfoQuery["workspaceMSTeamsInstallationInfo"]> {
      const response = await _client.request<WorkspaceMsTeamsInstallationInfoQuery, WorkspaceMsTeamsInstallationInfoQueryVariables>(
        WorkspaceMsTeamsInstallationInfoDocument, variables
      );
      return response.workspaceMSTeamsInstallationInfo;
    },

    async workspaceMSTeamsIntegration(): Promise<WorkspaceMSTeamsIntegrationModel> {
      const response = await _client.request<WorkspaceMsTeamsIntegrationQuery, Record<string, never>>(
        WorkspaceMsTeamsIntegrationDocument
      );
      if (!response.workspaceMSTeamsIntegration) {
        throw new Error("workspaceMSTeamsIntegration not found");
      }
      return new WorkspaceMSTeamsIntegrationModel(_client, response.workspaceMSTeamsIntegration);
    },

    async workspaceSetup(): Promise<WorkspaceSetupModel> {
      const response = await _client.request<WorkspaceSetupQuery, Record<string, never>>(
        WorkspaceSetupDocument
      );
      return new WorkspaceSetupModel(_client, response.workspaceSetup);
    },

    async workspaceSlackChannelInstallationInfo(variables: WorkspaceSlackChannelInstallationInfoQueryVariables): Promise<WorkspaceSlackChannelInstallationInfoQuery["workspaceSlackChannelInstallationInfo"]> {
      const response = await _client.request<WorkspaceSlackChannelInstallationInfoQuery, WorkspaceSlackChannelInstallationInfoQueryVariables>(
        WorkspaceSlackChannelInstallationInfoDocument, variables
      );
      return response.workspaceSlackChannelInstallationInfo;
    },

    async workspaceSlackChannelIntegration(variables: WorkspaceSlackChannelIntegrationQueryVariables): Promise<WorkspaceSlackChannelIntegrationModel> {
      const response = await _client.request<WorkspaceSlackChannelIntegrationQuery, WorkspaceSlackChannelIntegrationQueryVariables>(
        WorkspaceSlackChannelIntegrationDocument, variables
      );
      if (!response.workspaceSlackChannelIntegration) {
        throw new Error("workspaceSlackChannelIntegration not found");
      }
      return new WorkspaceSlackChannelIntegrationModel(_client, response.workspaceSlackChannelIntegration);
    },

    async workspaceSlackChannelIntegrations(variables: WorkspaceSlackChannelIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceSlackChannelIntegrationModel>> {
      const response = await _client.request<WorkspaceSlackChannelIntegrationsQuery, WorkspaceSlackChannelIntegrationsQueryVariables>(
        WorkspaceSlackChannelIntegrationsDocument, variables
      );
      const conn = response.workspaceSlackChannelIntegrations;
      return new PlainConnection<WorkspaceSlackChannelIntegrationModel>({
        nodes: conn.edges.map(e => new WorkspaceSlackChannelIntegrationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workspaceSlackChannelIntegrations(paginationVariables(variables, cursor) as WorkspaceSlackChannelIntegrationsQueryVariables),
      });
    },

    async workspaceSlackInstallationInfo(variables: WorkspaceSlackInstallationInfoQueryVariables): Promise<WorkspaceSlackInstallationInfoQuery["workspaceSlackInstallationInfo"]> {
      const response = await _client.request<WorkspaceSlackInstallationInfoQuery, WorkspaceSlackInstallationInfoQueryVariables>(
        WorkspaceSlackInstallationInfoDocument, variables
      );
      return response.workspaceSlackInstallationInfo;
    },

    async workspaceSlackIntegration(variables: WorkspaceSlackIntegrationQueryVariables): Promise<WorkspaceSlackIntegrationModel> {
      const response = await _client.request<WorkspaceSlackIntegrationQuery, WorkspaceSlackIntegrationQueryVariables>(
        WorkspaceSlackIntegrationDocument, variables
      );
      if (!response.workspaceSlackIntegration) {
        throw new Error("workspaceSlackIntegration not found");
      }
      return new WorkspaceSlackIntegrationModel(_client, response.workspaceSlackIntegration);
    },

    async workspaceSlackIntegrations(variables: WorkspaceSlackIntegrationsQueryVariables): Promise<PlainConnection<WorkspaceSlackIntegrationModel>> {
      const response = await _client.request<WorkspaceSlackIntegrationsQuery, WorkspaceSlackIntegrationsQueryVariables>(
        WorkspaceSlackIntegrationsDocument, variables
      );
      const conn = response.workspaceSlackIntegrations;
      return new PlainConnection<WorkspaceSlackIntegrationModel>({
        nodes: conn.edges.map(e => new WorkspaceSlackIntegrationModel(_client, e.node)),
        pageInfo: conn.pageInfo,
        fetch: (cursor) => query.workspaceSlackIntegrations(paginationVariables(variables, cursor) as WorkspaceSlackIntegrationsQueryVariables),
      });
    },

    async workspaceSlackSidekickInstallationInfo(variables: WorkspaceSlackSidekickInstallationInfoQueryVariables): Promise<WorkspaceSlackSidekickInstallationInfoQuery["workspaceSlackSidekickInstallationInfo"]> {
      const response = await _client.request<WorkspaceSlackSidekickInstallationInfoQuery, WorkspaceSlackSidekickInstallationInfoQueryVariables>(
        WorkspaceSlackSidekickInstallationInfoDocument, variables
      );
      return response.workspaceSlackSidekickInstallationInfo;
    },

    async workspaceSlackSidekickIntegration(): Promise<WorkspaceSlackSidekickIntegrationModel> {
      const response = await _client.request<WorkspaceSlackSidekickIntegrationQuery, Record<string, never>>(
        WorkspaceSlackSidekickIntegrationDocument
      );
      if (!response.workspaceSlackSidekickIntegration) {
        throw new Error("workspaceSlackSidekickIntegration not found");
      }
      return new WorkspaceSlackSidekickIntegrationModel(_client, response.workspaceSlackSidekickIntegration);
    }
    };
    this.query = query;

    const mutation: PlainSdkMutations = {
    async acceptSuggestedLabelTypes(variables: AcceptSuggestedLabelTypesMutationVariables): Promise<AcceptSuggestedLabelTypesMutation["acceptSuggestedLabelTypes"]> {
      const response = await _client.request<AcceptSuggestedLabelTypesMutation, AcceptSuggestedLabelTypesMutationVariables>(
        AcceptSuggestedLabelTypesDocument, variables
      );
      return response.acceptSuggestedLabelTypes;
    },

    async acceptWorkspaceInvite(variables: AcceptWorkspaceInviteMutationVariables): Promise<AcceptWorkspaceInviteMutation["acceptWorkspaceInvite"]> {
      const response = await _client.request<AcceptWorkspaceInviteMutation, AcceptWorkspaceInviteMutationVariables>(
        AcceptWorkspaceInviteDocument, variables
      );
      return response.acceptWorkspaceInvite;
    },

    async addAdditionalAssignees(variables: AddAdditionalAssigneesMutationVariables): Promise<AddAdditionalAssigneesMutation["addAdditionalAssignees"]> {
      const response = await _client.request<AddAdditionalAssigneesMutation, AddAdditionalAssigneesMutationVariables>(
        AddAdditionalAssigneesDocument, variables
      );
      return response.addAdditionalAssignees;
    },

    async addCustomerToAccounts(variables: AddCustomerToAccountsMutationVariables): Promise<AddCustomerToAccountsMutation["addCustomerToAccounts"]> {
      const response = await _client.request<AddCustomerToAccountsMutation, AddCustomerToAccountsMutationVariables>(
        AddCustomerToAccountsDocument, variables
      );
      return response.addCustomerToAccounts;
    },

    async addCustomerToCustomerGroups(variables: AddCustomerToCustomerGroupsMutationVariables): Promise<AddCustomerToCustomerGroupsMutation["addCustomerToCustomerGroups"]> {
      const response = await _client.request<AddCustomerToCustomerGroupsMutation, AddCustomerToCustomerGroupsMutationVariables>(
        AddCustomerToCustomerGroupsDocument, variables
      );
      return response.addCustomerToCustomerGroups;
    },

    /** @deprecated Use addCustomerToAccounts instead */
    async addCustomerToTenants(variables: AddCustomerToTenantsMutationVariables): Promise<AddCustomerToTenantsMutation["addCustomerToTenants"]> {
      const response = await _client.request<AddCustomerToTenantsMutation, AddCustomerToTenantsMutationVariables>(
        AddCustomerToTenantsDocument, variables
      );
      return response.addCustomerToTenants;
    },

    async addGeneratedReply(variables: AddGeneratedReplyMutationVariables): Promise<AddGeneratedReplyMutation["addGeneratedReply"]> {
      const response = await _client.request<AddGeneratedReplyMutation, AddGeneratedReplyMutationVariables>(
        AddGeneratedReplyDocument, variables
      );
      return response.addGeneratedReply;
    },

    async addLabels(variables: AddLabelsMutationVariables): Promise<AddLabelsMutation["addLabels"]> {
      const response = await _client.request<AddLabelsMutation, AddLabelsMutationVariables>(
        AddLabelsDocument, variables
      );
      return response.addLabels;
    },

    async addLabelsToUser(variables: AddLabelsToUserMutationVariables): Promise<AddLabelsToUserMutation["addLabelsToUser"]> {
      const response = await _client.request<AddLabelsToUserMutation, AddLabelsToUserMutationVariables>(
        AddLabelsToUserDocument, variables
      );
      return response.addLabelsToUser;
    },

    async addMembersToTier(variables: AddMembersToTierMutationVariables): Promise<AddMembersToTierMutation["addMembersToTier"]> {
      const response = await _client.request<AddMembersToTierMutation, AddMembersToTierMutationVariables>(
        AddMembersToTierDocument, variables
      );
      return response.addMembersToTier;
    },

    async addUserToActiveBillingRota(variables: AddUserToActiveBillingRotaMutationVariables): Promise<AddUserToActiveBillingRotaMutation["addUserToActiveBillingRota"]> {
      const response = await _client.request<AddUserToActiveBillingRotaMutation, AddUserToActiveBillingRotaMutationVariables>(
        AddUserToActiveBillingRotaDocument, variables
      );
      return response.addUserToActiveBillingRota;
    },

    async addWorkspaceAlternateSupportEmailAddress(variables: AddWorkspaceAlternateSupportEmailAddressMutationVariables): Promise<AddWorkspaceAlternateSupportEmailAddressMutation["addWorkspaceAlternateSupportEmailAddress"]> {
      const response = await _client.request<AddWorkspaceAlternateSupportEmailAddressMutation, AddWorkspaceAlternateSupportEmailAddressMutationVariables>(
        AddWorkspaceAlternateSupportEmailAddressDocument, variables
      );
      return response.addWorkspaceAlternateSupportEmailAddress;
    },

    async answerSidekickQuestion(variables: AnswerSidekickQuestionMutationVariables): Promise<AnswerSidekickQuestionMutation["answerSidekickQuestion"]> {
      const response = await _client.request<AnswerSidekickQuestionMutation, AnswerSidekickQuestionMutationVariables>(
        AnswerSidekickQuestionDocument, variables
      );
      return response.answerSidekickQuestion;
    },

    async archiveLabelType(variables: ArchiveLabelTypeMutationVariables): Promise<ArchiveLabelTypeMutation["archiveLabelType"]> {
      const response = await _client.request<ArchiveLabelTypeMutation, ArchiveLabelTypeMutationVariables>(
        ArchiveLabelTypeDocument, variables
      );
      return response.archiveLabelType;
    },

    async archiveServiceLevelAgreementPolicy(variables: ArchiveServiceLevelAgreementPolicyMutationVariables): Promise<ArchiveServiceLevelAgreementPolicyMutation["archiveServiceLevelAgreementPolicy"]> {
      const response = await _client.request<ArchiveServiceLevelAgreementPolicyMutation, ArchiveServiceLevelAgreementPolicyMutationVariables>(
        ArchiveServiceLevelAgreementPolicyDocument, variables
      );
      return response.archiveServiceLevelAgreementPolicy;
    },

    async assignRolesToUser(variables: AssignRolesToUserMutationVariables): Promise<AssignRolesToUserMutation["assignRolesToUser"]> {
      const response = await _client.request<AssignRolesToUserMutation, AssignRolesToUserMutationVariables>(
        AssignRolesToUserDocument, variables
      );
      return response.assignRolesToUser;
    },

    async assignThread(variables: AssignThreadMutationVariables): Promise<AssignThreadMutation["assignThread"]> {
      const response = await _client.request<AssignThreadMutation, AssignThreadMutationVariables>(
        AssignThreadDocument, variables
      );
      return response.assignThread;
    },

    async bulkCreateThreadLinks(variables: BulkCreateThreadLinksMutationVariables): Promise<BulkCreateThreadLinksMutation["bulkCreateThreadLinks"]> {
      const response = await _client.request<BulkCreateThreadLinksMutation, BulkCreateThreadLinksMutationVariables>(
        BulkCreateThreadLinksDocument, variables
      );
      return response.bulkCreateThreadLinks;
    },

    async bulkDeleteThreadLinks(variables: BulkDeleteThreadLinksMutationVariables): Promise<BulkDeleteThreadLinksMutation["bulkDeleteThreadLinks"]> {
      const response = await _client.request<BulkDeleteThreadLinksMutation, BulkDeleteThreadLinksMutationVariables>(
        BulkDeleteThreadLinksDocument, variables
      );
      return response.bulkDeleteThreadLinks;
    },

    async bulkJoinSlackChannels(variables: BulkJoinSlackChannelsMutationVariables): Promise<BulkJoinSlackChannelsMutation["bulkJoinSlackChannels"]> {
      const response = await _client.request<BulkJoinSlackChannelsMutation, BulkJoinSlackChannelsMutationVariables>(
        BulkJoinSlackChannelsDocument, variables
      );
      return response.bulkJoinSlackChannels;
    },

    async bulkUpdateConnectedSlackChannels(variables: BulkUpdateConnectedSlackChannelsMutationVariables): Promise<BulkUpdateConnectedSlackChannelsMutation["bulkUpdateConnectedSlackChannels"]> {
      const response = await _client.request<BulkUpdateConnectedSlackChannelsMutation, BulkUpdateConnectedSlackChannelsMutationVariables>(
        BulkUpdateConnectedSlackChannelsDocument, variables
      );
      return response.bulkUpdateConnectedSlackChannels;
    },

    async bulkUpdateSlackChannelSettings(variables: BulkUpdateSlackChannelSettingsMutationVariables): Promise<BulkUpdateSlackChannelSettingsMutation["bulkUpdateSlackChannelSettings"]> {
      const response = await _client.request<BulkUpdateSlackChannelSettingsMutation, BulkUpdateSlackChannelSettingsMutationVariables>(
        BulkUpdateSlackChannelSettingsDocument, variables
      );
      return response.bulkUpdateSlackChannelSettings;
    },

    async bulkUpsertThreadFields(variables: BulkUpsertThreadFieldsMutationVariables): Promise<BulkUpsertThreadFieldsMutation["bulkUpsertThreadFields"]> {
      const response = await _client.request<BulkUpsertThreadFieldsMutation, BulkUpsertThreadFieldsMutationVariables>(
        BulkUpsertThreadFieldsDocument, variables
      );
      return response.bulkUpsertThreadFields;
    },

    async bulkUpsertWorkflowSteps(variables: BulkUpsertWorkflowStepsMutationVariables): Promise<BulkUpsertWorkflowStepsMutation["bulkUpsertWorkflowSteps"]> {
      const response = await _client.request<BulkUpsertWorkflowStepsMutation, BulkUpsertWorkflowStepsMutationVariables>(
        BulkUpsertWorkflowStepsDocument, variables
      );
      return response.bulkUpsertWorkflowSteps;
    },

    async calculateRoleChangeCost(variables: CalculateRoleChangeCostMutationVariables): Promise<CalculateRoleChangeCostMutation["calculateRoleChangeCost"]> {
      const response = await _client.request<CalculateRoleChangeCostMutation, CalculateRoleChangeCostMutationVariables>(
        CalculateRoleChangeCostDocument, variables
      );
      return response.calculateRoleChangeCost;
    },

    async cancelHyperlineSubscription(): Promise<CancelHyperlineSubscriptionMutation["cancelHyperlineSubscription"]> {
      const response = await _client.request<CancelHyperlineSubscriptionMutation, Record<string, never>>(
        CancelHyperlineSubscriptionDocument
      );
      return response.cancelHyperlineSubscription;
    },

    async cancelPendingWorkflowExecutions(variables: CancelPendingWorkflowExecutionsMutationVariables): Promise<CancelPendingWorkflowExecutionsMutation["cancelPendingWorkflowExecutions"]> {
      const response = await _client.request<CancelPendingWorkflowExecutionsMutation, CancelPendingWorkflowExecutionsMutationVariables>(
        CancelPendingWorkflowExecutionsDocument, variables
      );
      return response.cancelPendingWorkflowExecutions;
    },

    async cancelWorkflowExecution(variables: CancelWorkflowExecutionMutationVariables): Promise<CancelWorkflowExecutionMutation["cancelWorkflowExecution"]> {
      const response = await _client.request<CancelWorkflowExecutionMutation, CancelWorkflowExecutionMutationVariables>(
        CancelWorkflowExecutionDocument, variables
      );
      return response.cancelWorkflowExecution;
    },

    async changeBillingPlan(variables: ChangeBillingPlanMutationVariables): Promise<ChangeBillingPlanMutation["changeBillingPlan"]> {
      const response = await _client.request<ChangeBillingPlanMutation, ChangeBillingPlanMutationVariables>(
        ChangeBillingPlanDocument, variables
      );
      return response.changeBillingPlan;
    },

    async changeThreadCustomer(variables: ChangeThreadCustomerMutationVariables): Promise<ChangeThreadCustomerMutation["changeThreadCustomer"]> {
      const response = await _client.request<ChangeThreadCustomerMutation, ChangeThreadCustomerMutationVariables>(
        ChangeThreadCustomerDocument, variables
      );
      return response.changeThreadCustomer;
    },

    async changeThreadDiscussionStatus(variables: ChangeThreadDiscussionStatusMutationVariables): Promise<ChangeThreadDiscussionStatusMutation["changeThreadDiscussionStatus"]> {
      const response = await _client.request<ChangeThreadDiscussionStatusMutation, ChangeThreadDiscussionStatusMutationVariables>(
        ChangeThreadDiscussionStatusDocument, variables
      );
      return response.changeThreadDiscussionStatus;
    },

    async changeThreadPriority(variables: ChangeThreadPriorityMutationVariables): Promise<ChangeThreadPriorityMutation["changeThreadPriority"]> {
      const response = await _client.request<ChangeThreadPriorityMutation, ChangeThreadPriorityMutationVariables>(
        ChangeThreadPriorityDocument, variables
      );
      return response.changeThreadPriority;
    },

    async changeUserStatus(variables: ChangeUserStatusMutationVariables): Promise<ChangeUserStatusMutation["changeUserStatus"]> {
      const response = await _client.request<ChangeUserStatusMutation, ChangeUserStatusMutationVariables>(
        ChangeUserStatusDocument, variables
      );
      return response.changeUserStatus;
    },

    async completeServiceAuthorization(variables: CompleteServiceAuthorizationMutationVariables): Promise<CompleteServiceAuthorizationMutation["completeServiceAuthorization"]> {
      const response = await _client.request<CompleteServiceAuthorizationMutation, CompleteServiceAuthorizationMutationVariables>(
        CompleteServiceAuthorizationDocument, variables
      );
      return response.completeServiceAuthorization;
    },

    async completeSidekickMcpServerConnection(variables: CompleteSidekickMcpServerConnectionMutationVariables): Promise<CompleteSidekickMcpServerConnectionMutation["completeSidekickMcpServerConnection"]> {
      const response = await _client.request<CompleteSidekickMcpServerConnectionMutation, CompleteSidekickMcpServerConnectionMutationVariables>(
        CompleteSidekickMcpServerConnectionDocument, variables
      );
      return response.completeSidekickMcpServerConnection;
    },

    async createAccount(variables: CreateAccountMutationVariables): Promise<CreateAccountMutation["createAccount"]> {
      const response = await _client.request<CreateAccountMutation, CreateAccountMutationVariables>(
        CreateAccountDocument, variables
      );
      return response.createAccount;
    },

    /** @deprecated Use createAiFeedback instead */
    async createAiFeatureFeedback(variables: CreateAiFeatureFeedbackMutationVariables): Promise<CreateAiFeatureFeedbackMutation["createAiFeatureFeedback"]> {
      const response = await _client.request<CreateAiFeatureFeedbackMutation, CreateAiFeatureFeedbackMutationVariables>(
        CreateAiFeatureFeedbackDocument, variables
      );
      return response.createAiFeatureFeedback;
    },

    async createAiFeedback(variables: CreateAiFeedbackMutationVariables): Promise<CreateAiFeedbackMutation["createAiFeedback"]> {
      const response = await _client.request<CreateAiFeedbackMutation, CreateAiFeedbackMutationVariables>(
        CreateAiFeedbackDocument, variables
      );
      return response.createAiFeedback;
    },

    async createAiToneRule(variables: CreateAiToneRuleMutationVariables): Promise<CreateAiToneRuleMutation["createAiToneRule"]> {
      const response = await _client.request<CreateAiToneRuleMutation, CreateAiToneRuleMutationVariables>(
        CreateAiToneRuleDocument, variables
      );
      return response.createAiToneRule;
    },

    async createAllTestThreads(): Promise<CreateAllTestThreadsMutation["createAllTestThreads"]> {
      const response = await _client.request<CreateAllTestThreadsMutation, Record<string, never>>(
        CreateAllTestThreadsDocument
      );
      return response.createAllTestThreads;
    },

    async createApiKey(variables: CreateApiKeyMutationVariables): Promise<CreateApiKeyMutation["createApiKey"]> {
      const response = await _client.request<CreateApiKeyMutation, CreateApiKeyMutationVariables>(
        CreateApiKeyDocument, variables
      );
      return response.createApiKey;
    },

    async createAttachmentDownloadUrl(variables: CreateAttachmentDownloadUrlMutationVariables): Promise<CreateAttachmentDownloadUrlMutation["createAttachmentDownloadUrl"]> {
      const response = await _client.request<CreateAttachmentDownloadUrlMutation, CreateAttachmentDownloadUrlMutationVariables>(
        CreateAttachmentDownloadUrlDocument, variables
      );
      return response.createAttachmentDownloadUrl;
    },

    async createAttachmentUploadUrl(variables: CreateAttachmentUploadUrlMutationVariables): Promise<CreateAttachmentUploadUrlMutation["createAttachmentUploadUrl"]> {
      const response = await _client.request<CreateAttachmentUploadUrlMutation, CreateAttachmentUploadUrlMutationVariables>(
        CreateAttachmentUploadUrlDocument, variables
      );
      return response.createAttachmentUploadUrl;
    },

    async createAutoresponder(variables: CreateAutoresponderMutationVariables): Promise<CreateAutoresponderMutation["createAutoresponder"]> {
      const response = await _client.request<CreateAutoresponderMutation, CreateAutoresponderMutationVariables>(
        CreateAutoresponderDocument, variables
      );
      return response.createAutoresponder;
    },

    async createBroadcast(variables: CreateBroadcastMutationVariables): Promise<CreateBroadcastMutation["createBroadcast"]> {
      const response = await _client.request<CreateBroadcastMutation, CreateBroadcastMutationVariables>(
        CreateBroadcastDocument, variables
      );
      return response.createBroadcast;
    },

    async createBroadcastAudience(variables: CreateBroadcastAudienceMutationVariables): Promise<CreateBroadcastAudienceMutation["createBroadcastAudience"]> {
      const response = await _client.request<CreateBroadcastAudienceMutation, CreateBroadcastAudienceMutationVariables>(
        CreateBroadcastAudienceDocument, variables
      );
      return response.createBroadcastAudience;
    },

    async createBusinessHoursOverride(variables: CreateBusinessHoursOverrideMutationVariables): Promise<CreateBusinessHoursOverrideMutation["createBusinessHoursOverride"]> {
      const response = await _client.request<CreateBusinessHoursOverrideMutation, CreateBusinessHoursOverrideMutationVariables>(
        CreateBusinessHoursOverrideDocument, variables
      );
      return response.createBusinessHoursOverride;
    },

    async createBusinessHoursSchedule(variables: CreateBusinessHoursScheduleMutationVariables): Promise<CreateBusinessHoursScheduleMutation["createBusinessHoursSchedule"]> {
      const response = await _client.request<CreateBusinessHoursScheduleMutation, CreateBusinessHoursScheduleMutationVariables>(
        CreateBusinessHoursScheduleDocument, variables
      );
      return response.createBusinessHoursSchedule;
    },

    async createChatApp(variables: CreateChatAppMutationVariables): Promise<CreateChatAppMutation["createChatApp"]> {
      const response = await _client.request<CreateChatAppMutation, CreateChatAppMutationVariables>(
        CreateChatAppDocument, variables
      );
      return response.createChatApp;
    },

    async createChatAppSecret(variables: CreateChatAppSecretMutationVariables): Promise<CreateChatAppSecretMutation["createChatAppSecret"]> {
      const response = await _client.request<CreateChatAppSecretMutation, CreateChatAppSecretMutationVariables>(
        CreateChatAppSecretDocument, variables
      );
      return response.createChatAppSecret;
    },

    async createCustomRole(variables: CreateCustomRoleMutationVariables): Promise<CreateCustomRoleMutation["createCustomRole"]> {
      const response = await _client.request<CreateCustomRoleMutation, CreateCustomRoleMutationVariables>(
        CreateCustomRoleDocument, variables
      );
      return response.createCustomRole;
    },

    async createCustomerCardConfig(variables: CreateCustomerCardConfigMutationVariables): Promise<CreateCustomerCardConfigMutation["createCustomerCardConfig"]> {
      const response = await _client.request<CreateCustomerCardConfigMutation, CreateCustomerCardConfigMutationVariables>(
        CreateCustomerCardConfigDocument, variables
      );
      return response.createCustomerCardConfig;
    },

    async createCustomerEvent(variables: CreateCustomerEventMutationVariables): Promise<CreateCustomerEventMutation["createCustomerEvent"]> {
      const response = await _client.request<CreateCustomerEventMutation, CreateCustomerEventMutationVariables>(
        CreateCustomerEventDocument, variables
      );
      return response.createCustomerEvent;
    },

    async createCustomerGroup(variables: CreateCustomerGroupMutationVariables): Promise<CreateCustomerGroupMutation["createCustomerGroup"]> {
      const response = await _client.request<CreateCustomerGroupMutation, CreateCustomerGroupMutationVariables>(
        CreateCustomerGroupDocument, variables
      );
      return response.createCustomerGroup;
    },

    async createCustomerSurvey(variables: CreateCustomerSurveyMutationVariables): Promise<CreateCustomerSurveyMutation["createCustomerSurvey"]> {
      const response = await _client.request<CreateCustomerSurveyMutation, CreateCustomerSurveyMutationVariables>(
        CreateCustomerSurveyDocument, variables
      );
      return response.createCustomerSurvey;
    },

    async createDashboard(variables: CreateDashboardMutationVariables): Promise<CreateDashboardMutation["createDashboard"]> {
      const response = await _client.request<CreateDashboardMutation, CreateDashboardMutationVariables>(
        CreateDashboardDocument, variables
      );
      return response.createDashboard;
    },

    async createDiscussion(variables: CreateDiscussionMutationVariables): Promise<CreateDiscussionMutation["createDiscussion"]> {
      const response = await _client.request<CreateDiscussionMutation, CreateDiscussionMutationVariables>(
        CreateDiscussionDocument, variables
      );
      return response.createDiscussion;
    },

    async createEmailPreviewUrl(variables: CreateEmailPreviewUrlMutationVariables): Promise<CreateEmailPreviewUrlMutation["createEmailPreviewUrl"]> {
      const response = await _client.request<CreateEmailPreviewUrlMutation, CreateEmailPreviewUrlMutationVariables>(
        CreateEmailPreviewUrlDocument, variables
      );
      return response.createEmailPreviewUrl;
    },

    async createEscalationPath(variables: CreateEscalationPathMutationVariables): Promise<CreateEscalationPathMutation["createEscalationPath"]> {
      const response = await _client.request<CreateEscalationPathMutation, CreateEscalationPathMutationVariables>(
        CreateEscalationPathDocument, variables
      );
      return response.createEscalationPath;
    },

    async createGithubUserAuthIntegration(variables: CreateGithubUserAuthIntegrationMutationVariables): Promise<CreateGithubUserAuthIntegrationMutation["createGithubUserAuthIntegration"]> {
      const response = await _client.request<CreateGithubUserAuthIntegrationMutation, CreateGithubUserAuthIntegrationMutationVariables>(
        CreateGithubUserAuthIntegrationDocument, variables
      );
      return response.createGithubUserAuthIntegration;
    },

    async createHelpCenter(variables: CreateHelpCenterMutationVariables): Promise<CreateHelpCenterMutation["createHelpCenter"]> {
      const response = await _client.request<CreateHelpCenterMutation, CreateHelpCenterMutationVariables>(
        CreateHelpCenterDocument, variables
      );
      return response.createHelpCenter;
    },

    async createHelpCenterArticleGroup(variables: CreateHelpCenterArticleGroupMutationVariables): Promise<CreateHelpCenterArticleGroupMutation["createHelpCenterArticleGroup"]> {
      const response = await _client.request<CreateHelpCenterArticleGroupMutation, CreateHelpCenterArticleGroupMutationVariables>(
        CreateHelpCenterArticleGroupDocument, variables
      );
      return response.createHelpCenterArticleGroup;
    },

    async createHyperlineBillingPortalSession(): Promise<CreateHyperlineBillingPortalSessionMutation["createHyperlineBillingPortalSession"]> {
      const response = await _client.request<CreateHyperlineBillingPortalSessionMutation, Record<string, never>>(
        CreateHyperlineBillingPortalSessionDocument
      );
      return response.createHyperlineBillingPortalSession;
    },

    async createHyperlineCheckoutSession(variables: CreateHyperlineCheckoutSessionMutationVariables): Promise<CreateHyperlineCheckoutSessionMutation["createHyperlineCheckoutSession"]> {
      const response = await _client.request<CreateHyperlineCheckoutSessionMutation, CreateHyperlineCheckoutSessionMutationVariables>(
        CreateHyperlineCheckoutSessionDocument, variables
      );
      return response.createHyperlineCheckoutSession;
    },

    async createHyperlineComponentsAuthToken(): Promise<CreateHyperlineComponentsAuthTokenMutation["createHyperlineComponentsAuthToken"]> {
      const response = await _client.request<CreateHyperlineComponentsAuthTokenMutation, Record<string, never>>(
        CreateHyperlineComponentsAuthTokenDocument
      );
      return response.createHyperlineComponentsAuthToken;
    },

    async createImportSync(variables: CreateImportSyncMutationVariables): Promise<CreateImportSyncMutation["createImportSync"]> {
      const response = await _client.request<CreateImportSyncMutation, CreateImportSyncMutationVariables>(
        CreateImportSyncDocument, variables
      );
      return response.createImportSync;
    },

    async createIndexedDocument(variables: CreateIndexedDocumentMutationVariables): Promise<CreateIndexedDocumentMutation["createIndexedDocument"]> {
      const response = await _client.request<CreateIndexedDocumentMutation, CreateIndexedDocumentMutationVariables>(
        CreateIndexedDocumentDocument, variables
      );
      return response.createIndexedDocument;
    },

    async createIssueTrackerIssue(variables: CreateIssueTrackerIssueMutationVariables): Promise<CreateIssueTrackerIssueMutation["createIssueTrackerIssue"]> {
      const response = await _client.request<CreateIssueTrackerIssueMutation, CreateIssueTrackerIssueMutationVariables>(
        CreateIssueTrackerIssueDocument, variables
      );
      return response.createIssueTrackerIssue;
    },

    async createKnowledgeSource(variables: CreateKnowledgeSourceMutationVariables): Promise<CreateKnowledgeSourceMutation["createKnowledgeSource"]> {
      const response = await _client.request<CreateKnowledgeSourceMutation, CreateKnowledgeSourceMutationVariables>(
        CreateKnowledgeSourceDocument, variables
      );
      return response.createKnowledgeSource;
    },

    async createLabelType(variables: CreateLabelTypeMutationVariables): Promise<CreateLabelTypeMutation["createLabelType"]> {
      const response = await _client.request<CreateLabelTypeMutation, CreateLabelTypeMutationVariables>(
        CreateLabelTypeDocument, variables
      );
      return response.createLabelType;
    },

    async createLinearAppIntegration(variables: CreateLinearAppIntegrationMutationVariables): Promise<CreateLinearAppIntegrationMutation["createLinearAppIntegration"]> {
      const response = await _client.request<CreateLinearAppIntegrationMutation, CreateLinearAppIntegrationMutationVariables>(
        CreateLinearAppIntegrationDocument, variables
      );
      return response.createLinearAppIntegration;
    },

    async createMachineUser(variables: CreateMachineUserMutationVariables): Promise<CreateMachineUserMutation["createMachineUser"]> {
      const response = await _client.request<CreateMachineUserMutation, CreateMachineUserMutationVariables>(
        CreateMachineUserDocument, variables
      );
      return response.createMachineUser;
    },

    async createMcpFeedback(variables: CreateMcpFeedbackMutationVariables): Promise<CreateMcpFeedbackMutation["createMcpFeedback"]> {
      const response = await _client.request<CreateMcpFeedbackMutation, CreateMcpFeedbackMutationVariables>(
        CreateMcpFeedbackDocument, variables
      );
      return response.createMcpFeedback;
    },

    async createMyFavoritePage(variables: CreateMyFavoritePageMutationVariables): Promise<CreateMyFavoritePageMutation["createMyFavoritePage"]> {
      const response = await _client.request<CreateMyFavoritePageMutation, CreateMyFavoritePageMutationVariables>(
        CreateMyFavoritePageDocument, variables
      );
      return response.createMyFavoritePage;
    },

    async createMyLinearIntegration(variables: CreateMyLinearIntegrationMutationVariables): Promise<CreateMyLinearIntegrationMutation["createMyLinearIntegration"]> {
      const response = await _client.request<CreateMyLinearIntegrationMutation, CreateMyLinearIntegrationMutationVariables>(
        CreateMyLinearIntegrationDocument, variables
      );
      return response.createMyLinearIntegration;
    },

    async createMyMSTeamsIntegration(variables: CreateMyMsTeamsIntegrationMutationVariables): Promise<CreateMyMsTeamsIntegrationMutation["createMyMSTeamsIntegration"]> {
      const response = await _client.request<CreateMyMsTeamsIntegrationMutation, CreateMyMsTeamsIntegrationMutationVariables>(
        CreateMyMsTeamsIntegrationDocument, variables
      );
      return response.createMyMSTeamsIntegration;
    },

    async createMySlackIntegration(variables: CreateMySlackIntegrationMutationVariables): Promise<CreateMySlackIntegrationMutation["createMySlackIntegration"]> {
      const response = await _client.request<CreateMySlackIntegrationMutation, CreateMySlackIntegrationMutationVariables>(
        CreateMySlackIntegrationDocument, variables
      );
      return response.createMySlackIntegration;
    },

    async createNote(variables: CreateNoteMutationVariables): Promise<CreateNoteMutation["createNote"]> {
      const response = await _client.request<CreateNoteMutation, CreateNoteMutationVariables>(
        CreateNoteDocument, variables
      );
      return response.createNote;
    },

    async createOAuthApp(variables: CreateOAuthAppMutationVariables): Promise<CreateOAuthAppMutation["createOAuthApp"]> {
      const response = await _client.request<CreateOAuthAppMutation, CreateOAuthAppMutationVariables>(
        CreateOAuthAppDocument, variables
      );
      return response.createOAuthApp;
    },

    async createSavedThreadsView(variables: CreateSavedThreadsViewMutationVariables): Promise<CreateSavedThreadsViewMutation["createSavedThreadsView"]> {
      const response = await _client.request<CreateSavedThreadsViewMutation, CreateSavedThreadsViewMutationVariables>(
        CreateSavedThreadsViewDocument, variables
      );
      return response.createSavedThreadsView;
    },

    async createServiceLevelAgreement(variables: CreateServiceLevelAgreementMutationVariables): Promise<CreateServiceLevelAgreementMutation["createServiceLevelAgreement"]> {
      const response = await _client.request<CreateServiceLevelAgreementMutation, CreateServiceLevelAgreementMutationVariables>(
        CreateServiceLevelAgreementDocument, variables
      );
      return response.createServiceLevelAgreement;
    },

    async createServiceLevelAgreementPolicy(variables: CreateServiceLevelAgreementPolicyMutationVariables): Promise<CreateServiceLevelAgreementPolicyMutation["createServiceLevelAgreementPolicy"]> {
      const response = await _client.request<CreateServiceLevelAgreementPolicyMutation, CreateServiceLevelAgreementPolicyMutationVariables>(
        CreateServiceLevelAgreementPolicyDocument, variables
      );
      return response.createServiceLevelAgreementPolicy;
    },

    async createSidekickCustomSkill(variables: CreateSidekickCustomSkillMutationVariables): Promise<CreateSidekickCustomSkillMutation["createSidekickCustomSkill"]> {
      const response = await _client.request<CreateSidekickCustomSkillMutation, CreateSidekickCustomSkillMutationVariables>(
        CreateSidekickCustomSkillDocument, variables
      );
      return response.createSidekickCustomSkill;
    },

    async createSidekickMcpServer(variables: CreateSidekickMcpServerMutationVariables): Promise<CreateSidekickMcpServerMutation["createSidekickMcpServer"]> {
      const response = await _client.request<CreateSidekickMcpServerMutation, CreateSidekickMcpServerMutationVariables>(
        CreateSidekickMcpServerDocument, variables
      );
      return response.createSidekickMcpServer;
    },

    async createSnippet(variables: CreateSnippetMutationVariables): Promise<CreateSnippetMutation["createSnippet"]> {
      const response = await _client.request<CreateSnippetMutation, CreateSnippetMutationVariables>(
        CreateSnippetDocument, variables
      );
      return response.createSnippet;
    },

    async createTask(variables: CreateTaskMutationVariables): Promise<CreateTaskMutation["createTask"]> {
      const response = await _client.request<CreateTaskMutation, CreateTaskMutationVariables>(
        CreateTaskDocument, variables
      );
      return response.createTask;
    },

    /** @deprecated Use createAccount instead */
    async createTenant(variables: CreateTenantMutationVariables): Promise<CreateTenantMutation["createTenant"]> {
      const response = await _client.request<CreateTenantMutation, CreateTenantMutationVariables>(
        CreateTenantDocument, variables
      );
      return response.createTenant;
    },

    async createTestThread(variables: CreateTestThreadMutationVariables = {}): Promise<CreateTestThreadMutation["createTestThread"]> {
      const response = await _client.request<CreateTestThreadMutation, CreateTestThreadMutationVariables>(
        CreateTestThreadDocument, variables
      );
      return response.createTestThread;
    },

    async createThread(variables: CreateThreadMutationVariables): Promise<CreateThreadMutation["createThread"]> {
      const response = await _client.request<CreateThreadMutation, CreateThreadMutationVariables>(
        CreateThreadDocument, variables
      );
      return response.createThread;
    },

    async createThreadChannelAssociation(variables: CreateThreadChannelAssociationMutationVariables): Promise<CreateThreadChannelAssociationMutation["createThreadChannelAssociation"]> {
      const response = await _client.request<CreateThreadChannelAssociationMutation, CreateThreadChannelAssociationMutationVariables>(
        CreateThreadChannelAssociationDocument, variables
      );
      return response.createThreadChannelAssociation;
    },

    async createThreadDiscussion(variables: CreateThreadDiscussionMutationVariables): Promise<CreateThreadDiscussionMutation["createThreadDiscussion"]> {
      const response = await _client.request<CreateThreadDiscussionMutation, CreateThreadDiscussionMutationVariables>(
        CreateThreadDiscussionDocument, variables
      );
      return response.createThreadDiscussion;
    },

    async createThreadEvent(variables: CreateThreadEventMutationVariables): Promise<CreateThreadEventMutation["createThreadEvent"]> {
      const response = await _client.request<CreateThreadEventMutation, CreateThreadEventMutationVariables>(
        CreateThreadEventDocument, variables
      );
      return response.createThreadEvent;
    },

    async createThreadFieldSchema(variables: CreateThreadFieldSchemaMutationVariables): Promise<CreateThreadFieldSchemaMutation["createThreadFieldSchema"]> {
      const response = await _client.request<CreateThreadFieldSchemaMutation, CreateThreadFieldSchemaMutationVariables>(
        CreateThreadFieldSchemaDocument, variables
      );
      return response.createThreadFieldSchema;
    },

    async createThreadFromMSTeamsMessage(variables: CreateThreadFromMsTeamsMessageMutationVariables): Promise<CreateThreadFromMsTeamsMessageMutation["createThreadFromMSTeamsMessage"]> {
      const response = await _client.request<CreateThreadFromMsTeamsMessageMutation, CreateThreadFromMsTeamsMessageMutationVariables>(
        CreateThreadFromMsTeamsMessageDocument, variables
      );
      return response.createThreadFromMSTeamsMessage;
    },

    async createThreadFromSlackMessage(variables: CreateThreadFromSlackMessageMutationVariables): Promise<CreateThreadFromSlackMessageMutation["createThreadFromSlackMessage"]> {
      const response = await _client.request<CreateThreadFromSlackMessageMutation, CreateThreadFromSlackMessageMutationVariables>(
        CreateThreadFromSlackMessageDocument, variables
      );
      return response.createThreadFromSlackMessage;
    },

    async createThreadLink(variables: CreateThreadLinkMutationVariables): Promise<CreateThreadLinkMutation["createThreadLink"]> {
      const response = await _client.request<CreateThreadLinkMutation, CreateThreadLinkMutationVariables>(
        CreateThreadLinkDocument, variables
      );
      return response.createThreadLink;
    },

    async createTier(variables: CreateTierMutationVariables): Promise<CreateTierMutation["createTier"]> {
      const response = await _client.request<CreateTierMutation, CreateTierMutationVariables>(
        CreateTierDocument, variables
      );
      return response.createTier;
    },

    async createUserAccount(variables: CreateUserAccountMutationVariables): Promise<CreateUserAccountMutation["createUserAccount"]> {
      const response = await _client.request<CreateUserAccountMutation, CreateUserAccountMutationVariables>(
        CreateUserAccountDocument, variables
      );
      return response.createUserAccount;
    },

    async createUserAuthDiscordChannelIntegration(variables: CreateUserAuthDiscordChannelIntegrationMutationVariables): Promise<CreateUserAuthDiscordChannelIntegrationMutation["createUserAuthDiscordChannelIntegration"]> {
      const response = await _client.request<CreateUserAuthDiscordChannelIntegrationMutation, CreateUserAuthDiscordChannelIntegrationMutationVariables>(
        CreateUserAuthDiscordChannelIntegrationDocument, variables
      );
      return response.createUserAuthDiscordChannelIntegration;
    },

    async createUserAuthSlackIntegration(variables: CreateUserAuthSlackIntegrationMutationVariables): Promise<CreateUserAuthSlackIntegrationMutation["createUserAuthSlackIntegration"]> {
      const response = await _client.request<CreateUserAuthSlackIntegrationMutation, CreateUserAuthSlackIntegrationMutationVariables>(
        CreateUserAuthSlackIntegrationDocument, variables
      );
      return response.createUserAuthSlackIntegration;
    },

    async createWebhookTarget(variables: CreateWebhookTargetMutationVariables): Promise<CreateWebhookTargetMutation["createWebhookTarget"]> {
      const response = await _client.request<CreateWebhookTargetMutation, CreateWebhookTargetMutationVariables>(
        CreateWebhookTargetDocument, variables
      );
      return response.createWebhookTarget;
    },

    async createWorkflow(variables: CreateWorkflowMutationVariables): Promise<CreateWorkflowMutation["createWorkflow"]> {
      const response = await _client.request<CreateWorkflowMutation, CreateWorkflowMutationVariables>(
        CreateWorkflowDocument, variables
      );
      return response.createWorkflow;
    },

    async createWorkflowShareLink(variables: CreateWorkflowShareLinkMutationVariables): Promise<CreateWorkflowShareLinkMutation["createWorkflowShareLink"]> {
      const response = await _client.request<CreateWorkflowShareLinkMutation, CreateWorkflowShareLinkMutationVariables>(
        CreateWorkflowShareLinkDocument, variables
      );
      return response.createWorkflowShareLink;
    },

    async createWorkflowStep(variables: CreateWorkflowStepMutationVariables): Promise<CreateWorkflowStepMutation["createWorkflowStep"]> {
      const response = await _client.request<CreateWorkflowStepMutation, CreateWorkflowStepMutationVariables>(
        CreateWorkflowStepDocument, variables
      );
      return response.createWorkflowStep;
    },

    async createWorkspace(variables: CreateWorkspaceMutationVariables): Promise<CreateWorkspaceMutation["createWorkspace"]> {
      const response = await _client.request<CreateWorkspaceMutation, CreateWorkspaceMutationVariables>(
        CreateWorkspaceDocument, variables
      );
      return response.createWorkspace;
    },

    async createWorkspaceCursorIntegration(variables: CreateWorkspaceCursorIntegrationMutationVariables): Promise<CreateWorkspaceCursorIntegrationMutation["createWorkspaceCursorIntegration"]> {
      const response = await _client.request<CreateWorkspaceCursorIntegrationMutation, CreateWorkspaceCursorIntegrationMutationVariables>(
        CreateWorkspaceCursorIntegrationDocument, variables
      );
      return response.createWorkspaceCursorIntegration;
    },

    async createWorkspaceDiscordChannelIntegration(variables: CreateWorkspaceDiscordChannelIntegrationMutationVariables): Promise<CreateWorkspaceDiscordChannelIntegrationMutation["createWorkspaceDiscordChannelIntegration"]> {
      const response = await _client.request<CreateWorkspaceDiscordChannelIntegrationMutation, CreateWorkspaceDiscordChannelIntegrationMutationVariables>(
        CreateWorkspaceDiscordChannelIntegrationDocument, variables
      );
      return response.createWorkspaceDiscordChannelIntegration;
    },

    async createWorkspaceDiscordIntegration(variables: CreateWorkspaceDiscordIntegrationMutationVariables): Promise<CreateWorkspaceDiscordIntegrationMutation["createWorkspaceDiscordIntegration"]> {
      const response = await _client.request<CreateWorkspaceDiscordIntegrationMutation, CreateWorkspaceDiscordIntegrationMutationVariables>(
        CreateWorkspaceDiscordIntegrationDocument, variables
      );
      return response.createWorkspaceDiscordIntegration;
    },

    async createWorkspaceEmailDomainSettings(variables: CreateWorkspaceEmailDomainSettingsMutationVariables): Promise<CreateWorkspaceEmailDomainSettingsMutation["createWorkspaceEmailDomainSettings"]> {
      const response = await _client.request<CreateWorkspaceEmailDomainSettingsMutation, CreateWorkspaceEmailDomainSettingsMutationVariables>(
        CreateWorkspaceEmailDomainSettingsDocument, variables
      );
      return response.createWorkspaceEmailDomainSettings;
    },

    async createWorkspaceFileDownloadUrl(variables: CreateWorkspaceFileDownloadUrlMutationVariables): Promise<CreateWorkspaceFileDownloadUrlMutation["createWorkspaceFileDownloadUrl"]> {
      const response = await _client.request<CreateWorkspaceFileDownloadUrlMutation, CreateWorkspaceFileDownloadUrlMutationVariables>(
        CreateWorkspaceFileDownloadUrlDocument, variables
      );
      return response.createWorkspaceFileDownloadUrl;
    },

    async createWorkspaceFileUploadUrl(variables: CreateWorkspaceFileUploadUrlMutationVariables): Promise<CreateWorkspaceFileUploadUrlMutation["createWorkspaceFileUploadUrl"]> {
      const response = await _client.request<CreateWorkspaceFileUploadUrlMutation, CreateWorkspaceFileUploadUrlMutationVariables>(
        CreateWorkspaceFileUploadUrlDocument, variables
      );
      return response.createWorkspaceFileUploadUrl;
    },

    async createWorkspaceMSTeamsIntegration(variables: CreateWorkspaceMsTeamsIntegrationMutationVariables): Promise<CreateWorkspaceMsTeamsIntegrationMutation["createWorkspaceMSTeamsIntegration"]> {
      const response = await _client.request<CreateWorkspaceMsTeamsIntegrationMutation, CreateWorkspaceMsTeamsIntegrationMutationVariables>(
        CreateWorkspaceMsTeamsIntegrationDocument, variables
      );
      return response.createWorkspaceMSTeamsIntegration;
    },

    async createWorkspaceSlackChannelIntegration(variables: CreateWorkspaceSlackChannelIntegrationMutationVariables): Promise<CreateWorkspaceSlackChannelIntegrationMutation["createWorkspaceSlackChannelIntegration"]> {
      const response = await _client.request<CreateWorkspaceSlackChannelIntegrationMutation, CreateWorkspaceSlackChannelIntegrationMutationVariables>(
        CreateWorkspaceSlackChannelIntegrationDocument, variables
      );
      return response.createWorkspaceSlackChannelIntegration;
    },

    async createWorkspaceSlackIntegration(variables: CreateWorkspaceSlackIntegrationMutationVariables): Promise<CreateWorkspaceSlackIntegrationMutation["createWorkspaceSlackIntegration"]> {
      const response = await _client.request<CreateWorkspaceSlackIntegrationMutation, CreateWorkspaceSlackIntegrationMutationVariables>(
        CreateWorkspaceSlackIntegrationDocument, variables
      );
      return response.createWorkspaceSlackIntegration;
    },

    async createWorkspaceSlackIntegrationFromAuth(variables: CreateWorkspaceSlackIntegrationFromAuthMutationVariables): Promise<CreateWorkspaceSlackIntegrationFromAuthMutation["createWorkspaceSlackIntegrationFromAuth"]> {
      const response = await _client.request<CreateWorkspaceSlackIntegrationFromAuthMutation, CreateWorkspaceSlackIntegrationFromAuthMutationVariables>(
        CreateWorkspaceSlackIntegrationFromAuthDocument, variables
      );
      return response.createWorkspaceSlackIntegrationFromAuth;
    },

    async createWorkspaceSlackSidekickIntegration(variables: CreateWorkspaceSlackSidekickIntegrationMutationVariables): Promise<CreateWorkspaceSlackSidekickIntegrationMutation["createWorkspaceSlackSidekickIntegration"]> {
      const response = await _client.request<CreateWorkspaceSlackSidekickIntegrationMutation, CreateWorkspaceSlackSidekickIntegrationMutationVariables>(
        CreateWorkspaceSlackSidekickIntegrationDocument, variables
      );
      return response.createWorkspaceSlackSidekickIntegration;
    },

    async deleteAccount(variables: DeleteAccountMutationVariables): Promise<DeleteAccountMutation["deleteAccount"]> {
      const response = await _client.request<DeleteAccountMutation, DeleteAccountMutationVariables>(
        DeleteAccountDocument, variables
      );
      return response.deleteAccount;
    },

    async deleteAccountField(variables: DeleteAccountFieldMutationVariables): Promise<DeleteAccountFieldMutation["deleteAccountField"]> {
      const response = await _client.request<DeleteAccountFieldMutation, DeleteAccountFieldMutationVariables>(
        DeleteAccountFieldDocument, variables
      );
      return response.deleteAccountField;
    },

    async deleteAccountFieldSchema(variables: DeleteAccountFieldSchemaMutationVariables): Promise<DeleteAccountFieldSchemaMutation["deleteAccountFieldSchema"]> {
      const response = await _client.request<DeleteAccountFieldSchemaMutation, DeleteAccountFieldSchemaMutationVariables>(
        DeleteAccountFieldSchemaDocument, variables
      );
      return response.deleteAccountFieldSchema;
    },

    async deleteAiToneRules(variables: DeleteAiToneRulesMutationVariables): Promise<DeleteAiToneRulesMutation["deleteAiToneRules"]> {
      const response = await _client.request<DeleteAiToneRulesMutation, DeleteAiToneRulesMutationVariables>(
        DeleteAiToneRulesDocument, variables
      );
      return response.deleteAiToneRules;
    },

    async deleteAllTestThreads(): Promise<DeleteAllTestThreadsMutation["deleteAllTestThreads"]> {
      const response = await _client.request<DeleteAllTestThreadsMutation, Record<string, never>>(
        DeleteAllTestThreadsDocument
      );
      return response.deleteAllTestThreads;
    },

    async deleteApiKey(variables: DeleteApiKeyMutationVariables): Promise<DeleteApiKeyMutation["deleteApiKey"]> {
      const response = await _client.request<DeleteApiKeyMutation, DeleteApiKeyMutationVariables>(
        DeleteApiKeyDocument, variables
      );
      return response.deleteApiKey;
    },

    async deleteAutoresponder(variables: DeleteAutoresponderMutationVariables): Promise<DeleteAutoresponderMutation["deleteAutoresponder"]> {
      const response = await _client.request<DeleteAutoresponderMutation, DeleteAutoresponderMutationVariables>(
        DeleteAutoresponderDocument, variables
      );
      return response.deleteAutoresponder;
    },

    async deleteBroadcast(variables: DeleteBroadcastMutationVariables): Promise<DeleteBroadcastMutation["deleteBroadcast"]> {
      const response = await _client.request<DeleteBroadcastMutation, DeleteBroadcastMutationVariables>(
        DeleteBroadcastDocument, variables
      );
      return response.deleteBroadcast;
    },

    async deleteBroadcastAudience(variables: DeleteBroadcastAudienceMutationVariables): Promise<DeleteBroadcastAudienceMutation["deleteBroadcastAudience"]> {
      const response = await _client.request<DeleteBroadcastAudienceMutation, DeleteBroadcastAudienceMutationVariables>(
        DeleteBroadcastAudienceDocument, variables
      );
      return response.deleteBroadcastAudience;
    },

    /** @deprecated Use deleteBusinessHoursSchedule instead. */
    async deleteBusinessHours(): Promise<DeleteBusinessHoursMutation["deleteBusinessHours"]> {
      const response = await _client.request<DeleteBusinessHoursMutation, Record<string, never>>(
        DeleteBusinessHoursDocument
      );
      return response.deleteBusinessHours;
    },

    async deleteBusinessHoursOverride(variables: DeleteBusinessHoursOverrideMutationVariables): Promise<DeleteBusinessHoursOverrideMutation["deleteBusinessHoursOverride"]> {
      const response = await _client.request<DeleteBusinessHoursOverrideMutation, DeleteBusinessHoursOverrideMutationVariables>(
        DeleteBusinessHoursOverrideDocument, variables
      );
      return response.deleteBusinessHoursOverride;
    },

    async deleteBusinessHoursSchedule(variables: DeleteBusinessHoursScheduleMutationVariables): Promise<DeleteBusinessHoursScheduleMutation["deleteBusinessHoursSchedule"]> {
      const response = await _client.request<DeleteBusinessHoursScheduleMutation, DeleteBusinessHoursScheduleMutationVariables>(
        DeleteBusinessHoursScheduleDocument, variables
      );
      return response.deleteBusinessHoursSchedule;
    },

    async deleteChatApp(variables: DeleteChatAppMutationVariables): Promise<DeleteChatAppMutation["deleteChatApp"]> {
      const response = await _client.request<DeleteChatAppMutation, DeleteChatAppMutationVariables>(
        DeleteChatAppDocument, variables
      );
      return response.deleteChatApp;
    },

    async deleteChatAppSecret(variables: DeleteChatAppSecretMutationVariables): Promise<DeleteChatAppSecretMutation["deleteChatAppSecret"]> {
      const response = await _client.request<DeleteChatAppSecretMutation, DeleteChatAppSecretMutationVariables>(
        DeleteChatAppSecretDocument, variables
      );
      return response.deleteChatAppSecret;
    },

    /** @deprecated Use deleteAccount instead */
    async deleteCompany(variables: DeleteCompanyMutationVariables): Promise<DeleteCompanyMutation["deleteCompany"]> {
      const response = await _client.request<DeleteCompanyMutation, DeleteCompanyMutationVariables>(
        DeleteCompanyDocument, variables
      );
      return response.deleteCompany;
    },

    async deleteCustomRole(variables: DeleteCustomRoleMutationVariables): Promise<DeleteCustomRoleMutation["deleteCustomRole"]> {
      const response = await _client.request<DeleteCustomRoleMutation, DeleteCustomRoleMutationVariables>(
        DeleteCustomRoleDocument, variables
      );
      return response.deleteCustomRole;
    },

    async deleteCustomer(variables: DeleteCustomerMutationVariables): Promise<DeleteCustomerMutation["deleteCustomer"]> {
      const response = await _client.request<DeleteCustomerMutation, DeleteCustomerMutationVariables>(
        DeleteCustomerDocument, variables
      );
      return response.deleteCustomer;
    },

    async deleteCustomerCardConfig(variables: DeleteCustomerCardConfigMutationVariables): Promise<DeleteCustomerCardConfigMutation["deleteCustomerCardConfig"]> {
      const response = await _client.request<DeleteCustomerCardConfigMutation, DeleteCustomerCardConfigMutationVariables>(
        DeleteCustomerCardConfigDocument, variables
      );
      return response.deleteCustomerCardConfig;
    },

    async deleteCustomerGroup(variables: DeleteCustomerGroupMutationVariables): Promise<DeleteCustomerGroupMutation["deleteCustomerGroup"]> {
      const response = await _client.request<DeleteCustomerGroupMutation, DeleteCustomerGroupMutationVariables>(
        DeleteCustomerGroupDocument, variables
      );
      return response.deleteCustomerGroup;
    },

    async deleteCustomerSurvey(variables: DeleteCustomerSurveyMutationVariables): Promise<DeleteCustomerSurveyMutation["deleteCustomerSurvey"]> {
      const response = await _client.request<DeleteCustomerSurveyMutation, DeleteCustomerSurveyMutationVariables>(
        DeleteCustomerSurveyDocument, variables
      );
      return response.deleteCustomerSurvey;
    },

    async deleteDashboard(variables: DeleteDashboardMutationVariables): Promise<DeleteDashboardMutation["deleteDashboard"]> {
      const response = await _client.request<DeleteDashboardMutation, DeleteDashboardMutationVariables>(
        DeleteDashboardDocument, variables
      );
      return response.deleteDashboard;
    },

    async deleteEmailSuppression(variables: DeleteEmailSuppressionMutationVariables): Promise<DeleteEmailSuppressionMutation["deleteEmailSuppression"]> {
      const response = await _client.request<DeleteEmailSuppressionMutation, DeleteEmailSuppressionMutationVariables>(
        DeleteEmailSuppressionDocument, variables
      );
      return response.deleteEmailSuppression;
    },

    async deleteEscalationPath(variables: DeleteEscalationPathMutationVariables): Promise<DeleteEscalationPathMutation["deleteEscalationPath"]> {
      const response = await _client.request<DeleteEscalationPathMutation, DeleteEscalationPathMutationVariables>(
        DeleteEscalationPathDocument, variables
      );
      return response.deleteEscalationPath;
    },

    async deleteGithubUserAuthIntegration(): Promise<DeleteGithubUserAuthIntegrationMutation["deleteGithubUserAuthIntegration"]> {
      const response = await _client.request<DeleteGithubUserAuthIntegrationMutation, Record<string, never>>(
        DeleteGithubUserAuthIntegrationDocument
      );
      return response.deleteGithubUserAuthIntegration;
    },

    async deleteHelpCenter(variables: DeleteHelpCenterMutationVariables): Promise<DeleteHelpCenterMutation["deleteHelpCenter"]> {
      const response = await _client.request<DeleteHelpCenterMutation, DeleteHelpCenterMutationVariables>(
        DeleteHelpCenterDocument, variables
      );
      return response.deleteHelpCenter;
    },

    async deleteHelpCenterArticle(variables: DeleteHelpCenterArticleMutationVariables): Promise<DeleteHelpCenterArticleMutation["deleteHelpCenterArticle"]> {
      const response = await _client.request<DeleteHelpCenterArticleMutation, DeleteHelpCenterArticleMutationVariables>(
        DeleteHelpCenterArticleDocument, variables
      );
      return response.deleteHelpCenterArticle;
    },

    async deleteHelpCenterArticleGroup(variables: DeleteHelpCenterArticleGroupMutationVariables): Promise<DeleteHelpCenterArticleGroupMutation["deleteHelpCenterArticleGroup"]> {
      const response = await _client.request<DeleteHelpCenterArticleGroupMutation, DeleteHelpCenterArticleGroupMutationVariables>(
        DeleteHelpCenterArticleGroupDocument, variables
      );
      return response.deleteHelpCenterArticleGroup;
    },

    async deleteKnowledgeSource(variables: DeleteKnowledgeSourceMutationVariables): Promise<DeleteKnowledgeSourceMutation["deleteKnowledgeSource"]> {
      const response = await _client.request<DeleteKnowledgeSourceMutation, DeleteKnowledgeSourceMutationVariables>(
        DeleteKnowledgeSourceDocument, variables
      );
      return response.deleteKnowledgeSource;
    },

    async deleteLinearAppIntegration(): Promise<DeleteLinearAppIntegrationMutation["deleteLinearAppIntegration"]> {
      const response = await _client.request<DeleteLinearAppIntegrationMutation, Record<string, never>>(
        DeleteLinearAppIntegrationDocument
      );
      return response.deleteLinearAppIntegration;
    },

    async deleteMachineUser(variables: DeleteMachineUserMutationVariables): Promise<DeleteMachineUserMutation["deleteMachineUser"]> {
      const response = await _client.request<DeleteMachineUserMutation, DeleteMachineUserMutationVariables>(
        DeleteMachineUserDocument, variables
      );
      return response.deleteMachineUser;
    },

    async deleteMyFavoritePage(variables: DeleteMyFavoritePageMutationVariables): Promise<DeleteMyFavoritePageMutation["deleteMyFavoritePage"]> {
      const response = await _client.request<DeleteMyFavoritePageMutation, DeleteMyFavoritePageMutationVariables>(
        DeleteMyFavoritePageDocument, variables
      );
      return response.deleteMyFavoritePage;
    },

    async deleteMyLinearIntegration(): Promise<DeleteMyLinearIntegrationMutation["deleteMyLinearIntegration"]> {
      const response = await _client.request<DeleteMyLinearIntegrationMutation, Record<string, never>>(
        DeleteMyLinearIntegrationDocument
      );
      return response.deleteMyLinearIntegration;
    },

    async deleteMyMSTeamsIntegration(): Promise<DeleteMyMsTeamsIntegrationMutation["deleteMyMSTeamsIntegration"]> {
      const response = await _client.request<DeleteMyMsTeamsIntegrationMutation, Record<string, never>>(
        DeleteMyMsTeamsIntegrationDocument
      );
      return response.deleteMyMSTeamsIntegration;
    },

    async deleteMyServiceAuthorization(variables: DeleteMyServiceAuthorizationMutationVariables): Promise<DeleteMyServiceAuthorizationMutation["deleteMyServiceAuthorization"]> {
      const response = await _client.request<DeleteMyServiceAuthorizationMutation, DeleteMyServiceAuthorizationMutationVariables>(
        DeleteMyServiceAuthorizationDocument, variables
      );
      return response.deleteMyServiceAuthorization;
    },

    async deleteMySlackIntegration(): Promise<DeleteMySlackIntegrationMutation["deleteMySlackIntegration"]> {
      const response = await _client.request<DeleteMySlackIntegrationMutation, Record<string, never>>(
        DeleteMySlackIntegrationDocument
      );
      return response.deleteMySlackIntegration;
    },

    async deleteNote(variables: DeleteNoteMutationVariables): Promise<DeleteNoteMutation["deleteNote"]> {
      const response = await _client.request<DeleteNoteMutation, DeleteNoteMutationVariables>(
        DeleteNoteDocument, variables
      );
      return response.deleteNote;
    },

    async deleteOAuthApp(variables: DeleteOAuthAppMutationVariables): Promise<DeleteOAuthAppMutation["deleteOAuthApp"]> {
      const response = await _client.request<DeleteOAuthAppMutation, DeleteOAuthAppMutationVariables>(
        DeleteOAuthAppDocument, variables
      );
      return response.deleteOAuthApp;
    },

    async deleteQueuedAgentSessionMessage(variables: DeleteQueuedAgentSessionMessageMutationVariables): Promise<DeleteQueuedAgentSessionMessageMutation["deleteQueuedAgentSessionMessage"]> {
      const response = await _client.request<DeleteQueuedAgentSessionMessageMutation, DeleteQueuedAgentSessionMessageMutationVariables>(
        DeleteQueuedAgentSessionMessageDocument, variables
      );
      return response.deleteQueuedAgentSessionMessage;
    },

    async deleteSavedThreadsView(variables: DeleteSavedThreadsViewMutationVariables): Promise<DeleteSavedThreadsViewMutation["deleteSavedThreadsView"]> {
      const response = await _client.request<DeleteSavedThreadsViewMutation, DeleteSavedThreadsViewMutationVariables>(
        DeleteSavedThreadsViewDocument, variables
      );
      return response.deleteSavedThreadsView;
    },

    async deleteServiceAuthorization(variables: DeleteServiceAuthorizationMutationVariables): Promise<DeleteServiceAuthorizationMutation["deleteServiceAuthorization"]> {
      const response = await _client.request<DeleteServiceAuthorizationMutation, DeleteServiceAuthorizationMutationVariables>(
        DeleteServiceAuthorizationDocument, variables
      );
      return response.deleteServiceAuthorization;
    },

    async deleteServiceLevelAgreement(variables: DeleteServiceLevelAgreementMutationVariables): Promise<DeleteServiceLevelAgreementMutation["deleteServiceLevelAgreement"]> {
      const response = await _client.request<DeleteServiceLevelAgreementMutation, DeleteServiceLevelAgreementMutationVariables>(
        DeleteServiceLevelAgreementDocument, variables
      );
      return response.deleteServiceLevelAgreement;
    },

    async deleteServiceLevelAgreementPolicy(variables: DeleteServiceLevelAgreementPolicyMutationVariables): Promise<DeleteServiceLevelAgreementPolicyMutation["deleteServiceLevelAgreementPolicy"]> {
      const response = await _client.request<DeleteServiceLevelAgreementPolicyMutation, DeleteServiceLevelAgreementPolicyMutationVariables>(
        DeleteServiceLevelAgreementPolicyDocument, variables
      );
      return response.deleteServiceLevelAgreementPolicy;
    },

    async deleteSetting(variables: DeleteSettingMutationVariables): Promise<DeleteSettingMutation["deleteSetting"]> {
      const response = await _client.request<DeleteSettingMutation, DeleteSettingMutationVariables>(
        DeleteSettingDocument, variables
      );
      return response.deleteSetting;
    },

    async deleteSidekickCustomSkill(variables: DeleteSidekickCustomSkillMutationVariables): Promise<DeleteSidekickCustomSkillMutation["deleteSidekickCustomSkill"]> {
      const response = await _client.request<DeleteSidekickCustomSkillMutation, DeleteSidekickCustomSkillMutationVariables>(
        DeleteSidekickCustomSkillDocument, variables
      );
      return response.deleteSidekickCustomSkill;
    },

    async deleteSidekickMcpServer(variables: DeleteSidekickMcpServerMutationVariables): Promise<DeleteSidekickMcpServerMutation["deleteSidekickMcpServer"]> {
      const response = await _client.request<DeleteSidekickMcpServerMutation, DeleteSidekickMcpServerMutationVariables>(
        DeleteSidekickMcpServerDocument, variables
      );
      return response.deleteSidekickMcpServer;
    },

    async deleteSnippet(variables: DeleteSnippetMutationVariables): Promise<DeleteSnippetMutation["deleteSnippet"]> {
      const response = await _client.request<DeleteSnippetMutation, DeleteSnippetMutationVariables>(
        DeleteSnippetDocument, variables
      );
      return response.deleteSnippet;
    },

    async deleteTask(variables: DeleteTaskMutationVariables): Promise<DeleteTaskMutation["deleteTask"]> {
      const response = await _client.request<DeleteTaskMutation, DeleteTaskMutationVariables>(
        DeleteTaskDocument, variables
      );
      return response.deleteTask;
    },

    /** @deprecated Use deleteAccount instead */
    async deleteTenant(variables: DeleteTenantMutationVariables): Promise<DeleteTenantMutation["deleteTenant"]> {
      const response = await _client.request<DeleteTenantMutation, DeleteTenantMutationVariables>(
        DeleteTenantDocument, variables
      );
      return response.deleteTenant;
    },

    /** @deprecated Use deleteAccountField instead */
    async deleteTenantField(variables: DeleteTenantFieldMutationVariables): Promise<DeleteTenantFieldMutation["deleteTenantField"]> {
      const response = await _client.request<DeleteTenantFieldMutation, DeleteTenantFieldMutationVariables>(
        DeleteTenantFieldDocument, variables
      );
      return response.deleteTenantField;
    },

    /** @deprecated Use deleteAccountFieldSchema instead */
    async deleteTenantFieldSchema(variables: DeleteTenantFieldSchemaMutationVariables): Promise<DeleteTenantFieldSchemaMutation["deleteTenantFieldSchema"]> {
      const response = await _client.request<DeleteTenantFieldSchemaMutation, DeleteTenantFieldSchemaMutationVariables>(
        DeleteTenantFieldSchemaDocument, variables
      );
      return response.deleteTenantFieldSchema;
    },

    async deleteTestThread(variables: DeleteTestThreadMutationVariables): Promise<DeleteTestThreadMutation["deleteTestThread"]> {
      const response = await _client.request<DeleteTestThreadMutation, DeleteTestThreadMutationVariables>(
        DeleteTestThreadDocument, variables
      );
      return response.deleteTestThread;
    },

    async deleteThread(variables: DeleteThreadMutationVariables): Promise<DeleteThreadMutation["deleteThread"]> {
      const response = await _client.request<DeleteThreadMutation, DeleteThreadMutationVariables>(
        DeleteThreadDocument, variables
      );
      return response.deleteThread;
    },

    async deleteThreadChannelAssociation(variables: DeleteThreadChannelAssociationMutationVariables): Promise<DeleteThreadChannelAssociationMutation["deleteThreadChannelAssociation"]> {
      const response = await _client.request<DeleteThreadChannelAssociationMutation, DeleteThreadChannelAssociationMutationVariables>(
        DeleteThreadChannelAssociationDocument, variables
      );
      return response.deleteThreadChannelAssociation;
    },

    async deleteThreadDiscussion(variables: DeleteThreadDiscussionMutationVariables): Promise<DeleteThreadDiscussionMutation["deleteThreadDiscussion"]> {
      const response = await _client.request<DeleteThreadDiscussionMutation, DeleteThreadDiscussionMutationVariables>(
        DeleteThreadDiscussionDocument, variables
      );
      return response.deleteThreadDiscussion;
    },

    async deleteThreadField(variables: DeleteThreadFieldMutationVariables): Promise<DeleteThreadFieldMutation["deleteThreadField"]> {
      const response = await _client.request<DeleteThreadFieldMutation, DeleteThreadFieldMutationVariables>(
        DeleteThreadFieldDocument, variables
      );
      return response.deleteThreadField;
    },

    async deleteThreadFieldSchema(variables: DeleteThreadFieldSchemaMutationVariables): Promise<DeleteThreadFieldSchemaMutation["deleteThreadFieldSchema"]> {
      const response = await _client.request<DeleteThreadFieldSchemaMutation, DeleteThreadFieldSchemaMutationVariables>(
        DeleteThreadFieldSchemaDocument, variables
      );
      return response.deleteThreadFieldSchema;
    },

    async deleteThreadLink(variables: DeleteThreadLinkMutationVariables): Promise<DeleteThreadLinkMutation["deleteThreadLink"]> {
      const response = await _client.request<DeleteThreadLinkMutation, DeleteThreadLinkMutationVariables>(
        DeleteThreadLinkDocument, variables
      );
      return response.deleteThreadLink;
    },

    async deleteTier(variables: DeleteTierMutationVariables): Promise<DeleteTierMutation["deleteTier"]> {
      const response = await _client.request<DeleteTierMutation, DeleteTierMutationVariables>(
        DeleteTierDocument, variables
      );
      return response.deleteTier;
    },

    async deleteUser(variables: DeleteUserMutationVariables): Promise<DeleteUserMutation["deleteUser"]> {
      const response = await _client.request<DeleteUserMutation, DeleteUserMutationVariables>(
        DeleteUserDocument, variables
      );
      return response.deleteUser;
    },

    async deleteUserAuthDiscordChannelIntegration(variables: DeleteUserAuthDiscordChannelIntegrationMutationVariables): Promise<DeleteUserAuthDiscordChannelIntegrationMutation["deleteUserAuthDiscordChannelIntegration"]> {
      const response = await _client.request<DeleteUserAuthDiscordChannelIntegrationMutation, DeleteUserAuthDiscordChannelIntegrationMutationVariables>(
        DeleteUserAuthDiscordChannelIntegrationDocument, variables
      );
      return response.deleteUserAuthDiscordChannelIntegration;
    },

    async deleteUserAuthSlackIntegration(variables: DeleteUserAuthSlackIntegrationMutationVariables): Promise<DeleteUserAuthSlackIntegrationMutation["deleteUserAuthSlackIntegration"]> {
      const response = await _client.request<DeleteUserAuthSlackIntegrationMutation, DeleteUserAuthSlackIntegrationMutationVariables>(
        DeleteUserAuthSlackIntegrationDocument, variables
      );
      return response.deleteUserAuthSlackIntegration;
    },

    async deleteWebhookTarget(variables: DeleteWebhookTargetMutationVariables): Promise<DeleteWebhookTargetMutation["deleteWebhookTarget"]> {
      const response = await _client.request<DeleteWebhookTargetMutation, DeleteWebhookTargetMutationVariables>(
        DeleteWebhookTargetDocument, variables
      );
      return response.deleteWebhookTarget;
    },

    async deleteWorkflow(variables: DeleteWorkflowMutationVariables): Promise<DeleteWorkflowMutation["deleteWorkflow"]> {
      const response = await _client.request<DeleteWorkflowMutation, DeleteWorkflowMutationVariables>(
        DeleteWorkflowDocument, variables
      );
      return response.deleteWorkflow;
    },

    async deleteWorkflowStep(variables: DeleteWorkflowStepMutationVariables): Promise<DeleteWorkflowStepMutation["deleteWorkflowStep"]> {
      const response = await _client.request<DeleteWorkflowStepMutation, DeleteWorkflowStepMutationVariables>(
        DeleteWorkflowStepDocument, variables
      );
      return response.deleteWorkflowStep;
    },

    async deleteWorkspaceCursorIntegration(variables: DeleteWorkspaceCursorIntegrationMutationVariables): Promise<DeleteWorkspaceCursorIntegrationMutation["deleteWorkspaceCursorIntegration"]> {
      const response = await _client.request<DeleteWorkspaceCursorIntegrationMutation, DeleteWorkspaceCursorIntegrationMutationVariables>(
        DeleteWorkspaceCursorIntegrationDocument, variables
      );
      return response.deleteWorkspaceCursorIntegration;
    },

    async deleteWorkspaceDiscordChannelIntegration(variables: DeleteWorkspaceDiscordChannelIntegrationMutationVariables): Promise<DeleteWorkspaceDiscordChannelIntegrationMutation["deleteWorkspaceDiscordChannelIntegration"]> {
      const response = await _client.request<DeleteWorkspaceDiscordChannelIntegrationMutation, DeleteWorkspaceDiscordChannelIntegrationMutationVariables>(
        DeleteWorkspaceDiscordChannelIntegrationDocument, variables
      );
      return response.deleteWorkspaceDiscordChannelIntegration;
    },

    async deleteWorkspaceDiscordIntegration(variables: DeleteWorkspaceDiscordIntegrationMutationVariables): Promise<DeleteWorkspaceDiscordIntegrationMutation["deleteWorkspaceDiscordIntegration"]> {
      const response = await _client.request<DeleteWorkspaceDiscordIntegrationMutation, DeleteWorkspaceDiscordIntegrationMutationVariables>(
        DeleteWorkspaceDiscordIntegrationDocument, variables
      );
      return response.deleteWorkspaceDiscordIntegration;
    },

    async deleteWorkspaceEmailDomainSettings(): Promise<DeleteWorkspaceEmailDomainSettingsMutation["deleteWorkspaceEmailDomainSettings"]> {
      const response = await _client.request<DeleteWorkspaceEmailDomainSettingsMutation, Record<string, never>>(
        DeleteWorkspaceEmailDomainSettingsDocument
      );
      return response.deleteWorkspaceEmailDomainSettings;
    },

    async deleteWorkspaceFile(variables: DeleteWorkspaceFileMutationVariables): Promise<DeleteWorkspaceFileMutation["deleteWorkspaceFile"]> {
      const response = await _client.request<DeleteWorkspaceFileMutation, DeleteWorkspaceFileMutationVariables>(
        DeleteWorkspaceFileDocument, variables
      );
      return response.deleteWorkspaceFile;
    },

    async deleteWorkspaceInvite(variables: DeleteWorkspaceInviteMutationVariables): Promise<DeleteWorkspaceInviteMutation["deleteWorkspaceInvite"]> {
      const response = await _client.request<DeleteWorkspaceInviteMutation, DeleteWorkspaceInviteMutationVariables>(
        DeleteWorkspaceInviteDocument, variables
      );
      return response.deleteWorkspaceInvite;
    },

    async deleteWorkspaceMSTeamsIntegration(variables: DeleteWorkspaceMsTeamsIntegrationMutationVariables): Promise<DeleteWorkspaceMsTeamsIntegrationMutation["deleteWorkspaceMSTeamsIntegration"]> {
      const response = await _client.request<DeleteWorkspaceMsTeamsIntegrationMutation, DeleteWorkspaceMsTeamsIntegrationMutationVariables>(
        DeleteWorkspaceMsTeamsIntegrationDocument, variables
      );
      return response.deleteWorkspaceMSTeamsIntegration;
    },

    async deleteWorkspaceSlackChannelIntegration(variables: DeleteWorkspaceSlackChannelIntegrationMutationVariables): Promise<DeleteWorkspaceSlackChannelIntegrationMutation["deleteWorkspaceSlackChannelIntegration"]> {
      const response = await _client.request<DeleteWorkspaceSlackChannelIntegrationMutation, DeleteWorkspaceSlackChannelIntegrationMutationVariables>(
        DeleteWorkspaceSlackChannelIntegrationDocument, variables
      );
      return response.deleteWorkspaceSlackChannelIntegration;
    },

    async deleteWorkspaceSlackIntegration(variables: DeleteWorkspaceSlackIntegrationMutationVariables): Promise<DeleteWorkspaceSlackIntegrationMutation["deleteWorkspaceSlackIntegration"]> {
      const response = await _client.request<DeleteWorkspaceSlackIntegrationMutation, DeleteWorkspaceSlackIntegrationMutationVariables>(
        DeleteWorkspaceSlackIntegrationDocument, variables
      );
      return response.deleteWorkspaceSlackIntegration;
    },

    async deleteWorkspaceSlackSidekickIntegration(): Promise<DeleteWorkspaceSlackSidekickIntegrationMutation["deleteWorkspaceSlackSidekickIntegration"]> {
      const response = await _client.request<DeleteWorkspaceSlackSidekickIntegrationMutation, Record<string, never>>(
        DeleteWorkspaceSlackSidekickIntegrationDocument
      );
      return response.deleteWorkspaceSlackSidekickIntegration;
    },

    async disableOAuthApp(variables: DisableOAuthAppMutationVariables): Promise<DisableOAuthAppMutation["disableOAuthApp"]> {
      const response = await _client.request<DisableOAuthAppMutation, DisableOAuthAppMutationVariables>(
        DisableOAuthAppDocument, variables
      );
      return response.disableOAuthApp;
    },

    async dismissGeneratedReply(variables: DismissGeneratedReplyMutationVariables): Promise<DismissGeneratedReplyMutation["dismissGeneratedReply"]> {
      const response = await _client.request<DismissGeneratedReplyMutation, DismissGeneratedReplyMutationVariables>(
        DismissGeneratedReplyDocument, variables
      );
      return response.dismissGeneratedReply;
    },

    async dismissSidekickQuestion(variables: DismissSidekickQuestionMutationVariables): Promise<DismissSidekickQuestionMutation["dismissSidekickQuestion"]> {
      const response = await _client.request<DismissSidekickQuestionMutation, DismissSidekickQuestionMutationVariables>(
        DismissSidekickQuestionDocument, variables
      );
      return response.dismissSidekickQuestion;
    },

    async dismissSuggestedLabelTypes(variables: DismissSuggestedLabelTypesMutationVariables): Promise<DismissSuggestedLabelTypesMutation["dismissSuggestedLabelTypes"]> {
      const response = await _client.request<DismissSuggestedLabelTypesMutation, DismissSuggestedLabelTypesMutationVariables>(
        DismissSuggestedLabelTypesDocument, variables
      );
      return response.dismissSuggestedLabelTypes;
    },

    async duplicateBroadcast(variables: DuplicateBroadcastMutationVariables): Promise<DuplicateBroadcastMutation["duplicateBroadcast"]> {
      const response = await _client.request<DuplicateBroadcastMutation, DuplicateBroadcastMutationVariables>(
        DuplicateBroadcastDocument, variables
      );
      return response.duplicateBroadcast;
    },

    async editQueuedAgentSessionMessage(variables: EditQueuedAgentSessionMessageMutationVariables): Promise<EditQueuedAgentSessionMessageMutation["editQueuedAgentSessionMessage"]> {
      const response = await _client.request<EditQueuedAgentSessionMessageMutation, EditQueuedAgentSessionMessageMutationVariables>(
        EditQueuedAgentSessionMessageDocument, variables
      );
      return response.editQueuedAgentSessionMessage;
    },

    async enableOAuthApp(variables: EnableOAuthAppMutationVariables): Promise<EnableOAuthAppMutation["enableOAuthApp"]> {
      const response = await _client.request<EnableOAuthAppMutation, EnableOAuthAppMutationVariables>(
        EnableOAuthAppDocument, variables
      );
      return response.enableOAuthApp;
    },

    async escalateThread(variables: EscalateThreadMutationVariables): Promise<EscalateThreadMutation["escalateThread"]> {
      const response = await _client.request<EscalateThreadMutation, EscalateThreadMutationVariables>(
        EscalateThreadDocument, variables
      );
      return response.escalateThread;
    },

    async exportWorkflowTemplate(variables: ExportWorkflowTemplateMutationVariables): Promise<ExportWorkflowTemplateMutation["exportWorkflowTemplate"]> {
      const response = await _client.request<ExportWorkflowTemplateMutation, ExportWorkflowTemplateMutationVariables>(
        ExportWorkflowTemplateDocument, variables
      );
      return response.exportWorkflowTemplate;
    },

    async forkThread(variables: ForkThreadMutationVariables): Promise<ForkThreadMutation["forkThread"]> {
      const response = await _client.request<ForkThreadMutation, ForkThreadMutationVariables>(
        ForkThreadDocument, variables
      );
      return response.forkThread;
    },

    async generateAiToneRulesFromDescription(variables: GenerateAiToneRulesFromDescriptionMutationVariables): Promise<GenerateAiToneRulesFromDescriptionMutation["generateAiToneRulesFromDescription"]> {
      const response = await _client.request<GenerateAiToneRulesFromDescriptionMutation, GenerateAiToneRulesFromDescriptionMutationVariables>(
        GenerateAiToneRulesFromDescriptionDocument, variables
      );
      return response.generateAiToneRulesFromDescription;
    },

    async generateHelpCenterArticle(variables: GenerateHelpCenterArticleMutationVariables): Promise<GenerateHelpCenterArticleMutation["generateHelpCenterArticle"]> {
      const response = await _client.request<GenerateHelpCenterArticleMutation, GenerateHelpCenterArticleMutationVariables>(
        GenerateHelpCenterArticleDocument, variables
      );
      return response.generateHelpCenterArticle;
    },

    async importAccountFieldSchemas(variables: ImportAccountFieldSchemasMutationVariables): Promise<ImportAccountFieldSchemasMutation["importAccountFieldSchemas"]> {
      const response = await _client.request<ImportAccountFieldSchemasMutation, ImportAccountFieldSchemasMutationVariables>(
        ImportAccountFieldSchemasDocument, variables
      );
      return response.importAccountFieldSchemas;
    },

    async importAccountFieldSchemasFromService(variables: ImportAccountFieldSchemasFromServiceMutationVariables): Promise<ImportAccountFieldSchemasFromServiceMutation["importAccountFieldSchemasFromService"]> {
      const response = await _client.request<ImportAccountFieldSchemasFromServiceMutation, ImportAccountFieldSchemasFromServiceMutationVariables>(
        ImportAccountFieldSchemasFromServiceDocument, variables
      );
      return response.importAccountFieldSchemasFromService;
    },

    async importAccounts(variables: ImportAccountsMutationVariables): Promise<ImportAccountsMutation["importAccounts"]> {
      const response = await _client.request<ImportAccountsMutation, ImportAccountsMutationVariables>(
        ImportAccountsDocument, variables
      );
      return response.importAccounts;
    },

    async importBroadcastAudienceChannels(variables: ImportBroadcastAudienceChannelsMutationVariables): Promise<ImportBroadcastAudienceChannelsMutation["importBroadcastAudienceChannels"]> {
      const response = await _client.request<ImportBroadcastAudienceChannelsMutation, ImportBroadcastAudienceChannelsMutationVariables>(
        ImportBroadcastAudienceChannelsDocument, variables
      );
      return response.importBroadcastAudienceChannels;
    },

    async importBroadcastRecipientUnsubscribes(variables: ImportBroadcastRecipientUnsubscribesMutationVariables): Promise<ImportBroadcastRecipientUnsubscribesMutation["importBroadcastRecipientUnsubscribes"]> {
      const response = await _client.request<ImportBroadcastRecipientUnsubscribesMutation, ImportBroadcastRecipientUnsubscribesMutationVariables>(
        ImportBroadcastRecipientUnsubscribesDocument, variables
      );
      return response.importBroadcastRecipientUnsubscribes;
    },

    async importCustomers(variables: ImportCustomersMutationVariables): Promise<ImportCustomersMutation["importCustomers"]> {
      const response = await _client.request<ImportCustomersMutation, ImportCustomersMutationVariables>(
        ImportCustomersDocument, variables
      );
      return response.importCustomers;
    },

    /** @deprecated Use importAccountFieldSchemas instead */
    async importTenantFieldSchemas(variables: ImportTenantFieldSchemasMutationVariables): Promise<ImportTenantFieldSchemasMutation["importTenantFieldSchemas"]> {
      const response = await _client.request<ImportTenantFieldSchemasMutation, ImportTenantFieldSchemasMutationVariables>(
        ImportTenantFieldSchemasDocument, variables
      );
      return response.importTenantFieldSchemas;
    },

    /** @deprecated Use importAccountFieldSchemasFromService instead */
    async importTenantFieldSchemasFromService(variables: ImportTenantFieldSchemasFromServiceMutationVariables): Promise<ImportTenantFieldSchemasFromServiceMutation["importTenantFieldSchemasFromService"]> {
      const response = await _client.request<ImportTenantFieldSchemasFromServiceMutation, ImportTenantFieldSchemasFromServiceMutationVariables>(
        ImportTenantFieldSchemasFromServiceDocument, variables
      );
      return response.importTenantFieldSchemasFromService;
    },

    /** @deprecated Use importAccounts instead */
    async importTenants(variables: ImportTenantsMutationVariables): Promise<ImportTenantsMutation["importTenants"]> {
      const response = await _client.request<ImportTenantsMutation, ImportTenantsMutationVariables>(
        ImportTenantsDocument, variables
      );
      return response.importTenants;
    },

    async importThread(variables: ImportThreadMutationVariables): Promise<ImportThreadMutation["importThread"]> {
      const response = await _client.request<ImportThreadMutation, ImportThreadMutationVariables>(
        ImportThreadDocument, variables
      );
      return response.importThread;
    },

    async importThreadDiscussion(variables: ImportThreadDiscussionMutationVariables): Promise<ImportThreadDiscussionMutation["importThreadDiscussion"]> {
      const response = await _client.request<ImportThreadDiscussionMutation, ImportThreadDiscussionMutationVariables>(
        ImportThreadDiscussionDocument, variables
      );
      return response.importThreadDiscussion;
    },

    async importThreadMessages(variables: ImportThreadMessagesMutationVariables): Promise<ImportThreadMessagesMutation["importThreadMessages"]> {
      const response = await _client.request<ImportThreadMessagesMutation, ImportThreadMessagesMutationVariables>(
        ImportThreadMessagesDocument, variables
      );
      return response.importThreadMessages;
    },

    async inviteUserToWorkspace(variables: InviteUserToWorkspaceMutationVariables): Promise<InviteUserToWorkspaceMutation["inviteUserToWorkspace"]> {
      const response = await _client.request<InviteUserToWorkspaceMutation, InviteUserToWorkspaceMutationVariables>(
        InviteUserToWorkspaceDocument, variables
      );
      return response.inviteUserToWorkspace;
    },

    async lockThread(variables: LockThreadMutationVariables): Promise<LockThreadMutation["lockThread"]> {
      const response = await _client.request<LockThreadMutation, LockThreadMutationVariables>(
        LockThreadDocument, variables
      );
      return response.lockThread;
    },

    async markCustomerAsSpam(variables: MarkCustomerAsSpamMutationVariables): Promise<MarkCustomerAsSpamMutation["markCustomerAsSpam"]> {
      const response = await _client.request<MarkCustomerAsSpamMutation, MarkCustomerAsSpamMutationVariables>(
        MarkCustomerAsSpamDocument, variables
      );
      return response.markCustomerAsSpam;
    },

    async markThreadAsDone(variables: MarkThreadAsDoneMutationVariables): Promise<MarkThreadAsDoneMutation["markThreadAsDone"]> {
      const response = await _client.request<MarkThreadAsDoneMutation, MarkThreadAsDoneMutationVariables>(
        MarkThreadAsDoneDocument, variables
      );
      return response.markThreadAsDone;
    },

    async markThreadAsTodo(variables: MarkThreadAsTodoMutationVariables): Promise<MarkThreadAsTodoMutation["markThreadAsTodo"]> {
      const response = await _client.request<MarkThreadAsTodoMutation, MarkThreadAsTodoMutationVariables>(
        MarkThreadAsTodoDocument, variables
      );
      return response.markThreadAsTodo;
    },

    async markThreadDiscussionRead(variables: MarkThreadDiscussionReadMutationVariables): Promise<MarkThreadDiscussionReadMutation["markThreadDiscussionRead"]> {
      const response = await _client.request<MarkThreadDiscussionReadMutation, MarkThreadDiscussionReadMutationVariables>(
        MarkThreadDiscussionReadDocument, variables
      );
      return response.markThreadDiscussionRead;
    },

    async mintEmbedToken(variables: MintEmbedTokenMutationVariables): Promise<MintEmbedTokenMutation["mintEmbedToken"]> {
      const response = await _client.request<MintEmbedTokenMutation, MintEmbedTokenMutationVariables>(
        MintEmbedTokenDocument, variables
      );
      return response.mintEmbedToken;
    },

    async moveLabelType(variables: MoveLabelTypeMutationVariables): Promise<MoveLabelTypeMutation["moveLabelType"]> {
      const response = await _client.request<MoveLabelTypeMutation, MoveLabelTypeMutationVariables>(
        MoveLabelTypeDocument, variables
      );
      return response.moveLabelType;
    },

    async moveWorkflow(variables: MoveWorkflowMutationVariables): Promise<MoveWorkflowMutation["moveWorkflow"]> {
      const response = await _client.request<MoveWorkflowMutation, MoveWorkflowMutationVariables>(
        MoveWorkflowDocument, variables
      );
      return response.moveWorkflow;
    },

    async previewBillingPlanChange(variables: PreviewBillingPlanChangeMutationVariables): Promise<PreviewBillingPlanChangeMutation["previewBillingPlanChange"]> {
      const response = await _client.request<PreviewBillingPlanChangeMutation, PreviewBillingPlanChangeMutationVariables>(
        PreviewBillingPlanChangeDocument, variables
      );
      return response.previewBillingPlanChange;
    },

    async purchaseCredits(variables: PurchaseCreditsMutationVariables): Promise<PurchaseCreditsMutation["purchaseCredits"]> {
      const response = await _client.request<PurchaseCreditsMutation, PurchaseCreditsMutationVariables>(
        PurchaseCreditsDocument, variables
      );
      return response.purchaseCredits;
    },

    async rearrangeLabelTypes(variables: RearrangeLabelTypesMutationVariables): Promise<RearrangeLabelTypesMutation["rearrangeLabelTypes"]> {
      const response = await _client.request<RearrangeLabelTypesMutation, RearrangeLabelTypesMutationVariables>(
        RearrangeLabelTypesDocument, variables
      );
      return response.rearrangeLabelTypes;
    },

    async refreshConnectedDiscordChannels(variables: RefreshConnectedDiscordChannelsMutationVariables): Promise<RefreshConnectedDiscordChannelsMutation["refreshConnectedDiscordChannels"]> {
      const response = await _client.request<RefreshConnectedDiscordChannelsMutation, RefreshConnectedDiscordChannelsMutationVariables>(
        RefreshConnectedDiscordChannelsDocument, variables
      );
      return response.refreshConnectedDiscordChannels;
    },

    async refreshSidekickMcpServerTools(variables: RefreshSidekickMcpServerToolsMutationVariables): Promise<RefreshSidekickMcpServerToolsMutation["refreshSidekickMcpServerTools"]> {
      const response = await _client.request<RefreshSidekickMcpServerToolsMutation, RefreshSidekickMcpServerToolsMutationVariables>(
        RefreshSidekickMcpServerToolsDocument, variables
      );
      return response.refreshSidekickMcpServerTools;
    },

    async refreshWorkspaceSlackChannelIntegration(variables: RefreshWorkspaceSlackChannelIntegrationMutationVariables): Promise<RefreshWorkspaceSlackChannelIntegrationMutation["refreshWorkspaceSlackChannelIntegration"]> {
      const response = await _client.request<RefreshWorkspaceSlackChannelIntegrationMutation, RefreshWorkspaceSlackChannelIntegrationMutationVariables>(
        RefreshWorkspaceSlackChannelIntegrationDocument, variables
      );
      return response.refreshWorkspaceSlackChannelIntegration;
    },

    async refreshWorkspaceSlackSidekickIntegration(variables: RefreshWorkspaceSlackSidekickIntegrationMutationVariables): Promise<RefreshWorkspaceSlackSidekickIntegrationMutation["refreshWorkspaceSlackSidekickIntegration"]> {
      const response = await _client.request<RefreshWorkspaceSlackSidekickIntegrationMutation, RefreshWorkspaceSlackSidekickIntegrationMutationVariables>(
        RefreshWorkspaceSlackSidekickIntegrationDocument, variables
      );
      return response.refreshWorkspaceSlackSidekickIntegration;
    },

    async regenerateWorkspaceHmac(): Promise<RegenerateWorkspaceHmacMutation["regenerateWorkspaceHmac"]> {
      const response = await _client.request<RegenerateWorkspaceHmacMutation, Record<string, never>>(
        RegenerateWorkspaceHmacDocument
      );
      return response.regenerateWorkspaceHmac;
    },

    async reindexKnowledgeSource(variables: ReindexKnowledgeSourceMutationVariables): Promise<ReindexKnowledgeSourceMutation["reindexKnowledgeSource"]> {
      const response = await _client.request<ReindexKnowledgeSourceMutation, ReindexKnowledgeSourceMutationVariables>(
        ReindexKnowledgeSourceDocument, variables
      );
      return response.reindexKnowledgeSource;
    },

    async reloadCustomerCardInstance(variables: ReloadCustomerCardInstanceMutationVariables): Promise<ReloadCustomerCardInstanceMutation["reloadCustomerCardInstance"]> {
      const response = await _client.request<ReloadCustomerCardInstanceMutation, ReloadCustomerCardInstanceMutationVariables>(
        ReloadCustomerCardInstanceDocument, variables
      );
      return response.reloadCustomerCardInstance;
    },

    async removeAccountFieldSchemaMapping(variables: RemoveAccountFieldSchemaMappingMutationVariables): Promise<RemoveAccountFieldSchemaMappingMutation["removeAccountFieldSchemaMapping"]> {
      const response = await _client.request<RemoveAccountFieldSchemaMappingMutation, RemoveAccountFieldSchemaMappingMutationVariables>(
        RemoveAccountFieldSchemaMappingDocument, variables
      );
      return response.removeAccountFieldSchemaMapping;
    },

    async removeAdditionalAssignees(variables: RemoveAdditionalAssigneesMutationVariables): Promise<RemoveAdditionalAssigneesMutation["removeAdditionalAssignees"]> {
      const response = await _client.request<RemoveAdditionalAssigneesMutation, RemoveAdditionalAssigneesMutationVariables>(
        RemoveAdditionalAssigneesDocument, variables
      );
      return response.removeAdditionalAssignees;
    },

    async removeCustomerFromAccounts(variables: RemoveCustomerFromAccountsMutationVariables): Promise<RemoveCustomerFromAccountsMutation["removeCustomerFromAccounts"]> {
      const response = await _client.request<RemoveCustomerFromAccountsMutation, RemoveCustomerFromAccountsMutationVariables>(
        RemoveCustomerFromAccountsDocument, variables
      );
      return response.removeCustomerFromAccounts;
    },

    async removeCustomerFromCustomerGroups(variables: RemoveCustomerFromCustomerGroupsMutationVariables): Promise<RemoveCustomerFromCustomerGroupsMutation["removeCustomerFromCustomerGroups"]> {
      const response = await _client.request<RemoveCustomerFromCustomerGroupsMutation, RemoveCustomerFromCustomerGroupsMutationVariables>(
        RemoveCustomerFromCustomerGroupsDocument, variables
      );
      return response.removeCustomerFromCustomerGroups;
    },

    /** @deprecated Use removeCustomerFromAccounts instead */
    async removeCustomerFromTenants(variables: RemoveCustomerFromTenantsMutationVariables): Promise<RemoveCustomerFromTenantsMutation["removeCustomerFromTenants"]> {
      const response = await _client.request<RemoveCustomerFromTenantsMutation, RemoveCustomerFromTenantsMutationVariables>(
        RemoveCustomerFromTenantsDocument, variables
      );
      return response.removeCustomerFromTenants;
    },

    async removeLabels(variables: RemoveLabelsMutationVariables): Promise<RemoveLabelsMutation["removeLabels"]> {
      const response = await _client.request<RemoveLabelsMutation, RemoveLabelsMutationVariables>(
        RemoveLabelsDocument, variables
      );
      return response.removeLabels;
    },

    async removeLabelsFromUser(variables: RemoveLabelsFromUserMutationVariables): Promise<RemoveLabelsFromUserMutation["removeLabelsFromUser"]> {
      const response = await _client.request<RemoveLabelsFromUserMutation, RemoveLabelsFromUserMutationVariables>(
        RemoveLabelsFromUserDocument, variables
      );
      return response.removeLabelsFromUser;
    },

    async removeMembersFromTier(variables: RemoveMembersFromTierMutationVariables): Promise<RemoveMembersFromTierMutation["removeMembersFromTier"]> {
      const response = await _client.request<RemoveMembersFromTierMutation, RemoveMembersFromTierMutationVariables>(
        RemoveMembersFromTierDocument, variables
      );
      return response.removeMembersFromTier;
    },

    /** @deprecated Use removeAccountFieldSchemaMapping instead */
    async removeTenantFieldSchemaMapping(variables: RemoveTenantFieldSchemaMappingMutationVariables): Promise<RemoveTenantFieldSchemaMappingMutation["removeTenantFieldSchemaMapping"]> {
      const response = await _client.request<RemoveTenantFieldSchemaMappingMutation, RemoveTenantFieldSchemaMappingMutationVariables>(
        RemoveTenantFieldSchemaMappingDocument, variables
      );
      return response.removeTenantFieldSchemaMapping;
    },

    async removeUserFromActiveBillingRota(variables: RemoveUserFromActiveBillingRotaMutationVariables): Promise<RemoveUserFromActiveBillingRotaMutation["removeUserFromActiveBillingRota"]> {
      const response = await _client.request<RemoveUserFromActiveBillingRotaMutation, RemoveUserFromActiveBillingRotaMutationVariables>(
        RemoveUserFromActiveBillingRotaDocument, variables
      );
      return response.removeUserFromActiveBillingRota;
    },

    async removeWorkspaceAlternateSupportEmailAddress(variables: RemoveWorkspaceAlternateSupportEmailAddressMutationVariables): Promise<RemoveWorkspaceAlternateSupportEmailAddressMutation["removeWorkspaceAlternateSupportEmailAddress"]> {
      const response = await _client.request<RemoveWorkspaceAlternateSupportEmailAddressMutation, RemoveWorkspaceAlternateSupportEmailAddressMutationVariables>(
        RemoveWorkspaceAlternateSupportEmailAddressDocument, variables
      );
      return response.removeWorkspaceAlternateSupportEmailAddress;
    },

    async reorderAutoresponders(variables: ReorderAutorespondersMutationVariables): Promise<ReorderAutorespondersMutation["reorderAutoresponders"]> {
      const response = await _client.request<ReorderAutorespondersMutation, ReorderAutorespondersMutationVariables>(
        ReorderAutorespondersDocument, variables
      );
      return response.reorderAutoresponders;
    },

    async reorderCustomerCardConfigs(variables: ReorderCustomerCardConfigsMutationVariables): Promise<ReorderCustomerCardConfigsMutation["reorderCustomerCardConfigs"]> {
      const response = await _client.request<ReorderCustomerCardConfigsMutation, ReorderCustomerCardConfigsMutationVariables>(
        ReorderCustomerCardConfigsDocument, variables
      );
      return response.reorderCustomerCardConfigs;
    },

    async reorderCustomerSurveys(variables: ReorderCustomerSurveysMutationVariables): Promise<ReorderCustomerSurveysMutation["reorderCustomerSurveys"]> {
      const response = await _client.request<ReorderCustomerSurveysMutation, ReorderCustomerSurveysMutationVariables>(
        ReorderCustomerSurveysDocument, variables
      );
      return response.reorderCustomerSurveys;
    },

    async reorderThreadFieldSchemas(variables: ReorderThreadFieldSchemasMutationVariables): Promise<ReorderThreadFieldSchemasMutation["reorderThreadFieldSchemas"]> {
      const response = await _client.request<ReorderThreadFieldSchemasMutation, ReorderThreadFieldSchemasMutationVariables>(
        ReorderThreadFieldSchemasDocument, variables
      );
      return response.reorderThreadFieldSchemas;
    },

    async replyToEmail(variables: ReplyToEmailMutationVariables): Promise<ReplyToEmailMutation["replyToEmail"]> {
      const response = await _client.request<ReplyToEmailMutation, ReplyToEmailMutationVariables>(
        ReplyToEmailDocument, variables
      );
      return response.replyToEmail;
    },

    async replyToThread(variables: ReplyToThreadMutationVariables): Promise<ReplyToThreadMutation["replyToThread"]> {
      const response = await _client.request<ReplyToThreadMutation, ReplyToThreadMutationVariables>(
        ReplyToThreadDocument, variables
      );
      return response.replyToThread;
    },

    async requestDiscussionQuestion(variables: RequestDiscussionQuestionMutationVariables): Promise<RequestDiscussionQuestionMutation["requestDiscussionQuestion"]> {
      const response = await _client.request<RequestDiscussionQuestionMutation, RequestDiscussionQuestionMutationVariables>(
        RequestDiscussionQuestionDocument, variables
      );
      return response.requestDiscussionQuestion;
    },

    async requestDiscussionToolCallApproval(variables: RequestDiscussionToolCallApprovalMutationVariables): Promise<RequestDiscussionToolCallApprovalMutation["requestDiscussionToolCallApproval"]> {
      const response = await _client.request<RequestDiscussionToolCallApprovalMutation, RequestDiscussionToolCallApprovalMutationVariables>(
        RequestDiscussionToolCallApprovalDocument, variables
      );
      return response.requestDiscussionToolCallApproval;
    },

    async requestGeneratedReply(variables: RequestGeneratedReplyMutationVariables): Promise<RequestGeneratedReplyMutation["requestGeneratedReply"]> {
      const response = await _client.request<RequestGeneratedReplyMutation, RequestGeneratedReplyMutationVariables>(
        RequestGeneratedReplyDocument, variables
      );
      return response.requestGeneratedReply;
    },

    async resolveAgentApproval(variables: ResolveAgentApprovalMutationVariables): Promise<ResolveAgentApprovalMutation["resolveAgentApproval"]> {
      const response = await _client.request<ResolveAgentApprovalMutation, ResolveAgentApprovalMutationVariables>(
        ResolveAgentApprovalDocument, variables
      );
      return response.resolveAgentApproval;
    },

    async resolveCustomerForMSTeamsChannel(variables: ResolveCustomerForMsTeamsChannelMutationVariables): Promise<ResolveCustomerForMsTeamsChannelMutation["resolveCustomerForMSTeamsChannel"]> {
      const response = await _client.request<ResolveCustomerForMsTeamsChannelMutation, ResolveCustomerForMsTeamsChannelMutationVariables>(
        ResolveCustomerForMsTeamsChannelDocument, variables
      );
      return response.resolveCustomerForMSTeamsChannel;
    },

    async resolveCustomerForSlackChannel(variables: ResolveCustomerForSlackChannelMutationVariables): Promise<ResolveCustomerForSlackChannelMutation["resolveCustomerForSlackChannel"]> {
      const response = await _client.request<ResolveCustomerForSlackChannelMutation, ResolveCustomerForSlackChannelMutationVariables>(
        ResolveCustomerForSlackChannelDocument, variables
      );
      return response.resolveCustomerForSlackChannel;
    },

    async resolveDiscussionApproval(variables: ResolveDiscussionApprovalMutationVariables): Promise<ResolveDiscussionApprovalMutation["resolveDiscussionApproval"]> {
      const response = await _client.request<ResolveDiscussionApprovalMutation, ResolveDiscussionApprovalMutationVariables>(
        ResolveDiscussionApprovalDocument, variables
      );
      return response.resolveDiscussionApproval;
    },

    async resubscribeBroadcastRecipient(variables: ResubscribeBroadcastRecipientMutationVariables): Promise<ResubscribeBroadcastRecipientMutation["resubscribeBroadcastRecipient"]> {
      const response = await _client.request<ResubscribeBroadcastRecipientMutation, ResubscribeBroadcastRecipientMutationVariables>(
        ResubscribeBroadcastRecipientDocument, variables
      );
      return response.resubscribeBroadcastRecipient;
    },

    async scheduleBroadcast(variables: ScheduleBroadcastMutationVariables): Promise<ScheduleBroadcastMutation["scheduleBroadcast"]> {
      const response = await _client.request<ScheduleBroadcastMutation, ScheduleBroadcastMutationVariables>(
        ScheduleBroadcastDocument, variables
      );
      return response.scheduleBroadcast;
    },

    async sendBulkEmail(variables: SendBulkEmailMutationVariables): Promise<SendBulkEmailMutation["sendBulkEmail"]> {
      const response = await _client.request<SendBulkEmailMutation, SendBulkEmailMutationVariables>(
        SendBulkEmailDocument, variables
      );
      return response.sendBulkEmail;
    },

    async sendChat(variables: SendChatMutationVariables): Promise<SendChatMutation["sendChat"]> {
      const response = await _client.request<SendChatMutation, SendChatMutationVariables>(
        SendChatDocument, variables
      );
      return response.sendChat;
    },

    async sendCustomerChat(variables: SendCustomerChatMutationVariables): Promise<SendCustomerChatMutation["sendCustomerChat"]> {
      const response = await _client.request<SendCustomerChatMutation, SendCustomerChatMutationVariables>(
        SendCustomerChatDocument, variables
      );
      return response.sendCustomerChat;
    },

    async sendDiscordMessage(variables: SendDiscordMessageMutationVariables): Promise<SendDiscordMessageMutation["sendDiscordMessage"]> {
      const response = await _client.request<SendDiscordMessageMutation, SendDiscordMessageMutationVariables>(
        SendDiscordMessageDocument, variables
      );
      return response.sendDiscordMessage;
    },

    async sendDiscussionMessage(variables: SendDiscussionMessageMutationVariables): Promise<SendDiscussionMessageMutation["sendDiscussionMessage"]> {
      const response = await _client.request<SendDiscussionMessageMutation, SendDiscussionMessageMutationVariables>(
        SendDiscussionMessageDocument, variables
      );
      return response.sendDiscussionMessage;
    },

    async sendMSTeamsMessage(variables: SendMsTeamsMessageMutationVariables): Promise<SendMsTeamsMessageMutation["sendMSTeamsMessage"]> {
      const response = await _client.request<SendMsTeamsMessageMutation, SendMsTeamsMessageMutationVariables>(
        SendMsTeamsMessageDocument, variables
      );
      return response.sendMSTeamsMessage;
    },

    async sendNewEmail(variables: SendNewEmailMutationVariables): Promise<SendNewEmailMutation["sendNewEmail"]> {
      const response = await _client.request<SendNewEmailMutation, SendNewEmailMutationVariables>(
        SendNewEmailDocument, variables
      );
      return response.sendNewEmail;
    },

    async sendSlackMessage(variables: SendSlackMessageMutationVariables): Promise<SendSlackMessageMutation["sendSlackMessage"]> {
      const response = await _client.request<SendSlackMessageMutation, SendSlackMessageMutationVariables>(
        SendSlackMessageDocument, variables
      );
      return response.sendSlackMessage;
    },

    async sendTestBroadcast(variables: SendTestBroadcastMutationVariables): Promise<SendTestBroadcastMutation["sendTestBroadcast"]> {
      const response = await _client.request<SendTestBroadcastMutation, SendTestBroadcastMutationVariables>(
        SendTestBroadcastDocument, variables
      );
      return response.sendTestBroadcast;
    },

    async sendThreadDiscussionMessage(variables: SendThreadDiscussionMessageMutationVariables): Promise<SendThreadDiscussionMessageMutation["sendThreadDiscussionMessage"]> {
      const response = await _client.request<SendThreadDiscussionMessageMutation, SendThreadDiscussionMessageMutationVariables>(
        SendThreadDiscussionMessageDocument, variables
      );
      return response.sendThreadDiscussionMessage;
    },

    async setCustomerAccounts(variables: SetCustomerAccountsMutationVariables): Promise<SetCustomerAccountsMutation["setCustomerAccounts"]> {
      const response = await _client.request<SetCustomerAccountsMutation, SetCustomerAccountsMutationVariables>(
        SetCustomerAccountsDocument, variables
      );
      return response.setCustomerAccounts;
    },

    /** @deprecated Use setCustomerAccounts instead */
    async setCustomerTenants(variables: SetCustomerTenantsMutationVariables): Promise<SetCustomerTenantsMutation["setCustomerTenants"]> {
      const response = await _client.request<SetCustomerTenantsMutation, SetCustomerTenantsMutationVariables>(
        SetCustomerTenantsDocument, variables
      );
      return response.setCustomerTenants;
    },

    async setSlackAutoJoinRules(variables: SetSlackAutoJoinRulesMutationVariables): Promise<SetSlackAutoJoinRulesMutation["setSlackAutoJoinRules"]> {
      const response = await _client.request<SetSlackAutoJoinRulesMutation, SetSlackAutoJoinRulesMutationVariables>(
        SetSlackAutoJoinRulesDocument, variables
      );
      return response.setSlackAutoJoinRules;
    },

    async setupAccountFieldSchemaMapping(variables: SetupAccountFieldSchemaMappingMutationVariables): Promise<SetupAccountFieldSchemaMappingMutation["setupAccountFieldSchemaMapping"]> {
      const response = await _client.request<SetupAccountFieldSchemaMappingMutation, SetupAccountFieldSchemaMappingMutationVariables>(
        SetupAccountFieldSchemaMappingDocument, variables
      );
      return response.setupAccountFieldSchemaMapping;
    },

    /** @deprecated Use setupAccountFieldSchemaMapping instead */
    async setupTenantFieldSchemaMapping(variables: SetupTenantFieldSchemaMappingMutationVariables): Promise<SetupTenantFieldSchemaMappingMutation["setupTenantFieldSchemaMapping"]> {
      const response = await _client.request<SetupTenantFieldSchemaMappingMutation, SetupTenantFieldSchemaMappingMutationVariables>(
        SetupTenantFieldSchemaMappingDocument, variables
      );
      return response.setupTenantFieldSchemaMapping;
    },

    async shareThreadToUserInSlack(variables: ShareThreadToUserInSlackMutationVariables): Promise<ShareThreadToUserInSlackMutation["shareThreadToUserInSlack"]> {
      const response = await _client.request<ShareThreadToUserInSlackMutation, ShareThreadToUserInSlackMutationVariables>(
        ShareThreadToUserInSlackDocument, variables
      );
      return response.shareThreadToUserInSlack;
    },

    async snoozeThread(variables: SnoozeThreadMutationVariables): Promise<SnoozeThreadMutation["snoozeThread"]> {
      const response = await _client.request<SnoozeThreadMutation, SnoozeThreadMutationVariables>(
        SnoozeThreadDocument, variables
      );
      return response.snoozeThread;
    },

    async startServiceAuthorization(variables: StartServiceAuthorizationMutationVariables): Promise<StartServiceAuthorizationMutation["startServiceAuthorization"]> {
      const response = await _client.request<StartServiceAuthorizationMutation, StartServiceAuthorizationMutationVariables>(
        StartServiceAuthorizationDocument, variables
      );
      return response.startServiceAuthorization;
    },

    async stopAgentSessionTurn(variables: StopAgentSessionTurnMutationVariables): Promise<StopAgentSessionTurnMutation["stopAgentSessionTurn"]> {
      const response = await _client.request<StopAgentSessionTurnMutation, StopAgentSessionTurnMutationVariables>(
        StopAgentSessionTurnDocument, variables
      );
      return response.stopAgentSessionTurn;
    },

    async stopDiscussionTurn(variables: StopDiscussionTurnMutationVariables): Promise<StopDiscussionTurnMutation["stopDiscussionTurn"]> {
      const response = await _client.request<StopDiscussionTurnMutation, StopDiscussionTurnMutationVariables>(
        StopDiscussionTurnDocument, variables
      );
      return response.stopDiscussionTurn;
    },

    /** @deprecated Use createBusinessHoursSchedule or updateBusinessHoursSchedule instead. */
    async syncBusinessHoursSlots(variables: SyncBusinessHoursSlotsMutationVariables): Promise<SyncBusinessHoursSlotsMutation["syncBusinessHoursSlots"]> {
      const response = await _client.request<SyncBusinessHoursSlotsMutation, SyncBusinessHoursSlotsMutationVariables>(
        SyncBusinessHoursSlotsDocument, variables
      );
      return response.syncBusinessHoursSlots;
    },

    async syncUserWorkingHours(variables: SyncUserWorkingHoursMutationVariables): Promise<SyncUserWorkingHoursMutation["syncUserWorkingHours"]> {
      const response = await _client.request<SyncUserWorkingHoursMutation, SyncUserWorkingHoursMutationVariables>(
        SyncUserWorkingHoursDocument, variables
      );
      return response.syncUserWorkingHours;
    },

    async toggleSlackMessageReaction(variables: ToggleSlackMessageReactionMutationVariables): Promise<ToggleSlackMessageReactionMutation["toggleSlackMessageReaction"]> {
      const response = await _client.request<ToggleSlackMessageReactionMutation, ToggleSlackMessageReactionMutationVariables>(
        ToggleSlackMessageReactionDocument, variables
      );
      return response.toggleSlackMessageReaction;
    },

    async triggerWorkflow(variables: TriggerWorkflowMutationVariables): Promise<TriggerWorkflowMutation["triggerWorkflow"]> {
      const response = await _client.request<TriggerWorkflowMutation, TriggerWorkflowMutationVariables>(
        TriggerWorkflowDocument, variables
      );
      return response.triggerWorkflow;
    },

    async unarchiveLabelType(variables: UnarchiveLabelTypeMutationVariables): Promise<UnarchiveLabelTypeMutation["unarchiveLabelType"]> {
      const response = await _client.request<UnarchiveLabelTypeMutation, UnarchiveLabelTypeMutationVariables>(
        UnarchiveLabelTypeDocument, variables
      );
      return response.unarchiveLabelType;
    },

    async unarchiveServiceLevelAgreementPolicy(variables: UnarchiveServiceLevelAgreementPolicyMutationVariables): Promise<UnarchiveServiceLevelAgreementPolicyMutation["unarchiveServiceLevelAgreementPolicy"]> {
      const response = await _client.request<UnarchiveServiceLevelAgreementPolicyMutation, UnarchiveServiceLevelAgreementPolicyMutationVariables>(
        UnarchiveServiceLevelAgreementPolicyDocument, variables
      );
      return response.unarchiveServiceLevelAgreementPolicy;
    },

    async unassignThread(variables: UnassignThreadMutationVariables): Promise<UnassignThreadMutation["unassignThread"]> {
      const response = await _client.request<UnassignThreadMutation, UnassignThreadMutationVariables>(
        UnassignThreadDocument, variables
      );
      return response.unassignThread;
    },

    async unmarkCustomerAsSpam(variables: UnmarkCustomerAsSpamMutationVariables): Promise<UnmarkCustomerAsSpamMutation["unmarkCustomerAsSpam"]> {
      const response = await _client.request<UnmarkCustomerAsSpamMutation, UnmarkCustomerAsSpamMutationVariables>(
        UnmarkCustomerAsSpamDocument, variables
      );
      return response.unmarkCustomerAsSpam;
    },

    async unsubscribeBroadcastRecipient(variables: UnsubscribeBroadcastRecipientMutationVariables): Promise<UnsubscribeBroadcastRecipientMutation["unsubscribeBroadcastRecipient"]> {
      const response = await _client.request<UnsubscribeBroadcastRecipientMutation, UnsubscribeBroadcastRecipientMutationVariables>(
        UnsubscribeBroadcastRecipientDocument, variables
      );
      return response.unsubscribeBroadcastRecipient;
    },

    async updateAccountTier(variables: UpdateAccountTierMutationVariables): Promise<UpdateAccountTierMutation["updateAccountTier"]> {
      const response = await _client.request<UpdateAccountTierMutation, UpdateAccountTierMutationVariables>(
        UpdateAccountTierDocument, variables
      );
      return response.updateAccountTier;
    },

    async updateActiveBillingRota(variables: UpdateActiveBillingRotaMutationVariables): Promise<UpdateActiveBillingRotaMutation["updateActiveBillingRota"]> {
      const response = await _client.request<UpdateActiveBillingRotaMutation, UpdateActiveBillingRotaMutationVariables>(
        UpdateActiveBillingRotaDocument, variables
      );
      return response.updateActiveBillingRota;
    },

    async updateAgentSandboxToolPolicy(variables: UpdateAgentSandboxToolPolicyMutationVariables): Promise<UpdateAgentSandboxToolPolicyMutation["updateAgentSandboxToolPolicy"]> {
      const response = await _client.request<UpdateAgentSandboxToolPolicyMutation, UpdateAgentSandboxToolPolicyMutationVariables>(
        UpdateAgentSandboxToolPolicyDocument, variables
      );
      return response.updateAgentSandboxToolPolicy;
    },

    async updateAiToneRules(variables: UpdateAiToneRulesMutationVariables): Promise<UpdateAiToneRulesMutation["updateAiToneRules"]> {
      const response = await _client.request<UpdateAiToneRulesMutation, UpdateAiToneRulesMutationVariables>(
        UpdateAiToneRulesDocument, variables
      );
      return response.updateAiToneRules;
    },

    async updateAllMyInternalNotifications(variables: UpdateAllMyInternalNotificationsMutationVariables): Promise<UpdateAllMyInternalNotificationsMutation["updateAllMyInternalNotifications"]> {
      const response = await _client.request<UpdateAllMyInternalNotificationsMutation, UpdateAllMyInternalNotificationsMutationVariables>(
        UpdateAllMyInternalNotificationsDocument, variables
      );
      return response.updateAllMyInternalNotifications;
    },

    async updateApiKey(variables: UpdateApiKeyMutationVariables): Promise<UpdateApiKeyMutation["updateApiKey"]> {
      const response = await _client.request<UpdateApiKeyMutation, UpdateApiKeyMutationVariables>(
        UpdateApiKeyDocument, variables
      );
      return response.updateApiKey;
    },

    async updateAutoresponder(variables: UpdateAutoresponderMutationVariables): Promise<UpdateAutoresponderMutation["updateAutoresponder"]> {
      const response = await _client.request<UpdateAutoresponderMutation, UpdateAutoresponderMutationVariables>(
        UpdateAutoresponderDocument, variables
      );
      return response.updateAutoresponder;
    },

    async updateBroadcast(variables: UpdateBroadcastMutationVariables): Promise<UpdateBroadcastMutation["updateBroadcast"]> {
      const response = await _client.request<UpdateBroadcastMutation, UpdateBroadcastMutationVariables>(
        UpdateBroadcastDocument, variables
      );
      return response.updateBroadcast;
    },

    async updateBroadcastAudience(variables: UpdateBroadcastAudienceMutationVariables): Promise<UpdateBroadcastAudienceMutation["updateBroadcastAudience"]> {
      const response = await _client.request<UpdateBroadcastAudienceMutation, UpdateBroadcastAudienceMutationVariables>(
        UpdateBroadcastAudienceDocument, variables
      );
      return response.updateBroadcastAudience;
    },

    async updateBusinessHoursOverride(variables: UpdateBusinessHoursOverrideMutationVariables): Promise<UpdateBusinessHoursOverrideMutation["updateBusinessHoursOverride"]> {
      const response = await _client.request<UpdateBusinessHoursOverrideMutation, UpdateBusinessHoursOverrideMutationVariables>(
        UpdateBusinessHoursOverrideDocument, variables
      );
      return response.updateBusinessHoursOverride;
    },

    async updateBusinessHoursSchedule(variables: UpdateBusinessHoursScheduleMutationVariables): Promise<UpdateBusinessHoursScheduleMutation["updateBusinessHoursSchedule"]> {
      const response = await _client.request<UpdateBusinessHoursScheduleMutation, UpdateBusinessHoursScheduleMutationVariables>(
        UpdateBusinessHoursScheduleDocument, variables
      );
      return response.updateBusinessHoursSchedule;
    },

    async updateChatApp(variables: UpdateChatAppMutationVariables): Promise<UpdateChatAppMutation["updateChatApp"]> {
      const response = await _client.request<UpdateChatAppMutation, UpdateChatAppMutationVariables>(
        UpdateChatAppDocument, variables
      );
      return response.updateChatApp;
    },

    /** @deprecated Use updateAccountTier instead */
    async updateCompanyTier(variables: UpdateCompanyTierMutationVariables): Promise<UpdateCompanyTierMutation["updateCompanyTier"]> {
      const response = await _client.request<UpdateCompanyTierMutation, UpdateCompanyTierMutationVariables>(
        UpdateCompanyTierDocument, variables
      );
      return response.updateCompanyTier;
    },

    async updateConnectedDiscordChannel(variables: UpdateConnectedDiscordChannelMutationVariables): Promise<UpdateConnectedDiscordChannelMutation["updateConnectedDiscordChannel"]> {
      const response = await _client.request<UpdateConnectedDiscordChannelMutation, UpdateConnectedDiscordChannelMutationVariables>(
        UpdateConnectedDiscordChannelDocument, variables
      );
      return response.updateConnectedDiscordChannel;
    },

    async updateConnectedSlackChannel(variables: UpdateConnectedSlackChannelMutationVariables): Promise<UpdateConnectedSlackChannelMutation["updateConnectedSlackChannel"]> {
      const response = await _client.request<UpdateConnectedSlackChannelMutation, UpdateConnectedSlackChannelMutationVariables>(
        UpdateConnectedSlackChannelDocument, variables
      );
      return response.updateConnectedSlackChannel;
    },

    async updateCustomRole(variables: UpdateCustomRoleMutationVariables): Promise<UpdateCustomRoleMutation["updateCustomRole"]> {
      const response = await _client.request<UpdateCustomRoleMutation, UpdateCustomRoleMutationVariables>(
        UpdateCustomRoleDocument, variables
      );
      return response.updateCustomRole;
    },

    async updateCustomerCardConfig(variables: UpdateCustomerCardConfigMutationVariables): Promise<UpdateCustomerCardConfigMutation["updateCustomerCardConfig"]> {
      const response = await _client.request<UpdateCustomerCardConfigMutation, UpdateCustomerCardConfigMutationVariables>(
        UpdateCustomerCardConfigDocument, variables
      );
      return response.updateCustomerCardConfig;
    },

    /** @deprecated Use setCustomerAccounts instead */
    async updateCustomerCompany(variables: UpdateCustomerCompanyMutationVariables): Promise<UpdateCustomerCompanyMutation["updateCustomerCompany"]> {
      const response = await _client.request<UpdateCustomerCompanyMutation, UpdateCustomerCompanyMutationVariables>(
        UpdateCustomerCompanyDocument, variables
      );
      return response.updateCustomerCompany;
    },

    async updateCustomerGroup(variables: UpdateCustomerGroupMutationVariables): Promise<UpdateCustomerGroupMutation["updateCustomerGroup"]> {
      const response = await _client.request<UpdateCustomerGroupMutation, UpdateCustomerGroupMutationVariables>(
        UpdateCustomerGroupDocument, variables
      );
      return response.updateCustomerGroup;
    },

    async updateCustomerSurvey(variables: UpdateCustomerSurveyMutationVariables): Promise<UpdateCustomerSurveyMutation["updateCustomerSurvey"]> {
      const response = await _client.request<UpdateCustomerSurveyMutation, UpdateCustomerSurveyMutationVariables>(
        UpdateCustomerSurveyDocument, variables
      );
      return response.updateCustomerSurvey;
    },

    async updateDashboard(variables: UpdateDashboardMutationVariables): Promise<UpdateDashboardMutation["updateDashboard"]> {
      const response = await _client.request<UpdateDashboardMutation, UpdateDashboardMutationVariables>(
        UpdateDashboardDocument, variables
      );
      return response.updateDashboard;
    },

    async updateDiscussionAgentStatus(variables: UpdateDiscussionAgentStatusMutationVariables): Promise<UpdateDiscussionAgentStatusMutation["updateDiscussionAgentStatus"]> {
      const response = await _client.request<UpdateDiscussionAgentStatusMutation, UpdateDiscussionAgentStatusMutationVariables>(
        UpdateDiscussionAgentStatusDocument, variables
      );
      return response.updateDiscussionAgentStatus;
    },

    async updateEscalationPath(variables: UpdateEscalationPathMutationVariables): Promise<UpdateEscalationPathMutation["updateEscalationPath"]> {
      const response = await _client.request<UpdateEscalationPathMutation, UpdateEscalationPathMutationVariables>(
        UpdateEscalationPathDocument, variables
      );
      return response.updateEscalationPath;
    },

    async updateGeneratedReply(variables: UpdateGeneratedReplyMutationVariables): Promise<UpdateGeneratedReplyMutation["updateGeneratedReply"]> {
      const response = await _client.request<UpdateGeneratedReplyMutation, UpdateGeneratedReplyMutationVariables>(
        UpdateGeneratedReplyDocument, variables
      );
      return response.updateGeneratedReply;
    },

    async updateHelpCenter(variables: UpdateHelpCenterMutationVariables): Promise<UpdateHelpCenterMutation["updateHelpCenter"]> {
      const response = await _client.request<UpdateHelpCenterMutation, UpdateHelpCenterMutationVariables>(
        UpdateHelpCenterDocument, variables
      );
      return response.updateHelpCenter;
    },

    async updateHelpCenterArticleGroup(variables: UpdateHelpCenterArticleGroupMutationVariables): Promise<UpdateHelpCenterArticleGroupMutation["updateHelpCenterArticleGroup"]> {
      const response = await _client.request<UpdateHelpCenterArticleGroupMutation, UpdateHelpCenterArticleGroupMutationVariables>(
        UpdateHelpCenterArticleGroupDocument, variables
      );
      return response.updateHelpCenterArticleGroup;
    },

    async updateHelpCenterCustomDomainName(variables: UpdateHelpCenterCustomDomainNameMutationVariables): Promise<UpdateHelpCenterCustomDomainNameMutation["updateHelpCenterCustomDomainName"]> {
      const response = await _client.request<UpdateHelpCenterCustomDomainNameMutation, UpdateHelpCenterCustomDomainNameMutationVariables>(
        UpdateHelpCenterCustomDomainNameDocument, variables
      );
      return response.updateHelpCenterCustomDomainName;
    },

    async updateHelpCenterIndex(variables: UpdateHelpCenterIndexMutationVariables): Promise<UpdateHelpCenterIndexMutation["updateHelpCenterIndex"]> {
      const response = await _client.request<UpdateHelpCenterIndexMutation, UpdateHelpCenterIndexMutationVariables>(
        UpdateHelpCenterIndexDocument, variables
      );
      return response.updateHelpCenterIndex;
    },

    async updateImportJobDefinition(variables: UpdateImportJobDefinitionMutationVariables): Promise<UpdateImportJobDefinitionMutation["updateImportJobDefinition"]> {
      const response = await _client.request<UpdateImportJobDefinitionMutation, UpdateImportJobDefinitionMutationVariables>(
        UpdateImportJobDefinitionDocument, variables
      );
      return response.updateImportJobDefinition;
    },

    async updateInternalNotifications(variables: UpdateInternalNotificationsMutationVariables): Promise<UpdateInternalNotificationsMutation["updateInternalNotifications"]> {
      const response = await _client.request<UpdateInternalNotificationsMutation, UpdateInternalNotificationsMutationVariables>(
        UpdateInternalNotificationsDocument, variables
      );
      return response.updateInternalNotifications;
    },

    async updateLabelType(variables: UpdateLabelTypeMutationVariables): Promise<UpdateLabelTypeMutation["updateLabelType"]> {
      const response = await _client.request<UpdateLabelTypeMutation, UpdateLabelTypeMutationVariables>(
        UpdateLabelTypeDocument, variables
      );
      return response.updateLabelType;
    },

    async updateMachineUser(variables: UpdateMachineUserMutationVariables): Promise<UpdateMachineUserMutation["updateMachineUser"]> {
      const response = await _client.request<UpdateMachineUserMutation, UpdateMachineUserMutationVariables>(
        UpdateMachineUserDocument, variables
      );
      return response.updateMachineUser;
    },

    async updateMyUser(variables: UpdateMyUserMutationVariables): Promise<UpdateMyUserMutation["updateMyUser"]> {
      const response = await _client.request<UpdateMyUserMutation, UpdateMyUserMutationVariables>(
        UpdateMyUserDocument, variables
      );
      return response.updateMyUser;
    },

    async updateNote(variables: UpdateNoteMutationVariables): Promise<UpdateNoteMutation["updateNote"]> {
      const response = await _client.request<UpdateNoteMutation, UpdateNoteMutationVariables>(
        UpdateNoteDocument, variables
      );
      return response.updateNote;
    },

    async updateOAuthApp(variables: UpdateOAuthAppMutationVariables): Promise<UpdateOAuthAppMutation["updateOAuthApp"]> {
      const response = await _client.request<UpdateOAuthAppMutation, UpdateOAuthAppMutationVariables>(
        UpdateOAuthAppDocument, variables
      );
      return response.updateOAuthApp;
    },

    async updateRolePriorityOrder(variables: UpdateRolePriorityOrderMutationVariables): Promise<UpdateRolePriorityOrderMutation["updateRolePriorityOrder"]> {
      const response = await _client.request<UpdateRolePriorityOrderMutation, UpdateRolePriorityOrderMutationVariables>(
        UpdateRolePriorityOrderDocument, variables
      );
      return response.updateRolePriorityOrder;
    },

    async updateSavedThreadsView(variables: UpdateSavedThreadsViewMutationVariables): Promise<UpdateSavedThreadsViewMutation["updateSavedThreadsView"]> {
      const response = await _client.request<UpdateSavedThreadsViewMutation, UpdateSavedThreadsViewMutationVariables>(
        UpdateSavedThreadsViewDocument, variables
      );
      return response.updateSavedThreadsView;
    },

    async updateServiceLevelAgreement(variables: UpdateServiceLevelAgreementMutationVariables): Promise<UpdateServiceLevelAgreementMutation["updateServiceLevelAgreement"]> {
      const response = await _client.request<UpdateServiceLevelAgreementMutation, UpdateServiceLevelAgreementMutationVariables>(
        UpdateServiceLevelAgreementDocument, variables
      );
      return response.updateServiceLevelAgreement;
    },

    async updateServiceLevelAgreementPolicy(variables: UpdateServiceLevelAgreementPolicyMutationVariables): Promise<UpdateServiceLevelAgreementPolicyMutation["updateServiceLevelAgreementPolicy"]> {
      const response = await _client.request<UpdateServiceLevelAgreementPolicyMutation, UpdateServiceLevelAgreementPolicyMutationVariables>(
        UpdateServiceLevelAgreementPolicyDocument, variables
      );
      return response.updateServiceLevelAgreementPolicy;
    },

    async updateSetting(variables: UpdateSettingMutationVariables): Promise<UpdateSettingMutation["updateSetting"]> {
      const response = await _client.request<UpdateSettingMutation, UpdateSettingMutationVariables>(
        UpdateSettingDocument, variables
      );
      return response.updateSetting;
    },

    async updateSidekickCustomSkill(variables: UpdateSidekickCustomSkillMutationVariables): Promise<UpdateSidekickCustomSkillMutation["updateSidekickCustomSkill"]> {
      const response = await _client.request<UpdateSidekickCustomSkillMutation, UpdateSidekickCustomSkillMutationVariables>(
        UpdateSidekickCustomSkillDocument, variables
      );
      return response.updateSidekickCustomSkill;
    },

    async updateSidekickGithubConfig(variables: UpdateSidekickGithubConfigMutationVariables): Promise<UpdateSidekickGithubConfigMutation["updateSidekickGithubConfig"]> {
      const response = await _client.request<UpdateSidekickGithubConfigMutation, UpdateSidekickGithubConfigMutationVariables>(
        UpdateSidekickGithubConfigDocument, variables
      );
      return response.updateSidekickGithubConfig;
    },

    async updateSidekickMcpServer(variables: UpdateSidekickMcpServerMutationVariables): Promise<UpdateSidekickMcpServerMutation["updateSidekickMcpServer"]> {
      const response = await _client.request<UpdateSidekickMcpServerMutation, UpdateSidekickMcpServerMutationVariables>(
        UpdateSidekickMcpServerDocument, variables
      );
      return response.updateSidekickMcpServer;
    },

    async updateSidekickPosthogConfig(variables: UpdateSidekickPosthogConfigMutationVariables): Promise<UpdateSidekickPosthogConfigMutation["updateSidekickPosthogConfig"]> {
      const response = await _client.request<UpdateSidekickPosthogConfigMutation, UpdateSidekickPosthogConfigMutationVariables>(
        UpdateSidekickPosthogConfigDocument, variables
      );
      return response.updateSidekickPosthogConfig;
    },

    async updateSidekickServiceConfig(variables: UpdateSidekickServiceConfigMutationVariables): Promise<UpdateSidekickServiceConfigMutation["updateSidekickServiceConfig"]> {
      const response = await _client.request<UpdateSidekickServiceConfigMutation, UpdateSidekickServiceConfigMutationVariables>(
        UpdateSidekickServiceConfigDocument, variables
      );
      return response.updateSidekickServiceConfig;
    },

    async updateSidekickSettings(variables: UpdateSidekickSettingsMutationVariables): Promise<UpdateSidekickSettingsMutation["updateSidekickSettings"]> {
      const response = await _client.request<UpdateSidekickSettingsMutation, UpdateSidekickSettingsMutationVariables>(
        UpdateSidekickSettingsDocument, variables
      );
      return response.updateSidekickSettings;
    },

    async updateSidekickSlackConfig(variables: UpdateSidekickSlackConfigMutationVariables): Promise<UpdateSidekickSlackConfigMutation["updateSidekickSlackConfig"]> {
      const response = await _client.request<UpdateSidekickSlackConfigMutation, UpdateSidekickSlackConfigMutationVariables>(
        UpdateSidekickSlackConfigDocument, variables
      );
      return response.updateSidekickSlackConfig;
    },

    async updateSnippet(variables: UpdateSnippetMutationVariables): Promise<UpdateSnippetMutation["updateSnippet"]> {
      const response = await _client.request<UpdateSnippetMutation, UpdateSnippetMutationVariables>(
        UpdateSnippetDocument, variables
      );
      return response.updateSnippet;
    },

    async updateTask(variables: UpdateTaskMutationVariables): Promise<UpdateTaskMutation["updateTask"]> {
      const response = await _client.request<UpdateTaskMutation, UpdateTaskMutationVariables>(
        UpdateTaskDocument, variables
      );
      return response.updateTask;
    },

    /** @deprecated Use updateAccountTier instead */
    async updateTenantTier(variables: UpdateTenantTierMutationVariables): Promise<UpdateTenantTierMutation["updateTenantTier"]> {
      const response = await _client.request<UpdateTenantTierMutation, UpdateTenantTierMutationVariables>(
        UpdateTenantTierDocument, variables
      );
      return response.updateTenantTier;
    },

    async updateThreadAccount(variables: UpdateThreadAccountMutationVariables): Promise<UpdateThreadAccountMutation["updateThreadAccount"]> {
      const response = await _client.request<UpdateThreadAccountMutation, UpdateThreadAccountMutationVariables>(
        UpdateThreadAccountDocument, variables
      );
      return response.updateThreadAccount;
    },

    async updateThreadAgentStatus(variables: UpdateThreadAgentStatusMutationVariables): Promise<UpdateThreadAgentStatusMutation["updateThreadAgentStatus"]> {
      const response = await _client.request<UpdateThreadAgentStatusMutation, UpdateThreadAgentStatusMutationVariables>(
        UpdateThreadAgentStatusDocument, variables
      );
      return response.updateThreadAgentStatus;
    },

    async updateThreadChannelAssociationAccountMembershipPolicy(variables: UpdateThreadChannelAssociationAccountMembershipPolicyMutationVariables): Promise<UpdateThreadChannelAssociationAccountMembershipPolicyMutation["updateThreadChannelAssociationAccountMembershipPolicy"]> {
      const response = await _client.request<UpdateThreadChannelAssociationAccountMembershipPolicyMutation, UpdateThreadChannelAssociationAccountMembershipPolicyMutationVariables>(
        UpdateThreadChannelAssociationAccountMembershipPolicyDocument, variables
      );
      return response.updateThreadChannelAssociationAccountMembershipPolicy;
    },

    /** @deprecated Use updateThreadChannelAssociationAccountMembershipPolicy instead */
    async updateThreadChannelAssociationTenantMembershipPolicy(variables: UpdateThreadChannelAssociationTenantMembershipPolicyMutationVariables): Promise<UpdateThreadChannelAssociationTenantMembershipPolicyMutation["updateThreadChannelAssociationTenantMembershipPolicy"]> {
      const response = await _client.request<UpdateThreadChannelAssociationTenantMembershipPolicyMutation, UpdateThreadChannelAssociationTenantMembershipPolicyMutationVariables>(
        UpdateThreadChannelAssociationTenantMembershipPolicyDocument, variables
      );
      return response.updateThreadChannelAssociationTenantMembershipPolicy;
    },

    async updateThreadEscalationPath(variables: UpdateThreadEscalationPathMutationVariables): Promise<UpdateThreadEscalationPathMutation["updateThreadEscalationPath"]> {
      const response = await _client.request<UpdateThreadEscalationPathMutation, UpdateThreadEscalationPathMutationVariables>(
        UpdateThreadEscalationPathDocument, variables
      );
      return response.updateThreadEscalationPath;
    },

    async updateThreadExternalId(variables: UpdateThreadExternalIdMutationVariables): Promise<UpdateThreadExternalIdMutation["updateThreadExternalId"]> {
      const response = await _client.request<UpdateThreadExternalIdMutation, UpdateThreadExternalIdMutationVariables>(
        UpdateThreadExternalIdDocument, variables
      );
      return response.updateThreadExternalId;
    },

    async updateThreadFieldSchema(variables: UpdateThreadFieldSchemaMutationVariables): Promise<UpdateThreadFieldSchemaMutation["updateThreadFieldSchema"]> {
      const response = await _client.request<UpdateThreadFieldSchemaMutation, UpdateThreadFieldSchemaMutationVariables>(
        UpdateThreadFieldSchemaDocument, variables
      );
      return response.updateThreadFieldSchema;
    },

    async updateThreadServiceLevelAgreementPolicy(variables: UpdateThreadServiceLevelAgreementPolicyMutationVariables): Promise<UpdateThreadServiceLevelAgreementPolicyMutation["updateThreadServiceLevelAgreementPolicy"]> {
      const response = await _client.request<UpdateThreadServiceLevelAgreementPolicyMutation, UpdateThreadServiceLevelAgreementPolicyMutationVariables>(
        UpdateThreadServiceLevelAgreementPolicyDocument, variables
      );
      return response.updateThreadServiceLevelAgreementPolicy;
    },

    async updateThreadSuggestedActionStatus(variables: UpdateThreadSuggestedActionStatusMutationVariables): Promise<UpdateThreadSuggestedActionStatusMutation["updateThreadSuggestedActionStatus"]> {
      const response = await _client.request<UpdateThreadSuggestedActionStatusMutation, UpdateThreadSuggestedActionStatusMutationVariables>(
        UpdateThreadSuggestedActionStatusDocument, variables
      );
      return response.updateThreadSuggestedActionStatus;
    },

    /** @deprecated Use updateThreadAccount instead */
    async updateThreadTenant(variables: UpdateThreadTenantMutationVariables): Promise<UpdateThreadTenantMutation["updateThreadTenant"]> {
      const response = await _client.request<UpdateThreadTenantMutation, UpdateThreadTenantMutationVariables>(
        UpdateThreadTenantDocument, variables
      );
      return response.updateThreadTenant;
    },

    async updateThreadTier(variables: UpdateThreadTierMutationVariables): Promise<UpdateThreadTierMutation["updateThreadTier"]> {
      const response = await _client.request<UpdateThreadTierMutation, UpdateThreadTierMutationVariables>(
        UpdateThreadTierDocument, variables
      );
      return response.updateThreadTier;
    },

    async updateThreadTitle(variables: UpdateThreadTitleMutationVariables): Promise<UpdateThreadTitleMutation["updateThreadTitle"]> {
      const response = await _client.request<UpdateThreadTitleMutation, UpdateThreadTitleMutationVariables>(
        UpdateThreadTitleDocument, variables
      );
      return response.updateThreadTitle;
    },

    async updateTier(variables: UpdateTierMutationVariables): Promise<UpdateTierMutation["updateTier"]> {
      const response = await _client.request<UpdateTierMutation, UpdateTierMutationVariables>(
        UpdateTierDocument, variables
      );
      return response.updateTier;
    },

    async updateUserDefaultSavedThreadsView(variables: UpdateUserDefaultSavedThreadsViewMutationVariables): Promise<UpdateUserDefaultSavedThreadsViewMutation["updateUserDefaultSavedThreadsView"]> {
      const response = await _client.request<UpdateUserDefaultSavedThreadsViewMutation, UpdateUserDefaultSavedThreadsViewMutationVariables>(
        UpdateUserDefaultSavedThreadsViewDocument, variables
      );
      return response.updateUserDefaultSavedThreadsView;
    },

    async updateWebhookTarget(variables: UpdateWebhookTargetMutationVariables): Promise<UpdateWebhookTargetMutation["updateWebhookTarget"]> {
      const response = await _client.request<UpdateWebhookTargetMutation, UpdateWebhookTargetMutationVariables>(
        UpdateWebhookTargetDocument, variables
      );
      return response.updateWebhookTarget;
    },

    async updateWorkflow(variables: UpdateWorkflowMutationVariables): Promise<UpdateWorkflowMutation["updateWorkflow"]> {
      const response = await _client.request<UpdateWorkflowMutation, UpdateWorkflowMutationVariables>(
        UpdateWorkflowDocument, variables
      );
      return response.updateWorkflow;
    },

    async updateWorkflowStep(variables: UpdateWorkflowStepMutationVariables): Promise<UpdateWorkflowStepMutation["updateWorkflowStep"]> {
      const response = await _client.request<UpdateWorkflowStepMutation, UpdateWorkflowStepMutationVariables>(
        UpdateWorkflowStepDocument, variables
      );
      return response.updateWorkflowStep;
    },

    async updateWorkspace(variables: UpdateWorkspaceMutationVariables): Promise<UpdateWorkspaceMutation["updateWorkspace"]> {
      const response = await _client.request<UpdateWorkspaceMutation, UpdateWorkspaceMutationVariables>(
        UpdateWorkspaceDocument, variables
      );
      return response.updateWorkspace;
    },

    async updateWorkspaceEmailSettings(variables: UpdateWorkspaceEmailSettingsMutationVariables): Promise<UpdateWorkspaceEmailSettingsMutation["updateWorkspaceEmailSettings"]> {
      const response = await _client.request<UpdateWorkspaceEmailSettingsMutation, UpdateWorkspaceEmailSettingsMutationVariables>(
        UpdateWorkspaceEmailSettingsDocument, variables
      );
      return response.updateWorkspaceEmailSettings;
    },

    async upsertAccount(variables: UpsertAccountMutationVariables): Promise<UpsertAccountMutation["upsertAccount"]> {
      const response = await _client.request<UpsertAccountMutation, UpsertAccountMutationVariables>(
        UpsertAccountDocument, variables
      );
      return response.upsertAccount;
    },

    async upsertAccountField(variables: UpsertAccountFieldMutationVariables): Promise<UpsertAccountFieldMutation["upsertAccountField"]> {
      const response = await _client.request<UpsertAccountFieldMutation, UpsertAccountFieldMutationVariables>(
        UpsertAccountFieldDocument, variables
      );
      return response.upsertAccountField;
    },

    async upsertAccountFieldSchema(variables: UpsertAccountFieldSchemaMutationVariables): Promise<UpsertAccountFieldSchemaMutation["upsertAccountFieldSchema"]> {
      const response = await _client.request<UpsertAccountFieldSchemaMutation, UpsertAccountFieldSchemaMutationVariables>(
        UpsertAccountFieldSchemaDocument, variables
      );
      return response.upsertAccountFieldSchema;
    },

    /** @deprecated Use createBusinessHoursSchedule or updateBusinessHoursSchedule instead. */
    async upsertBusinessHours(variables: UpsertBusinessHoursMutationVariables): Promise<UpsertBusinessHoursMutation["upsertBusinessHours"]> {
      const response = await _client.request<UpsertBusinessHoursMutation, UpsertBusinessHoursMutationVariables>(
        UpsertBusinessHoursDocument, variables
      );
      return response.upsertBusinessHours;
    },

    /** @deprecated Use upsertAccount instead */
    async upsertCompany(variables: UpsertCompanyMutationVariables): Promise<UpsertCompanyMutation["upsertCompany"]> {
      const response = await _client.request<UpsertCompanyMutation, UpsertCompanyMutationVariables>(
        UpsertCompanyDocument, variables
      );
      return response.upsertCompany;
    },

    async upsertCustomer(variables: UpsertCustomerMutationVariables): Promise<UpsertCustomerMutation["upsertCustomer"]> {
      const response = await _client.request<UpsertCustomerMutation, UpsertCustomerMutationVariables>(
        UpsertCustomerDocument, variables
      );
      return response.upsertCustomer;
    },

    async upsertCustomerGroup(variables: UpsertCustomerGroupMutationVariables): Promise<UpsertCustomerGroupMutation["upsertCustomerGroup"]> {
      const response = await _client.request<UpsertCustomerGroupMutation, UpsertCustomerGroupMutationVariables>(
        UpsertCustomerGroupDocument, variables
      );
      return response.upsertCustomerGroup;
    },

    async upsertDiscussionToolCall(variables: UpsertDiscussionToolCallMutationVariables): Promise<UpsertDiscussionToolCallMutation["upsertDiscussionToolCall"]> {
      const response = await _client.request<UpsertDiscussionToolCallMutation, UpsertDiscussionToolCallMutationVariables>(
        UpsertDiscussionToolCallDocument, variables
      );
      return response.upsertDiscussionToolCall;
    },

    async upsertHelpCenterArticle(variables: UpsertHelpCenterArticleMutationVariables): Promise<UpsertHelpCenterArticleMutation["upsertHelpCenterArticle"]> {
      const response = await _client.request<UpsertHelpCenterArticleMutation, UpsertHelpCenterArticleMutationVariables>(
        UpsertHelpCenterArticleDocument, variables
      );
      return response.upsertHelpCenterArticle;
    },

    async upsertMyEmailSignature(variables: UpsertMyEmailSignatureMutationVariables): Promise<UpsertMyEmailSignatureMutation["upsertMyEmailSignature"]> {
      const response = await _client.request<UpsertMyEmailSignatureMutation, UpsertMyEmailSignatureMutationVariables>(
        UpsertMyEmailSignatureDocument, variables
      );
      return response.upsertMyEmailSignature;
    },

    async upsertRoleScopes(variables: UpsertRoleScopesMutationVariables): Promise<UpsertRoleScopesMutation["upsertRoleScopes"]> {
      const response = await _client.request<UpsertRoleScopesMutation, UpsertRoleScopesMutationVariables>(
        UpsertRoleScopesDocument, variables
      );
      return response.upsertRoleScopes;
    },

    async upsertTeamSettings(variables: UpsertTeamSettingsMutationVariables): Promise<UpsertTeamSettingsMutation["upsertTeamSettings"]> {
      const response = await _client.request<UpsertTeamSettingsMutation, UpsertTeamSettingsMutationVariables>(
        UpsertTeamSettingsDocument, variables
      );
      return response.upsertTeamSettings;
    },

    /** @deprecated Use upsertAccount instead */
    async upsertTenant(variables: UpsertTenantMutationVariables): Promise<UpsertTenantMutation["upsertTenant"]> {
      const response = await _client.request<UpsertTenantMutation, UpsertTenantMutationVariables>(
        UpsertTenantDocument, variables
      );
      return response.upsertTenant;
    },

    /** @deprecated Use upsertAccountField instead */
    async upsertTenantField(variables: UpsertTenantFieldMutationVariables): Promise<UpsertTenantFieldMutation["upsertTenantField"]> {
      const response = await _client.request<UpsertTenantFieldMutation, UpsertTenantFieldMutationVariables>(
        UpsertTenantFieldDocument, variables
      );
      return response.upsertTenantField;
    },

    /** @deprecated Use upsertAccountFieldSchema instead */
    async upsertTenantFieldSchema(variables: UpsertTenantFieldSchemaMutationVariables): Promise<UpsertTenantFieldSchemaMutation["upsertTenantFieldSchema"]> {
      const response = await _client.request<UpsertTenantFieldSchemaMutation, UpsertTenantFieldSchemaMutationVariables>(
        UpsertTenantFieldSchemaDocument, variables
      );
      return response.upsertTenantFieldSchema;
    },

    async upsertThreadField(variables: UpsertThreadFieldMutationVariables): Promise<UpsertThreadFieldMutation["upsertThreadField"]> {
      const response = await _client.request<UpsertThreadFieldMutation, UpsertThreadFieldMutationVariables>(
        UpsertThreadFieldDocument, variables
      );
      return response.upsertThreadField;
    },

    async verifyHelpCenterCustomDomainName(variables: VerifyHelpCenterCustomDomainNameMutationVariables): Promise<VerifyHelpCenterCustomDomainNameMutation["verifyHelpCenterCustomDomainName"]> {
      const response = await _client.request<VerifyHelpCenterCustomDomainNameMutation, VerifyHelpCenterCustomDomainNameMutationVariables>(
        VerifyHelpCenterCustomDomainNameDocument, variables
      );
      return response.verifyHelpCenterCustomDomainName;
    },

    async verifyWorkspaceEmailDnsSettings(variables: VerifyWorkspaceEmailDnsSettingsMutationVariables): Promise<VerifyWorkspaceEmailDnsSettingsMutation["verifyWorkspaceEmailDnsSettings"]> {
      const response = await _client.request<VerifyWorkspaceEmailDnsSettingsMutation, VerifyWorkspaceEmailDnsSettingsMutationVariables>(
        VerifyWorkspaceEmailDnsSettingsDocument, variables
      );
      return response.verifyWorkspaceEmailDnsSettings;
    },

    async verifyWorkspaceEmailForwardingSettings(variables: VerifyWorkspaceEmailForwardingSettingsMutationVariables): Promise<VerifyWorkspaceEmailForwardingSettingsMutation["verifyWorkspaceEmailForwardingSettings"]> {
      const response = await _client.request<VerifyWorkspaceEmailForwardingSettingsMutation, VerifyWorkspaceEmailForwardingSettingsMutationVariables>(
        VerifyWorkspaceEmailForwardingSettingsDocument, variables
      );
      return response.verifyWorkspaceEmailForwardingSettings;
    }
    };
    this.mutation = mutation;
  }
}
