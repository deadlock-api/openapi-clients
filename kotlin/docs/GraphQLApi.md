# GraphQLApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**playground**](GraphQLApi.md#playground) | **GET** /v1/graphql | GraphQL Playground |


<a id="playground"></a>
# **playground**
> playground()

GraphQL Playground

 Interactive GraphiQL playground for exploring the GraphQL API.  Open this endpoint in a browser to access the playground. Send GraphQL queries via &#x60;POST /v1/graphql&#x60; with a JSON body of the form &#x60;{ \&quot;query\&quot;: \&quot;...\&quot;, \&quot;variables\&quot;: {...} }&#x60;.  ### Rate Limits: &gt; Each &#x60;POST /v1/graphql&#x60; counts once against the request limits and is charged against the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;. A single query above the complexity limit is rejected before it runs.  | Type | Limit | | ---- | ----- | | IP | Requests: 300req/min&lt;br&gt;ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: 500req/10s&lt;br&gt;ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 5000req/min&lt;br&gt;ClickHouse reads: - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = GraphQLApi()
try {
    apiInstance.playground()
} catch (e: ClientException) {
    println("4xx response calling GraphQLApi#playground")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling GraphQLApi#playground")
    e.printStackTrace()
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

null (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined

