# DeadlockApiClient.Api.SQLApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
|--------|--------------|-------------|
| [**ListTables**](SQLApi.md#listtables) | **GET** /v1/sql/tables | List Tables |
| [**Sql**](SQLApi.md#sql) | **GET** /v1/sql | Query |
| [**TableSchema**](SQLApi.md#tableschema) | **GET** /v1/sql/tables/{table}/schema | Table Schema |

<a id="listtables"></a>
# **ListTables**
> List&lt;string&gt; ListTables ()

List Tables

 **Deprecated.** Direct SQL access will be removed. Use the public data lake at https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead; see https://deadlock-api.com/data-dumps.  Lists all tables of the public data lake.  ### Rate Limits: | Type | Limit | | - -- - | - -- -- | | IP | 10req/min | | Key | - | | Global | 60req/min | 


### Parameters
This endpoint does not need any parameter.
### Return type

**List<string>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, text/plain


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="sql"></a>
# **Sql**
> string Sql (string query, string format = null)

Query

 **Deprecated.** Direct SQL access will be removed. Use the public data lake at https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead; see https://deadlock-api.com/data-dumps.  Executes a read-only `DuckDB` SQL query on the public data lake (hourly Vortex snapshots of the database), the same one the MCP server at `/v1/mcp` queries. Unqualified table names resolve to its views; filter `match_player` on `match_id` or `start_time` to skip data. At most 100,000 rows are returned (`X-Truncated: true` when cut off), and queries time out after 45 seconds.  A client with 5 timed-out queries within an hour, here and on the MCP server together, gets a `403` with `Retry-After` on its queries for the next hour.  ### Rate Limits: | Type | Limit | | - -- - | - -- -- | | IP | 2req/min, 20req/h | | Key | 10req/min | | Global | 30req/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **query** | **string** | The SQL query to execute. It must follow the &#x60;DuckDB&#x60; SQL syntax. |  |
| **format** | **string** | The response format. Valid values: &#x60;json&#x60; (a JSON array), &#x60;ndjson&#x60; (newline-delimited JSON objects). | [optional] [default to json] |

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
| **403** | Too many of the client&#39;s queries timed out |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="tableschema"></a>
# **TableSchema**
> List&lt;TableSchemaRow&gt; TableSchema (string table)

Table Schema

 **Deprecated.** Direct SQL access will be removed. Use the public data lake at https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead; see https://deadlock-api.com/data-dumps.  Returns the columns of a data lake table with their `DuckDB` types; column comments carry the original `ClickHouse` type.  ### Rate Limits: | Type | Limit | | - -- - | - -- -- | | IP | 10req/min | | Key | - | | Global | 60req/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **table** | **string** | The name of the table to fetch the schema for. |  |

### Return type

[**List&lt;TableSchemaRow&gt;**](TableSchemaRow.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, text/plain


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

