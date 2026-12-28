# CommandsApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**availableVariables**](CommandsApi.md#availableVariables) | **GET** /v1/commands/variables/available | Available Variables |
| [**commandResolve**](CommandsApi.md#commandResolve) | **GET** /v1/commands/resolve | Resolve Command |
| [**variablesResolve**](CommandsApi.md#variablesResolve) | **GET** /v1/commands/variables/resolve | Resolve Variables |
| [**widgetVersions**](CommandsApi.md#widgetVersions) | **GET** /v1/commands/widgets/versions | Widget Versions |


<a id="availableVariables"></a>
# **availableVariables**
> kotlin.collections.List&lt;VariableDescription&gt; availableVariables()

Available Variables

 Returns a list of available variables that can be used in the command endpoint.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = CommandsApi()
try {
    val result : kotlin.collections.List<VariableDescription> = apiInstance.availableVariables()
    println(result)
} catch (e: ClientException) {
    println("4xx response calling CommandsApi#availableVariables")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling CommandsApi#availableVariables")
    e.printStackTrace()
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

[**kotlin.collections.List&lt;VariableDescription&gt;**](VariableDescription.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="commandResolve"></a>
# **commandResolve**
> kotlin.String commandResolve(accountId, region, template, heroName)

Resolve Command

     Resolves a command and returns the resolved command.  ### Rate Limits: &gt; Both command resolvers share the request quota and use the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | Requests: 60req/min&lt;br&gt;ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: -&lt;br&gt;ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 300req/min&lt;br&gt;ClickHouse reads: - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = CommandsApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
val region : kotlin.String = region_example // kotlin.String | The players region
val template : kotlin.String = template_example // kotlin.String | The command template to resolve
val heroName : kotlin.String = heroName_example // kotlin.String | Hero name to check for hero specific stats
try {
    val result : kotlin.String = apiInstance.commandResolve(accountId, region, template, heroName)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling CommandsApi#commandResolve")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling CommandsApi#commandResolve")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |
| **region** | **kotlin.String**| The players region | [optional] [enum: Europe, Asia, NAmerica, SAmerica, Oceania] |
| **template** | **kotlin.String**| The command template to resolve | [optional] |
| **heroName** | **kotlin.String**| Hero name to check for hero specific stats | [optional] |

### Return type

**kotlin.String**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain

<a id="variablesResolve"></a>
# **variablesResolve**
> kotlin.collections.Map&lt;kotlin.String, kotlin.String&gt; variablesResolve(accountId, region, variables, heroName)

Resolve Variables

 Resolves variables and returns a map of variable name to resolved value.  ### Rate Limits: &gt; Both command resolvers share the request quota and use the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | Requests: 60req/min&lt;br&gt;ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: -&lt;br&gt;ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 300req/min&lt;br&gt;ClickHouse reads: - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = CommandsApi()
val accountId : kotlin.Long = 789 // kotlin.Long | 
val region : kotlin.String = region_example // kotlin.String | 
val variables : kotlin.String = variables_example // kotlin.String | Variables to resolve, separated by commas.
val heroName : kotlin.String = heroName_example // kotlin.String | Hero name to check for hero specific stats
try {
    val result : kotlin.collections.Map<kotlin.String, kotlin.String> = apiInstance.variablesResolve(accountId, region, variables, heroName)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling CommandsApi#variablesResolve")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling CommandsApi#variablesResolve")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**|  | |
| **region** | **kotlin.String**|  | [optional] [enum: Europe, Asia, NAmerica, SAmerica, Oceania] |
| **variables** | **kotlin.String**| Variables to resolve, separated by commas. | [optional] |
| **heroName** | **kotlin.String**| Hero name to check for hero specific stats | [optional] |

### Return type

**kotlin.collections.Map&lt;kotlin.String, kotlin.String&gt;**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="widgetVersions"></a>
# **widgetVersions**
> kotlin.collections.Map&lt;kotlin.String, kotlin.Int&gt; widgetVersions()

Widget Versions

 Returns a map of str-&gt;int of widget versions.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = CommandsApi()
try {
    val result : kotlin.collections.Map<kotlin.String, kotlin.Int> = apiInstance.widgetVersions()
    println(result)
} catch (e: ClientException) {
    println("4xx response calling CommandsApi#widgetVersions")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling CommandsApi#widgetVersions")
    e.printStackTrace()
}
```

### Parameters
This endpoint does not need any parameter.

### Return type

**kotlin.collections.Map&lt;kotlin.String, kotlin.Int&gt;**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

