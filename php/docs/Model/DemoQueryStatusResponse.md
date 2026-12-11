# DemoQueryStatusResponse

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**cost_units** | **int** | Rate limit units the job was charged, once &#x60;done&#x60; or &#x60;failed&#x60; (see &#x60;POST /demo/query&#x60;). | [optional]
**error** | **string** | Failure reason, once &#x60;failed&#x60;. | [optional]
**estimated_wait_seconds** | **int** | Rough seconds until the result is ready, while &#x60;queued&#x60; or &#x60;running&#x60;. | [optional]
**format** | [**\OpenAPI\Client\Model\OutputFormat**](OutputFormat.md) |  |
**job_id** | **string** |  |
**match_id** | **int** |  |
**result_url** | **string** | Public URL of the result artifact, once a single-query job is &#x60;done&#x60;. NDJSON results are zstd-compressed (&#x60;.ndjson.zst&#x60;); Parquet results are served as-is. | [optional]
**result_urls** | **string[]** | Public URL of each query&#39;s result artifact, in submission order, once &#x60;done&#x60;. Set for single-query jobs too. | [optional]
**status** | [**\OpenAPI\Client\Model\JobStatus**](JobStatus.md) |  |

[[Back to Model list]](../../README.md#models) [[Back to API list]](../../README.md#endpoints) [[Back to README]](../../README.md)
