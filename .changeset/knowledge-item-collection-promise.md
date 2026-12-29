---
"@team-plain/graphql": major
---

`KnowledgeCollectionItemModel.collection` is now a promise that fetches the collection with an extra request, instead of data loaded with the item. Replace `item.collection.id` with `(await item.collection)?.id`. This also applies to knowledge items returned as a citation's `document`.
