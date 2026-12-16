---
"@team-plain/graphql": minor

---

Regenerate against the current API schema.

**New values in returned enums**

- Enum value 'SettingScopeType.WORKSPACE_MS_TEAMS_CONNECTED_CHANNEL' was added
- Enum value 'SettingScopeType.WORKSPACE_MS_TEAMS_NOTIFICATIONS' was added
- Enum value 'KnowledgeSourceType.HELP_CENTER' was added
- Enum value 'KnowledgeSourceType.COLLECTION' was added

**New methods**

- Object field 'Query.workspaceMSTeamsChannelIntegrations' was added
- Object field 'Query.workspaceMSTeamsChannelIntegration' was added
- Object field 'Query.connectedMSTeamsChannelIngestionSettings' was added
- Object field 'Query.searchKnowledge' was added
- Object field 'Query.knowledgeSourceCollection' was added
- Object field 'Query.knowledgeSourceCollections' was added
- Object field 'Mutation.bulkCreateLabelTypes' was added
- Object field 'Mutation.bulkCreateSavedThreadsViews' was added
- Object field 'Mutation.bulkCreateSnippets' was added
- Object field 'Mutation.bulkCreateThreadFieldSchemas' was added
- Object field 'Mutation.upsertWorkflow' was added
- Object field 'Mutation.updateConnectedMSTeamsChannel' was added
- Object field 'Mutation.bulkUpdateConnectedMSTeamsChannels' was added
- Object field 'Mutation.setMyAgentSuggestedPrompts' was added
- Object field 'Mutation.createWorkspaceMSTeamsChannelIntegration' was added
- Object field 'Mutation.deleteWorkspaceMSTeamsChannelIntegration' was added
- Object field 'Mutation.setDiscussionSuggestedPrompts' was added
- Object field 'Mutation.setServiceAuthorizationCredentials' was added
- Object field 'Mutation.createImportJob' was added
- Object field 'Mutation.cancelImportJob' was added
- Object field 'Mutation.bulkUpsertHelpCenterArticles' was added

**Deprecated methods, still available**

- Field 'Query.searchKnowledgeSources' is deprecated

**Deprecated fields, still available**

- Field 'WorkflowActionDetails.assignToCompanyAccountOwner' is deprecated
- Field 'WorkflowConditionDetails.not' is deprecated
- Field 'WorkflowConditionDetails.accountEquals' is deprecated
- Field 'WorkflowConditionDetails.accountFieldEquals' is deprecated
- Field 'WorkflowConditionDetails.accountFieldIsSet' is deprecated
- Field 'WorkflowConditionDetails.additionalRecipientsInclude' is deprecated
- Field 'WorkflowConditionDetails.agentStatusEquals' is deprecated
- Field 'WorkflowConditionDetails.aiWorkflowRuleCondition' is deprecated
- Field 'WorkflowConditionDetails.anyCustomerMessageContains' is deprecated
- Field 'WorkflowConditionDetails.anyMessageContains' is deprecated
- Field 'WorkflowConditionDetails.anyMessageCount' is deprecated
- Field 'WorkflowConditionDetails.anyUserMessageContains' is deprecated
- Field 'WorkflowConditionDetails.assignedTo' is deprecated
- Field 'WorkflowConditionDetails.assigneeInTeam' is deprecated
- Field 'WorkflowConditionDetails.companyEquals' is deprecated
- Field 'WorkflowConditionDetails.containsLabel' is deprecated
- Field 'WorkflowConditionDetails.customerCreatedWithin' is deprecated
- Field 'WorkflowConditionDetails.customerEmailIncludes' is deprecated
- Field 'WorkflowConditionDetails.customerEquals' is deprecated
- Field 'WorkflowConditionDetails.customerFirstThread' is deprecated
- Field 'WorkflowConditionDetails.customerMessageCount' is deprecated
- Field 'WorkflowConditionDetails.discordChannelEquals' is deprecated
- Field 'WorkflowConditionDetails.discordChannelNameContains' is deprecated
- Field 'WorkflowConditionDetails.escalationPathEquals' is deprecated
- Field 'WorkflowConditionDetails.firstMessageActorType' is deprecated
- Field 'WorkflowConditionDetails.fromBroadcast' is deprecated
- Field 'WorkflowConditionDetails.lastMessageActorType' is deprecated
- Field 'WorkflowConditionDetails.latestCustomerMessageChannelEquals' is deprecated
- Field 'WorkflowConditionDetails.msTeamsChannelEquals' is deprecated
- Field 'WorkflowConditionDetails.msTeamsChannelNameContains' is deprecated
- Field 'WorkflowConditionDetails.outsideBusinessHours' is deprecated
- Field 'WorkflowConditionDetails.priorityEquals' is deprecated
- Field 'WorkflowConditionDetails.slaPolicyEquals' is deprecated
- Field 'WorkflowConditionDetails.slaStatusEquals' is deprecated
- Field 'WorkflowConditionDetails.slackChannelEquals' is deprecated
- Field 'WorkflowConditionDetails.slackChannelNameContains' is deprecated
- Field 'WorkflowConditionDetails.slackEmojiEquals' is deprecated
- Field 'WorkflowConditionDetails.slackWorkspaceEquals' is deprecated
- Field 'WorkflowConditionDetails.slackWorkspaceNameContains' is deprecated
- Field 'WorkflowConditionDetails.statusDetailEquals' is deprecated
- Field 'WorkflowConditionDetails.subjectContains' is deprecated
- Field 'WorkflowConditionDetails.supportChannelEquals' is deprecated
- Field 'WorkflowConditionDetails.supportEmailEquals' is deprecated
- Field 'WorkflowConditionDetails.surveyResponseEquals' is deprecated
- Field 'WorkflowConditionDetails.threadCreated' is deprecated
- Field 'WorkflowConditionDetails.threadFieldEquals' is deprecated
- Field 'WorkflowConditionDetails.threadFieldIsSet' is deprecated
- Field 'WorkflowConditionDetails.threadHasAccount' is deprecated
- Field 'WorkflowConditionDetails.threadHasLabels' is deprecated
- Field 'WorkflowConditionDetails.threadHasLink' is deprecated
- Field 'WorkflowConditionDetails.threadHasPrimaryAssignee' is deprecated
- Field 'WorkflowConditionDetails.threadIsLocked' is deprecated
- Field 'WorkflowConditionDetails.threadIsMergedChild' is deprecated
- Field 'WorkflowConditionDetails.threadIsMergedParent' is deprecated
- Field 'WorkflowConditionDetails.threadOlderThan' is deprecated
- Field 'WorkflowConditionDetails.tierEquals' is deprecated
- Field 'WorkflowConditionDetails.triggerEventEquals' is deprecated
- Field 'WorkflowConditionDetails.userMessageCount' is deprecated
- Field 'WorkflowConditionDetails.userStatusEquals' is deprecated
