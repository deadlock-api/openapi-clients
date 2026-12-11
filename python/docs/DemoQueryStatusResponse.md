# DemoQueryStatusResponse


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**cost_units** | **int** | Rate limit units the job was charged, once &#x60;done&#x60; or &#x60;failed&#x60; (see &#x60;POST /demo/query&#x60;). | [optional] 
**error** | **str** | Failure reason, once &#x60;failed&#x60;. | [optional] 
**estimated_wait_seconds** | **int** | Rough seconds until the result is ready, while &#x60;queued&#x60; or &#x60;running&#x60;. | [optional] 
**format** | [**OutputFormat**](OutputFormat.md) |  | 
**job_id** | **str** |  | 
**match_id** | **int** |  | 
**result_url** | **str** | Public URL of the result artifact, once a single-query job is &#x60;done&#x60;. NDJSON results are zstd-compressed (&#x60;.ndjson.zst&#x60;); Parquet results are served as-is. | [optional] 
**result_urls** | **List[str]** | Public URL of each query&#39;s result artifact, in submission order, once &#x60;done&#x60;. Set for single-query jobs too. | [optional] 
**status** | [**JobStatus**](JobStatus.md) |  | 

## Example

```python
from deadlock_api_client.models.demo_query_status_response import DemoQueryStatusResponse

# TODO update the JSON string below
json = "{}"
# create an instance of DemoQueryStatusResponse from a JSON string
demo_query_status_response_instance = DemoQueryStatusResponse.from_json(json)
# print the JSON string representation of the object
print(DemoQueryStatusResponse.to_json())

# convert the object into a dict
demo_query_status_response_dict = demo_query_status_response_instance.to_dict()
# create an instance of DemoQueryStatusResponse from a dict
demo_query_status_response_from_dict = DemoQueryStatusResponse.from_dict(demo_query_status_response_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


