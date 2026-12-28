# \CommandsApi

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**available_variables**](CommandsApi.md#available_variables) | **GET** /v1/commands/variables/available | Available Variables
[**command_resolve**](CommandsApi.md#command_resolve) | **GET** /v1/commands/resolve | Resolve Command
[**variables_resolve**](CommandsApi.md#variables_resolve) | **GET** /v1/commands/variables/resolve | Resolve Variables
[**widget_versions**](CommandsApi.md#widget_versions) | **GET** /v1/commands/widgets/versions | Widget Versions



## available_variables

> Vec<models::VariableDescription> available_variables()
Available Variables

 Returns a list of available variables that can be used in the command endpoint.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters

This endpoint does not need any parameter.

### Return type

[**Vec<models::VariableDescription>**](VariableDescription.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## command_resolve

> String command_resolve(account_id, region, template, hero_name)
Resolve Command

     Resolves a command and returns the resolved command.  ### Rate Limits: > Both command resolvers share the request quota and use the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | ---- | ----- | | IP | Requests: 60req/min<br>ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: -<br>ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 300req/min<br>ClickHouse reads: - | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**account_id** | **u32** | The players `SteamID3` | [required] |
**region** | Option<**String**> | The players region |  |
**template** | Option<**String**> | The command template to resolve |  |
**hero_name** | Option<**String**> | Hero name to check for hero specific stats |  |

### Return type

**String**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: text/plain

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## variables_resolve

> std::collections::HashMap<String, String> variables_resolve(account_id, region, variables, hero_name)
Resolve Variables

 Resolves variables and returns a map of variable name to resolved value.  ### Rate Limits: > Both command resolvers share the request quota and use the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | ---- | ----- | | IP | Requests: 60req/min<br>ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: -<br>ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 300req/min<br>ClickHouse reads: - | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**account_id** | **u32** |  | [required] |
**region** | Option<**String**> |  |  |
**variables** | Option<**String**> | Variables to resolve, separated by commas. |  |
**hero_name** | Option<**String**> | Hero name to check for hero specific stats |  |

### Return type

**std::collections::HashMap<String, String>**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## widget_versions

> std::collections::HashMap<String, i32> widget_versions()
Widget Versions

 Returns a map of str->int of widget versions.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters

This endpoint does not need any parameter.

### Return type

**std::collections::HashMap<String, i32>**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

