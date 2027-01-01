# DeadlockApiClient.Api.PlayersApi

All URIs are relative to *https://api.deadlock-api.com*

| Method | HTTP request | Description |
|--------|--------------|-------------|
| [**EnemyStats**](PlayersApi.md#enemystats) | **GET** /v1/players/{account_id}/enemy-stats | Enemy Stats |
| [**MatchHistory**](PlayersApi.md#matchhistory) | **GET** /v1/players/{account_id}/match-history | Match History |
| [**MateStats**](PlayersApi.md#matestats) | **GET** /v1/players/{account_id}/mate-stats | Mate Stats |
| [**PlayerHeroStats**](PlayersApi.md#playerherostats) | **GET** /v1/players/hero-stats | Hero Stats |
| [**Rank**](PlayersApi.md#rank) | **GET** /v1/players/{account_id}/rank | Rank |
| [**RankAvgImage**](PlayersApi.md#rankavgimage) | **GET** /v1/players/rank/image | Rank Avg Image |
| [**RankBatch**](PlayersApi.md#rankbatch) | **GET** /v1/players/rank | Batch Rank |
| [**RankDistribution**](PlayersApi.md#rankdistribution) | **GET** /v1/players/rank/distribution | Rank Distribution |
| [**RankImage**](PlayersApi.md#rankimage) | **GET** /v1/players/{account_id}/rank/image | Rank Image |
| [**Region**](PlayersApi.md#region) | **GET** /v1/players/{account_id}/region | Region |
| [**RegionBatch**](PlayersApi.md#regionbatch) | **GET** /v1/players/region | Batch Region |

<a id="enemystats"></a>
# **EnemyStats**
> List&lt;EnemyStats&gt; EnemyStats (long accountId, string gameMode = null, string matchMode = null, long minUnixTimestamp = null, long maxUnixTimestamp = null, int minDurationS = null, int maxDurationS = null, long minMatchId = null, long maxMatchId = null, long minMatchesPlayed = null, long maxMatchesPlayed = null)

Enemy Stats

 This endpoint returns the enemy stats.  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |
| **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &quot;normal&quot;] |
| **matchMode** | **string** | Comma-separated match modes. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;, &#x60;new_player_placement&#x60; (alias &#x60;calibration&#x60;). **Default:** &#x60;ranked,unranked&#x60;. | [optional]  |
| **minUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **maxUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **minDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **maxDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **minMatchId** | **long** | Filter matches based on their ID. | [optional]  |
| **maxMatchId** | **long** | Filter matches based on their ID. | [optional]  |
| **minMatchesPlayed** | **long** | Filter based on the number of matches played. | [optional]  |
| **maxMatchesPlayed** | **long** | Filter based on the number of matches played. | [optional]  |

### Return type

[**List&lt;EnemyStats&gt;**](EnemyStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Enemy Stats |  -  |
| **400** | Provided parameters are invalid. |  -  |
| **429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
| **500** | Failed to fetch enemy stats |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="matchhistory"></a>
# **MatchHistory**
> List&lt;PlayerMatchHistoryEntry&gt; MatchHistory (long accountId, bool forceRefetch = null)

Match History

 This endpoint returns the player match history for the given `account_id`.  If the account is friends with one of our bots, the match history is a combination of the data from **Steam** and **ClickHouse**, so you always get the most up-to-date data and full history. If the account is not friends with a bot, only the stored match history from **ClickHouse** is returned.  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Messages: - CMsgClientToGcGetMatchHistory - CMsgClientToGcGetMatchHistoryResponse  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | Steam for bot friends: 10req/h<br>Steam with `force_refetch=true`: 1req/h<br>ClickHouse reads: 26000 MB/min, 65000 MB/h | | Key | Steam for bot friends: 300req/h<br>Steam with `force_refetch=true`: 5req/h<br>ClickHouse reads: 104000 MB/min, 520000 MB/h | | Global | Steam for bot friends: 1500req/h<br>Steam with `force_refetch=true`: 10req/h<br>ClickHouse reads: - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |
| **forceRefetch** | **bool** | Refetch the match history from Steam, even if it is already cached in &#x60;ClickHouse&#x60;. Only use this if you are sure that the data in &#x60;ClickHouse&#x60; is outdated. Enabling this flag results in a strict rate limit. | [optional]  |

### Return type

[**List&lt;PlayerMatchHistoryEntry&gt;**](PlayerMatchHistoryEntry.md)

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
| **429** | If the Steam quota is exhausted, returns stored history as a fallback unless &#x60;force_refetch&#x3D;true&#x60;. Forced refresh refusals and ClickHouse budget or concurrency refusals return an error object. |  -  |
| **500** | Fetching player match history failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="matestats"></a>
# **MateStats**
> List&lt;MateStats&gt; MateStats (long accountId, string gameMode = null, string matchMode = null, long minUnixTimestamp = null, long maxUnixTimestamp = null, int minDurationS = null, int maxDurationS = null, long minMatchId = null, long maxMatchId = null, long minMatchesPlayed = null, long maxMatchesPlayed = null, bool sameParty = null)

Mate Stats

 This endpoint returns the mate stats.  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |
| **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &quot;normal&quot;] |
| **matchMode** | **string** | Comma-separated match modes. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;, &#x60;new_player_placement&#x60; (alias &#x60;calibration&#x60;). **Default:** &#x60;ranked,unranked&#x60;. | [optional]  |
| **minUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **maxUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **minDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **maxDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **minMatchId** | **long** | Filter matches based on their ID. | [optional]  |
| **maxMatchId** | **long** | Filter matches based on their ID. | [optional]  |
| **minMatchesPlayed** | **long** | Filter based on the number of matches played. | [optional]  |
| **maxMatchesPlayed** | **long** | Filter based on the number of matches played. | [optional]  |
| **sameParty** | **bool** | Filter based on whether the mates were on the same party. Two players are considered to be in the same party if they were on the same team and are Steam friends as of the match start time (per the &#x60;steam_profiles&#x60; friends list). | [optional] [default to false] |

### Return type

[**List&lt;MateStats&gt;**](MateStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Mate Stats |  -  |
| **400** | Provided parameters are invalid. |  -  |
| **429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
| **500** | Failed to fetch mate stats |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="playerherostats"></a>
# **PlayerHeroStats**
> List&lt;HeroStats&gt; PlayerHeroStats (List<long> accountIds, string gameMode = null, string matchMode = null, string heroIds = null, long minUnixTimestamp = null, long maxUnixTimestamp = null, int minDurationS = null, int maxDurationS = null, long minNetworth = null, long maxNetworth = null, int minAverageBadge = null, int maxAverageBadge = null, long minMatchId = null, long maxMatchId = null)

Hero Stats

 This endpoint returns statistics for each hero played by a given player account.  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountIds** | [**List&lt;long&gt;**](long.md) | Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. |  |
| **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &quot;normal&quot;] |
| **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional]  |
| **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional]  |
| **minUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **maxUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **minDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **maxDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **minNetworth** | **long** | Filter players based on their final net worth. | [optional]  |
| **maxNetworth** | **long** | Filter players based on their final net worth. | [optional]  |
| **minAverageBadge** | **int** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional]  |
| **maxAverageBadge** | **int** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional]  |
| **minMatchId** | **long** | Filter matches based on their ID. | [optional]  |
| **maxMatchId** | **long** | Filter matches based on their ID. | [optional]  |

### Return type

[**List&lt;HeroStats&gt;**](HeroStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Hero Stats |  -  |
| **400** | Provided parameters are invalid. |  -  |
| **429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
| **500** | Failed to fetch hero stats |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="rank"></a>
# **Rank**
> RankResponse Rank (long accountId)

Rank

 Returns the player's rank at the end of their latest ranked match, i.e. the rank they entered that match with plus the progress the match awarded. Subranks span the points of the match's ranked interval (`sub_rank_xp` in `/v1/assets/ranked-seasons`: 1000 each in Beta Season 2, the last of a tier 1500), so a single match can move the badge. Eternus subranks are instead percentile cuts Valve recomputes daily, so within Eternus the badge is the one the player entered the match with.  Only ranked matches carry a rank, and it stays unset while the player is in placement games. When none of the player's recent ranked matches reports a rank, `badge`, `rank` and `subrank` are all `0`, which is the `Obscurus` (unranked) tier, and `last_match` is `null`.  `last_match` carries the rank metadata Valve reported on that match, e.g. rank progress, remaining placement games and demotion protection.  ### Rate Limits: > Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | - -- - | - -- -- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |

### Return type

[**RankResponse**](RankResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid account ID |  -  |
| **403** | User is protected or endpoint unavailable |  -  |
| **500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="rankavgimage"></a>
# **RankAvgImage**
> List&lt;int&gt; RankAvgImage (List<long> accountIds, string format = null)

Rank Avg Image

Returns the average rank badge image (binary) for a comma-separated list of account IDs. Accounts without a rank are left out of the average; if none of them has one, the `Obscurus` image is returned. Use `?format=webp` for WebP.  ### Rate Limits: > Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | - -- - | - -- -- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountIds** | [**List&lt;long&gt;**](long.md) | Comma-separated list of account IDs (max 12). |  |
| **format** | **string** | Image format. Defaults to &#x60;png&#x60;. Supported: &#x60;png&#x60;, &#x60;webp&#x60;. | [optional]  |

### Return type

**List<int>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: image/png, image/webp


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Average rank badge image |  -  |
| **400** | Invalid or missing account IDs |  -  |
| **403** | One of the users is protected |  -  |
| **404** | No image available for the rank |  -  |
| **500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="rankbatch"></a>
# **RankBatch**
> List&lt;AccountRank&gt; RankBatch (List<long> accountIds)

Batch Rank

 Returns the rank of each player at the end of their latest ranked match, the batch form of `/v1/players/{account_id}/rank`. See that endpoint for how the badge is derived.  Every requested account is returned once, in no particular order. Players none of whose recent ranked matches reports a rank get `badge`, `rank` and `subrank` of `0` and a `null` `last_match`. Protected accounts are left out.  ### Rate Limits: > Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | - -- - | - -- -- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountIds** | [**List&lt;long&gt;**](long.md) | Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. |  |

### Return type

[**List&lt;AccountRank&gt;**](AccountRank.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid or missing account IDs |  -  |
| **500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="rankdistribution"></a>
# **RankDistribution**
> List&lt;RankDistributionEntry&gt; RankDistribution (long minUnixTimestamp = null, long maxUnixTimestamp = null, int minDurationS = null, int maxDurationS = null, bool isHighSkillRangeParties = null, bool isLowPriPool = null, bool isNewPlayerPool = null, long minMatchId = null, long maxMatchId = null)

Rank Distribution

 Counts players by the rank Valve reported at the end of their latest ranked match within the filtered range, i.e. the rank `/v1/players/{account_id}/rank` would return for them. Only ranked matches carry a rank, so the filters only ever select ranked matches, and players still in placement games are not counted.  `/v1/analytics/badge-distribution` reports the same player counts as `unique_players` next to the match counts by average badge; use this endpoint when you only need the players.  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | - -- - | - -- -- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **minUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1796169600] |
| **maxUnixTimestamp** | **long** | Filter matches based on their start time (Unix timestamp). | [optional]  |
| **minDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **maxDurationS** | **int** | Filter matches based on their duration in seconds (up to 7000s). | [optional]  |
| **isHighSkillRangeParties** | **bool** | Filter matches based on whether they are in the high skill range. | [optional]  |
| **isLowPriPool** | **bool** | Filter matches based on whether they are in the low priority pool. | [optional]  |
| **isNewPlayerPool** | **bool** | Filter matches based on whether they are in the new player pool. | [optional]  |
| **minMatchId** | **long** | Filter matches based on their ID. | [optional]  |
| **maxMatchId** | **long** | Filter matches based on their ID. | [optional]  |

### Return type

[**List&lt;RankDistributionEntry&gt;**](RankDistributionEntry.md)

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
| **429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
| **500** | Failed to fetch rank distribution |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="rankimage"></a>
# **RankImage**
> List&lt;int&gt; RankImage (long accountId, string format = null)

Rank Image

Returns the rank badge image directly (binary), not a URL, with the player's I-VI division numeral drawn on it. Players whose recent ranked matches carry no rank, and players still in placement, get the plain tier badge. Use `?format=webp` for WebP.  ### Rate Limits: > Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | - -- - | - -- -- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |
| **format** | **string** | Image format. Defaults to &#x60;png&#x60;. Supported: &#x60;png&#x60;, &#x60;webp&#x60;. | [optional]  |

### Return type

**List<int>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: image/png, image/webp


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | Rank badge image |  -  |
| **400** | Invalid account ID |  -  |
| **403** | User is protected or endpoint unavailable |  -  |
| **404** | No image available for the rank |  -  |
| **500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="region"></a>
# **Region**
> PlayerRegionResponse Region (long accountId)

Region

 The server region a player plays in, from the game servers of their matches.  Each match's server cluster comes from its salts, and the cluster's region and datacenter from the server names in replays. `region` is the region with the most matches in the player's latest month with a known region; `history` lists their matches per month and cluster, newest month first, so region changes show up month by month.  Only matches with known salts count. Clusters not yet seen in a replay have no region. Valve names some partner-hosted servers separately (e.g. `dpkt-frankfurt` or `helsinki` next to `eu_west`).  ### Rate Limits: > Shared by both region endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | - -- - | - -- -- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountId** | **long** | The players &#x60;SteamID3&#x60; |  |

### Return type

[**PlayerRegionResponse**](PlayerRegionResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid account ID |  -  |
| **403** | User is protected |  -  |
| **500** | Region lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

<a id="regionbatch"></a>
# **RegionBatch**
> List&lt;PlayerRegionResponse&gt; RegionBatch (List<long> accountIds)

Batch Region

 Returns the server region of each player, the batch form of `/v1/players/{account_id}/region`. See that endpoint for how the region is derived.  Every requested account is returned once, in no particular order. Players without any match with a known region get a `null` `region`. Protected accounts are left out.  ### Rate Limits: > Shared by both region endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.  | Type | Limit | | - -- - | - -- -- | | IP | 10000 accounts/min, 100000 accounts/h | | Key | 50000 accounts/min, 500000 accounts/h | | Global | 60000 accounts/min | 


### Parameters

| Name | Type | Description | Notes |
|------|------|-------------|-------|
| **accountIds** | [**List&lt;long&gt;**](long.md) | Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. |  |

### Return type

[**List&lt;PlayerRegionResponse&gt;**](PlayerRegionResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
| **200** | OK |  -  |
| **400** | Invalid or missing account IDs |  -  |
| **500** | Region lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to Model list]](../../README.md#documentation-for-models) [[Back to README]](../../README.md)

