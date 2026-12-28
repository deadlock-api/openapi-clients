# DeadlockApiClient.Api.CommandsApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
|--------|--------------|-------------|
| [**AvailableVariables**](CommandsApi.md#availablevariables) | **GET** /v1/commands/variables/available | Available Variables |
| [**CommandResolve**](CommandsApi.md#commandresolve) | **GET** /v1/commands/resolve | Resolve Command |
| [**VariablesResolve**](CommandsApi.md#variablesresolve) | **GET** /v1/commands/variables/resolve | Resolve Variables |
| [**WidgetVersions**](CommandsApi.md#widgetversions) | **GET** /v1/commands/widgets/versions | Widget Versions |

<a id="availablevariables"></a>
# **AvailableVariables**
> List&lt;VariableDescription&gt; AvailableVariables ()

Available Variables

 Returns a list of available variables that can be used in the command endpoint.  ### Rate Limits: | Type | Limit | | - -- - | - -- -- | | IP | 100req/s | | Key | - | | Global | - | 


### Parameters
This endpoint does not need any parameter.
### Return type

[**List&lt;VariableDescription&gt;**](VariableDescription.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Provided parameters are invalid. |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="commandresolve"></a>
# **CommandResolve**
> string CommandResolve (long accountId, string region = null, string template = null, string heroName = null)

Resolve Command

     Resolves a command and returns the resolved command.  ### Rate Limits: > Both command resolvers share the request quota and use the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | Requests: 60req/min<br>ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: -<br>ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 300req/min<br>ClickHouse reads: - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |
| **region** | **string** | The players region | [optional]  |
| **template** | **string** | The command template to resolve | [optional]  |
| **heroName** | **string** | Hero name to check for hero specific stats | [optional]  |

### Return type

**string**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Provided parameters are invalid. |  -  |
| **429** | Request quota or ClickHouse read budget exhausted, or too many requests in flight. |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="variablesresolve"></a>
# **VariablesResolve**
> Dictionary&lt;string, string&gt; VariablesResolve (long accountId, string region = null, string variables = null, string heroName = null)

Resolve Variables

 Resolves variables and returns a map of variable name to resolved value.  ### Rate Limits: > Both command resolvers share the request quota and use the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | Requests: 60req/min<br>ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: -<br>ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 300req/min<br>ClickHouse reads: - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** |  |  |
| **region** | **string** |  | [optional]  |
| **variables** | **string** | Variables to resolve, separated by commas. | [optional]  |
| **heroName** | **string** | Hero name to check for hero specific stats | [optional]  |

### Return type

**Dictionary<string, string>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Provided parameters are invalid. |  -  |
| **429** | Request quota or ClickHouse read budget exhausted, or too many requests in flight. |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="widgetversions"></a>
# **WidgetVersions**
> Dictionary&lt;string, int&gt; WidgetVersions ()

Widget Versions

 Returns a map of str->int of widget versions.  ### Rate Limits: | Type | Limit | | - -- - | - -- -- | | IP | 100req/s | | Key | - | | Global | - | 


### Parameters
This endpoint does not need any parameter.
### Return type

**Dictionary<string, int>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Provided parameters are invalid. |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

