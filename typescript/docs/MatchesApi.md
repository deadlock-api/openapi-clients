# MatchesApi

All URIs are relative to *https://api.deadlock-api.com*

|Method | HTTP request | Description|
|------------- | ------------- | -------------|
|[**activeMatches**](#activematches) | **GET** /v1/matches/active | Active|
|[**activeMatchesRaw**](#activematchesraw) | **GET** /v1/matches/active/raw | Active as Protobuf|
|[**bulkMetadata**](#bulkmetadata) | **GET** /v1/matches/metadata | Bulk Metadata|
|[**ingestUrls**](#ingesturls) | **POST** /v1/matches/live/urls | Ingest Live Broadcast URLs|
|[**metadata**](#metadata) | **GET** /v1/matches/{match_id}/metadata | Metadata|
|[**metadataRaw**](#metadataraw) | **GET** /v1/matches/{match_id}/metadata/raw | Metadata as Protobuf|
|[**recentlyFetched**](#recentlyfetched) | **GET** /v1/matches/recently-fetched | Recently Fetched|
|[**salts**](#salts) | **GET** /v1/matches/{match_id}/salts | Salts|
|[**url**](#url) | **GET** /v1/matches/{match_id}/live/url | Live Broadcast URL|
|[**urls**](#urls) | **GET** /v1/matches/live/urls | Live Broadcast URLs|

# **activeMatches**
> Array<ActiveMatch> activeMatches()

 Returns active matches that are currently being played.  Fetched from the watch tab in game, which is limited to the **top 200 matches**.  Players who opted out of tracking have an `account_id` of 0.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let accountId: number; //The account ID to filter active matches by (`SteamID3`) (optional) (default to undefined)
let accountIds: Array<number>; //Comma separated list of account ids to include (optional) (default to undefined)

const { status, data } = await apiInstance.activeMatches(
    accountId,
    accountIds
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **accountId** | [**number**] | The account ID to filter active matches by (&#x60;SteamID3&#x60;) | (optional) defaults to undefined|
| **accountIds** | **Array&lt;number&gt;** | Comma separated list of account ids to include | (optional) defaults to undefined|


### Return type

**Array<ActiveMatch>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**500** | Fetching or parsing active matches failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **activeMatchesRaw**
> Array<number> activeMatchesRaw()

 Returns active matches that are currently being played, serialized as protobuf message.  Fetched from the watch tab in game, which is limited to the **top 200 matches**.  Players who opted out of tracking have an `account_id` of 0.  You have to decode the protobuf message.  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Message: - CMsgClientToGcGetActiveMatchesResponse  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

const { status, data } = await apiInstance.activeMatchesRaw();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<number>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/octet-stream


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**500** | Fetching active matches failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **bulkMetadata**
> Array<object> bulkMetadata()

 This endpoints lets you fetch multiple match metadata at once. The response is a JSON array of match metadata.  When player info is included, each player object contains `hero_build_id` and `pregame_hero_id` fields (if available) from demo analysis.  > **Note:** The `hero_build_id` represents the first build the player had selected when the game started. It does not reflect any build changes made during the match.  > **Note:** The `pregame_hero_id` is the hero the player had locked before the pre-game swap window (`null` if unknown). A player swapped heroes when it differs from their `hero_id`.  > **Note:** Players who opted out of tracking have an `account_id` of 0 and no `hero_build_id`. A match can have several of them: tell them apart by `player_slot`.  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | ---- | ----- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let includeInfo: boolean; //Include match info in the response. Its `average_badge_team0` and `average_badge_team1` are deprecated: Valve stopped sending them on 2026-07-30, so they are null for newer matches. Use `average_badge` instead. (optional) (default to true)
let includeMoreInfo: boolean; //Include more match info in the response. (optional) (default to undefined)
let includeObjectives: boolean; //Include objectives in the response. (optional) (default to undefined)
let includeMidBoss: boolean; //Include midboss in the response. (optional) (default to undefined)
let includePlayerInfo: boolean; //Include player info in the response. (optional) (default to undefined)
let includePlayerKda: boolean; //Include only K/D/A fields (`kills`, `deaths`, `assists`) for players. (optional) (default to undefined)
let includePlayerItems: boolean; //Include player items in the response. (optional) (default to undefined)
let includePlayerStats: boolean; //Include player stats in the response. (optional) (default to undefined)
let includePlayerFinalStats: boolean; //Include only the final per-player stats (last sample of every `stats.*` time-series) as a single `final_stats` object. Far cheaper than `include_player_stats`, which returns the whole array per field. (optional) (default to undefined)
let includePlayerDeathDetails: boolean; //Include player death details in the response. (optional) (default to undefined)
let includePlayerDamageMatrix: boolean; //Include each player\'s damage matrix as `damage_matrix`, and the match\'s `slot_hero_ids`. `damage_matrix` is an array of end-of-match totals, one object per (`stat_type`, `source`, `dealer_slot`, `target_slot`): `stat_type` is `damage`, `healing`, `heal_prevented`, `regen`, `crowd_control` (milliseconds) or `mitigated_by_source`; `source` is the ability, item or weapon class name, a category (`Bullet`, `Ability`, `Melee`, `Misc`, `UnknownAbility`, not always the sum of the specific sources) or the crowd control / mitigation kind. `damage` entries also carry `mitigated` (damage the target\'s resistances prevented) and `lethal`. Slot 0 is every non-hero unit (troopers, neutrals, bosses, objectives); the hero of slot `s` is `slot_hero_ids[s]` (JSON arrays count from 0). For `mitigated_by_source` the dealer is the defender and the target the attacker. The per-sample series are only in `/v1/matches/{match_id}/metadata`. Adds ~130 entries per player, which count against the read budget. (optional) (default to undefined)
let gameMode: string; //Comma-separated game modes. Valid values: `normal`, `street_brawl`. Omit or pass empty string for no filter. (optional) (default to undefined)
let matchMode: string; //Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional) (default to undefined)
let matchIds: Array<number>; //Comma separated list of match ids, limited by `limit` (optional) (default to undefined)
let minUnixTimestamp: number; //Filter matches based on their start time (Unix timestamp). (optional) (default to undefined)
let maxUnixTimestamp: number; //Filter matches based on their start time (Unix timestamp). (optional) (default to undefined)
let minDurationS: number; //Filter matches based on their duration in seconds (up to 7000s). (optional) (default to undefined)
let maxDurationS: number; //Filter matches based on their duration in seconds (up to 7000s). (optional) (default to undefined)
let minAverageBadge: number; //Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional) (default to undefined)
let maxAverageBadge: number; //Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional) (default to undefined)
let minMatchId: number; //Filter matches based on their ID. (optional) (default to undefined)
let maxMatchId: number; //Filter matches based on their ID. (optional) (default to undefined)
let isHighSkillRangeParties: boolean; //Filter matches based on whether they are in the high skill range. (optional) (default to undefined)
let isLowPriPool: boolean; //Filter matches based on whether they are in the low priority pool. (optional) (default to undefined)
let isNewPlayerPool: boolean; //Filter matches based on whether they are in the new player pool. (optional) (default to undefined)
let accountIds: Array<number>; //Filter matches by account IDs of players that participated in the match. (optional) (default to undefined)
let onlyFilteredPlayers: boolean; //Only include the players matching `account_ids` in the `players` array instead of all players of the match. Requires `account_ids`. (optional) (default to undefined)
let heroIds: string; //Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional) (default to undefined)
let itemFilterHeroId: number; //Hero ID to scope item filters to. Required when using `include_item_ids` or `exclude_item_ids`. (optional) (default to undefined)
let includeItemIds: string; //Comma separated list of item ids to include. Requires `item_filter_hero_id`. Returns matches where a player on the specified hero has ALL of these items. (optional) (default to undefined)
let excludeItemIds: string; //Comma separated list of item ids to exclude. Requires `item_filter_hero_id`. Returns matches where a player on the specified hero has NONE of these items. (optional) (default to undefined)
let extraMatchColumns: string; //Comma separated list of extra match-level columns to include in the response. Each column is aggregated with `any(...)`. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: `objectives_mask_team0,team_score`. (optional) (default to undefined)
let extraPlayerColumns: string; //Comma separated list of extra player-level columns to include in the response. Each column is added inside the player tuple. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: `stats.player_damage,stats.player_healing`. Implicitly enables player fields. (optional) (default to undefined)
let orderBy: 'match_id' | 'start_time' | 'average_badge'; //The field to order the results by. (optional) (default to undefined)
let orderDirection: 'desc' | 'asc'; //The direction to order the results by. (optional) (default to undefined)
let limit: number; //The maximum number of matches to return. (optional) (default to 1000)
let format: 'json' | 'ndjson'; //The response format. Valid values: `json` (a JSON array), `ndjson` (newline-delimited JSON objects). (optional) (default to 'json')

const { status, data } = await apiInstance.bulkMetadata(
    includeInfo,
    includeMoreInfo,
    includeObjectives,
    includeMidBoss,
    includePlayerInfo,
    includePlayerKda,
    includePlayerItems,
    includePlayerStats,
    includePlayerFinalStats,
    includePlayerDeathDetails,
    includePlayerDamageMatrix,
    gameMode,
    matchMode,
    matchIds,
    minUnixTimestamp,
    maxUnixTimestamp,
    minDurationS,
    maxDurationS,
    minAverageBadge,
    maxAverageBadge,
    minMatchId,
    maxMatchId,
    isHighSkillRangeParties,
    isLowPriPool,
    isNewPlayerPool,
    accountIds,
    onlyFilteredPlayers,
    heroIds,
    itemFilterHeroId,
    includeItemIds,
    excludeItemIds,
    extraMatchColumns,
    extraPlayerColumns,
    orderBy,
    orderDirection,
    limit,
    format
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **includeInfo** | [**boolean**] | Include match info in the response. Its &#x60;average_badge_team0&#x60; and &#x60;average_badge_team1&#x60; are deprecated: Valve stopped sending them on 2026-07-30, so they are null for newer matches. Use &#x60;average_badge&#x60; instead. | (optional) defaults to true|
| **includeMoreInfo** | [**boolean**] | Include more match info in the response. | (optional) defaults to undefined|
| **includeObjectives** | [**boolean**] | Include objectives in the response. | (optional) defaults to undefined|
| **includeMidBoss** | [**boolean**] | Include midboss in the response. | (optional) defaults to undefined|
| **includePlayerInfo** | [**boolean**] | Include player info in the response. | (optional) defaults to undefined|
| **includePlayerKda** | [**boolean**] | Include only K/D/A fields (&#x60;kills&#x60;, &#x60;deaths&#x60;, &#x60;assists&#x60;) for players. | (optional) defaults to undefined|
| **includePlayerItems** | [**boolean**] | Include player items in the response. | (optional) defaults to undefined|
| **includePlayerStats** | [**boolean**] | Include player stats in the response. | (optional) defaults to undefined|
| **includePlayerFinalStats** | [**boolean**] | Include only the final per-player stats (last sample of every &#x60;stats.*&#x60; time-series) as a single &#x60;final_stats&#x60; object. Far cheaper than &#x60;include_player_stats&#x60;, which returns the whole array per field. | (optional) defaults to undefined|
| **includePlayerDeathDetails** | [**boolean**] | Include player death details in the response. | (optional) defaults to undefined|
| **includePlayerDamageMatrix** | [**boolean**] | Include each player\&#39;s damage matrix as &#x60;damage_matrix&#x60;, and the match\&#39;s &#x60;slot_hero_ids&#x60;. &#x60;damage_matrix&#x60; is an array of end-of-match totals, one object per (&#x60;stat_type&#x60;, &#x60;source&#x60;, &#x60;dealer_slot&#x60;, &#x60;target_slot&#x60;): &#x60;stat_type&#x60; is &#x60;damage&#x60;, &#x60;healing&#x60;, &#x60;heal_prevented&#x60;, &#x60;regen&#x60;, &#x60;crowd_control&#x60; (milliseconds) or &#x60;mitigated_by_source&#x60;; &#x60;source&#x60; is the ability, item or weapon class name, a category (&#x60;Bullet&#x60;, &#x60;Ability&#x60;, &#x60;Melee&#x60;, &#x60;Misc&#x60;, &#x60;UnknownAbility&#x60;, not always the sum of the specific sources) or the crowd control / mitigation kind. &#x60;damage&#x60; entries also carry &#x60;mitigated&#x60; (damage the target\&#39;s resistances prevented) and &#x60;lethal&#x60;. Slot 0 is every non-hero unit (troopers, neutrals, bosses, objectives); the hero of slot &#x60;s&#x60; is &#x60;slot_hero_ids[s]&#x60; (JSON arrays count from 0). For &#x60;mitigated_by_source&#x60; the dealer is the defender and the target the attacker. The per-sample series are only in &#x60;/v1/matches/{match_id}/metadata&#x60;. Adds ~130 entries per player, which count against the read budget. | (optional) defaults to undefined|
| **gameMode** | [**string**] | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. Omit or pass empty string for no filter. | (optional) defaults to undefined|
| **matchMode** | [**string**] | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | (optional) defaults to undefined|
| **matchIds** | **Array&lt;number&gt;** | Comma separated list of match ids, limited by &#x60;limit&#x60; | (optional) defaults to undefined|
| **minUnixTimestamp** | [**number**] | Filter matches based on their start time (Unix timestamp). | (optional) defaults to undefined|
| **maxUnixTimestamp** | [**number**] | Filter matches based on their start time (Unix timestamp). | (optional) defaults to undefined|
| **minDurationS** | [**number**] | Filter matches based on their duration in seconds (up to 7000s). | (optional) defaults to undefined|
| **maxDurationS** | [**number**] | Filter matches based on their duration in seconds (up to 7000s). | (optional) defaults to undefined|
| **minAverageBadge** | [**number**] | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | (optional) defaults to undefined|
| **maxAverageBadge** | [**number**] | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | (optional) defaults to undefined|
| **minMatchId** | [**number**] | Filter matches based on their ID. | (optional) defaults to undefined|
| **maxMatchId** | [**number**] | Filter matches based on their ID. | (optional) defaults to undefined|
| **isHighSkillRangeParties** | [**boolean**] | Filter matches based on whether they are in the high skill range. | (optional) defaults to undefined|
| **isLowPriPool** | [**boolean**] | Filter matches based on whether they are in the low priority pool. | (optional) defaults to undefined|
| **isNewPlayerPool** | [**boolean**] | Filter matches based on whether they are in the new player pool. | (optional) defaults to undefined|
| **accountIds** | **Array&lt;number&gt;** | Filter matches by account IDs of players that participated in the match. | (optional) defaults to undefined|
| **onlyFilteredPlayers** | [**boolean**] | Only include the players matching &#x60;account_ids&#x60; in the &#x60;players&#x60; array instead of all players of the match. Requires &#x60;account_ids&#x60;. | (optional) defaults to undefined|
| **heroIds** | [**string**] | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | (optional) defaults to undefined|
| **itemFilterHeroId** | [**number**] | Hero ID to scope item filters to. Required when using &#x60;include_item_ids&#x60; or &#x60;exclude_item_ids&#x60;. | (optional) defaults to undefined|
| **includeItemIds** | [**string**] | Comma separated list of item ids to include. Requires &#x60;item_filter_hero_id&#x60;. Returns matches where a player on the specified hero has ALL of these items. | (optional) defaults to undefined|
| **excludeItemIds** | [**string**] | Comma separated list of item ids to exclude. Requires &#x60;item_filter_hero_id&#x60;. Returns matches where a player on the specified hero has NONE of these items. | (optional) defaults to undefined|
| **extraMatchColumns** | [**string**] | Comma separated list of extra match-level columns to include in the response. Each column is aggregated with &#x60;any(...)&#x60;. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: &#x60;objectives_mask_team0,team_score&#x60;. | (optional) defaults to undefined|
| **extraPlayerColumns** | [**string**] | Comma separated list of extra player-level columns to include in the response. Each column is added inside the player tuple. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: &#x60;stats.player_damage,stats.player_healing&#x60;. Implicitly enables player fields. | (optional) defaults to undefined|
| **orderBy** | [**&#39;match_id&#39; | &#39;start_time&#39; | &#39;average_badge&#39;**]**Array<&#39;match_id&#39; &#124; &#39;start_time&#39; &#124; &#39;average_badge&#39;>** | The field to order the results by. | (optional) defaults to undefined|
| **orderDirection** | [**&#39;desc&#39; | &#39;asc&#39;**]**Array<&#39;desc&#39; &#124; &#39;asc&#39;>** | The direction to order the results by. | (optional) defaults to undefined|
| **limit** | [**number**] | The maximum number of matches to return. | (optional) defaults to 1000|
| **format** | [**&#39;json&#39; | &#39;ndjson&#39;**]**Array<&#39;json&#39; &#124; &#39;ndjson&#39;>** | The response format. Valid values: &#x60;json&#x60; (a JSON array), &#x60;ndjson&#x60; (newline-delimited JSON objects). | (optional) defaults to 'json'|


### Return type

**Array<object>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json, application/x-ndjson


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**429** | Rate limit exceeded |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ingestUrls**
> ingestUrls(ingestLiveUrl)

 Submit one or more live broadcast URLs so they show up in the `GET /live/urls` listing.  Each submitted URL is stored for 1 hour; re-submit periodically to keep a match listed while it is still live. Existing entries for the same `match_id` are overwritten.  These URLs can be used in any demofile broadcast parser: - [Demofile-Net](https://github.com/saul/demofile-net) - [Haste](https://github.com/blukai/haste/)  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let ingestLiveUrl: Array<IngestLiveUrl>; //

const { status, data } = await apiInstance.ingestUrls(
    ingestLiveUrl
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **ingestLiveUrl** | **Array<IngestLiveUrl>**|  | |


### Return type

void (empty response body)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: application/json
 - **Accept**: Not defined


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**429** | Rate limit exceeded |  -  |
|**500** | Ingesting live URLs failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **metadata**
> object metadata()

 This endpoint returns the match metadata for the given `match_id` parsed into JSON.  The response adds three top-level fields from demo analysis (empty when not available):  `hero_build_ids` maps `account_id` to the player\'s `hero_build_id`.  > **Note:** The `hero_build_id` represents the first build the player had selected when the game started. It does not reflect any build changes made during the match.  `pregame_hero_ids` maps `account_id` to the hero the player had locked before the pre-game swap window (if available from demo analysis). A player swapped heroes when it differs from their `hero_id`.  `banned_hero_ids` lists the hero IDs that were banned in the match.  Players who opted out of tracking have an `account_id` of 0 and are left out of `hero_build_ids` and `pregame_hero_ids`. A match can have several of them: tell them apart by `player_slot`.  ### Reading the data  - `damage_matrix`: each entry of `damage_dealers[].damage_sources[]` has a `source_details_index` into `source_details`, which gives its `stat_type` and `source_name`. Damage (`stat_type` 0) is recorded twice, once under a group name (`Bullet`, `Ability`, `Melee`, `Misc`, `UnknownAbility`) and once under the specific source (the class name of an ability, weapon or item). Use one of the two, and leave out the other stat types, such as healing and crowd control. Slot 0 is not a player: it stands for every unit that is not a hero, as dealer and as target (troopers, neutrals, guardians, walkers, base guardians, the patron, shrines, the mid boss, heroes\' summons and props). A player\'s damage to slot 0 is about their `creep_damage` + `neutral_damage` + `boss_damage` (the mid boss counts as neutral) plus what they dealt to summons and other units. Counting only entries whose `dealer_player_slot` and `target_player_slot` are both players, the `damage` values of a dealer\'s entries at a sample time add up to that player\'s `players[].stats[].player_damage` at the same `time_stamp_s`, and the values a target receives add up to its `player_damage_taken`. - `damage_matrix` crowd control (`stat_type` 6) is in milliseconds of the effect its `source_name` names (`Citadel_Graph_CrowdControl_Stun`, `_Slow`, `_Root`, `_Tether`, `_Sleep`, `_Silence`). Lethal damage (`stat_type` 4) is the damage a target took before each moment its health reached 0, Rejuvenator revives included. It reaches back further than `players[].death_details[].time_to_kill_s` (the exact window is not documented; about 40 s reproduces it within 5% for most players), so it can exceed the target\'s `max_health` at the time of death. - Each `damage` array in `damage_matrix` is cumulative and right-aligned: its last element belongs to the last time in `damage_matrix.sample_time_s`. With `N` the length of `sample_time_s`, element `j` (counting from 0) of an array of length `len` belongs to `sample_time_s[N - len + j]`. - `match_paths`: each path belongs to the player with the same `player_slot`. A sample\'s world position is `x_min + x_pos / x_resolution × (x_max − x_min)`, and the same for y; 39.37 world units make a meter. At samples where `health` is 0, `x_pos` and `y_pos` are 0. Samples carry no timestamps and are nominally `interval_s` apart, but sample `i` is not always second `i` of the match, because a path can start late, stop early or run at a different pace. Each of the player\'s deaths (`players[].death_details[].game_time_s`) lines up with a drop of `health` from above 0 to 0, usually one sample after it. Some drops have no death and some deaths have no drop, so match deaths to drops by the shift (in samples) that lines up the most of them rather than in order. The drops without a death that were checked are Rejuvenator revives: while a team holds the Rejuvenator it claimed (`mid_boss[].team_claimed`), a player of that team whose health reaches 0 comes back at full health a few seconds later instead of dying. The buff lasts `rejuv_params.rejuvinator_buff_duration` seconds of `/v1/assets/generic-data`. A path stops when its player disconnects. `players[].abandon_match_time_s` is set when the reconnect window of about 300 s runs out, so a leaver\'s path usually ends about 300 s before it, or at it when they left on purpose. A player flagged for standing idle (about 180 s) keeps a path to the end of the match if they come back. - `objectives`: a `destroyed_time_s` of 0 means the objective was not destroyed. The lane number in a `team_objective_id` name (`Tier1Lane3`, `Tier2Lane3`) is the `n` in the keys `team<T>_tier1_<n>` and `team<T>_tier2_<n>` of `objective_positions` in `/v1/assets/map`, where `T` is the objective\'s `team` (0 or 1). - `players[].items`: an ability\'s entries (an `item_id` whose `type` is `ability` in `/v1/assets/items`) record one step each: `upgrade_info >> 16` is 1 when the ability is unlocked, then 3, 7 and 15 for its first, second and third upgrade.  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Messages: - CMsgMatchMetaData - CMsgMatchMetaDataContents  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | From cache: 100req/s<br>From S3: 100req/10s<br>From Steam: 2req/h | | Key | From cache: -<br>From S3: 100req/s<br>From Steam: 20req/h | | Global | From cache: -<br>From S3: 700req/s<br>From Steam: 300req/h | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let matchId: number; //The match ID (default to undefined)
let disableSteam: boolean; //If `true`, skip the Steam fallback when the metadata is not available in S3 and return an error instead. (optional) (default to undefined)

const { status, data } = await apiInstance.metadata(
    matchId,
    disableSteam
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **matchId** | [**number**] | The match ID | defaults to undefined|
| **disableSteam** | [**boolean**] | If &#x60;true&#x60;, skip the Steam fallback when the metadata is not available in S3 and return an error instead. | (optional) defaults to undefined|


### Return type

**object**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Match metadata, see protobuf type: CMsgMatchMetaDataContents |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**404** | Match metadata not found |  -  |
|**429** | Rate limit exceeded |  -  |
|**500** | Fetching or parsing match metadata failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **metadataRaw**
> Array<number> metadataRaw()

 This endpoints returns the raw .meta.bz2 file for the given `match_id`.  Players who opted out of tracking have an `account_id` of 0. A match can have several of them: tell them apart by `player_slot`.  You have to decompress it and decode the protobuf message. Despite the name, newer files are zstd-compressed: tell them apart by their magic bytes (`BZh` for bzip2, `28 b5 2f fd` for zstd).  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Messages: - CMsgMatchMetaData - CMsgMatchMetaDataContents  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | From cache: 100req/s<br>From S3: 100req/10s<br>From Steam: 2req/h | | Key | From cache: -<br>From S3: 100req/s<br>From Steam: 20req/h | | Global | From cache: -<br>From S3: 700req/s<br>From Steam: 300req/h | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let matchId: number; //The match ID (default to undefined)
let disableSteam: boolean; //If `true`, skip the Steam fallback when the metadata is not available in S3 and return an error instead. (optional) (default to undefined)

const { status, data } = await apiInstance.metadataRaw(
    matchId,
    disableSteam
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **matchId** | [**number**] | The match ID | defaults to undefined|
| **disableSteam** | [**boolean**] | If &#x60;true&#x60;, skip the Steam fallback when the metadata is not available in S3 and return an error instead. | (optional) defaults to undefined|


### Return type

**Array<number>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/octet-stream


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**404** | Match metadata not found |  -  |
|**429** | Rate limit exceeded |  -  |
|**500** | Fetching match metadata failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **recentlyFetched**
> Array<ClickhouseMatchInfo> recentlyFetched()

 This endpoint returns the matches (match info with player account ids) that have been fetched within the last 10 minutes.  Players who opted out of tracking have an `account_id` of 0.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

const { status, data } = await apiInstance.recentlyFetched();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<ClickhouseMatchInfo>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | Recently fetched match info |  -  |
|**500** | Failed to fetch recently fetched matches |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **salts**
> MatchSaltsResponse salts()

 This endpoints returns salts that can be used to fetch metadata and demofile for a match.  **Note:** We currently fetch many matches without salts, so for these matches we do not have salts stored.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | From DB: 100req/s<br>From Steam: 2req/h | | Key | From DB: -<br>From Steam: 20req/h | | Global | From DB: -<br>From Steam: 300req/h | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let matchId: number; //The match ID (default to undefined)
let disableSteam: boolean; //If `true`, skip the Steam fallback when the salts are not available in Clickhouse and return an error instead. (optional) (default to undefined)

const { status, data } = await apiInstance.salts(
    matchId,
    disableSteam
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **matchId** | [**number**] | The match ID | defaults to undefined|
| **disableSteam** | [**boolean**] | If &#x60;true&#x60;, skip the Steam fallback when the salts are not available in Clickhouse and return an error instead. | (optional) defaults to undefined|


### Return type

**MatchSaltsResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**429** | Rate limit exceeded |  -  |
|**500** | Fetching match salts failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **url**
> MatchSpectateResponse url()

 This endpoints spectates a match and returns the live URL to be used in any demofile broadcast parser.  Example Parsers: - [Demofile-Net](https://github.com/saul/demofile-net) - [Haste](https://github.com/blukai/haste/)  Only spectating counts against these limits; a match spectated within the last hour is served from cache.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | Without API key: 6req/h<br>With API key: - | | Key | Without API key: -<br>With API key: 10req/10min, 50req/h | | Global | Without API key: 60req/10min, 300req/h<br>With API key: 20req/10min, 100req/h | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

let matchId: number; //The match ID (default to undefined)

const { status, data } = await apiInstance.url(
    matchId
);
```

### Parameters

|Name | Type | Description  | Notes|
|------------- | ------------- | ------------- | -------------|
| **matchId** | [**number**] | The match ID | defaults to undefined|


### Return type

**MatchSpectateResponse**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**400** | Provided parameters are invalid. |  -  |
|**429** | Rate limit exceeded |  -  |
|**500** | Spectating match failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **urls**
> Array<LiveUrl> urls()

 Returns a list of all currently available live broadcast URLs.  These can be used in any demofile broadcast parser: - [Demofile-Net](https://github.com/saul/demofile-net) - [Haste](https://github.com/blukai/haste/)  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Example

```typescript
import {
    MatchesApi,
    Configuration
} from 'deadlock_api_client';

const configuration = new Configuration();
const apiInstance = new MatchesApi(configuration);

const { status, data } = await apiInstance.urls();
```

### Parameters
This endpoint does not have any parameters.


### Return type

**Array<LiveUrl>**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json


### HTTP response details
| Status code | Description | Response headers |
|-------------|-------------|------------------|
|**200** | OK |  -  |
|**500** | Fetching live URLs failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

