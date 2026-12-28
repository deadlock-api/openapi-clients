# OpenAPI\Client\SQLApi

**Deprecated.** Direct SQL access will be removed. Query the public data lake instead: https://data.deadlock-api.com (DuckDB (Vortex)) or the MCP server at &#x60;/v1/mcp&#x60;, see https://deadlock-api.com/data-dumps.

All URIs are relative to https://api.deadlock-api.com, except if the operation defines another base path.

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**listTables()**](SQLApi.md#listTables) | **GET** /v1/sql/tables | List Tables |
| [**sql()**](SQLApi.md#sql) | **GET** /v1/sql | Query |
| [**tableSchema()**](SQLApi.md#tableSchema) | **GET** /v1/sql/tables/{table}/schema | Table Schema |


## `listTables()`

```php
listTables(): string[]
```

List Tables

**Deprecated.** Direct SQL access will be removed. Use the public data lake at https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead; see https://deadlock-api.com/data-dumps.  Lists all tables of the public data lake.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 10req/min | | Key | - | | Global | 60req/min |

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\SQLApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);

try {
    $result = $apiInstance->listTables();
    print_r($result);
} catch (Exception $e) {
    echo 'Exception when calling SQLApi->listTables: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

This endpoint does not need any parameter.

### Return type

**string[]**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `text/plain`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)

## `sql()`

```php
sql($query, $format): string
```

Query

**Deprecated.** Direct SQL access will be removed. Use the public data lake at https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead; see https://deadlock-api.com/data-dumps.  Executes a read-only `DuckDB` SQL query on the public data lake (hourly Vortex snapshots of the database), the same one the MCP server at `/v1/mcp` queries. Unqualified table names resolve to its views; filter `match_player` on `match_id` or `start_time` to skip data. At most 100,000 rows are returned (`X-Truncated: true` when cut off), and queries time out after 45 seconds.  A client with 5 timed-out queries within an hour, here and on the MCP server together, gets a `403` with `Retry-After` on its queries for the next hour.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 2req/min, 20req/h | | Key | 10req/min | | Global | 30req/min |

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\SQLApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);
$query = 'query_example'; // string | The SQL query to execute. It must follow the `DuckDB` SQL syntax.
$format = 'json'; // string | The response format. Valid values: `json` (a JSON array), `ndjson` (newline-delimited JSON objects).

try {
    $result = $apiInstance->sql($query, $format);
    print_r($result);
} catch (Exception $e) {
    echo 'Exception when calling SQLApi->sql: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **query** | **string**| The SQL query to execute. It must follow the &#x60;DuckDB&#x60; SQL syntax. | |
| **format** | **string**| The response format. Valid values: &#x60;json&#x60; (a JSON array), &#x60;ndjson&#x60; (newline-delimited JSON objects). | [optional] [default to &#39;json&#39;] |

### Return type

**string**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/plain`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)

## `tableSchema()`

```php
tableSchema($table): \OpenAPI\Client\Model\TableSchemaRow[]
```

Table Schema

**Deprecated.** Direct SQL access will be removed. Use the public data lake at https://data.deadlock-api.com (DuckDB (Vortex), or the MCP server at `/v1/mcp`) instead; see https://deadlock-api.com/data-dumps.  Returns the columns of a data lake table with their `DuckDB` types; column comments carry the original `ClickHouse` type.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 10req/min | | Key | - | | Global | 60req/min |

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\SQLApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);
$table = 'table_example'; // string | The name of the table to fetch the schema for.

try {
    $result = $apiInstance->tableSchema($table);
    print_r($result);
} catch (Exception $e) {
    echo 'Exception when calling SQLApi->tableSchema: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **table** | **string**| The name of the table to fetch the schema for. | |

### Return type

[**\OpenAPI\Client\Model\TableSchemaRow[]**](../Model/TableSchemaRow.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`, `text/plain`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)
