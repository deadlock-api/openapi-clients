# DemoQueryRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**format** | [**\OpenAPI\Client\Model\OutputFormat**](OutputFormat.md) | Output format of the result artifact. | [optional]
**match_id** | **int** | Match whose demo to query. |
**queries** | **string[]** | Several SQL queries to run over one parse of the demo, each producing its own result artifact (&#x60;result_urls&#x60;, in this order). Set either this or &#x60;query&#x60;. | [optional]
**query** | **string** | SQL query to run over the demo&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). Set either this or &#x60;queries&#x60;. | [optional]

[[Back to Model list]](../../README.md#models) [[Back to API list]](../../README.md#endpoints) [[Back to README]](../../README.md)
