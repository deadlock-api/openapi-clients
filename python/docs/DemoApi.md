# deadlock_api_client.DemoApi

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**call_schema**](DemoApi.md#call_schema) | **GET** /v1/matches/demo/schema | Demo Schema
[**live_query**](DemoApi.md#live_query) | **GET** /v1/matches/demo/live/query | Live Demo Query (SSE)
[**status**](DemoApi.md#status) | **GET** /v1/matches/demo/query/{job_id} | Demo Query Status
[**submit**](DemoApi.md#submit) | **POST** /v1/matches/demo/query | Demo Query


# **call_schema**
> DemoSchemaResponse call_schema(match_id=match_id)

Demo Schema


Returns the queryable schema of a match's demo file: every entity and event table with its
columns and Arrow types.

By default this returns the schema of the most recent match we have a demo for. Optionally
pass `match_id` to read the schema for a specific match; if we don't already have its salts,
they are fetched from Steam (rate limited, see `/{match_id}/salts`).
    

### Example


```python
import deadlock_api_client
from deadlock_api_client.models.demo_schema_response import DemoSchemaResponse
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
    api_instance = deadlock_api_client.DemoApi(api_client)
    match_id = 56 # int | Match to read the schema for. If omitted, the schema of the most recent match we have a demo for is returned. When set, the demo's salts are fetched (rate limited) if they are not already stored. (optional)

    try:
        # Demo Schema
        api_response = api_instance.call_schema(match_id=match_id)
        print("The response of DemoApi->call_schema:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DemoApi->call_schema: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **match_id** | **int**| Match to read the schema for. If omitted, the schema of the most recent match we have a demo for is returned. When set, the demo&#39;s salts are fetched (rate limited) if they are not already stored. | [optional] 

### Return type

[**DemoSchemaResponse**](DemoSchemaResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Provided parameters are invalid. |  -  |
**404** | No demo / salts available for the match |  -  |
**429** | Rate limit exceeded |  -  |
**500** | Reading the demo schema failed |  -  |
**502** | Valve&#39;s replay server failed to serve the demo |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **live_query**
> live_query(query, match_id=match_id, broadcast_url=broadcast_url)

Live Demo Query (SSE)


Run a SQL query over a match's **live** broadcast and stream result rows over Server-Sent Events as
the match plays, instead of waiting for the demo to finish (see the async `/demo/query`).

Provide either `match_id` (the server spectates the lobby to obtain the broadcast URL) or an explicit
`broadcast_url` from `/live/urls`.

Projection/filter queries emit rows continuously as they are decoded. A whole-match aggregation
(`GROUP BY` / `ORDER BY`) can only produce its final rows once the broadcast ends.

**Joining controllers and pawns:** while a hero is dead, `CCitadelPlayerController.m_hPawn` points
at a `CCitadelObserverPawn`, not the hero's `CCitadelPlayerPawn`. Join controllers to hero pawns by
hero id or pawn entity index rather than through `m_hPawn`.

A limited number of live queries per client (API key, or IP without one) stream at once, 16 by
default. One more ends the client's oldest stream with an `error` event (status 409), so open a new
stream only when you no longer need an old one. A `429` means the server as a whole is at its live
query limit.

A query whose result rows queue up unread (a client not reading the stream, or a join/aggregation
that holds rows until the broadcast ends) is stopped with an `error` event once it buffers too much
(128 MiB by default).

### Rate Limits:
> A match spectated within the last hour is served from cache and does not count against the spectate limits.

| Type | Limit |
| ---- | ----- |
| IP | Every query: 20req/min<br>Spectating a `match_id` without API key: 6req/h<br>Spectating a `match_id` with API key: - |
| Key | Every query: -<br>Spectating a `match_id` without API key: -<br>Spectating a `match_id` with API key: 10req/10min, 50req/h |
| Global | Every query: 100req/min<br>Spectating a `match_id` without API key: 60req/10min, 300req/h<br>Spectating a `match_id` with API key: 20req/10min, 100req/h |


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
    api_instance = deadlock_api_client.DemoApi(api_client)
    query = 'query_example' # str | SQL query to run over the broadcast's entity/event tables (see `/demo/schema`).
    match_id = 56 # int | Match to spectate and stream. Provide this or `broadcast_url`; `broadcast_url` wins if both are given. Resolving a match spectates its lobby and is rate-limited. (optional)
    broadcast_url = 'broadcast_url_example' # str | Explicit broadcast base URL (from `/live/urls`). Provide this or `match_id`. (optional)

    try:
        # Live Demo Query (SSE)
        api_instance.live_query(query, match_id=match_id, broadcast_url=broadcast_url)
    except Exception as e:
        print("Exception when calling DemoApi->live_query: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **query** | **str**| SQL query to run over the broadcast&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). | 
 **match_id** | **int**| Match to spectate and stream. Provide this or &#x60;broadcast_url&#x60;; &#x60;broadcast_url&#x60; wins if both are given. Resolving a match spectates its lobby and is rate-limited. | [optional] 
 **broadcast_url** | **str**| Explicit broadcast base URL (from &#x60;/live/urls&#x60;). Provide this or &#x60;match_id&#x60;. | [optional] 

### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: text/event-stream

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | SSE stream of result rows. Each &#x60;message&#x60; event&#39;s &#x60;data&#x60; is one result row as a JSON object; a terminal &#x60;end&#x60; event marks the end of the broadcast, and an &#x60;error&#x60; event carries any mid-stream failure. While the broadcast relay is still spinning up (common right after spectating a fresh match), &#x60;status&#x60; events report retry progress instead of the stream going quiet. |  -  |
**400** | Neither match_id nor broadcast_url given, or the query is invalid. |  -  |
**429** | Rate limit exceeded |  -  |
**500** | Failed to start the live query |  -  |
**502** | The live broadcast could not be fetched |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **status**
> DemoQueryStatusResponse status(job_id)

Demo Query Status


Returns the status of a demo query job. While `queued`/`running` it includes a rough
`estimated_wait_seconds`; when `done` it includes `result_urls`, a public link to each
query's Parquet artifact (or zstd-compressed `.ndjson.zst` artifact) in submission order,
plus `result_url` for a single-query job; when `failed` it includes `error`. A finished job
includes `cost_units`, what it was charged against the demo query rate limit.


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.demo_query_status_response import DemoQueryStatusResponse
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
    api_instance = deadlock_api_client.DemoApi(api_client)
    job_id = 'job_id_example' # str | Job id returned by POST /demo/query

    try:
        # Demo Query Status
        api_response = api_instance.status(job_id)
        print("The response of DemoApi->status:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DemoApi->status: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **job_id** | **str**| Job id returned by POST /demo/query | 

### Return type

[**DemoQueryStatusResponse**](DemoQueryStatusResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**404** | Job not found or expired |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **submit**
> DemoQueryJobResponse submit(demo_query_request)

Demo Query


Submit a SQL query, or several, against a match's demo file. The work (download + decompress + parse +
query) takes ~13s on average and up to about a minute, so this is asynchronous: the endpoint returns a `job_id` you poll via
`/demo/query/{job_id}`. Once done, the status response carries a public URL to each result
artifact (Parquet or NDJSON).

**Several queries over one demo:** send `queries` (up to 16) instead of `query`. The demo is
downloaded and parsed once, collecting the columns all of them need, and the queries run one after
another over those tables. Each produces its own artifact, listed in `result_urls` in submission
order. This is much cheaper than a job per query: the download and parse, most of a job's cost,
are paid once. If any query fails, the whole job fails.

Each query is planned against the demo's schema (see `/demo/schema`) before the job is queued, so
an unknown table or column is rejected right away with a `400`.

Identical `(match_id, queries, format)` submissions are deduplicated and reuse a cached result.

**Joining controllers and pawns:** while a hero is dead, `CCitadelPlayerController.m_hPawn` points
at a `CCitadelObserverPawn`, not the hero's `CCitadelPlayerPawn`. Join controllers to hero pawns by
hero id or pawn entity index rather than through `m_hPawn`.

### Rate Limits:
> Jobs are charged for the resources they use, in units: the demo download and the result upload over the server's network link, parse and query CPU time, and the memory the parsed tables hold while the queries run. A typical job costs about 10 units; a query over every tick of many entity tables (pawns, controllers, NPCs, ...) costs up to about 100. Each submission costs 1 unit up front, deduplicated and rejected ones too, and the rest of a job's cost is charged once it finishes (`cost_units` in the status response), which can take you past the limit until it leaves the window. Select only the tables and columns you need, and run several queries over one demo as one job (`queries`), to pay for the download and parse once. At most 8 of your jobs can be queued or running at once.

| Type | Limit |
| ---- | ----- |
| IP | 2500 units/h |
| Key | 5000 units/h |
| Global | 10000 units/h |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.demo_query_job_response import DemoQueryJobResponse
from deadlock_api_client.models.demo_query_request import DemoQueryRequest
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
    api_instance = deadlock_api_client.DemoApi(api_client)
    demo_query_request = deadlock_api_client.DemoQueryRequest() # DemoQueryRequest | 

    try:
        # Demo Query
        api_response = api_instance.submit(demo_query_request)
        print("The response of DemoApi->submit:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling DemoApi->submit: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **demo_query_request** | [**DemoQueryRequest**](DemoQueryRequest.md)|  | 

### Return type

[**DemoQueryJobResponse**](DemoQueryJobResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Job already exists (deduplicated) |  -  |
**202** | Job queued |  -  |
**400** | Provided parameters are invalid, or the query does not plan against the demo&#39;s schema. |  -  |
**404** | No demo / salts available for the match |  -  |
**429** | Rate limit exceeded, too many of your jobs queued or running, or the queue is full |  -  |
**500** | Failed to queue the job |  -  |
**502** | Valve&#39;s replay server failed to serve the demo |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

