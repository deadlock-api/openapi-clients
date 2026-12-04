# \MatchesAPI

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**ActiveMatches**](MatchesAPI.md#ActiveMatches) | **Get** /v1/matches/active | Active
[**ActiveMatchesRaw**](MatchesAPI.md#ActiveMatchesRaw) | **Get** /v1/matches/active/raw | Active as Protobuf
[**BulkMetadata**](MatchesAPI.md#BulkMetadata) | **Get** /v1/matches/metadata | Bulk Metadata
[**IngestUrls**](MatchesAPI.md#IngestUrls) | **Post** /v1/matches/live/urls | Ingest Live Broadcast URLs
[**Metadata**](MatchesAPI.md#Metadata) | **Get** /v1/matches/{match_id}/metadata | Metadata
[**MetadataRaw**](MatchesAPI.md#MetadataRaw) | **Get** /v1/matches/{match_id}/metadata/raw | Metadata as Protobuf
[**RecentlyFetched**](MatchesAPI.md#RecentlyFetched) | **Get** /v1/matches/recently-fetched | Recently Fetched
[**Salts**](MatchesAPI.md#Salts) | **Get** /v1/matches/{match_id}/salts | Salts
[**Url**](MatchesAPI.md#Url) | **Get** /v1/matches/{match_id}/live/url | Live Broadcast URL
[**Urls**](MatchesAPI.md#Urls) | **Get** /v1/matches/live/urls | Live Broadcast URLs



## ActiveMatches

> []ActiveMatch ActiveMatches(ctx).AccountId(accountId).AccountIds(accountIds).Execute()

Active



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	accountId := int64(789) // int64 | The account ID to filter active matches by (`SteamID3`) (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.ActiveMatches(context.Background()).AccountId(accountId).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.ActiveMatches``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `ActiveMatches`: []ActiveMatch
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.ActiveMatches`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiActiveMatchesRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **accountId** | **int64** | The account ID to filter active matches by (&#x60;SteamID3&#x60;) | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]ActiveMatch**](ActiveMatch.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## ActiveMatchesRaw

> []int32 ActiveMatchesRaw(ctx).Execute()

Active as Protobuf



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.ActiveMatchesRaw(context.Background()).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.ActiveMatchesRaw``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `ActiveMatchesRaw`: []int32
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.ActiveMatchesRaw`: %v\n", resp)
}
```

### Path Parameters

This endpoint does not need any parameter.

### Other Parameters

Other parameters are passed through a pointer to a apiActiveMatchesRawRequest struct via the builder pattern


### Return type

**[]int32**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/octet-stream

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## BulkMetadata

> []map[string]interface{} BulkMetadata(ctx).IncludeInfo(includeInfo).IncludeMoreInfo(includeMoreInfo).IncludeObjectives(includeObjectives).IncludeMidBoss(includeMidBoss).IncludePlayerInfo(includePlayerInfo).IncludePlayerKda(includePlayerKda).IncludePlayerItems(includePlayerItems).IncludePlayerStats(includePlayerStats).IncludePlayerFinalStats(includePlayerFinalStats).IncludePlayerDeathDetails(includePlayerDeathDetails).IncludePlayerDamageMatrix(includePlayerDamageMatrix).GameMode(gameMode).MatchMode(matchMode).MatchIds(matchIds).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).IsHighSkillRangeParties(isHighSkillRangeParties).IsLowPriPool(isLowPriPool).IsNewPlayerPool(isNewPlayerPool).AccountIds(accountIds).OnlyFilteredPlayers(onlyFilteredPlayers).HeroIds(heroIds).ItemFilterHeroId(itemFilterHeroId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).ExtraMatchColumns(extraMatchColumns).ExtraPlayerColumns(extraPlayerColumns).OrderBy(orderBy).OrderDirection(orderDirection).Limit(limit).Format(format).Execute()

Bulk Metadata



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	includeInfo := true // bool | Include match info in the response. Its `average_badge_team0` and `average_badge_team1` are deprecated: Valve stopped sending them on 2026-07-30, so they are null for newer matches. Use `average_badge` instead. (optional) (default to true)
	includeMoreInfo := true // bool | Include more match info in the response. (optional)
	includeObjectives := true // bool | Include objectives in the response. (optional)
	includeMidBoss := true // bool | Include midboss in the response. (optional)
	includePlayerInfo := true // bool | Include player info in the response. (optional)
	includePlayerKda := true // bool | Include only K/D/A fields (`kills`, `deaths`, `assists`) for players. (optional)
	includePlayerItems := true // bool | Include player items in the response. (optional)
	includePlayerStats := true // bool | Include player stats in the response. (optional)
	includePlayerFinalStats := true // bool | Include only the final per-player stats (last sample of every `stats.*` time-series) as a single `final_stats` object. Far cheaper than `include_player_stats`, which returns the whole array per field. (optional)
	includePlayerDeathDetails := true // bool | Include player death details in the response. (optional)
	includePlayerDamageMatrix := true // bool | Include each player's damage matrix as `damage_matrix`, and the match's `slot_hero_ids`. `damage_matrix` is an array of end-of-match totals, one object per (`stat_type`, `source`, `dealer_slot`, `target_slot`): `stat_type` is `damage`, `healing`, `heal_prevented`, `regen`, `crowd_control` (milliseconds) or `mitigated_by_source`; `source` is the ability, item or weapon class name, a category (`Bullet`, `Ability`, `Melee`, `Misc`, `UnknownAbility`, not always the sum of the specific sources) or the crowd control / mitigation kind. `damage` entries also carry `mitigated` (damage the target's resistances prevented) and `lethal`. Slot 0 is every non-hero unit (troopers, neutrals, bosses, objectives); the hero of slot `s` is `slot_hero_ids[s]` (JSON arrays count from 0). For `mitigated_by_source` the dealer is the defender and the target the attacker. The per-sample series are only in `/v1/matches/{match_id}/metadata`. Adds ~130 entries per player, which count against the read budget. (optional)
	gameMode := "gameMode_example" // string | Filter matches based on their game mode. Valid values: `normal`, `street_brawl`. Omit or pass empty string for no filter. (optional)
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	matchIds := []int64{int64(123)} // []int64 | Comma separated list of match ids, limited by `limit` (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	isHighSkillRangeParties := true // bool | Filter matches based on whether they are in the high skill range. (optional)
	isLowPriPool := true // bool | Filter matches based on whether they are in the low priority pool. (optional)
	isNewPlayerPool := true // bool | Filter matches based on whether they are in the new player pool. (optional)
	accountIds := []int64{int64(123)} // []int64 | Filter matches by account IDs of players that participated in the match. (optional)
	onlyFilteredPlayers := true // bool | Only include the players matching `account_ids` in the `players` array instead of all players of the match. Requires `account_ids`. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	itemFilterHeroId := int64(789) // int64 | Hero ID to scope item filters to. Required when using `include_item_ids` or `exclude_item_ids`. (optional)
	includeItemIds := "includeItemIds_example" // string | Comma separated list of item ids to include. Requires `item_filter_hero_id`. Returns matches where a player on the specified hero has ALL of these items. (optional)
	excludeItemIds := "excludeItemIds_example" // string | Comma separated list of item ids to exclude. Requires `item_filter_hero_id`. Returns matches where a player on the specified hero has NONE of these items. (optional)
	extraMatchColumns := "extraMatchColumns_example" // string | Comma separated list of extra match-level columns to include in the response. Each column is aggregated with `any(...)`. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: `objectives_mask_team0,team_score`. (optional)
	extraPlayerColumns := "extraPlayerColumns_example" // string | Comma separated list of extra player-level columns to include in the response. Each column is added inside the player tuple. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: `stats.player_damage,stats.player_healing`. Implicitly enables player fields. (optional)
	orderBy := "orderBy_example" // string | The field to order the results by. (optional)
	orderDirection := "orderDirection_example" // string | The direction to order the results by. (optional)
	limit := int32(56) // int32 | The maximum number of matches to return. (optional) (default to 1000)
	format := "format_example" // string | The response format. Valid values: `json` (a JSON array), `ndjson` (newline-delimited JSON objects). (optional) (default to "json")

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.BulkMetadata(context.Background()).IncludeInfo(includeInfo).IncludeMoreInfo(includeMoreInfo).IncludeObjectives(includeObjectives).IncludeMidBoss(includeMidBoss).IncludePlayerInfo(includePlayerInfo).IncludePlayerKda(includePlayerKda).IncludePlayerItems(includePlayerItems).IncludePlayerStats(includePlayerStats).IncludePlayerFinalStats(includePlayerFinalStats).IncludePlayerDeathDetails(includePlayerDeathDetails).IncludePlayerDamageMatrix(includePlayerDamageMatrix).GameMode(gameMode).MatchMode(matchMode).MatchIds(matchIds).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).IsHighSkillRangeParties(isHighSkillRangeParties).IsLowPriPool(isLowPriPool).IsNewPlayerPool(isNewPlayerPool).AccountIds(accountIds).OnlyFilteredPlayers(onlyFilteredPlayers).HeroIds(heroIds).ItemFilterHeroId(itemFilterHeroId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).ExtraMatchColumns(extraMatchColumns).ExtraPlayerColumns(extraPlayerColumns).OrderBy(orderBy).OrderDirection(orderDirection).Limit(limit).Format(format).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.BulkMetadata``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `BulkMetadata`: []map[string]interface{}
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.BulkMetadata`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiBulkMetadataRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **includeInfo** | **bool** | Include match info in the response. Its &#x60;average_badge_team0&#x60; and &#x60;average_badge_team1&#x60; are deprecated: Valve stopped sending them on 2026-07-30, so they are null for newer matches. Use &#x60;average_badge&#x60; instead. | [default to true]
 **includeMoreInfo** | **bool** | Include more match info in the response. | 
 **includeObjectives** | **bool** | Include objectives in the response. | 
 **includeMidBoss** | **bool** | Include midboss in the response. | 
 **includePlayerInfo** | **bool** | Include player info in the response. | 
 **includePlayerKda** | **bool** | Include only K/D/A fields (&#x60;kills&#x60;, &#x60;deaths&#x60;, &#x60;assists&#x60;) for players. | 
 **includePlayerItems** | **bool** | Include player items in the response. | 
 **includePlayerStats** | **bool** | Include player stats in the response. | 
 **includePlayerFinalStats** | **bool** | Include only the final per-player stats (last sample of every &#x60;stats.*&#x60; time-series) as a single &#x60;final_stats&#x60; object. Far cheaper than &#x60;include_player_stats&#x60;, which returns the whole array per field. | 
 **includePlayerDeathDetails** | **bool** | Include player death details in the response. | 
 **includePlayerDamageMatrix** | **bool** | Include each player&#39;s damage matrix as &#x60;damage_matrix&#x60;, and the match&#39;s &#x60;slot_hero_ids&#x60;. &#x60;damage_matrix&#x60; is an array of end-of-match totals, one object per (&#x60;stat_type&#x60;, &#x60;source&#x60;, &#x60;dealer_slot&#x60;, &#x60;target_slot&#x60;): &#x60;stat_type&#x60; is &#x60;damage&#x60;, &#x60;healing&#x60;, &#x60;heal_prevented&#x60;, &#x60;regen&#x60;, &#x60;crowd_control&#x60; (milliseconds) or &#x60;mitigated_by_source&#x60;; &#x60;source&#x60; is the ability, item or weapon class name, a category (&#x60;Bullet&#x60;, &#x60;Ability&#x60;, &#x60;Melee&#x60;, &#x60;Misc&#x60;, &#x60;UnknownAbility&#x60;, not always the sum of the specific sources) or the crowd control / mitigation kind. &#x60;damage&#x60; entries also carry &#x60;mitigated&#x60; (damage the target&#39;s resistances prevented) and &#x60;lethal&#x60;. Slot 0 is every non-hero unit (troopers, neutrals, bosses, objectives); the hero of slot &#x60;s&#x60; is &#x60;slot_hero_ids[s]&#x60; (JSON arrays count from 0). For &#x60;mitigated_by_source&#x60; the dealer is the defender and the target the attacker. The per-sample series are only in &#x60;/v1/matches/{match_id}/metadata&#x60;. Adds ~130 entries per player, which count against the read budget. | 
 **gameMode** | **string** | Filter matches based on their game mode. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. Omit or pass empty string for no filter. | 
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **matchIds** | **[]int64** | Comma separated list of match ids, limited by &#x60;limit&#x60; | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **isHighSkillRangeParties** | **bool** | Filter matches based on whether they are in the high skill range. | 
 **isLowPriPool** | **bool** | Filter matches based on whether they are in the low priority pool. | 
 **isNewPlayerPool** | **bool** | Filter matches based on whether they are in the new player pool. | 
 **accountIds** | **[]int64** | Filter matches by account IDs of players that participated in the match. | 
 **onlyFilteredPlayers** | **bool** | Only include the players matching &#x60;account_ids&#x60; in the &#x60;players&#x60; array instead of all players of the match. Requires &#x60;account_ids&#x60;. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **itemFilterHeroId** | **int64** | Hero ID to scope item filters to. Required when using &#x60;include_item_ids&#x60; or &#x60;exclude_item_ids&#x60;. | 
 **includeItemIds** | **string** | Comma separated list of item ids to include. Requires &#x60;item_filter_hero_id&#x60;. Returns matches where a player on the specified hero has ALL of these items. | 
 **excludeItemIds** | **string** | Comma separated list of item ids to exclude. Requires &#x60;item_filter_hero_id&#x60;. Returns matches where a player on the specified hero has NONE of these items. | 
 **extraMatchColumns** | **string** | Comma separated list of extra match-level columns to include in the response. Each column is aggregated with &#x60;any(...)&#x60;. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: &#x60;objectives_mask_team0,team_score&#x60;. | 
 **extraPlayerColumns** | **string** | Comma separated list of extra player-level columns to include in the response. Each column is added inside the player tuple. Only alphanumeric characters, underscores, and dots (for nested field access) are allowed. Example: &#x60;stats.player_damage,stats.player_healing&#x60;. Implicitly enables player fields. | 
 **orderBy** | **string** | The field to order the results by. | 
 **orderDirection** | **string** | The direction to order the results by. | 
 **limit** | **int32** | The maximum number of matches to return. | [default to 1000]
 **format** | **string** | The response format. Valid values: &#x60;json&#x60; (a JSON array), &#x60;ndjson&#x60; (newline-delimited JSON objects). | [default to &quot;json&quot;]

### Return type

**[]map[string]interface{}**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json, application/x-ndjson

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## IngestUrls

> IngestUrls(ctx).IngestLiveUrl(ingestLiveUrl).Execute()

Ingest Live Broadcast URLs



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	ingestLiveUrl := []openapiclient.IngestLiveUrl{*openapiclient.NewIngestLiveUrl("BroadcastUrl_example", int64(123))} // []IngestLiveUrl | 

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	r, err := apiClient.MatchesAPI.IngestUrls(context.Background()).IngestLiveUrl(ingestLiveUrl).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.IngestUrls``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiIngestUrlsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **ingestLiveUrl** | [**[]IngestLiveUrl**](IngestLiveUrl.md) |  | 

### Return type

 (empty response body)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: application/json
- **Accept**: Not defined

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## Metadata

> map[string]interface{} Metadata(ctx, matchId).IsCustom(isCustom).DisableSteam(disableSteam).Execute()

Metadata



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	matchId := int64(789) // int64 | The match ID
	isCustom := true // bool |  (optional)
	disableSteam := true // bool | If `true`, skip the Steam fallback when the metadata is not available in S3 and return an error instead. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.Metadata(context.Background(), matchId).IsCustom(isCustom).DisableSteam(disableSteam).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.Metadata``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `Metadata`: map[string]interface{}
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.Metadata`: %v\n", resp)
}
```

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**matchId** | **int64** | The match ID | 

### Other Parameters

Other parameters are passed through a pointer to a apiMetadataRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **isCustom** | **bool** |  | 
 **disableSteam** | **bool** | If &#x60;true&#x60;, skip the Steam fallback when the metadata is not available in S3 and return an error instead. | 

### Return type

**map[string]interface{}**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## MetadataRaw

> []int32 MetadataRaw(ctx, matchId).IsCustom(isCustom).DisableSteam(disableSteam).Execute()

Metadata as Protobuf



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	matchId := int64(789) // int64 | The match ID
	isCustom := true // bool |  (optional)
	disableSteam := true // bool | If `true`, skip the Steam fallback when the metadata is not available in S3 and return an error instead. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.MetadataRaw(context.Background(), matchId).IsCustom(isCustom).DisableSteam(disableSteam).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.MetadataRaw``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `MetadataRaw`: []int32
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.MetadataRaw`: %v\n", resp)
}
```

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**matchId** | **int64** | The match ID | 

### Other Parameters

Other parameters are passed through a pointer to a apiMetadataRawRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **isCustom** | **bool** |  | 
 **disableSteam** | **bool** | If &#x60;true&#x60;, skip the Steam fallback when the metadata is not available in S3 and return an error instead. | 

### Return type

**[]int32**

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/octet-stream

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## RecentlyFetched

> []ClickhouseMatchInfo RecentlyFetched(ctx).Execute()

Recently Fetched



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.RecentlyFetched(context.Background()).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.RecentlyFetched``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `RecentlyFetched`: []ClickhouseMatchInfo
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.RecentlyFetched`: %v\n", resp)
}
```

### Path Parameters

This endpoint does not need any parameter.

### Other Parameters

Other parameters are passed through a pointer to a apiRecentlyFetchedRequest struct via the builder pattern


### Return type

[**[]ClickhouseMatchInfo**](ClickhouseMatchInfo.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## Salts

> MatchSaltsResponse Salts(ctx, matchId).DisableSteam(disableSteam).Execute()

Salts



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	matchId := int64(789) // int64 | The match ID
	disableSteam := true // bool | If `true`, skip the Steam fallback when the salts are not available in Clickhouse and return an error instead. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.Salts(context.Background(), matchId).DisableSteam(disableSteam).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.Salts``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `Salts`: MatchSaltsResponse
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.Salts`: %v\n", resp)
}
```

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**matchId** | **int64** | The match ID | 

### Other Parameters

Other parameters are passed through a pointer to a apiSaltsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **disableSteam** | **bool** | If &#x60;true&#x60;, skip the Steam fallback when the salts are not available in Clickhouse and return an error instead. | 

### Return type

[**MatchSaltsResponse**](MatchSaltsResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## Url

> MatchSpectateResponse Url(ctx, matchId).Execute()

Live Broadcast URL



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {
	matchId := int64(789) // int64 | The match ID

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.Url(context.Background(), matchId).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.Url``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `Url`: MatchSpectateResponse
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.Url`: %v\n", resp)
}
```

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**matchId** | **int64** | The match ID | 

### Other Parameters

Other parameters are passed through a pointer to a apiUrlRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------


### Return type

[**MatchSpectateResponse**](MatchSpectateResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## Urls

> []LiveUrl Urls(ctx).Execute()

Live Broadcast URLs



### Example

```go
package main

import (
	"context"
	"fmt"
	"os"
	openapiclient "github.com/deadlock-api/openapi-clients"
)

func main() {

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.MatchesAPI.Urls(context.Background()).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `MatchesAPI.Urls``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `Urls`: []LiveUrl
	fmt.Fprintf(os.Stdout, "Response from `MatchesAPI.Urls`: %v\n", resp)
}
```

### Path Parameters

This endpoint does not need any parameter.

### Other Parameters

Other parameters are passed through a pointer to a apiUrlsRequest struct via the builder pattern


### Return type

[**[]LiveUrl**](LiveUrl.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)

