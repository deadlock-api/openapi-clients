# DeadlockApiClient.Model.DemoQueryRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**MatchId** | **long** | Match whose demo to query. | 
**Format** | **OutputFormat** | Output format of the result artifact. | [optional] 
**Queries** | **List&lt;string&gt;** | Several SQL queries to run over one parse of the demo, each producing its own result artifact (&#x60;result_urls&#x60;, in this order). Set either this or &#x60;query&#x60;. | [optional] 
**Query** | **string** | SQL query to run over the demo&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). Set either this or &#x60;queries&#x60;. | [optional] 

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)

