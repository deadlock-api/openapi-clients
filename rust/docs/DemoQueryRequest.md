# DemoQueryRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**format** | Option<[**models::OutputFormat**](OutputFormat.md)> | Output format of the result artifact. | [optional]
**match_id** | **u64** | Match whose demo to query. | 
**queries** | Option<**Vec<String>**> | Several SQL queries to run over one parse of the demo, each producing its own result artifact (`result_urls`, in this order). Set either this or `query`. | [optional]
**query** | Option<**String**> | SQL query to run over the demo's entity/event tables (see `/demo/schema`). Set either this or `queries`. | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


