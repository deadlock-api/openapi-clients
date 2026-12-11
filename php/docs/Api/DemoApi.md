# OpenAPI\Client\DemoApi

Query and inspect match demo files: discover the queryable schema and run SQL extractions over a demo&#39;s entity and event tables.

All URIs are relative to https://api.deadlock-api.com, except if the operation defines another base path.

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**liveQuery()**](DemoApi.md#liveQuery) | **GET** /v1/matches/demo/live/query | Live Demo Query (SSE) |
| [**schema()**](DemoApi.md#schema) | **GET** /v1/matches/demo/schema | Demo Schema |
| [**status()**](DemoApi.md#status) | **GET** /v1/matches/demo/query/{job_id} | Demo Query Status |
| [**submit()**](DemoApi.md#submit) | **POST** /v1/matches/demo/query | Demo Query |


## `liveQuery()`

```php
liveQuery($query, $match_id, $broadcast_url)
```

Live Demo Query (SSE)

Run a SQL query over a match's **live** broadcast and stream result rows over Server-Sent Events as the match plays, instead of waiting for the demo to finish (see the async `/demo/query`).  Provide either `match_id` (the server spectates the lobby to obtain the broadcast URL) or an explicit `broadcast_url` from `/live/urls`.  Projection/filter queries emit rows continuously as they are decoded. A whole-match aggregation (`GROUP BY` / `ORDER BY`) can only produce its final rows once the broadcast ends.  **Joining controllers and pawns:** while a hero is dead, `CCitadelPlayerController.m_hPawn` points at a `CCitadelObserverPawn`, not the hero's `CCitadelPlayerPawn`. Join controllers to hero pawns by hero id or pawn entity index rather than through `m_hPawn`.  A limited number of live queries per client (API key, or IP without one) stream at once, 16 by default. One more ends the client's oldest stream with an `error` event (status 409), so open a new stream only when you no longer need an old one. A `429` means the server as a whole is at its live query limit.  A query whose result rows queue up unread (a client not reading the stream, or a join/aggregation that holds rows until the broadcast ends) is stopped with an `error` event once it buffers too much (128 MiB by default).  ### Rate Limits: > A match spectated within the last hour is served from cache and does not count against the spectate limits.  | Type | Limit | | ---- | ----- | | IP | Every query: 20req/min<br>Spectating a `match_id` without API key: 6req/h<br>Spectating a `match_id` with API key: - | | Key | Every query: -<br>Spectating a `match_id` without API key: -<br>Spectating a `match_id` with API key: 10req/10min, 50req/h | | Global | Every query: 100req/min<br>Spectating a `match_id` without API key: 60req/10min, 300req/h<br>Spectating a `match_id` with API key: 20req/10min, 100req/h |

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\DemoApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);
$query = 'query_example'; // string | SQL query to run over the broadcast's entity/event tables (see `/demo/schema`).
$match_id = 56; // int | Match to spectate and stream. Provide this or `broadcast_url`; `broadcast_url` wins if both are given. Resolving a match spectates its lobby and is rate-limited.
$broadcast_url = 'broadcast_url_example'; // string | Explicit broadcast base URL (from `/live/urls`). Provide this or `match_id`.

try {
    $apiInstance->liveQuery($query, $match_id, $broadcast_url);
} catch (Exception $e) {
    echo 'Exception when calling DemoApi->liveQuery: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **query** | **string**| SQL query to run over the broadcast&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). | |
| **match_id** | **int**| Match to spectate and stream. Provide this or &#x60;broadcast_url&#x60;; &#x60;broadcast_url&#x60; wins if both are given. Resolving a match spectates its lobby and is rate-limited. | [optional] |
| **broadcast_url** | **string**| Explicit broadcast base URL (from &#x60;/live/urls&#x60;). Provide this or &#x60;match_id&#x60;. | [optional] |

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `text/event-stream`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)

## `schema()`

```php
schema($match_id): \OpenAPI\Client\Model\DemoSchemaResponse
```

Demo Schema

Returns the queryable schema of a match's demo file: every entity and event table with its columns and Arrow types.  By default this returns the schema of the most recent match we have a demo for. Optionally pass `match_id` to read the schema for a specific match; if we don't already have its salts, they are fetched from Steam (rate limited, see `/{match_id}/salts`).

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\DemoApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);
$match_id = 56; // int | Match to read the schema for. If omitted, the schema of the most recent match we have a demo for is returned. When set, the demo's salts are fetched (rate limited) if they are not already stored.

try {
    $result = $apiInstance->schema($match_id);
    print_r($result);
} catch (Exception $e) {
    echo 'Exception when calling DemoApi->schema: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **match_id** | **int**| Match to read the schema for. If omitted, the schema of the most recent match we have a demo for is returned. When set, the demo&#39;s salts are fetched (rate limited) if they are not already stored. | [optional] |

### Return type

[**\OpenAPI\Client\Model\DemoSchemaResponse**](../Model/DemoSchemaResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)

## `status()`

```php
status($job_id): \OpenAPI\Client\Model\DemoQueryStatusResponse
```

Demo Query Status

Returns the status of a demo query job. While `queued`/`running` it includes a rough `estimated_wait_seconds`; when `done` it includes `result_urls`, a public link to each query's Parquet artifact (or zstd-compressed `.ndjson.zst` artifact) in submission order, plus `result_url` for a single-query job; when `failed` it includes `error`. A finished job includes `cost_units`, what it was charged against the demo query rate limit.

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\DemoApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);
$job_id = 'job_id_example'; // string | Job id returned by POST /demo/query

try {
    $result = $apiInstance->status($job_id);
    print_r($result);
} catch (Exception $e) {
    echo 'Exception when calling DemoApi->status: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **job_id** | **string**| Job id returned by POST /demo/query | |

### Return type

[**\OpenAPI\Client\Model\DemoQueryStatusResponse**](../Model/DemoQueryStatusResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: `application/json`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)

## `submit()`

```php
submit($demo_query_request): \OpenAPI\Client\Model\DemoQueryJobResponse
```

Demo Query

Submit a SQL query, or several, against a match's demo file. The work (download + decompress + parse + query) takes ~13s on average and up to about a minute, so this is asynchronous: the endpoint returns a `job_id` you poll via `/demo/query/{job_id}`. Once done, the status response carries a public URL to each result artifact (Parquet or NDJSON).  **Several queries over one demo:** send `queries` (up to 16) instead of `query`. The demo is downloaded and parsed once, collecting the columns all of them need, and the queries run one after another over those tables. Each produces its own artifact, listed in `result_urls` in submission order. This is much cheaper than a job per query: the download and parse, most of a job's cost, are paid once. If any query fails, the whole job fails.  Each query is planned against the demo's schema (see `/demo/schema`) before the job is queued, so an unknown table or column is rejected right away with a `400`.  Identical `(match_id, queries, format)` submissions are deduplicated and reuse a cached result.  **Joining controllers and pawns:** while a hero is dead, `CCitadelPlayerController.m_hPawn` points at a `CCitadelObserverPawn`, not the hero's `CCitadelPlayerPawn`. Join controllers to hero pawns by hero id or pawn entity index rather than through `m_hPawn`.  ### Rate Limits: > Jobs are charged for the resources they use, in units: the demo download and the result upload over the server's network link, parse and query CPU time, and the memory the parsed tables hold while the queries run. A typical job costs about 10 units; a query over every tick of many entity tables (pawns, controllers, NPCs, ...) costs up to about 100. Each submission costs 1 unit up front, deduplicated and rejected ones too, and the rest of a job's cost is charged once it finishes (`cost_units` in the status response), which can take you past the limit until it leaves the window. Select only the tables and columns you need, and run several queries over one demo as one job (`queries`), to pay for the download and parse once. At most 8 of your jobs can be queued or running at once.  | Type | Limit | | ---- | ----- | | IP | 2500 units/h | | Key | 5000 units/h | | Global | 10000 units/h |

### Example

```php
<?php
require_once(__DIR__ . '/vendor/autoload.php');



$apiInstance = new OpenAPI\Client\Api\DemoApi(
    // If you want use custom http client, pass your client which implements `GuzzleHttp\ClientInterface`.
    // This is optional, `GuzzleHttp\Client` will be used as default.
    new GuzzleHttp\Client()
);
$demo_query_request = new \OpenAPI\Client\Model\DemoQueryRequest(); // \OpenAPI\Client\Model\DemoQueryRequest

try {
    $result = $apiInstance->submit($demo_query_request);
    print_r($result);
} catch (Exception $e) {
    echo 'Exception when calling DemoApi->submit: ', $e->getMessage(), PHP_EOL;
}
```

### Parameters

| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **demo_query_request** | [**\OpenAPI\Client\Model\DemoQueryRequest**](../Model/DemoQueryRequest.md)|  | |

### Return type

[**\OpenAPI\Client\Model\DemoQueryJobResponse**](../Model/DemoQueryJobResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: `application/json`
- **Accept**: `application/json`

[[Back to top]](#) [[Back to API list]](../../README.md#endpoints)
[[Back to Model list]](../../README.md#models)
[[Back to README]](../../README.md)
