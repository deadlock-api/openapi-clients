# DemoApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**liveQuery**](DemoApi.md#liveQuery) | **GET** /v1/matches/demo/live/query | Live Demo Query (SSE) |
| [**schema**](DemoApi.md#schema) | **GET** /v1/matches/demo/schema | Demo Schema |
| [**status**](DemoApi.md#status) | **GET** /v1/matches/demo/query/{job_id} | Demo Query Status |
| [**submit**](DemoApi.md#submit) | **POST** /v1/matches/demo/query | Demo Query |


<a id="liveQuery"></a>
# **liveQuery**
> liveQuery(query, matchId, broadcastUrl)

Live Demo Query (SSE)

 Run a SQL query over a match&#39;s **live** broadcast and stream result rows over Server-Sent Events as the match plays, instead of waiting for the demo to finish (see the async &#x60;/demo/query&#x60;).  Provide either &#x60;match_id&#x60; (the server spectates the lobby to obtain the broadcast URL) or an explicit &#x60;broadcast_url&#x60; from &#x60;/live/urls&#x60;.  Projection/filter queries emit rows continuously as they are decoded. A whole-match aggregation (&#x60;GROUP BY&#x60; / &#x60;ORDER BY&#x60;) can only produce its final rows once the broadcast ends.  **Joining controllers and pawns:** while a hero is dead, &#x60;CCitadelPlayerController.m_hPawn&#x60; points at a &#x60;CCitadelObserverPawn&#x60;, not the hero&#39;s &#x60;CCitadelPlayerPawn&#x60;. Join controllers to hero pawns by hero id or pawn entity index rather than through &#x60;m_hPawn&#x60;.  A limited number of live queries per client (API key, or IP without one) stream at once, 16 by default. One more ends the client&#39;s oldest stream with an &#x60;error&#x60; event (status 409), so open a new stream only when you no longer need an old one. A &#x60;429&#x60; means the server as a whole is at its live query limit.  A query whose result rows queue up unread (a client not reading the stream, or a join/aggregation that holds rows until the broadcast ends) is stopped with an &#x60;error&#x60; event once it buffers too much (128 MiB by default).  ### Rate Limits: &gt; A match spectated within the last hour is served from cache and does not count against the spectate limits.  | Type | Limit | | ---- | ----- | | IP | Every query: 20req/min&lt;br&gt;Spectating a &#x60;match_id&#x60; without API key: 6req/h&lt;br&gt;Spectating a &#x60;match_id&#x60; with API key: - | | Key | Every query: -&lt;br&gt;Spectating a &#x60;match_id&#x60; without API key: -&lt;br&gt;Spectating a &#x60;match_id&#x60; with API key: 10req/10min, 50req/h | | Global | Every query: 100req/min&lt;br&gt;Spectating a &#x60;match_id&#x60; without API key: 60req/10min, 300req/h&lt;br&gt;Spectating a &#x60;match_id&#x60; with API key: 20req/10min, 100req/h | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = DemoApi()
val query : kotlin.String = query_example // kotlin.String | SQL query to run over the broadcast's entity/event tables (see `/demo/schema`).
val matchId : kotlin.Long = 789 // kotlin.Long | Match to spectate and stream. Provide this or `broadcast_url`; `broadcast_url` wins if both are given. Resolving a match spectates its lobby and is rate-limited.
val broadcastUrl : kotlin.String = broadcastUrl_example // kotlin.String | Explicit broadcast base URL (from `/live/urls`). Provide this or `match_id`.
try {
    apiInstance.liveQuery(query, matchId, broadcastUrl)
} catch (e: ClientException) {
    println("4xx response calling DemoApi#liveQuery")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling DemoApi#liveQuery")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **query** | **kotlin.String**| SQL query to run over the broadcast&#39;s entity/event tables (see &#x60;/demo/schema&#x60;). | |
| **matchId** | **kotlin.Long**| Match to spectate and stream. Provide this or &#x60;broadcast_url&#x60;; &#x60;broadcast_url&#x60; wins if both are given. Resolving a match spectates its lobby and is rate-limited. | [optional] |
| **broadcastUrl** | **kotlin.String**| Explicit broadcast base URL (from &#x60;/live/urls&#x60;). Provide this or &#x60;match_id&#x60;. | [optional] |

### Return type

null (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined

<a id="schema"></a>
# **schema**
> DemoSchemaResponse schema(matchId)

Demo Schema

 Returns the queryable schema of a match&#39;s demo file: every entity and event table with its columns and Arrow types.  By default this returns the schema of the most recent match we have a demo for. Optionally pass &#x60;match_id&#x60; to read the schema for a specific match; if we don&#39;t already have its salts, they are fetched from Steam (rate limited, see &#x60;/{match_id}/salts&#x60;).     

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = DemoApi()
val matchId : kotlin.Long = 789 // kotlin.Long | Match to read the schema for. If omitted, the schema of the most recent match we have a demo for is returned. When set, the demo's salts are fetched (rate limited) if they are not already stored.
try {
    val result : DemoSchemaResponse = apiInstance.schema(matchId)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling DemoApi#schema")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling DemoApi#schema")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **matchId** | **kotlin.Long**| Match to read the schema for. If omitted, the schema of the most recent match we have a demo for is returned. When set, the demo&#39;s salts are fetched (rate limited) if they are not already stored. | [optional] |

### Return type

[**DemoSchemaResponse**](DemoSchemaResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="status"></a>
# **status**
> DemoQueryStatusResponse status(jobId)

Demo Query Status

 Returns the status of a demo query job. While &#x60;queued&#x60;/&#x60;running&#x60; it includes a rough &#x60;estimated_wait_seconds&#x60;; when &#x60;done&#x60; it includes &#x60;result_urls&#x60;, a public link to each query&#39;s Parquet artifact (or zstd-compressed &#x60;.ndjson.zst&#x60; artifact) in submission order, plus &#x60;result_url&#x60; for a single-query job; when &#x60;failed&#x60; it includes &#x60;error&#x60;. A finished job includes &#x60;cost_units&#x60;, what it was charged against the demo query rate limit. 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = DemoApi()
val jobId : kotlin.String = jobId_example // kotlin.String | Job id returned by POST /demo/query
try {
    val result : DemoQueryStatusResponse = apiInstance.status(jobId)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling DemoApi#status")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling DemoApi#status")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **jobId** | **kotlin.String**| Job id returned by POST /demo/query | |

### Return type

[**DemoQueryStatusResponse**](DemoQueryStatusResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="submit"></a>
# **submit**
> DemoQueryJobResponse submit(demoQueryRequest)

Demo Query

 Submit a SQL query, or several, against a match&#39;s demo file. The work (download + decompress + parse + query) takes ~13s on average and up to about a minute, so this is asynchronous: the endpoint returns a &#x60;job_id&#x60; you poll via &#x60;/demo/query/{job_id}&#x60;. Once done, the status response carries a public URL to each result artifact (Parquet or NDJSON).  **Several queries over one demo:** send &#x60;queries&#x60; (up to 16) instead of &#x60;query&#x60;. The demo is downloaded and parsed once, collecting the columns all of them need, and the queries run one after another over those tables. Each produces its own artifact, listed in &#x60;result_urls&#x60; in submission order. This is much cheaper than a job per query: the download and parse, most of a job&#39;s cost, are paid once. If any query fails, the whole job fails.  Each query is planned against the demo&#39;s schema (see &#x60;/demo/schema&#x60;) before the job is queued, so an unknown table or column is rejected right away with a &#x60;400&#x60;.  Identical &#x60;(match_id, queries, format)&#x60; submissions are deduplicated and reuse a cached result.  **Joining controllers and pawns:** while a hero is dead, &#x60;CCitadelPlayerController.m_hPawn&#x60; points at a &#x60;CCitadelObserverPawn&#x60;, not the hero&#39;s &#x60;CCitadelPlayerPawn&#x60;. Join controllers to hero pawns by hero id or pawn entity index rather than through &#x60;m_hPawn&#x60;.  ### Rate Limits: &gt; Jobs are charged for the resources they use, in units: the demo download and the result upload over the server&#39;s network link, parse and query CPU time, and the memory the parsed tables hold while the queries run. A typical job costs about 10 units; a query over every tick of many entity tables (pawns, controllers, NPCs, ...) costs up to about 100. Each submission costs 1 unit up front, deduplicated and rejected ones too, and the rest of a job&#39;s cost is charged once it finishes (&#x60;cost_units&#x60; in the status response), which can take you past the limit until it leaves the window. Select only the tables and columns you need, and run several queries over one demo as one job (&#x60;queries&#x60;), to pay for the download and parse once. At most 8 of your jobs can be queued or running at once.  | Type | Limit | | ---- | ----- | | IP | 2500 units/h | | Key | 5000 units/h | | Global | 10000 units/h | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = DemoApi()
val demoQueryRequest : DemoQueryRequest =  // DemoQueryRequest | 
try {
    val result : DemoQueryJobResponse = apiInstance.submit(demoQueryRequest)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling DemoApi#submit")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling DemoApi#submit")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **demoQueryRequest** | [**DemoQueryRequest**](DemoQueryRequest.md)|  | |

### Return type

[**DemoQueryJobResponse**](DemoQueryJobResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: application/json

