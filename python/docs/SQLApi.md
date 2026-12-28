# deadlock_api_client.SQLApi

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**list_tables**](SQLApi.md#list_tables) | **GET** /v1/sql/tables | List Tables
[**sql**](SQLApi.md#sql) | **GET** /v1/sql | Query
[**table_schema**](SQLApi.md#table_schema) | **GET** /v1/sql/tables/{table}/schema | Table Schema


# **list_tables**
> List[str] list_tables()

List Tables


**Deprecated.** Direct SQL access will be removed. Use the public data lake at
https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead;
see https://deadlock-api.com/data-dumps.

Lists all tables of the public data lake.

### Rate Limits:
| Type | Limit |
| ---- | ----- |
| IP | 10req/min |
| Key | - |
| Global | 60req/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://api.deadlock-api.com
# See configuration.py for a list of all supported configuration parameters.
configuration = deadlock_api_client.Configuration(
    host = "https://api.deadlock-api.com"
)


# Enter a context with an instance of the API client
with deadlock_api_client.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = deadlock_api_client.SQLApi(api_client)

    try:
        # List Tables
        api_response = api_instance.list_tables()
        print("The response of SQLApi->list_tables:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling SQLApi->list_tables: %s\n" % e)
```



### Parameters

This endpoint does not need any parameter.

### Return type

**List[str]**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, text/plain

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **sql**
> str sql(query, format=format)

Query


**Deprecated.** Direct SQL access will be removed. Use the public data lake at
https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead;
see https://deadlock-api.com/data-dumps.

Executes a read-only `DuckDB` SQL query on the public data lake (hourly Vortex snapshots of
the database), the same one the MCP server at `/v1/mcp` queries. Unqualified table names resolve
to its views; filter `match_player` on `match_id` or `start_time` to skip data. At most 100,000
rows are returned (`X-Truncated: true` when cut off), and queries time out after 45 seconds.

A client with 5 timed-out queries within an hour, here and on the MCP server together, gets a `403`
with `Retry-After` on its queries for the next hour.

### Rate Limits:
| Type | Limit |
| ---- | ----- |
| IP | 2req/min, 20req/h |
| Key | 10req/min |
| Global | 30req/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://api.deadlock-api.com
# See configuration.py for a list of all supported configuration parameters.
configuration = deadlock_api_client.Configuration(
    host = "https://api.deadlock-api.com"
)


# Enter a context with an instance of the API client
with deadlock_api_client.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = deadlock_api_client.SQLApi(api_client)
    query = 'query_example' # str | The SQL query to execute. It must follow the `DuckDB` SQL syntax.
    format = 'json' # str | The response format. Valid values: `json` (a JSON array), `ndjson` (newline-delimited JSON objects). (optional) (default to 'json')

    try:
        # Query
        api_response = api_instance.sql(query, format=format)
        print("The response of SQLApi->sql:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling SQLApi->sql: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **query** | **str**| The SQL query to execute. It must follow the &#x60;DuckDB&#x60; SQL syntax. | 
 **format** | **str**| The response format. Valid values: &#x60;json&#x60; (a JSON array), &#x60;ndjson&#x60; (newline-delimited JSON objects). | [optional] [default to &#39;json&#39;]

### Return type

**str**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/plain

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**403** | Too many of the client&#39;s queries timed out |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **table_schema**
> List[TableSchemaRow] table_schema(table)

Table Schema


**Deprecated.** Direct SQL access will be removed. Use the public data lake at
https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead;
see https://deadlock-api.com/data-dumps.

Returns the columns of a data lake table with their `DuckDB` types; column comments carry the
original `ClickHouse` type.

### Rate Limits:
| Type | Limit |
| ---- | ----- |
| IP | 10req/min |
| Key | - |
| Global | 60req/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.table_schema_row import TableSchemaRow
from deadlock_api_client.rest import ApiException
from pprint import pprint

# Defining the host is optional and defaults to https://api.deadlock-api.com
# See configuration.py for a list of all supported configuration parameters.
configuration = deadlock_api_client.Configuration(
    host = "https://api.deadlock-api.com"
)


# Enter a context with an instance of the API client
with deadlock_api_client.ApiClient(configuration) as api_client:
    # Create an instance of the API class
    api_instance = deadlock_api_client.SQLApi(api_client)
    table = 'table_example' # str | The name of the table to fetch the schema for.

    try:
        # Table Schema
        api_response = api_instance.table_schema(table)
        print("The response of SQLApi->table_schema:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling SQLApi->table_schema: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **table** | **str**| The name of the table to fetch the schema for. | 

### Return type

[**List[TableSchemaRow]**](TableSchemaRow.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, text/plain

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**500** | Internal Server Error |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

