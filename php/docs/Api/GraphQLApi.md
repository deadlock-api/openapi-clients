# OpenAPI\Client\GraphQLApi

GraphQL API for flexible match and player queries.  Visit [/v1/graphql](/v1/graphql) in a browser for the interactive GraphiQL playground.

All URIs are relative to https://api.deadlock-api.com, except if the operation defines another base path.

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**playground()**](GraphQLApi.md#playground) | **GET** /v1/graphql | GraphQL Playground |


## `playground()`

```php
playground()
```

GraphQL Playground

Interactive GraphiQL playground for exploring the GraphQL API.  Open this endpoint in a browser to access the playground. Send GraphQL queries via `POST /v1/graphql` with a JSON body of the form `{ \"query\": \"...\", \"variables\": {...} }`.  ### Rate Limits: > Each `POST /v1/graphql` counts once against the request limits and is charged against the ClickHouse read budget. The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`. A single query above the complexity limit is rejected before it runs.  | Type | Limit | | ---- | ----- | | IP | Requests: 300req/min<br>ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Requests: 500req/10s<br>ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Requests: 5000req/min<br>ClickHouse reads: - |

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\GraphQLApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);

try {
    $apiInstance->playground();
} catch (Exception $e) {
    echo 'Exception when calling GraphQLApi->playground: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

This endpoint does not need any parameter.

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/html`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)
