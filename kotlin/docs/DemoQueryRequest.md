
# DemoQueryRequest

## Properties
| Name | Type | Description | Notes |
| ------------ | ------------- | ------------- | ------------- |
| **matchId** | **kotlin.Long** | Match whose demo to query. |  |
| **format** | [**OutputFormat**](OutputFormat.md) | Output format of the result artifact. |  [optional] |
| **queries** | **kotlin.collections.List&lt;kotlin.String&gt;** | Several SQL queries to run over one parse of the demo, each producing its own result artifact (&#x60;result_urls&#x60;, in this order). Set either this or &#x60;query&#x60;. |  [optional] |
| **query** | **kotlin.String** | SQL query to run over the demo&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). Set either this or &#x60;queries&#x60;. |  [optional] |



