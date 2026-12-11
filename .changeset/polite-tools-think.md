---
"@team-plain/graphql": major

---

Regenerate against the current API schema.

**Breaking**

- Type 'MetricDimensionType' was removed
- Type 'MetricDimension' was removed
- Type 'SingleValueMetricFilters' was removed
- Type 'SingleValueMetricOptions' was removed
- Type 'SingleValueMetricValue' was removed
- Type 'SingleValueMetric' was removed
- Type 'HeatmapHour' was removed
- Type 'HeatmapMetric' was removed
- Type 'HeatmapMetricFilters' was removed
- Type 'HeatmapMetricOptionsInput' was removed
- Type 'TimeSeriesMetricDimensionType' was removed
- Type 'TimeSeriesMetricIntervalUnit' was removed
- Type 'TimeSeriesMetricInterval' was removed
- Type 'TimeSeriesMetricFilters' was removed
- Type 'TimeSeriesMetricOptions' was removed
- Type 'TimeSeriesMetric' was removed
- Type 'TimeSeriesSeries' was removed
- Type 'TimeSeriesMetricDimension' was removed
- Field 'IntegrationReauthRequiredNotificationDetail.serviceAuthorizationId' changed type from 'ID!' to 'ID'
- Field 'MSTeamsChannelMember.visibleHistoryStartDateTime' changed type from 'String!' to 'String'
- Object field 'Query.timeSeriesMetric' (deprecated) was removed
- Object field 'Query.singleValueMetric' (deprecated) was removed
- Object field 'Query.heatmapMetric' (deprecated) was removed

**New values in returned enums**

- Enum value 'EmailBounceReason.UNAUTHORIZED_SENDER' was added
- Enum value 'KnowledgeSourceCitationType.KNOWLEDGE_COLLECTION_ITEM' was added
- Enum value 'InterpolationVariableGroup.EVENT' was added
- Enum value 'InterpolationVariableGroup.ACCOUNT' was added
- Enum value 'FeatureKey.AUDIT_LOGS' was added
- Enum value 'CreditSpendKind.SIDEKICK_BYOK' was added
- Enum value 'KnowledgeGapSignalType.API' was added

**New methods**

- Object field 'Query.myRole' was added
- Object field 'Query.myApprovedAgents' was added
- Object field 'Query.myWrappedStats' was added
- Object field 'Query.workOSHubConnect' was added
- Object field 'Query.workOSHubConnectIncoming' was added
- Object field 'Query.workOSHubMembership' was added
- Object field 'Query.role' was added
- Object field 'Query.deletedCustomers' was added
- Object field 'Query.connectedAgentTemplates' was added
- Object field 'Query.permissionDefinitions' was added
- Object field 'Query.listWatches' was added
- Object field 'Query.mcpEventCatalog' was added
- Object field 'Query.mcpCallbackHosts' was added
- Object field 'Query.auditLogDestinations' was added
- Object field 'Query.auditLogDestination' was added
- Object field 'Query.workflowRevision' was added
- Object field 'Query.workflowHistory' was added
- Object field 'Query.workflowVariables' was added
- Object field 'Query.customerAgentResolutionSummary' was added
- Object field 'Query.accountCustomerMemberships' was added
- Object field 'Query.accountOverview' was added
- Object field 'Query.byokModelProviders' was added
- Object field 'Query.customerAgentCustomTools' was added
- Object field 'Query.customerAgentCustomTool' was added
- Object field 'Query.knowledgeCollectionItems' was added
- Object field 'Query.knowledgeCollectionItem' was added
- Object field 'Mutation.renameApprovedAgent' was added
- Object field 'Mutation.revokeApprovedAgent' was added
- Object field 'Mutation.previewWorkOSHubConnect' was added
- Object field 'Mutation.connectWorkspacesToWorkOSHub' was added
- Object field 'Mutation.cancelWorkOSHubConnect' was added
- Object field 'Mutation.assignRoleToUsers' was added
- Object field 'Mutation.saveWorkflow' was added
- Object field 'Mutation.publishWorkflowRevision' was added
- Object field 'Mutation.unpublishWorkflow' was added
- Object field 'Mutation.restoreWorkflowRevisionAsDraft' was added
- Object field 'Mutation.joinSlackChannel' was added
- Object field 'Mutation.updateMcpCallbackHosts' was added
- Object field 'Mutation.upsertMcpSubscription' was added
- Object field 'Mutation.deleteMcpSubscription' was added
- Object field 'Mutation.createAuditLogDestination' was added
- Object field 'Mutation.updateAuditLogDestination' was added
- Object field 'Mutation.updateAuditLogDestinationReadsEnabled' was added
- Object field 'Mutation.requestAuditLogDestinationConnectionTest' was added
- Object field 'Mutation.deleteAuditLogDestination' was added
- Object field 'Mutation.setDiscussionTitle' was added
- Object field 'Mutation.saveByokModelProvider' was added
- Object field 'Mutation.deleteByokModelProvider' was added
- Object field 'Mutation.createCustomerAgentCustomTool' was added
- Object field 'Mutation.updateCustomerAgentCustomTool' was added
- Object field 'Mutation.updateCustomerAgentCustomToolEndpointUrl' was added
- Object field 'Mutation.updateCustomerAgentCustomToolKind' was added
- Object field 'Mutation.deleteCustomerAgentCustomTool' was added
- Object field 'Mutation.testCustomerAgentCustomTool' was added
- Object field 'Mutation.createKnowledgeGapSignal' was added
- Object field 'Mutation.approveKnowledgeCollectionItem' was added
- Object field 'Mutation.rejectKnowledgeCollectionItem' was added
- Object field 'Mutation.createKnowledgeCollectionItem' was added
- Object field 'Mutation.updateKnowledgeCollectionItem' was added
- Object field 'Mutation.deleteKnowledgeCollectionItem' was added

**Deprecated methods, still available**

- Field 'Mutation.createServiceLevelAgreement' is deprecated

**Deprecated fields, still available**

- Field 'WorkflowSubjectVariables.workspace' is deprecated
- Field 'IntegrationReauthRequiredNotificationDetail.serviceIntegrationKey' is deprecated
- Field 'TimelineEntry.isViaExternalAgent' is deprecated
