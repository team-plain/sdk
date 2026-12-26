---
"@team-plain/graphql": major
---

Regenerate against the current API schema.

**Breaking**

- Type 'SetMyAgentSuggestedPromptsInput' was removed
- Type 'SetMyAgentSuggestedPromptsOutput' was removed
- Object field 'Mutation.setMyAgentSuggestedPrompts' was removed

**New methods**

- Object field 'Query.githubUserAuthorization' was added
- Object field 'Mutation.bulkUpdateConnectedMSTeamsChannelIngestionSettings' was added
- Object field 'Mutation.setMyAgentCapabilities' was added
- Object field 'Mutation.removeGithubUserAuthorization' was added
- Object field 'Mutation.setThreadAgentWorking' was added
- Object field 'Mutation.startDiscussionReply' was added
- Object field 'Mutation.appendDiscussionReply' was added
- Object field 'Mutation.finishDiscussionReply' was added
- Object field 'Mutation.startIntegrationAuthorization' was added
- Object field 'Mutation.completeIntegrationAuthorization' was added
- Object field 'Mutation.removeServiceAuthorization' was added
- Object field 'Mutation.removeMyServiceAuthorization' was added
- Object field 'Mutation.setSidekickMcpServerCredentials' was added
- Object field 'Mutation.removeSidekickMcpServer' was added
- Object field 'Mutation.deleteIndexedDocument' was added

**Deprecated methods, still available**

- Field 'Query.githubUserAuthIntegration' is deprecated
- Field 'Mutation.createGithubUserAuthIntegration' is deprecated
- Field 'Mutation.deleteGithubUserAuthIntegration' is deprecated
- Field 'Mutation.deleteServiceAuthorization' is deprecated
- Field 'Mutation.deleteMyServiceAuthorization' is deprecated
- Field 'Mutation.deleteSidekickMcpServer' is deprecated
