# DeadlockApiClient.Model.DemoQueryStatusResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Format** | **OutputFormat** |  | 
**JobId** | **string** |  | 
**MatchId** | **long** |  | 
**Status** | **JobStatus** |  | 
**CostUnits** | **long** | Rate limit units the job was charged, once &#x60;done&#x60; or &#x60;failed&#x60; (see &#x60;POST /demo/query&#x60;). | [optional] 
**Error** | **string** | Failure reason, once &#x60;failed&#x60;. | [optional] 
**EstimatedWaitSeconds** | **long** | Rough seconds until the result is ready, while &#x60;queued&#x60; or &#x60;running&#x60;. | [optional] 
**ResultUrl** | **string** | Public URL of the result artifact, once a single-query job is &#x60;done&#x60;. NDJSON results are zstd-compressed (&#x60;.ndjson.zst&#x60;); Parquet results are served as-is. | [optional] 
**ResultUrls** | **List&lt;string&gt;** | Public URL of each query&#39;s result artifact, in submission order, once &#x60;done&#x60;. Set for single-query jobs too. | [optional] 

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)

