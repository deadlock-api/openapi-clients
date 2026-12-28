# \MatchesApi

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**active_matches**](MatchesApi.md#active_matches) | **GET** /v1/matches/active | Active
[**active_matches_raw**](MatchesApi.md#active_matches_raw) | **GET** /v1/matches/active/raw | Active as Protobuf
[**bulk_metadata**](MatchesApi.md#bulk_metadata) | **GET** /v1/matches/metadata | Bulk Metadata
[**ingest_urls**](MatchesApi.md#ingest_urls) | **POST** /v1/matches/live/urls | Ingest Live Broadcast URLs
[**metadata**](MatchesApi.md#metadata) | **GET** /v1/matches/{match_id}/metadata | Metadata
[**metadata_raw**](MatchesApi.md#metadata_raw) | **GET** /v1/matches/{match_id}/metadata/raw | Metadata as Protobuf
[**recently_fetched**](MatchesApi.md#recently_fetched) | **GET** /v1/matches/recently-fetched | Recently Fetched
[**salts**](MatchesApi.md#salts) | **GET** /v1/matches/{match_id}/salts | Salts
[**url**](MatchesApi.md#url) | **GET** /v1/matches/{match_id}/live/url | Live Broadcast URL
[**urls**](MatchesApi.md#urls) | **GET** /v1/matches/live/urls | Live Broadcast URLs



## active_matches

> Vec<models::ActiveMatch> active_matches(account_id, account_ids)
Active

 Returns active matches that are currently being played.  Fetched from the watch tab in game, which is limited to the **top 200 matches**.  Players who opted out of tracking have an `account_id` of 0.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**account_id** | Option<**u32**> | The account ID to filter active matches by (`SteamID3`) |  |
**account_ids** | Option<[**Vec<u32>**](U32.md)> | Comma separated list of account ids to include |  |

### Return type

[**Vec<models::ActiveMatch>**](ActiveMatch.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## active_matches_raw

> Vec<u32> active_matches_raw()
Active as Protobuf

 Returns active matches that are currently being played, serialized as protobuf message.  Fetched from the watch tab in game, which is limited to the **top 200 matches**.  Players who opted out of tracking have an `account_id` of 0.  You have to decode the protobuf message.  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Message: - CMsgClientToGcGetActiveMatchesResponse  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters

This endpoint does not need any parameter.

### Return type

**Vec<u32>**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/octet-stream

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## bulk_metadata

> Vec<serde_json::Value> bulk_metadata(include_info, include_more_info, include_objectives, include_mid_boss, include_player_info, include_player_kda, include_player_items, include_player_stats, include_player_final_stats, include_player_death_details, include_player_damage_matrix, game_mode, match_mode, match_ids, min_unix_timestamp, max_unix_timestamp, min_duration_s, max_duration_s, min_average_badge, max_average_badge, min_match_id, max_match_id, is_high_skill_range_parties, is_low_pri_pool, is_new_player_pool, account_ids, only_filtered_players, hero_ids, item_filter_hero_id, include_item_ids, exclude_item_ids, extra_match_columns, extra_player_columns, order_by, order_direction, limit, format)
Bulk Metadata

 This endpoints lets you fetch multiple match metadata at once. The response is a JSON array of match metadata.  When player info is included, each player object contains `hero_build_id` and `pregame_hero_id` fields (if available) from demo analysis.  > **Note:** The `hero_build_id` represents the first build the player had selected when the game started. It does not reflect any build changes made during the match.  > **Note:** The `pregame_hero_id` is the hero the player had locked before the pre-game swap window (`null` if unknown). A player swapped heroes when it differs from their `hero_id`.  > **Note:** Players who opted out of tracking have an `account_id` of 0 and no `hero_build_id`. A match can have several of them: tell them apart by `player_slot`.  ### Rate Limits: > The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.  | Type | Limit | | ---- | ----- | | IP | 26000 MB/min, 65000 MB/h | | Key | 104000 MB/min, 520000 MB/h | | Global | - | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**include_info** | Option<**bool**> | Include match info in the response. Its `average_badge_team0` and `average_badge_team1` are deprecated: Valve stopped sending them on 2026-07-30, so they are null for newer matches. Use `average_badge` instead. |  |[default to true]
**include_more_info** | Option<**bool**> | Include more match info in the response. |  |
**include_objectives** | Option<**bool**> | Include objectives in the response. |  |
**include_mid_boss** | Option<**bool**> | Include midboss in the response. |  |
**include_player_info** | Option<**bool**> | Include player info in the response. |  |
**include_player_kda** | Option<**bool**> | Include only K/D/A fields (`kills`, `deaths`, `assists`) for players. |  |
**include_player_items** | Option<**bool**> | Include player items in the response. |  |
**include_player_stats** | Option<**bool**> | Include player stats in the response. |  |
**include_player_final_stats** | Option<**bool**> | Include only the final per-player stats (last sample of every `stats.*` time-series) as a single `final_stats` object. Far cheaper than `include_player_stats`, which returns the whole array per field. |  |
**include_player_death_details** | Option<**bool**> | Include player death details in the response. |  |
**include_player_damage_matrix** | Option<**bool**> | Include each player's damage matrix as `damage_matrix`, and the match's `slot_hero_ids`. `damage_matrix` is an array of end-of-match totals, one object per (`stat_type`, `source`, `dealer_slot`, `target_slot`): `stat_type` is `damage`, `healing`, `heal_prevented`, `regen`, `crowd_control` (milliseconds) or `mitigated_by_source`; `source` is the ability, item or weapon class name, a category (`Bullet`, `Ability`, `Melee`, `Misc`, `UnknownAbility`, not always the sum of the specific sources) or the crowd control / mitigation kind. `damage` entries also carry `mitigated` (damage the target's resistances prevented) and `lethal`. Slot 0 is every non-hero unit (troopers, neutrals, bosses, objectives); the hero of slot `s` is `slot_hero_ids[s]` (JSON arrays count from 0). For `mitigated_by_source` the dealer is the defender and the target the attacker. The per-sample series are only in `/v1/matches/{match_id}/metadata`. Adds ~130 entries per player, which count against the read budget. |  |
**game_mode** | Option<**String**> | Comma-separated game modes. Valid values: `normal`, `street_brawl`. Omit or pass empty string for no filter. |  |
**match_mode** | Option<**String**> | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. |  |
**match_ids** | Option<[**Vec<u64>**](U64.md)> | Comma separated list of match ids, limited by `limit` |  |
**min_unix_timestamp** | Option<**i64**> | Filter matches based on their start time (Unix timestamp). |  |
**max_unix_timestamp** | Option<**i64**> | Filter matches based on their start time (Unix timestamp). |  |
**min_duration_s** | Option<**u32**> | Filter matches based on their duration in seconds (up to 7000s). |  |
**max_duration_s** | Option<**u32**> | Filter matches based on their duration in seconds (up to 7000s). |  |
**min_average_badge** | Option<**u32**> | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> |  |
**max_average_badge** | Option<**u32**> | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> |  |
**min_match_id** | Option<**u64**> | Filter matches based on their ID. |  |
**max_match_id** | Option<**u64**> | Filter matches based on their ID. |  |
**is_high_skill_range_parties** | Option<**bool**> | Filter matches based on whether they are in the high skill range. |  |
**is_low_pri_pool** | Option<**bool**> | Filter matches based on whether they are in the low priority pool. |  |
**is_new_player_pool** | Option<**bool**> | Filter matches based on whether they are in the new player pool. |  |
**account_ids** | Option<[**Vec<u32>**](U32.md)> | Filter matches by account IDs of players that participated in the match. |  |
**only_filtered_players** | Option<**bool**> | Only include the players matching `account_ids` in the `players` array instead of all players of the match. Requires `account_ids`. |  |
**hero_ids** | Option<**String**> | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> |  |
**item_filter_hero_id** | Option<**u32**> | Hero ID to scope item filters to. Required when using `include_item_ids` or `exclude_item_ids`. |  |
**include_item_ids** | Option<**String**> | Comma separated list of item ids to include. Requires `item_filter_hero_id`. Returns matches where a player on the specified hero has ALL of these items. |  |
**exclude_item_ids** | Option<**String**> | Comma separated list of item ids to exclude. Requires `item_filter_hero_id`. Returns matches where a player on the specified hero has NONE of these items. |  |
**extra_match_columns** | Option<**String**> | Comma separated list of extra match-level columns to include in the response. Each column is aggregated with `any(...)`. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: `objectives_mask_team0,team_score`. |  |
**extra_player_columns** | Option<**String**> | Comma separated list of extra player-level columns to include in the response. Each column is added inside the player tuple. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: `stats.player_damage,stats.player_healing`. Implicitly enables player fields. |  |
**order_by** | Option<**String**> | The field to order the results by. |  |
**order_direction** | Option<**String**> | The direction to order the results by. |  |
**limit** | Option<**u32**> | The maximum number of matches to return. |  |[default to 1000]
**format** | Option<**String**> | The response format. Valid values: `json` (a JSON array), `ndjson` (newline-delimited JSON objects). |  |[default to json]

### Return type

[**Vec<serde_json::Value>**](serde_json::Value.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/x-ndjson

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## ingest_urls

> ingest_urls(ingest_live_url)
Ingest Live Broadcast URLs

 Submit one or more live broadcast URLs so they show up in the `GET /live/urls` listing.  Each submitted URL is stored for 1 hour; re-submit periodically to keep a match listed while it is still live. Existing entries for the same `match_id` are overwritten.  These URLs can be used in any demofile broadcast parser: - [Demofile-Net](https://github.com/saul/demofile-net) - [Haste](https://github.com/blukai/haste/)  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**ingest_live_url** | [**Vec<models::IngestLiveUrl>**](IngestLiveUrl.md) |  | [required] |

### Return type

 (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: Not defined

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## metadata

> serde_json::Value metadata(match_id, disable_steam)
Metadata

 This endpoint returns the match metadata for the given `match_id` parsed into JSON.  The response adds three top-level fields from demo analysis (empty when not available):  `hero_build_ids` maps `account_id` to the player's `hero_build_id`.  > **Note:** The `hero_build_id` represents the first build the player had selected when the game started. It does not reflect any build changes made during the match.  `pregame_hero_ids` maps `account_id` to the hero the player had locked before the pre-game swap window (if available from demo analysis). A player swapped heroes when it differs from their `hero_id`.  `banned_hero_ids` lists the hero IDs that were banned in the match.  Players who opted out of tracking have an `account_id` of 0 and are left out of `hero_build_ids` and `pregame_hero_ids`. A match can have several of them: tell them apart by `player_slot`.  ### Reading the data  - `damage_matrix`: each entry of `damage_dealers[].damage_sources[]` has a `source_details_index` into `source_details`, which gives its `stat_type` and `source_name`. Damage (`stat_type` 0) is recorded twice, once under a group name (`Bullet`, `Ability`, `Melee`, `Misc`, `UnknownAbility`) and once under the specific source (the class name of an ability, weapon or item). Use one of the two, and leave out the other stat types, such as healing and crowd control. Slot 0 is not a player: it stands for every unit that is not a hero, as dealer and as target (troopers, neutrals, guardians, walkers, base guardians, the patron, shrines, the mid boss, heroes' summons and props). A player's damage to slot 0 is about their `creep_damage` + `neutral_damage` + `boss_damage` (the mid boss counts as neutral) plus what they dealt to summons and other units. Counting only entries whose `dealer_player_slot` and `target_player_slot` are both players, the `damage` values of a dealer's entries at a sample time add up to that player's `players[].stats[].player_damage` at the same `time_stamp_s`, and the values a target receives add up to its `player_damage_taken`. - `damage_matrix` crowd control (`stat_type` 6) is in milliseconds of the effect its `source_name` names (`Citadel_Graph_CrowdControl_Stun`, `_Slow`, `_Root`, `_Tether`, `_Sleep`, `_Silence`). Lethal damage (`stat_type` 4) is the damage a target took before each moment its health reached 0, Rejuvenator revives included. It reaches back further than `players[].death_details[].time_to_kill_s` (the exact window is not documented; about 40 s reproduces it within 5% for most players), so it can exceed the target's `max_health` at the time of death. - Each `damage` array in `damage_matrix` is cumulative and right-aligned: its last element belongs to the last time in `damage_matrix.sample_time_s`. With `N` the length of `sample_time_s`, element `j` (counting from 0) of an array of length `len` belongs to `sample_time_s[N - len + j]`. - `match_paths`: each path belongs to the player with the same `player_slot`. A sample's world position is `x_min + x_pos / x_resolution × (x_max − x_min)`, and the same for y; 39.37 world units make a meter. At samples where `health` is 0, `x_pos` and `y_pos` are 0. Samples carry no timestamps and are nominally `interval_s` apart, but sample `i` is not always second `i` of the match, because a path can start late, stop early or run at a different pace. Each of the player's deaths (`players[].death_details[].game_time_s`) lines up with a drop of `health` from above 0 to 0, usually one sample after it. Some drops have no death and some deaths have no drop, so match deaths to drops by the shift (in samples) that lines up the most of them rather than in order. The drops without a death that were checked are Rejuvenator revives: while a team holds the Rejuvenator it claimed (`mid_boss[].team_claimed`), a player of that team whose health reaches 0 comes back at full health a few seconds later instead of dying. The buff lasts `rejuv_params.rejuvinator_buff_duration` seconds of `/v1/assets/generic-data`. A path stops when its player disconnects. `players[].abandon_match_time_s` is set when the reconnect window of about 300 s runs out, so a leaver's path usually ends about 300 s before it, or at it when they left on purpose. A player flagged for standing idle (about 180 s) keeps a path to the end of the match if they come back. - `objectives`: a `destroyed_time_s` of 0 means the objective was not destroyed. The lane number in a `team_objective_id` name (`Tier1Lane3`, `Tier2Lane3`) is the `n` in the keys `team<T>_tier1_<n>` and `team<T>_tier2_<n>` of `objective_positions` in `/v1/assets/map`, where `T` is the objective's `team` (0 or 1). - `players[].items`: an ability's entries (an `item_id` whose `type` is `ability` in `/v1/assets/items`) record one step each: `upgrade_info >> 16` is 1 when the ability is unlocked, then 3, 7 and 15 for its first, second and third upgrade.  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Messages: - CMsgMatchMetaData - CMsgMatchMetaDataContents  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | From cache: 100req/s<br>From S3: 100req/10s<br>From Steam: 2req/h | | Key | From cache: -<br>From S3: 100req/s<br>From Steam: 20req/h | | Global | From cache: -<br>From S3: 700req/s<br>From Steam: 300req/h | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**match_id** | **u64** | The match ID | [required] |
**disable_steam** | Option<**bool**> | If `true`, skip the Steam fallback when the metadata is not available in S3 and return an error instead. |  |

### Return type

[**serde_json::Value**](serde_json::Value.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## metadata_raw

> Vec<u32> metadata_raw(match_id, disable_steam)
Metadata as Protobuf

 This endpoints returns the raw .meta.bz2 file for the given `match_id`.  Players who opted out of tracking have an `account_id` of 0. A match can have several of them: tell them apart by `player_slot`.  You have to decompress it and decode the protobuf message. Despite the name, newer files are zstd-compressed: tell them apart by their magic bytes (`BZh` for bzip2, `28 b5 2f fd` for zstd).  Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)  Relevant Protobuf Messages: - CMsgMatchMetaData - CMsgMatchMetaDataContents  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | From cache: 100req/s<br>From S3: 100req/10s<br>From Steam: 2req/h | | Key | From cache: -<br>From S3: 100req/s<br>From Steam: 20req/h | | Global | From cache: -<br>From S3: 700req/s<br>From Steam: 300req/h | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**match_id** | **u64** | The match ID | [required] |
**disable_steam** | Option<**bool**> | If `true`, skip the Steam fallback when the metadata is not available in S3 and return an error instead. |  |

### Return type

**Vec<u32>**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/octet-stream

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## recently_fetched

> Vec<models::ClickhouseMatchInfo> recently_fetched()
Recently Fetched

 This endpoint returns the matches (match info with player account ids) that have been fetched within the last 10 minutes.  Players who opted out of tracking have an `account_id` of 0.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters

This endpoint does not need any parameter.

### Return type

[**Vec<models::ClickhouseMatchInfo>**](ClickhouseMatchInfo.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## salts

> models::MatchSaltsResponse salts(match_id, disable_steam)
Salts

 This endpoints returns salts that can be used to fetch metadata and demofile for a match.  **Note:** We currently fetch many matches without salts, so for these matches we do not have salts stored.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | From DB: 100req/s<br>From Steam: 2req/h | | Key | From DB: -<br>From Steam: 20req/h | | Global | From DB: -<br>From Steam: 300req/h | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**match_id** | **u64** | The match ID | [required] |
**disable_steam** | Option<**bool**> | If `true`, skip the Steam fallback when the salts are not available in Clickhouse and return an error instead. |  |

### Return type

[**models::MatchSaltsResponse**](MatchSaltsResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## url

> models::MatchSpectateResponse url(match_id)
Live Broadcast URL

 This endpoints spectates a match and returns the live URL to be used in any demofile broadcast parser.  Example Parsers: - [Demofile-Net](https://github.com/saul/demofile-net) - [Haste](https://github.com/blukai/haste/)  Only spectating counts against these limits; a match spectated within the last hour is served from cache.  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | Without API key: 6req/h<br>With API key: - | | Key | Without API key: -<br>With API key: 10req/10min, 50req/h | | Global | Without API key: 60req/10min, 300req/h<br>With API key: 20req/10min, 100req/h | 

### Parameters


Name | Type | Description  | Required | Notes
------------- | ------------- | ------------- | ------------- | -------------
**match_id** | **u64** | The match ID | [required] |

### Return type

[**models::MatchSpectateResponse**](MatchSpectateResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)


## urls

> Vec<models::LiveUrl> urls()
Live Broadcast URLs

 Returns a list of all currently available live broadcast URLs.  These can be used in any demofile broadcast parser: - [Demofile-Net](https://github.com/saul/demofile-net) - [Haste](https://github.com/blukai/haste/)  ### Rate Limits: | Type | Limit | | ---- | ----- | | IP | 100req/s | | Key | - | | Global | - | 

### Parameters

This endpoint does not need any parameter.

### Return type

[**Vec<models::LiveUrl>**](LiveUrl.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

