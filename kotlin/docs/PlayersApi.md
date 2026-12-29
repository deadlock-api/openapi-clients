# PlayersApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
| ------------- | ------------- | ------------- |
| [**enemyStats**](PlayersApi.md#enemyStats) | **GET** /v1/players/{account_id}/enemy-stats | Enemy Stats |
| [**matchHistory**](PlayersApi.md#matchHistory) | **GET** /v1/players/{account_id}/match-history | Match History |
| [**mateStats**](PlayersApi.md#mateStats) | **GET** /v1/players/{account_id}/mate-stats | Mate Stats |
| [**playerHeroStats**](PlayersApi.md#playerHeroStats) | **GET** /v1/players/hero-stats | Hero Stats |
| [**rank**](PlayersApi.md#rank) | **GET** /v1/players/{account_id}/rank | Rank |
| [**rankAvgImage**](PlayersApi.md#rankAvgImage) | **GET** /v1/players/rank/image | Rank Avg Image |
| [**rankBatch**](PlayersApi.md#rankBatch) | **GET** /v1/players/rank | Batch Rank |
| [**rankDistribution**](PlayersApi.md#rankDistribution) | **GET** /v1/players/rank/distribution | Rank Distribution |
| [**rankImage**](PlayersApi.md#rankImage) | **GET** /v1/players/{account_id}/rank/image | Rank Image |
| [**region**](PlayersApi.md#region) | **GET** /v1/players/{account_id}/region | Region |
| [**regionBatch**](PlayersApi.md#regionBatch) | **GET** /v1/players/region | Batch Region |


<a id="enemyStats"></a>
# **enemyStats**
> kotlin.collections.List&lt;EnemyStats&gt; enemyStats(accountId, gameMode, matchMode, minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, minMatchId, maxMatchId, minMatchesPlayed, maxMatchesPlayed)

Enemy Stats

 This endpoint returns the enemy stats.  ### Rate Limits: &gt; The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
val gameMode : kotlin.String = gameMode_example // kotlin.String | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`.
val matchMode : kotlin.String = matchMode_example // kotlin.String | Comma-separated match modes. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`, `new_player_placement` (alias `calibration`). **Default:** `ranked,unranked`.
val minUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val maxUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val minDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val maxDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val minMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
val maxMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
val minMatchesPlayed : kotlin.Long = 789 // kotlin.Long | Filter based on the number of matches played.
val maxMatchesPlayed : kotlin.Long = 789 // kotlin.Long | Filter based on the number of matches played.
try {
    val result : kotlin.collections.List<EnemyStats> = apiInstance.enemyStats(accountId, gameMode, matchMode, minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, minMatchId, maxMatchId, minMatchesPlayed, maxMatchesPlayed)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#enemyStats")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#enemyStats")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |
| **gameMode** | **kotlin.String**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &quot;normal&quot;] |
| **matchMode** | **kotlin.String**| Comma-separated match modes. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;, &#x60;new_player_placement&#x60; (alias &#x60;calibration&#x60;). **Default:** &#x60;ranked,unranked&#x60;. | [optional] |
| **minUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **maxUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **minDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **maxDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **minMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |
| **maxMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |
| **minMatchesPlayed** | **kotlin.Long**| Filter based on the number of matches played. | [optional] |
| **maxMatchesPlayed** | **kotlin.Long**| Filter based on the number of matches played. | [optional] |

### Return type

[**kotlin.collections.List&lt;EnemyStats&gt;**](EnemyStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="matchHistory"></a>
# **matchHistory**
> kotlin.collections.List&lt;PlayerMatchHistoryEntry&gt; matchHistory(accountId, forceRefetch)

Match History

 This endpoint returns the player match history for the given &#x60;account_id&#x60;.  If the account is friends with one of our bots, the match history is a combination of the data from **Steam** and **ClickHouse**, so you always get the most up-to-date data and full history. If the account is not friends with a bot, only the stored match history from **ClickHouse** is returned.  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Messages: - CMsgClientToGcGetMatchHistory - CMsgClientToGcGetMatchHistoryResponse  ### Rate Limits: &gt; The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | Steam for bot friends: 10req/h&lt;br&gt;Steam with &#x60;force_refetch&#x3D;true&#x60;: 1req/h&lt;br&gt;ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Steam for bot friends: 300req/h&lt;br&gt;Steam with &#x60;force_refetch&#x3D;true&#x60;: 5req/h&lt;br&gt;ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Steam for bot friends: 1500req/h&lt;br&gt;Steam with &#x60;force_refetch&#x3D;true&#x60;: 10req/h&lt;br&gt;ClickHouse reads: - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
val forceRefetch : kotlin.Boolean = true // kotlin.Boolean | Refetch the match history from Steam, even if it is already cached in `ClickHouse`. Only use this if you are sure that the data in `ClickHouse` is outdated. Enabling this flag results in a strict rate limit.
try {
    val result : kotlin.collections.List<PlayerMatchHistoryEntry> = apiInstance.matchHistory(accountId, forceRefetch)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#matchHistory")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#matchHistory")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |
| **forceRefetch** | **kotlin.Boolean**| Refetch the match history from Steam, even if it is already cached in &#x60;ClickHouse&#x60;. Only use this if you are sure that the data in &#x60;ClickHouse&#x60; is outdated. Enabling this flag results in a strict rate limit. | [optional] |

### Return type

[**kotlin.collections.List&lt;PlayerMatchHistoryEntry&gt;**](PlayerMatchHistoryEntry.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="mateStats"></a>
# **mateStats**
> kotlin.collections.List&lt;MateStats&gt; mateStats(accountId, gameMode, matchMode, minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, minMatchId, maxMatchId, minMatchesPlayed, maxMatchesPlayed, sameParty)

Mate Stats

 This endpoint returns the mate stats.  ### Rate Limits: &gt; The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
val gameMode : kotlin.String = gameMode_example // kotlin.String | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`.
val matchMode : kotlin.String = matchMode_example // kotlin.String | Comma-separated match modes. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`, `new_player_placement` (alias `calibration`). **Default:** `ranked,unranked`.
val minUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val maxUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val minDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val maxDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val minMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
val maxMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
val minMatchesPlayed : kotlin.Long = 789 // kotlin.Long | Filter based on the number of matches played.
val maxMatchesPlayed : kotlin.Long = 789 // kotlin.Long | Filter based on the number of matches played.
val sameParty : kotlin.Boolean = true // kotlin.Boolean | Filter based on whether the mates were on the same party. Two players are considered to be in the same party if they were on the same team and are Steam friends as of the match start time (per the `steam_profiles` friends list).
try {
    val result : kotlin.collections.List<MateStats> = apiInstance.mateStats(accountId, gameMode, matchMode, minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, minMatchId, maxMatchId, minMatchesPlayed, maxMatchesPlayed, sameParty)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#mateStats")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#mateStats")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |
| **gameMode** | **kotlin.String**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &quot;normal&quot;] |
| **matchMode** | **kotlin.String**| Comma-separated match modes. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;, &#x60;new_player_placement&#x60; (alias &#x60;calibration&#x60;). **Default:** &#x60;ranked,unranked&#x60;. | [optional] |
| **minUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **maxUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **minDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **maxDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **minMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |
| **maxMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |
| **minMatchesPlayed** | **kotlin.Long**| Filter based on the number of matches played. | [optional] |
| **maxMatchesPlayed** | **kotlin.Long**| Filter based on the number of matches played. | [optional] |
| **sameParty** | **kotlin.Boolean**| Filter based on whether the mates were on the same party. Two players are considered to be in the same party if they were on the same team and are Steam friends as of the match start time (per the &#x60;steam_profiles&#x60; friends list). | [optional] [default to false] |

### Return type

[**kotlin.collections.List&lt;MateStats&gt;**](MateStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="playerHeroStats"></a>
# **playerHeroStats**
> kotlin.collections.List&lt;HeroStats&gt; playerHeroStats(accountIds, gameMode, matchMode, heroIds, minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, minNetworth, maxNetworth, minAverageBadge, maxAverageBadge, minMatchId, maxMatchId)

Hero Stats

 This endpoint returns statistics for each hero played by a given player account.  ### Rate Limits: &gt; The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountIds : kotlin.collections.List<kotlin.Long> =  // kotlin.collections.List<kotlin.Long> | Comma separated list of account ids, in `SteamID3` or `SteamID64` format.
val gameMode : kotlin.String = gameMode_example // kotlin.String | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`.
val matchMode : kotlin.String = matchMode_example // kotlin.String | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`.
val heroIds : kotlin.String = heroIds_example // kotlin.String | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes>
val minUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val maxUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val minDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val maxDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val minNetworth : kotlin.Long = 789 // kotlin.Long | Filter players based on their final net worth.
val maxNetworth : kotlin.Long = 789 // kotlin.Long | Filter players based on their final net worth.
val minAverageBadge : kotlin.Int = 56 // kotlin.Int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks>
val maxAverageBadge : kotlin.Int = 56 // kotlin.Int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks>
val minMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
val maxMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
try {
    val result : kotlin.collections.List<HeroStats> = apiInstance.playerHeroStats(accountIds, gameMode, matchMode, heroIds, minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, minNetworth, maxNetworth, minAverageBadge, maxAverageBadge, minMatchId, maxMatchId)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#playerHeroStats")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#playerHeroStats")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountIds** | [**kotlin.collections.List&lt;kotlin.Long&gt;**](kotlin.Long.md)| Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. | |
| **gameMode** | **kotlin.String**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &quot;normal&quot;] |
| **matchMode** | **kotlin.String**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] |
| **heroIds** | **kotlin.String**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] |
| **minUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **maxUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **minDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **maxDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **minNetworth** | **kotlin.Long**| Filter players based on their final net worth. | [optional] |
| **maxNetworth** | **kotlin.Long**| Filter players based on their final net worth. | [optional] |
| **minAverageBadge** | **kotlin.Int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] |
| **maxAverageBadge** | **kotlin.Int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] |
| **minMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |
| **maxMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |

### Return type

[**kotlin.collections.List&lt;HeroStats&gt;**](HeroStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="rank"></a>
# **rank**
> RankResponse rank(accountId)

Rank

 Returns the player&#39;s rank at the end of their latest ranked match, i.e. the rank they entered that match with plus the progress the match awarded. Subranks span the points of the match&#39;s ranked interval (&#x60;sub_rank_xp&#x60; in &#x60;/v1/assets/ranked-seasons&#x60;: 1000 each in Beta Season 2, the last of a tier 1500), so a single match can move the badge. Eternus subranks are instead percentile cuts Valve recomputes daily, so within Eternus the badge is the one the player entered the match with.  Only ranked matches carry a rank, and it stays unset while the player is in placement games. When none of the player&#39;s recent ranked matches reports a rank, &#x60;badge&#x60;, &#x60;rank&#x60; and &#x60;subrank&#x60; are all &#x60;0&#x60;, which is the &#x60;Obscurus&#x60; (unranked) tier, and &#x60;last_match&#x60; is &#x60;null&#x60;.  &#x60;last_match&#x60; carries the rank metadata Valve reported on that match, e.g. rank progress, remaining placement games and demotion protection.  ### Rate Limits: &gt; Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | ---- | ----- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
try {
    val result : RankResponse = apiInstance.rank(accountId)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#rank")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#rank")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |

### Return type

[**RankResponse**](RankResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="rankAvgImage"></a>
# **rankAvgImage**
> kotlin.collections.List&lt;kotlin.Int&gt; rankAvgImage(accountIds, format)

Rank Avg Image

Returns the average rank badge image (binary) for a comma-separated list of account IDs. Accounts without a rank are left out of the average; if none of them has one, the &#x60;Obscurus&#x60; image is returned. Use &#x60;?format&#x3D;webp&#x60; for WebP.  ### Rate Limits: &gt; Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | ---- | ----- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountIds : kotlin.collections.List<kotlin.Long> =  // kotlin.collections.List<kotlin.Long> | Comma-separated list of account IDs (max 12).
val format : kotlin.String = format_example // kotlin.String | Image format. Defaults to `png`. Supported: `png`, `webp`.
try {
    val result : kotlin.collections.List<kotlin.Int> = apiInstance.rankAvgImage(accountIds, format)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#rankAvgImage")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#rankAvgImage")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountIds** | [**kotlin.collections.List&lt;kotlin.Long&gt;**](kotlin.Long.md)| Comma-separated list of account IDs (max 12). | |
| **format** | **kotlin.String**| Image format. Defaults to &#x60;png&#x60;. Supported: &#x60;png&#x60;, &#x60;webp&#x60;. | [optional] [enum: png, webp] |

### Return type

**kotlin.collections.List&lt;kotlin.Int&gt;**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined

<a id="rankBatch"></a>
# **rankBatch**
> kotlin.collections.List&lt;AccountRank&gt; rankBatch(accountIds)

Batch Rank

 Returns the rank of each player at the end of their latest ranked match, the batch form of &#x60;/v1/players/{account_id}/rank&#x60;. See that endpoint for how the badge is derived.  Every requested account is returned once, in no particular order. Players none of whose recent ranked matches reports a rank get &#x60;badge&#x60;, &#x60;rank&#x60; and &#x60;subrank&#x60; of &#x60;0&#x60; and a &#x60;null&#x60; &#x60;last_match&#x60;. Protected accounts are left out.  ### Rate Limits: &gt; Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | ---- | ----- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountIds : kotlin.collections.List<kotlin.Long> =  // kotlin.collections.List<kotlin.Long> | Comma separated list of account ids, in `SteamID3` or `SteamID64` format.
try {
    val result : kotlin.collections.List<AccountRank> = apiInstance.rankBatch(accountIds)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#rankBatch")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#rankBatch")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountIds** | [**kotlin.collections.List&lt;kotlin.Long&gt;**](kotlin.Long.md)| Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. | |

### Return type

[**kotlin.collections.List&lt;AccountRank&gt;**](AccountRank.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="rankDistribution"></a>
# **rankDistribution**
> kotlin.collections.List&lt;RankDistributionEntry&gt; rankDistribution(minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, isHighSkillRangeParties, isLowPriPool, isNewPlayerPool, minMatchId, maxMatchId)

Rank Distribution

 Counts players by the rank Valve reported at the end of their latest ranked match within the filtered range, i.e. the rank &#x60;/v1/players/{account_id}/rank&#x60; would return for them. Only ranked matches carry a rank, so the filters only ever select ranked matches, and players still in placement games are not counted.  &#x60;/v1/analytics/badge-distribution&#x60; reports the same player counts as &#x60;unique_players&#x60; next to the match counts by average badge; use this endpoint when you only need the players.  ### Rate Limits: &gt; The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, &#x60;GET /v1/matches/metadata&#x60; and &#x60;POST /v1/graphql&#x60;. Requests are charged for the compressed megabytes ClickHouse reads (see the &#x60;X-CH-Read-Compressed-Bytes&#x60; response header). Each megabyte counts as one unit by default, 2.7 units on &#x60;GET /v1/matches/metadata&#x60; and 1.5 units on &#x60;POST /v1/graphql&#x60;. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with &#x60;Retry-After: 1&#x60;.  | Type | Limit | | ---- | ----- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val minUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago.
val maxUnixTimestamp : kotlin.Long = 789 // kotlin.Long | Filter matches based on their start time (Unix timestamp).
val minDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val maxDurationS : kotlin.Int = 56 // kotlin.Int | Filter matches based on their duration in seconds (up to 7000s).
val isHighSkillRangeParties : kotlin.Boolean = true // kotlin.Boolean | Filter matches based on whether they are in the high skill range.
val isLowPriPool : kotlin.Boolean = true // kotlin.Boolean | Filter matches based on whether they are in the low priority pool.
val isNewPlayerPool : kotlin.Boolean = true // kotlin.Boolean | Filter matches based on whether they are in the new player pool.
val minMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
val maxMatchId : kotlin.Long = 789 // kotlin.Long | Filter matches based on their ID.
try {
    val result : kotlin.collections.List<RankDistributionEntry> = apiInstance.rankDistribution(minUnixTimestamp, maxUnixTimestamp, minDurationS, maxDurationS, isHighSkillRangeParties, isLowPriPool, isNewPlayerPool, minMatchId, maxMatchId)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#rankDistribution")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#rankDistribution")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **minUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795910400L] |
| **maxUnixTimestamp** | **kotlin.Long**| Filter matches based on their start time (Unix timestamp). | [optional] |
| **minDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **maxDurationS** | **kotlin.Int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] |
| **isHighSkillRangeParties** | **kotlin.Boolean**| Filter matches based on whether they are in the high skill range. | [optional] |
| **isLowPriPool** | **kotlin.Boolean**| Filter matches based on whether they are in the low priority pool. | [optional] |
| **isNewPlayerPool** | **kotlin.Boolean**| Filter matches based on whether they are in the new player pool. | [optional] |
| **minMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |
| **maxMatchId** | **kotlin.Long**| Filter matches based on their ID. | [optional] |

### Return type

[**kotlin.collections.List&lt;RankDistributionEntry&gt;**](RankDistributionEntry.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="rankImage"></a>
# **rankImage**
> kotlin.collections.List&lt;kotlin.Int&gt; rankImage(accountId, format)

Rank Image

Returns the rank badge image directly (binary), not a URL, with the player&#39;s I-VI division numeral drawn on it. Players whose recent ranked matches carry no rank, and players still in placement, get the plain tier badge. Use &#x60;?format&#x3D;webp&#x60; for WebP.  ### Rate Limits: &gt; Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | ---- | ----- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
val format : kotlin.String = format_example // kotlin.String | Image format. Defaults to `png`. Supported: `png`, `webp`.
try {
    val result : kotlin.collections.List<kotlin.Int> = apiInstance.rankImage(accountId, format)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#rankImage")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#rankImage")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |
| **format** | **kotlin.String**| Image format. Defaults to &#x60;png&#x60;. Supported: &#x60;png&#x60;, &#x60;webp&#x60;. | [optional] [enum: png, webp] |

### Return type

**kotlin.collections.List&lt;kotlin.Int&gt;**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: Not defined

<a id="region"></a>
# **region**
> PlayerRegionResponse region(accountId)

Region

 The server region a player plays in, from the game servers of their matches.  Each match&#39;s server cluster comes from its salts, and the cluster&#39;s region and datacenter from the server names in replays. &#x60;region&#x60; is the region with the most matches in the player&#39;s latest month with a known region; &#x60;history&#x60; lists their matches per month and cluster, newest month first, so region changes show up month by month.  Only matches with known salts count. Clusters not yet seen in a replay have no region. Valve names some partner-hosted servers separately (e.g. &#x60;dpkt-frankfurt&#x60; or &#x60;helsinki&#x60; next to &#x60;eu_west&#x60;).  ### Rate Limits: &gt; Shared by both region endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | ---- | ----- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountId : kotlin.Long = 789 // kotlin.Long | The players `SteamID3`
try {
    val result : PlayerRegionResponse = apiInstance.region(accountId)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#region")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#region")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountId** | **kotlin.Long**| The players &#x60;SteamID3&#x60; | |

### Return type

[**PlayerRegionResponse**](PlayerRegionResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

<a id="regionBatch"></a>
# **regionBatch**
> kotlin.collections.List&lt;PlayerRegionResponse&gt; regionBatch(accountIds)

Batch Region

 Returns the server region of each player, the batch form of &#x60;/v1/players/{account_id}/region&#x60;. See that endpoint for how the region is derived.  Every requested account is returned once, in no particular order. Players without any match with a known region get a &#x60;null&#x60; &#x60;region&#x60;. Protected accounts are left out.  ### Rate Limits: &gt; Shared by both region endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | ---- | ----- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 

### Example
```kotlin
// Import classes:
//import deadlock_api_client.infrastructure.*
//import deadlock_api_client.models.*

val apiInstance = PlayersApi()
val accountIds : kotlin.collections.List<kotlin.Long> =  // kotlin.collections.List<kotlin.Long> | Comma separated list of account ids, in `SteamID3` or `SteamID64` format.
try {
    val result : kotlin.collections.List<PlayerRegionResponse> = apiInstance.regionBatch(accountIds)
    println(result)
} catch (e: ClientException) {
    println("4xx response calling PlayersApi#regionBatch")
    e.printStackTrace()
} catch (e: ServerException) {
    println("5xx response calling PlayersApi#regionBatch")
    e.printStackTrace()
}
```

### Parameters
| Name | Type | Description  | Notes |
| ------------- | ------------- | ------------- | ------------- |
| **accountIds** | [**kotlin.collections.List&lt;kotlin.Long&gt;**](kotlin.Long.md)| Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. | |

### Return type

[**kotlin.collections.List&lt;PlayerRegionResponse&gt;**](PlayerRegionResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

