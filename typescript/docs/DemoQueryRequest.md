# DemoQueryRequest


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**format** | [**OutputFormat**](OutputFormat.md) | Output format of the result artifact. | [optional] [default to undefined]
**match_id** | **number** | Match whose demo to query. | [default to undefined]
**queries** | **Array&lt;string&gt;** | Several SQL queries to run over one parse of the demo, each producing its own result artifact (&#x60;result_urls&#x60;, in this order). Set either this or &#x60;query&#x60;. | [optional] [default to undefined]
**query** | **string** | SQL query to run over the demo\&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). Set either this or &#x60;queries&#x60;. | [optional] [default to undefined]

## Example

```typescript
import { DemoQueryRequest } from 'deadlock_api_client';

const instance: DemoQueryRequest = {
    format,
    match_id,
    queries,
    query,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
