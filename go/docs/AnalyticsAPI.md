# \AnalyticsAPI

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**AbilityMaxFirstStats**](AnalyticsAPI.md#AbilityMaxFirstStats) | **Get** /v1/analytics/ability-max-first-stats | Ability Max First Stats
[**AbilityOrderStats**](AnalyticsAPI.md#AbilityOrderStats) | **Get** /v1/analytics/ability-order-stats | Ability Order Stats
[**AbilityOrderTree**](AnalyticsAPI.md#AbilityOrderTree) | **Get** /v1/analytics/ability-order-tree | Ability Order Tree
[**BadgeDistribution**](AnalyticsAPI.md#BadgeDistribution) | **Get** /v1/analytics/badge-distribution | Badge Distribution
[**BuffStats**](AnalyticsAPI.md#BuffStats) | **Get** /v1/analytics/buff-stats | Buff Stats
[**BuildItemStats**](AnalyticsAPI.md#BuildItemStats) | **Get** /v1/analytics/build-item-stats | Build Item Stats
[**GameStats**](AnalyticsAPI.md#GameStats) | **Get** /v1/analytics/game-stats | Game Stats
[**HeroBanStats**](AnalyticsAPI.md#HeroBanStats) | **Get** /v1/analytics/hero-ban-stats | Hero Ban Stats
[**HeroBuildStats**](AnalyticsAPI.md#HeroBuildStats) | **Get** /v1/analytics/hero-build-stats/{hero_id} | Hero Build Stats (one hero)
[**HeroBuildStatsByHeroes**](AnalyticsAPI.md#HeroBuildStatsByHeroes) | **Get** /v1/analytics/hero-build-stats | Hero Build Stats
[**HeroCombStats**](AnalyticsAPI.md#HeroCombStats) | **Get** /v1/analytics/hero-comb-stats | Hero Comb Stats
[**HeroCountersStats**](AnalyticsAPI.md#HeroCountersStats) | **Get** /v1/analytics/hero-counter-stats | Hero Counter Stats
[**HeroScoreboard**](AnalyticsAPI.md#HeroScoreboard) | **Get** /v1/analytics/scoreboards/heroes | Hero Scoreboard
[**HeroStats**](AnalyticsAPI.md#HeroStats) | **Get** /v1/analytics/hero-stats | Hero Stats
[**HeroSwapStats**](AnalyticsAPI.md#HeroSwapStats) | **Get** /v1/analytics/hero-swap-stats | Hero Swap Stats
[**HeroSynergiesStats**](AnalyticsAPI.md#HeroSynergiesStats) | **Get** /v1/analytics/hero-synergy-stats | Hero Synergy Stats
[**ItemFlowStats**](AnalyticsAPI.md#ItemFlowStats) | **Get** /v1/analytics/item-flow-stats | Item Flow Stats
[**ItemPermutationStats**](AnalyticsAPI.md#ItemPermutationStats) | **Get** /v1/analytics/item-permutation-stats | Item Permutation Stats
[**ItemStats**](AnalyticsAPI.md#ItemStats) | **Get** /v1/analytics/item-stats | Item Stats
[**ItemWpaStats**](AnalyticsAPI.md#ItemWpaStats) | **Get** /v1/analytics/item-wpa-stats | Item WPA Stats
[**KillDeathStats**](AnalyticsAPI.md#KillDeathStats) | **Get** /v1/analytics/kill-death-stats | Kill Death Stats
[**LaneMatchupStats**](AnalyticsAPI.md#LaneMatchupStats) | **Get** /v1/analytics/lane-matchup-stats | Lane Matchup Stats (Subject to Change)
[**LaneSoulCurve**](AnalyticsAPI.md#LaneSoulCurve) | **Get** /v1/analytics/lane-soul-curve | Lane Soul Curve (Subject to Change)
[**PlayerPerformanceCurve**](AnalyticsAPI.md#PlayerPerformanceCurve) | **Get** /v1/analytics/player-performance-curve | Player Performance Curve
[**PlayerScoreboard**](AnalyticsAPI.md#PlayerScoreboard) | **Get** /v1/analytics/scoreboards/players | Player Scoreboard
[**PlayerStatsMetrics**](AnalyticsAPI.md#PlayerStatsMetrics) | **Get** /v1/analytics/player-stats/metrics | Player Stats Metrics



## AbilityMaxFirstStats

> []AnalyticsAbilityMaxFirstStats AbilityMaxFirstStats(ctx).HeroId(heroId).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAbilityUpgrades(minAbilityUpgrades).MaxAbilityUpgrades(maxAbilityUpgrades).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()

Ability Max First Stats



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
	heroId := int64(789) // int64 | See more: <https://api.deadlock-api.com/v1/assets/heroes>
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAbilityUpgrades := int32(56) // int32 | Filter players based on their minimum number of ability upgrades over the whole match. (optional)
	maxAbilityUpgrades := int32(56) // int32 | Filter players based on their maximum number of ability upgrades over the whole match. (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for an ability order (on `/ability-order-tree`: an order prefix, on `/ability-max-first-stats`: an ability) to be included in the response. (optional) (default to 10)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	heroBuildId := int64(789) // int64 | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.AbilityMaxFirstStats(context.Background()).HeroId(heroId).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAbilityUpgrades(minAbilityUpgrades).MaxAbilityUpgrades(maxAbilityUpgrades).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.AbilityMaxFirstStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `AbilityMaxFirstStats`: []AnalyticsAbilityMaxFirstStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.AbilityMaxFirstStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiAbilityMaxFirstStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **heroId** | **int64** | See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAbilityUpgrades** | **int32** | Filter players based on their minimum number of ability upgrades over the whole match. | 
 **maxAbilityUpgrades** | **int32** | Filter players based on their maximum number of ability upgrades over the whole match. | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minMatches** | **int64** | The minimum number of matches played for an ability order (on &#x60;/ability-order-tree&#x60;: an order prefix, on &#x60;/ability-max-first-stats&#x60;: an ability) to be included in the response. | [default to 10]
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **heroBuildId** | **int64** | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 

### Return type

[**[]AnalyticsAbilityMaxFirstStats**](AnalyticsAbilityMaxFirstStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## AbilityOrderStats

> []AnalyticsAbilityOrderStats AbilityOrderStats(ctx).HeroId(heroId).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAbilityUpgrades(minAbilityUpgrades).MaxAbilityUpgrades(maxAbilityUpgrades).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()

Ability Order Stats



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
	heroId := int64(789) // int64 | See more: <https://api.deadlock-api.com/v1/assets/heroes>
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAbilityUpgrades := int32(56) // int32 | Filter players based on their minimum number of ability upgrades over the whole match. (optional)
	maxAbilityUpgrades := int32(56) // int32 | Filter players based on their maximum number of ability upgrades over the whole match. (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for an ability order (on `/ability-order-tree`: an order prefix, on `/ability-max-first-stats`: an ability) to be included in the response. (optional) (default to 10)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	heroBuildId := int64(789) // int64 | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.AbilityOrderStats(context.Background()).HeroId(heroId).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAbilityUpgrades(minAbilityUpgrades).MaxAbilityUpgrades(maxAbilityUpgrades).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.AbilityOrderStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `AbilityOrderStats`: []AnalyticsAbilityOrderStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.AbilityOrderStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiAbilityOrderStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **heroId** | **int64** | See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAbilityUpgrades** | **int32** | Filter players based on their minimum number of ability upgrades over the whole match. | 
 **maxAbilityUpgrades** | **int32** | Filter players based on their maximum number of ability upgrades over the whole match. | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minMatches** | **int64** | The minimum number of matches played for an ability order (on &#x60;/ability-order-tree&#x60;: an order prefix, on &#x60;/ability-max-first-stats&#x60;: an ability) to be included in the response. | [default to 10]
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **heroBuildId** | **int64** | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 

### Return type

[**[]AnalyticsAbilityOrderStats**](AnalyticsAbilityOrderStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## AbilityOrderTree

> []AnalyticsAbilityOrderTreeNode AbilityOrderTree(ctx).HeroId(heroId).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAbilityUpgrades(minAbilityUpgrades).MaxAbilityUpgrades(maxAbilityUpgrades).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()

Ability Order Tree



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
	heroId := int64(789) // int64 | See more: <https://api.deadlock-api.com/v1/assets/heroes>
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAbilityUpgrades := int32(56) // int32 | Filter players based on their minimum number of ability upgrades over the whole match. (optional)
	maxAbilityUpgrades := int32(56) // int32 | Filter players based on their maximum number of ability upgrades over the whole match. (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for an ability order (on `/ability-order-tree`: an order prefix, on `/ability-max-first-stats`: an ability) to be included in the response. (optional) (default to 10)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	heroBuildId := int64(789) // int64 | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.AbilityOrderTree(context.Background()).HeroId(heroId).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAbilityUpgrades(minAbilityUpgrades).MaxAbilityUpgrades(maxAbilityUpgrades).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.AbilityOrderTree``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `AbilityOrderTree`: []AnalyticsAbilityOrderTreeNode
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.AbilityOrderTree`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiAbilityOrderTreeRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **heroId** | **int64** | See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAbilityUpgrades** | **int32** | Filter players based on their minimum number of ability upgrades over the whole match. | 
 **maxAbilityUpgrades** | **int32** | Filter players based on their maximum number of ability upgrades over the whole match. | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minMatches** | **int64** | The minimum number of matches played for an ability order (on &#x60;/ability-order-tree&#x60;: an order prefix, on &#x60;/ability-max-first-stats&#x60;: an ability) to be included in the response. | [default to 10]
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **heroBuildId** | **int64** | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 

### Return type

[**[]AnalyticsAbilityOrderTreeNode**](AnalyticsAbilityOrderTreeNode.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## BadgeDistribution

> []BadgeDistribution BadgeDistribution(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).IsHighSkillRangeParties(isHighSkillRangeParties).IsLowPriPool(isLowPriPool).IsNewPlayerPool(isNewPlayerPool).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Execute()

Badge Distribution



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). Values below the start of the first ranked season (1785430800) are clamped to it. **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	isHighSkillRangeParties := true // bool | Filter matches based on whether they are in the high skill range. (optional)
	isLowPriPool := true // bool | Filter matches based on whether they are in the low priority pool. (optional)
	isNewPlayerPool := true // bool | Filter matches based on whether they are in the new player pool. (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.BadgeDistribution(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).IsHighSkillRangeParties(isHighSkillRangeParties).IsLowPriPool(isLowPriPool).IsNewPlayerPool(isNewPlayerPool).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.BadgeDistribution``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `BadgeDistribution`: []BadgeDistribution
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.BadgeDistribution`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiBadgeDistributionRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). Values below the start of the first ranked season (1785430800) are clamped to it. **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **isHighSkillRangeParties** | **bool** | Filter matches based on whether they are in the high skill range. | 
 **isLowPriPool** | **bool** | Filter matches based on whether they are in the low priority pool. | 
 **isNewPlayerPool** | **bool** | Filter matches based on whether they are in the new player pool. | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 

### Return type

[**[]BadgeDistribution**](BadgeDistribution.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## BuffStats

> []AnalyticsBuffStats BuffStats(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinNetworth(minNetworth).MaxNetworth(maxNetworth).HeroIds(heroIds).AccountIds(accountIds).Execute()

Buff Stats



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	heroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.BuffStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinNetworth(minNetworth).MaxNetworth(maxNetworth).HeroIds(heroIds).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.BuffStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `BuffStats`: []AnalyticsBuffStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.BuffStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiBuffStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **heroIds** | **[]int64** | Comma separated list of hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]AnalyticsBuffStats**](AnalyticsBuffStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## BuildItemStats

> []BuildItemStats BuildItemStats(ctx).HeroId(heroId).MinLastUpdatedUnixTimestamp(minLastUpdatedUnixTimestamp).MaxLastUpdatedUnixTimestamp(maxLastUpdatedUnixTimestamp).Execute()

Build Item Stats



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
	heroId := int64(789) // int64 | Filter builds based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	minLastUpdatedUnixTimestamp := int64(789) // int64 | Filter builds based on their last updated time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxLastUpdatedUnixTimestamp := int64(789) // int64 | Filter builds based on their last updated time (Unix timestamp). (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.BuildItemStats(context.Background()).HeroId(heroId).MinLastUpdatedUnixTimestamp(minLastUpdatedUnixTimestamp).MaxLastUpdatedUnixTimestamp(maxLastUpdatedUnixTimestamp).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.BuildItemStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `BuildItemStats`: []BuildItemStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.BuildItemStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiBuildItemStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **heroId** | **int64** | Filter builds based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **minLastUpdatedUnixTimestamp** | **int64** | Filter builds based on their last updated time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxLastUpdatedUnixTimestamp** | **int64** | Filter builds based on their last updated time (Unix timestamp). | 

### Return type

[**[]BuildItemStats**](BuildItemStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## GameStats

> []AnalyticsGameStats GameStats(ctx).Bucket(bucket).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinNetworth(minNetworth).MaxNetworth(maxNetworth).HeroIds(heroIds).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountIds(accountIds).Execute()

Game Stats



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
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> Only works for `game_modes` with badge data (e.g. `normal`, not `street_brawl`). (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> Only works for `game_modes` with badge data (e.g. `normal`, not `street_brawl`). (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	heroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.GameStats(context.Background()).Bucket(bucket).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinNetworth(minNetworth).MaxNetworth(maxNetworth).HeroIds(heroIds).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.GameStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `GameStats`: []AnalyticsGameStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.GameStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiGameStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; Only works for &#x60;game_modes&#x60; with badge data (e.g. &#x60;normal&#x60;, not &#x60;street_brawl&#x60;). | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; Only works for &#x60;game_modes&#x60; with badge data (e.g. &#x60;normal&#x60;, not &#x60;street_brawl&#x60;). | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **heroIds** | **[]int64** | Comma separated list of hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]AnalyticsGameStats**](AnalyticsGameStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroBanStats

> []HeroBanStats HeroBanStats(ctx).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Execute()

Hero Ban Stats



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroBanStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroBanStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroBanStats`: []HeroBanStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroBanStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroBanStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 

### Return type

[**[]HeroBanStats**](HeroBanStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroBuildStats

> []HeroBuildStats HeroBuildStats(ctx, heroId).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).HeroBuildId(heroBuildId).IncludePerformance(includePerformance).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()

Hero Build Stats (one hero)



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
	heroId := int64(789) // int64 | The hero ID to fetch build stats for. See more: <https://api.deadlock-api.com/v1/assets/heroes>
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. `min_matches` applies to each build and bucket. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	heroBuildId := int64(789) // int64 | Filter results for a specific hero build. (optional)
	includePerformance := true // bool | Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for a build to be included in the response. (optional) (default to 20)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroBuildStats(context.Background(), heroId).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).HeroBuildId(heroBuildId).IncludePerformance(includePerformance).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroBuildStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroBuildStats`: []HeroBuildStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroBuildStats`: %v\n", resp)
}
```

### Path Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
**ctx** | **context.Context** | context for authentication, logging, cancellation, deadlines, tracing, etc.
**heroId** | **int64** | The hero ID to fetch build stats for. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 

### Other Parameters

Other parameters are passed through a pointer to a apiHeroBuildStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------

 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. &#x60;min_matches&#x60; applies to each build and bucket. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **heroBuildId** | **int64** | Filter results for a specific hero build. | 
 **includePerformance** | **bool** | Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. | 
 **minMatches** | **int64** | The minimum number of matches played for a build to be included in the response. | [default to 20]
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 

### Return type

[**[]HeroBuildStats**](HeroBuildStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroBuildStatsByHeroes

> []HeroBuildStats HeroBuildStatsByHeroes(ctx).HeroIds(heroIds).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).HeroBuildId(heroBuildId).IncludePerformance(includePerformance).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()

Hero Build Stats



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
	heroIds := "heroIds_example" // string | Comma separated list of hero IDs to fetch build stats for. **Default:** all heroes. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. `min_matches` applies to each build and bucket. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	heroBuildId := int64(789) // int64 | Filter results for a specific hero build. (optional)
	includePerformance := true // bool | Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for a build to be included in the response. (optional) (default to 20)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroBuildStatsByHeroes(context.Background()).HeroIds(heroIds).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).HeroBuildId(heroBuildId).IncludePerformance(includePerformance).MinMatches(minMatches).AccountId(accountId).AccountIds(accountIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroBuildStatsByHeroes``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroBuildStatsByHeroes`: []HeroBuildStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroBuildStatsByHeroes`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroBuildStatsByHeroesRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **heroIds** | **string** | Comma separated list of hero IDs to fetch build stats for. **Default:** all heroes. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. &#x60;min_matches&#x60; applies to each build and bucket. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **heroBuildId** | **int64** | Filter results for a specific hero build. | 
 **includePerformance** | **bool** | Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. | 
 **minMatches** | **int64** | The minimum number of matches played for a build to be included in the response. | [default to 20]
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 

### Return type

[**[]HeroBuildStats**](HeroBuildStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroCombStats

> []HeroCombStats HeroCombStats(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).IncludeHeroIds(includeHeroIds).ExcludeHeroIds(excludeHeroIds).IncludeEnemyHeroIds(includeEnemyHeroIds).ExcludeEnemyHeroIds(excludeEnemyHeroIds).MinMatches(minMatches).MaxMatches(maxMatches).CombSize(combSize).AccountId(accountId).AccountIds(accountIds).Execute()

Hero Comb Stats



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	includeHeroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	excludeHeroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids to exclude. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	includeEnemyHeroIds := []int64{int64(123)} // []int64 | Comma separated list of enemy hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	excludeEnemyHeroIds := []int64{int64(123)} // []int64 | Comma separated list of enemy hero ids to exclude. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for a hero combination to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of matches played for a hero combination to be included in the response. (optional)
	combSize := int32(56) // int32 | The combination size to return. (optional) (default to 6)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroCombStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).IncludeHeroIds(includeHeroIds).ExcludeHeroIds(excludeHeroIds).IncludeEnemyHeroIds(includeEnemyHeroIds).ExcludeEnemyHeroIds(excludeEnemyHeroIds).MinMatches(minMatches).MaxMatches(maxMatches).CombSize(combSize).AccountId(accountId).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroCombStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroCombStats`: []HeroCombStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroCombStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroCombStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **includeHeroIds** | **[]int64** | Comma separated list of hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **excludeHeroIds** | **[]int64** | Comma separated list of hero ids to exclude. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **includeEnemyHeroIds** | **[]int64** | Comma separated list of enemy hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **excludeEnemyHeroIds** | **[]int64** | Comma separated list of enemy hero ids to exclude. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **minMatches** | **int64** | The minimum number of matches played for a hero combination to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of matches played for a hero combination to be included in the response. | 
 **combSize** | **int32** | The combination size to return. | [default to 6]
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]HeroCombStats**](HeroCombStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroCountersStats

> []HeroCounterStats HeroCountersStats(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinEnemyNetworth(minEnemyNetworth).MaxEnemyNetworth(maxEnemyNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).SameLaneFilter(sameLaneFilter).MinMatches(minMatches).MaxMatches(maxMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).Execute()

Hero Counter Stats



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minEnemyNetworth := int64(789) // int64 | Filter enemy players based on their net worth. (optional)
	maxEnemyNetworth := int64(789) // int64 | Filter enemy players based on their net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	sameLaneFilter := true // bool | When `true`, only considers matchups where both `hero_id` and `enemy_hero_id` were assigned to the same lane (e.g., both Mid Lane). When `false`, considers all matchups regardless of assigned lane. (optional) (default to true)
	minMatches := int64(789) // int64 | The minimum number of matches played for a hero combination to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of matches played for a hero combination to be included in the response. (optional)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	heroBuildId := int64(789) // int64 | Only matchups where `hero_id`'s player started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroCountersStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinEnemyNetworth(minEnemyNetworth).MaxEnemyNetworth(maxEnemyNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).SameLaneFilter(sameLaneFilter).MinMatches(minMatches).MaxMatches(maxMatches).AccountId(accountId).AccountIds(accountIds).HeroBuildId(heroBuildId).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroCountersStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroCountersStats`: []HeroCounterStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroCountersStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroCountersStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minEnemyNetworth** | **int64** | Filter enemy players based on their net worth. | 
 **maxEnemyNetworth** | **int64** | Filter enemy players based on their net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **sameLaneFilter** | **bool** | When &#x60;true&#x60;, only considers matchups where both &#x60;hero_id&#x60; and &#x60;enemy_hero_id&#x60; were assigned to the same lane (e.g., both Mid Lane). When &#x60;false&#x60;, considers all matchups regardless of assigned lane. | [default to true]
 **minMatches** | **int64** | The minimum number of matches played for a hero combination to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of matches played for a hero combination to be included in the response. | 
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **heroBuildId** | **int64** | Only matchups where &#x60;hero_id&#x60;&#39;s player started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 

### Return type

[**[]HeroCounterStats**](HeroCounterStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroScoreboard

> []HeroEntry HeroScoreboard(ctx).SortBy(sortBy).SortDirection(sortDirection).GameMode(gameMode).MatchMode(matchMode).MinMatches(minMatches).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).AccountId(accountId).AccountIds(accountIds).Execute()

Hero Scoreboard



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
	sortBy := "sortBy_example" // string | The field to sort by.
	sortDirection := "sortDirection_example" // string | The direction to sort heroes in. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minMatches := int64(789) // int64 | Filter by min number of matches played. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroScoreboard(context.Background()).SortBy(sortBy).SortDirection(sortDirection).GameMode(gameMode).MatchMode(matchMode).MinMatches(minMatches).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).AccountId(accountId).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroScoreboard``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroScoreboard`: []HeroEntry
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroScoreboard`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroScoreboardRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sortBy** | **string** | The field to sort by. | 
 **sortDirection** | **string** | The direction to sort heroes in. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minMatches** | **int64** | Filter by min number of matches played. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]HeroEntry**](HeroEntry.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroStats

> []AnalyticsHeroStats HeroStats(ctx).Bucket(bucket).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinHeroMatches(minHeroMatches).MaxHeroMatches(maxHeroMatches).MinHeroMatchesTotal(minHeroMatchesTotal).MaxHeroMatchesTotal(maxHeroMatchesTotal).HeroMatchesTotalBuckets(heroMatchesTotalBuckets).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountId(accountId).AccountIds(accountIds).Execute()

Hero Stats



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
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). With a single `include_item_ids` or `exclude_item_ids` item, rounded to the nearest minute. (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). With a single `include_item_ids` or `exclude_item_ids` item, rounded to the nearest minute (a value ending in 59 seconds, e.g. `1799`, is kept). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minHeroMatches := int64(789) // int64 | Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). (optional)
	maxHeroMatches := int64(789) // int64 | Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). (optional)
	minHeroMatchesTotal := int64(789) // int64 | Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. (optional)
	maxHeroMatchesTotal := int64(789) // int64 | Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. (optional)
	heroMatchesTotalBuckets := []int64{int64(123)} // []int64 | Comma separated list of entire-history hero match counts, each the lower bound of a bucket that ends where the next one starts (the last one is open-ended), e.g. `1,25,100` for 1-24, 25-99 and 100+ matches. Groups each player's matches by their entire-history match count on the hero (counted like `min_hero_matches_total`), and the `bucket` of each row is the lower bound of its bucket. Players below the first bound are left out. Only with `bucket=no_bucket`, at most 10 bounds. (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroStats(context.Background()).Bucket(bucket).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinHeroMatches(minHeroMatches).MaxHeroMatches(maxHeroMatches).MinHeroMatchesTotal(minHeroMatchesTotal).MaxHeroMatchesTotal(maxHeroMatchesTotal).HeroMatchesTotalBuckets(heroMatchesTotalBuckets).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountId(accountId).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroStats`: []AnalyticsHeroStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). With a single &#x60;include_item_ids&#x60; or &#x60;exclude_item_ids&#x60; item, rounded to the nearest minute. | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). With a single &#x60;include_item_ids&#x60; or &#x60;exclude_item_ids&#x60; item, rounded to the nearest minute (a value ending in 59 seconds, e.g. &#x60;1799&#x60;, is kept). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minHeroMatches** | **int64** | Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). | 
 **maxHeroMatches** | **int64** | Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). | 
 **minHeroMatchesTotal** | **int64** | Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. | 
 **maxHeroMatchesTotal** | **int64** | Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. | 
 **heroMatchesTotalBuckets** | **[]int64** | Comma separated list of entire-history hero match counts, each the lower bound of a bucket that ends where the next one starts (the last one is open-ended), e.g. &#x60;1,25,100&#x60; for 1-24, 25-99 and 100+ matches. Groups each player&#39;s matches by their entire-history match count on the hero (counted like &#x60;min_hero_matches_total&#x60;), and the &#x60;bucket&#x60; of each row is the lower bound of its bucket. Players below the first bound are left out. Only with &#x60;bucket&#x3D;no_bucket&#x60;, at most 10 bounds. | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]AnalyticsHeroStats**](AnalyticsHeroStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroSwapStats

> []HeroSwapStats HeroSwapStats(ctx).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Execute()

Hero Swap Stats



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroSwapStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroSwapStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroSwapStats`: []HeroSwapStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroSwapStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroSwapStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 

### Return type

[**[]HeroSwapStats**](HeroSwapStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## HeroSynergiesStats

> []HeroSynergyStats HeroSynergiesStats(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).SameLaneFilter(sameLaneFilter).MinMatches(minMatches).MaxMatches(maxMatches).AccountId(accountId).AccountIds(accountIds).Execute()

Hero Synergy Stats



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	sameLaneFilter := true // bool | When `true`, only considers matchups where both `hero_id1` and `hero_id2` were assigned to the same lane (e.g., both Mid Lane). When `false`, considers all matchups regardless of assigned lane. (optional) (default to true)
	minMatches := int64(789) // int64 | The minimum number of matches played for a hero combination to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of matches played for a hero combination to be included in the response. (optional)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.HeroSynergiesStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).SameLaneFilter(sameLaneFilter).MinMatches(minMatches).MaxMatches(maxMatches).AccountId(accountId).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.HeroSynergiesStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `HeroSynergiesStats`: []HeroSynergyStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.HeroSynergiesStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiHeroSynergiesStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **sameLaneFilter** | **bool** | When &#x60;true&#x60;, only considers matchups where both &#x60;hero_id1&#x60; and &#x60;hero_id2&#x60; were assigned to the same lane (e.g., both Mid Lane). When &#x60;false&#x60;, considers all matchups regardless of assigned lane. | [default to true]
 **minMatches** | **int64** | The minimum number of matches played for a hero combination to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of matches played for a hero combination to be included in the response. | 
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]HeroSynergyStats**](HeroSynergyStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## ItemFlowStats

> ItemFlowStats ItemFlowStats(ctx).PhaseIntervalS(phaseIntervalS).PhaseCount(phaseCount).GameMode(gameMode).MatchMode(matchMode).HeroIds(heroIds).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountIds(accountIds).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).LockedItemIds(lockedItemIds).LockedColumns(lockedColumns).Execute()

Item Flow Stats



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
	phaseIntervalS := int64(789) // int64 | Deprecated/unused. `normal` mode uses fixed phase boundaries (0-9m, 9-20m, 20-30m, 30m+) aligned to the stats time-series; `street_brawl` columns are rounds. (optional) (default to 600)
	phaseCount := int32(56) // int32 | Number of round columns when filtering to `street_brawl` alone. Other selections use fixed time phases so purchases from different modes share the same columns. **Default:** 4. (optional) (default to 4)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minMatches := int64(789) // int64 | The minimum number of matches for a node or edge to be included in the response. (optional) (default to 20)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	lockedItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids forming a \"locked\" build path. Pairs positionally with `locked_columns`: the i-th item must have been bought in the i-th `locked_columns` stage. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	lockedColumns := []int64{int64(123)} // []int64 | Comma separated 0-based stage column indices for each `locked_item_ids` entry (time phase for `normal`, round for `street_brawl`). Must have the same length as `locked_item_ids`. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.ItemFlowStats(context.Background()).PhaseIntervalS(phaseIntervalS).PhaseCount(phaseCount).GameMode(gameMode).MatchMode(matchMode).HeroIds(heroIds).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinMatches(minMatches).AccountIds(accountIds).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).LockedItemIds(lockedItemIds).LockedColumns(lockedColumns).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.ItemFlowStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `ItemFlowStats`: ItemFlowStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.ItemFlowStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiItemFlowStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **phaseIntervalS** | **int64** | Deprecated/unused. &#x60;normal&#x60; mode uses fixed phase boundaries (0-9m, 9-20m, 20-30m, 30m+) aligned to the stats time-series; &#x60;street_brawl&#x60; columns are rounds. | [default to 600]
 **phaseCount** | **int32** | Number of round columns when filtering to &#x60;street_brawl&#x60; alone. Other selections use fixed time phases so purchases from different modes share the same columns. **Default:** 4. | [default to 4]
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minMatches** | **int64** | The minimum number of matches for a node or edge to be included in the response. | [default to 20]
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **lockedItemIds** | **[]int64** | Comma separated list of item ids forming a \&quot;locked\&quot; build path. Pairs positionally with &#x60;locked_columns&#x60;: the i-th item must have been bought in the i-th &#x60;locked_columns&#x60; stage. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **lockedColumns** | **[]int64** | Comma separated 0-based stage column indices for each &#x60;locked_item_ids&#x60; entry (time phase for &#x60;normal&#x60;, round for &#x60;street_brawl&#x60;). Must have the same length as &#x60;locked_item_ids&#x60;. | 

### Return type

[**ItemFlowStats**](ItemFlowStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## ItemPermutationStats

> []ItemPermutationStats ItemPermutationStats(ctx).ItemIds(itemIds).CombSize(combSize).MinMatches(minMatches).MaxMatches(maxMatches).GameMode(gameMode).MatchMode(matchMode).HeroIds(heroIds).HeroId(heroId).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).AccountId(accountId).AccountIds(accountIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).IncludeCorruptedItems(includeCorruptedItems).Execute()

Item Permutation Stats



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
	itemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	combSize := int32(56) // int32 | The combination size to return. (optional) (default to 2)
	minMatches := int64(789) // int64 | The minimum number of matches for an item combination to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of matches for an item combination to be included in the response. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	heroId := int64(789) // int64 | Filter matches based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	includeCorruptedItems := true // bool | Count corrupted items (build 6712+: a T3/T4 upgrade the Broker swapped for a corrupted version with the same item id) as the normal item. **Default:** `false`, corrupted purchases are ignored. (optional) (default to false)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.ItemPermutationStats(context.Background()).ItemIds(itemIds).CombSize(combSize).MinMatches(minMatches).MaxMatches(maxMatches).GameMode(gameMode).MatchMode(matchMode).HeroIds(heroIds).HeroId(heroId).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).AccountId(accountId).AccountIds(accountIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).IncludeCorruptedItems(includeCorruptedItems).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.ItemPermutationStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `ItemPermutationStats`: []ItemPermutationStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.ItemPermutationStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiItemPermutationStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **itemIds** | **[]int64** | Comma separated list of item ids. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **combSize** | **int32** | The combination size to return. | [default to 2]
 **minMatches** | **int64** | The minimum number of matches for an item combination to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of matches for an item combination to be included in the response. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **heroId** | **int64** | Filter matches based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **includeCorruptedItems** | **bool** | Count corrupted items (build 6712+: a T3/T4 upgrade the Broker swapped for a corrupted version with the same item id) as the normal item. **Default:** &#x60;false&#x60;, corrupted purchases are ignored. | [default to false]

### Return type

[**[]ItemPermutationStats**](ItemPermutationStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## ItemStats

> []ItemStats ItemStats(ctx).Bucket(bucket).GameMode(gameMode).MatchMode(matchMode).HeroIds(heroIds).HeroId(heroId).EnemyHeroIds(enemyHeroIds).EnemyHeroIdsAllMatch(enemyHeroIdsAllMatch).MinEnemyNetworth(minEnemyNetworth).MaxEnemyNetworth(maxEnemyNetworth).SameLaneFilter(sameLaneFilter).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).HeroBuildId(heroBuildId).MinMatches(minMatches).MaxMatches(maxMatches).AccountId(accountId).AccountIds(accountIds).MinBoughtAtS(minBoughtAtS).MaxBoughtAtS(maxBoughtAtS).ItemOrder(itemOrder).CorruptedItems(corruptedItems).IncludeCorruptedItems(includeCorruptedItems).EnhancedItems(enhancedItems).Execute()

Item Stats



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
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	heroId := int64(789) // int64 | Filter matches based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	enemyHeroIds := "enemyHeroIds_example" // string | Filter to matches where one or more of these heroes were on the opposing team. Comma separated. When set, returns \"what items beat hero(es) X?\" stats. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	enemyHeroIdsAllMatch := true // bool | When `true`, requires *all* of the specified `enemy_hero_ids` to be on the same enemy team. When `false` (default), matches if *any* of the specified hero(es) are on the enemy team. Ignored when `enemy_hero_ids` is unset. (optional)
	minEnemyNetworth := int64(789) // int64 | Filter the specified enemy hero(es) by their final net worth. Ignored when `enemy_hero_ids` is unset. (optional)
	maxEnemyNetworth := int64(789) // int64 | Filter the specified enemy hero(es) by their final net worth. Ignored when `enemy_hero_ids` is unset. (optional)
	sameLaneFilter := true // bool | When `true`, only counts buyers in the same `assigned_lane` as one of the specified enemy heroes. Ignored when `enemy_hero_ids` is unset. **Default:** `false`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	heroBuildId := int64(789) // int64 | Only players who started the match with this hero build selected (the first build they had selected when the game started). Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for an item to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of matches played for an item to be included in the response. (optional)
	accountId := int64(789) // int64 | Filter for matches with a specific player account ID. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	minBoughtAtS := int64(789) // int64 | Filter items bought after this game time (seconds). (optional)
	maxBoughtAtS := int64(789) // int64 | Filter items bought before this game time (seconds). (optional)
	itemOrder := []string{"Inner_example"} // []string | Filter by purchase order. Each value is a comma-separated, ordered list of item ids (e.g. `1396247347,3977876567`). This is a *constraint*, not an inclusion filter: for each adjacent pair in the list, a match is excluded only when the player bought **both** items but bought the later one first. Builds missing either item are unaffected. Repeat the parameter for multiple independent orderings. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	corruptedItems := "corruptedItems_example" // string | How to count corrupted items (build 6712+: a T3/T4 upgrade that the Broker swapped for a corrupted version with the same item id). `exclude`: only normal purchases. `include`: corrupted purchases count as the normal item. `only`: only corrupted purchases, so each row describes the corrupted variant of `item_id`. Compare it with the same request using `exclude`. Corrupted items only exist in matches from 2026-09-29 on, so `only` ignores earlier time and match-id bounds. `include` and `only` skip the pre-aggregated rollups, so those requests are slower. **Default:** `exclude`, or `include` if the deprecated `include_corrupted_items=true` is set. (optional)
	includeCorruptedItems := true // bool | Deprecated alias of `corrupted_items=include`. `corrupted_items` takes precedence when both are set. (optional) (default to false)
	enhancedItems := "enhancedItems_example" // string | How to count enhanced items (Street Brawl only: a draft pick that is the enhanced version of an upgrade, with the same item id). `include`: enhanced purchases count as the normal item. `exclude`: only normal purchases. `only`: only enhanced purchases, so each row describes the enhanced variant of `item_id`. Compare it with the same request using `exclude`. Matches before 2026-04-08 do not record which purchases were enhanced, so `exclude` and `only` ignore earlier time and match-id bounds. `exclude` and `only` require `game_mode=street_brawl` and skip the pre-aggregated rollups, so those requests are slower. **Default:** `include`. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.ItemStats(context.Background()).Bucket(bucket).GameMode(gameMode).MatchMode(matchMode).HeroIds(heroIds).HeroId(heroId).EnemyHeroIds(enemyHeroIds).EnemyHeroIdsAllMatch(enemyHeroIdsAllMatch).MinEnemyNetworth(minEnemyNetworth).MaxEnemyNetworth(maxEnemyNetworth).SameLaneFilter(sameLaneFilter).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).HeroBuildId(heroBuildId).MinMatches(minMatches).MaxMatches(maxMatches).AccountId(accountId).AccountIds(accountIds).MinBoughtAtS(minBoughtAtS).MaxBoughtAtS(maxBoughtAtS).ItemOrder(itemOrder).CorruptedItems(corruptedItems).IncludeCorruptedItems(includeCorruptedItems).EnhancedItems(enhancedItems).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.ItemStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `ItemStats`: []ItemStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.ItemStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiItemStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **heroId** | **int64** | Filter matches based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **enemyHeroIds** | **string** | Filter to matches where one or more of these heroes were on the opposing team. Comma separated. When set, returns \&quot;what items beat hero(es) X?\&quot; stats. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **enemyHeroIdsAllMatch** | **bool** | When &#x60;true&#x60;, requires *all* of the specified &#x60;enemy_hero_ids&#x60; to be on the same enemy team. When &#x60;false&#x60; (default), matches if *any* of the specified hero(es) are on the enemy team. Ignored when &#x60;enemy_hero_ids&#x60; is unset. | 
 **minEnemyNetworth** | **int64** | Filter the specified enemy hero(es) by their final net worth. Ignored when &#x60;enemy_hero_ids&#x60; is unset. | 
 **maxEnemyNetworth** | **int64** | Filter the specified enemy hero(es) by their final net worth. Ignored when &#x60;enemy_hero_ids&#x60; is unset. | 
 **sameLaneFilter** | **bool** | When &#x60;true&#x60;, only counts buyers in the same &#x60;assigned_lane&#x60; as one of the specified enemy heroes. Ignored when &#x60;enemy_hero_ids&#x60; is unset. **Default:** &#x60;false&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **heroBuildId** | **int64** | Only players who started the match with this hero build selected (the first build they had selected when the game started). Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 
 **minMatches** | **int64** | The minimum number of matches played for an item to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of matches played for an item to be included in the response. | 
 **accountId** | **int64** | Filter for matches with a specific player account ID. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **minBoughtAtS** | **int64** | Filter items bought after this game time (seconds). | 
 **maxBoughtAtS** | **int64** | Filter items bought before this game time (seconds). | 
 **itemOrder** | **[]string** | Filter by purchase order. Each value is a comma-separated, ordered list of item ids (e.g. &#x60;1396247347,3977876567&#x60;). This is a *constraint*, not an inclusion filter: for each adjacent pair in the list, a match is excluded only when the player bought **both** items but bought the later one first. Builds missing either item are unaffected. Repeat the parameter for multiple independent orderings. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **corruptedItems** | **string** | How to count corrupted items (build 6712+: a T3/T4 upgrade that the Broker swapped for a corrupted version with the same item id). &#x60;exclude&#x60;: only normal purchases. &#x60;include&#x60;: corrupted purchases count as the normal item. &#x60;only&#x60;: only corrupted purchases, so each row describes the corrupted variant of &#x60;item_id&#x60;. Compare it with the same request using &#x60;exclude&#x60;. Corrupted items only exist in matches from 2026-09-29 on, so &#x60;only&#x60; ignores earlier time and match-id bounds. &#x60;include&#x60; and &#x60;only&#x60; skip the pre-aggregated rollups, so those requests are slower. **Default:** &#x60;exclude&#x60;, or &#x60;include&#x60; if the deprecated &#x60;include_corrupted_items&#x3D;true&#x60; is set. | 
 **includeCorruptedItems** | **bool** | Deprecated alias of &#x60;corrupted_items&#x3D;include&#x60;. &#x60;corrupted_items&#x60; takes precedence when both are set. | [default to false]
 **enhancedItems** | **string** | How to count enhanced items (Street Brawl only: a draft pick that is the enhanced version of an upgrade, with the same item id). &#x60;include&#x60;: enhanced purchases count as the normal item. &#x60;exclude&#x60;: only normal purchases. &#x60;only&#x60;: only enhanced purchases, so each row describes the enhanced variant of &#x60;item_id&#x60;. Compare it with the same request using &#x60;exclude&#x60;. Matches before 2026-04-08 do not record which purchases were enhanced, so &#x60;exclude&#x60; and &#x60;only&#x60; ignore earlier time and match-id bounds. &#x60;exclude&#x60; and &#x60;only&#x60; require &#x60;game_mode&#x3D;street_brawl&#x60; and skip the pre-aggregated rollups, so those requests are slower. **Default:** &#x60;include&#x60;. | 

### Return type

[**[]ItemStats**](ItemStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## ItemWpaStats

> []ItemWpaStats ItemWpaStats(ctx).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).HalfLifeDays(halfLifeDays).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).HeroIds(heroIds).MinBoughtAtS(minBoughtAtS).MaxBoughtAtS(maxBoughtAtS).ItemIds(itemIds).MinPurchases(minPurchases).Execute()

Item WPA Stats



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
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. See [`WpaBucket`]. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the first one. **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the last one. **Default:** now. At most 62 days after `min_unix_timestamp`. (optional)
	halfLifeDays := float64(1.2) // float64 | Age decay: a day's purchases weigh `2^(-days before the last day / half_life_days)`, so the numbers follow balance changes without a hard cut. `0` weighs every day equally. **Default:** the half-life calibrated from how fast item values drift (see the description). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved, at tier resolution (the subtier is ignored). Setting a badge filter leaves out unranked matches, which have no badge. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | See `min_average_badge`. (optional)
	heroIds := "heroIds_example" // string | Only purchases by these heroes, comma separated. Without `bucket=hero` this is the item's WPA among these heroes (compared with other purchases by these heroes). See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	minBoughtAtS := int64(789) // int64 | Only purchases at or after this game time (seconds). Purchase times are kept in 5-minute buckets: a bucket counts when it starts within `[min_bought_at_s, max_bought_at_s)`. (optional)
	maxBoughtAtS := int64(789) // int64 | Only purchases before this game time (seconds). See `min_bought_at_s`. (optional)
	itemIds := "itemIds_example" // string | Only return these items, comma separated. Does not change any value: every item is still compared with all other purchases. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	minPurchases := int64(789) // int64 | Only return rows with at least this many purchases. Rows with few purchases have wide intervals and extreme values. **Default:** 20. (optional) (default to 20)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.ItemWpaStats(context.Background()).Bucket(bucket).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).HalfLifeDays(halfLifeDays).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).HeroIds(heroIds).MinBoughtAtS(minBoughtAtS).MaxBoughtAtS(maxBoughtAtS).ItemIds(itemIds).MinPurchases(minPurchases).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.ItemWpaStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `ItemWpaStats`: []ItemWpaStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.ItemWpaStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiItemWpaStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. See [&#x60;WpaBucket&#x60;]. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the first one. **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the last one. **Default:** now. At most 62 days after &#x60;min_unix_timestamp&#x60;. | 
 **halfLifeDays** | **float64** | Age decay: a day&#39;s purchases weigh &#x60;2^(-days before the last day / half_life_days)&#x60;, so the numbers follow balance changes without a hard cut. &#x60;0&#x60; weighs every day equally. **Default:** the half-life calibrated from how fast item values drift (see the description). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved, at tier resolution (the subtier is ignored). Setting a badge filter leaves out unranked matches, which have no badge. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | See &#x60;min_average_badge&#x60;. | 
 **heroIds** | **string** | Only purchases by these heroes, comma separated. Without &#x60;bucket&#x3D;hero&#x60; this is the item&#39;s WPA among these heroes (compared with other purchases by these heroes). See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **minBoughtAtS** | **int64** | Only purchases at or after this game time (seconds). Purchase times are kept in 5-minute buckets: a bucket counts when it starts within &#x60;[min_bought_at_s, max_bought_at_s)&#x60;. | 
 **maxBoughtAtS** | **int64** | Only purchases before this game time (seconds). See &#x60;min_bought_at_s&#x60;. | 
 **itemIds** | **string** | Only return these items, comma separated. Does not change any value: every item is still compared with all other purchases. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **minPurchases** | **int64** | Only return rows with at least this many purchases. Rows with few purchases have wide intervals and extreme values. **Default:** 20. | [default to 20]

### Return type

[**[]ItemWpaStats**](ItemWpaStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## KillDeathStats

> []KillDeathStats KillDeathStats(ctx).Team(team).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).AccountIds(accountIds).HeroIds(heroIds).MinNetworth(minNetworth).MaxNetworth(maxNetworth).IsHighSkillRangeParties(isHighSkillRangeParties).IsLowPriPool(isLowPriPool).IsNewPlayerPool(isNewPlayerPool).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinKillsPerRaster(minKillsPerRaster).MaxKillsPerRaster(maxKillsPerRaster).MinDeathsPerRaster(minDeathsPerRaster).MaxDeathsPerRaster(maxDeathsPerRaster).MinGameTimeS(minGameTimeS).MaxGameTimeS(maxGameTimeS).Execute()

Kill Death Stats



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
	team := int32(56) // int32 | Filter by team number. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	accountIds := []int64{int64(123)} // []int64 | Filter matches by account IDs of players that participated in the match. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	isHighSkillRangeParties := true // bool | Filter matches based on whether they are in the high skill range. (optional)
	isLowPriPool := true // bool | Filter matches based on whether they are in the low priority pool. (optional)
	isNewPlayerPool := true // bool | Filter matches based on whether they are in the new player pool. (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minKillsPerRaster := int64(789) // int64 | Filter Raster cells based on minimum kills. (optional)
	maxKillsPerRaster := int64(789) // int64 | Filter Raster cells based on maximum kills. (optional)
	minDeathsPerRaster := int64(789) // int64 | Filter Raster cells based on minimum deaths. (optional)
	maxDeathsPerRaster := int64(789) // int64 | Filter Raster cells based on maximum deaths. (optional)
	minGameTimeS := int32(56) // int32 | Filter kills based on their game time. (optional)
	maxGameTimeS := int32(56) // int32 | Filter kills based on their game time. (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.KillDeathStats(context.Background()).Team(team).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).AccountIds(accountIds).HeroIds(heroIds).MinNetworth(minNetworth).MaxNetworth(maxNetworth).IsHighSkillRangeParties(isHighSkillRangeParties).IsLowPriPool(isLowPriPool).IsNewPlayerPool(isNewPlayerPool).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinKillsPerRaster(minKillsPerRaster).MaxKillsPerRaster(maxKillsPerRaster).MinDeathsPerRaster(minDeathsPerRaster).MaxDeathsPerRaster(maxDeathsPerRaster).MinGameTimeS(minGameTimeS).MaxGameTimeS(maxGameTimeS).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.KillDeathStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `KillDeathStats`: []KillDeathStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.KillDeathStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiKillDeathStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **team** | **int32** | Filter by team number. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **accountIds** | **[]int64** | Filter matches by account IDs of players that participated in the match. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **isHighSkillRangeParties** | **bool** | Filter matches based on whether they are in the high skill range. | 
 **isLowPriPool** | **bool** | Filter matches based on whether they are in the low priority pool. | 
 **isNewPlayerPool** | **bool** | Filter matches based on whether they are in the new player pool. | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minKillsPerRaster** | **int64** | Filter Raster cells based on minimum kills. | 
 **maxKillsPerRaster** | **int64** | Filter Raster cells based on maximum kills. | 
 **minDeathsPerRaster** | **int64** | Filter Raster cells based on minimum deaths. | 
 **maxDeathsPerRaster** | **int64** | Filter Raster cells based on maximum deaths. | 
 **minGameTimeS** | **int32** | Filter kills based on their game time. | 
 **maxGameTimeS** | **int32** | Filter kills based on their game time. | 

### Return type

[**[]KillDeathStats**](KillDeathStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## LaneMatchupStats

> []LaneMatchupStats LaneMatchupStats(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).SampleTimeS(sampleTimeS).AssignedLanes(assignedLanes).HeroIds(heroIds).EnemyHeroIds(enemyHeroIds).Stats(stats).GroupBy(groupBy).MinMatches(minMatches).MaxMatches(maxMatches).AccountIds(accountIds).Execute()

Lane Matchup Stats (Subject to Change)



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	sampleTimeS := int64(789) // int64 | Seconds into the match the stat readings are taken at. **Default:** 900. Matchups whose match ended earlier are still counted in `wins` and `matches_played`, but contribute no reading; `sample_matches` reports how many did. (optional) (default to 900)
	assignedLanes := "assignedLanes_example" // string | Comma separated list of `assigned_lane` values to restrict the response to. See the `lane_info` array of <https://api.deadlock-api.com/v1/assets/generic-data>. (optional)
	heroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	enemyHeroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	stats := "stats_example" // string | Comma separated list of extra per-tick stats to report, at most 8. **Default:** none. (optional)
	groupBy := "groupBy_example" // string | Comma separated list of dimensions to group by. Valid values: `assigned_lane`, `hero_ids`, `enemy_hero_ids`. **Default:** all three. (optional)
	minMatches := int64(789) // int64 | The minimum number of lane matchups behind a row for it to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of lane matchups behind a row for it to be included in the response. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.LaneMatchupStats(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).SampleTimeS(sampleTimeS).AssignedLanes(assignedLanes).HeroIds(heroIds).EnemyHeroIds(enemyHeroIds).Stats(stats).GroupBy(groupBy).MinMatches(minMatches).MaxMatches(maxMatches).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.LaneMatchupStats``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `LaneMatchupStats`: []LaneMatchupStats
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.LaneMatchupStats`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiLaneMatchupStatsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **sampleTimeS** | **int64** | Seconds into the match the stat readings are taken at. **Default:** 900. Matchups whose match ended earlier are still counted in &#x60;wins&#x60; and &#x60;matches_played&#x60;, but contribute no reading; &#x60;sample_matches&#x60; reports how many did. | [default to 900]
 **assignedLanes** | **string** | Comma separated list of &#x60;assigned_lane&#x60; values to restrict the response to. See the &#x60;lane_info&#x60; array of &lt;https://api.deadlock-api.com/v1/assets/generic-data&gt;. | 
 **heroIds** | **[]int64** | Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **enemyHeroIds** | **[]int64** | Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **stats** | **string** | Comma separated list of extra per-tick stats to report, at most 8. **Default:** none. | 
 **groupBy** | **string** | Comma separated list of dimensions to group by. Valid values: &#x60;assigned_lane&#x60;, &#x60;hero_ids&#x60;, &#x60;enemy_hero_ids&#x60;. **Default:** all three. | 
 **minMatches** | **int64** | The minimum number of lane matchups behind a row for it to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of lane matchups behind a row for it to be included in the response. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]LaneMatchupStats**](LaneMatchupStats.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## LaneSoulCurve

> []LaneSoulCurve LaneSoulCurve(ctx).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinTimeS(minTimeS).MaxTimeS(maxTimeS).AssignedLanes(assignedLanes).HeroIds(heroIds).EnemyHeroIds(enemyHeroIds).Stats(stats).GroupBy(groupBy).MinMatches(minMatches).MaxMatches(maxMatches).AccountIds(accountIds).Execute()

Lane Soul Curve (Subject to Change)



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
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	minTimeS := int64(789) // int64 | Earliest sample to return, in seconds into the match. **Default:** 180. (optional) (default to 180)
	maxTimeS := int64(789) // int64 | Latest sample to return, in seconds into the match. Omit to follow every matchup to the end of its match. (optional)
	assignedLanes := "assignedLanes_example" // string | Comma separated list of `assigned_lane` values to restrict the response to. See the `lane_info` array of <https://api.deadlock-api.com/v1/assets/generic-data>. (optional)
	heroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	enemyHeroIds := []int64{int64(123)} // []int64 | Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	stats := "stats_example" // string | Comma separated list of extra per-tick stats to return curves for, at most 8. **Default:** none. (optional)
	groupBy := "groupBy_example" // string | Comma separated list of dimensions to group by. Valid values: `assigned_lane`, `hero_ids`, `enemy_hero_ids`. **Default:** all three. (optional)
	minMatches := int64(789) // int64 | The minimum number of lane matchups behind a row for it to be included in the response. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of lane matchups behind a row for it to be included in the response. (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.LaneSoulCurve(context.Background()).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MinTimeS(minTimeS).MaxTimeS(maxTimeS).AssignedLanes(assignedLanes).HeroIds(heroIds).EnemyHeroIds(enemyHeroIds).Stats(stats).GroupBy(groupBy).MinMatches(minMatches).MaxMatches(maxMatches).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.LaneSoulCurve``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `LaneSoulCurve`: []LaneSoulCurve
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.LaneSoulCurve`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiLaneSoulCurveRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **minTimeS** | **int64** | Earliest sample to return, in seconds into the match. **Default:** 180. | [default to 180]
 **maxTimeS** | **int64** | Latest sample to return, in seconds into the match. Omit to follow every matchup to the end of its match. | 
 **assignedLanes** | **string** | Comma separated list of &#x60;assigned_lane&#x60; values to restrict the response to. See the &#x60;lane_info&#x60; array of &lt;https://api.deadlock-api.com/v1/assets/generic-data&gt;. | 
 **heroIds** | **[]int64** | Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **enemyHeroIds** | **[]int64** | Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **stats** | **string** | Comma separated list of extra per-tick stats to return curves for, at most 8. **Default:** none. | 
 **groupBy** | **string** | Comma separated list of dimensions to group by. Valid values: &#x60;assigned_lane&#x60;, &#x60;hero_ids&#x60;, &#x60;enemy_hero_ids&#x60;. **Default:** all three. | 
 **minMatches** | **int64** | The minimum number of lane matchups behind a row for it to be included in the response. | [default to 20]
 **maxMatches** | **int64** | The maximum number of lane matchups behind a row for it to be included in the response. | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]LaneSoulCurve**](LaneSoulCurve.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## PlayerPerformanceCurve

> []PlayerPerformanceCurvePoint PlayerPerformanceCurve(ctx).Bucket(bucket).Resolution(resolution).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).HeroIds(heroIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountIds(accountIds).Execute()

Player Performance Curve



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
	bucket := "bucket_example" // string | Split the curve by a field. With `avg_badge` the response holds one curve per average badge, each point with the badge in `bucket`, ordered by badge and then `game_time`. (optional)
	resolution := int32(56) // int32 | Resolution for relative game times in percent (0-100). **Default:** 10 (buckets of 10%). Set to **0** to use absolute game time (seconds). (optional) (default to 10)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	heroBuildId := int64(789) // int64 | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.PlayerPerformanceCurve(context.Background()).Bucket(bucket).Resolution(resolution).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).HeroIds(heroIds).HeroBuildId(heroBuildId).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.PlayerPerformanceCurve``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `PlayerPerformanceCurve`: []PlayerPerformanceCurvePoint
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.PlayerPerformanceCurve`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiPlayerPerformanceCurveRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **string** | Split the curve by a field. With &#x60;avg_badge&#x60; the response holds one curve per average badge, each point with the badge in &#x60;bucket&#x60;, ordered by badge and then &#x60;game_time&#x60;. | 
 **resolution** | **int32** | Resolution for relative game times in percent (0-100). **Default:** 10 (buckets of 10%). Set to **0** to use absolute game time (seconds). | [default to 10]
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **heroBuildId** | **int64** | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]PlayerPerformanceCurvePoint**](PlayerPerformanceCurvePoint.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## PlayerScoreboard

> []PlayerEntry PlayerScoreboard(ctx).SortBy(sortBy).SortDirection(sortDirection).GameMode(gameMode).MatchMode(matchMode).HeroId(heroId).HeroBuildId(heroBuildId).MinMatches(minMatches).MaxMatches(maxMatches).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Start(start).Limit(limit).AccountIds(accountIds).Execute()

Player Scoreboard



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
	sortBy := "sortBy_example" // string | The field to sort by.
	sortDirection := "sortDirection_example" // string | The direction to sort players in. (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	heroId := int64(789) // int64 | Filter matches based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	heroBuildId := int64(789) // int64 | Only matches the player started with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
	minMatches := int64(789) // int64 | The minimum number of matches played for a player to be included in the scoreboard. (optional) (default to 20)
	maxMatches := int64(789) // int64 | The maximum number of matches played for a player to be included in the scoreboard. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	start := int64(789) // int64 | The rank to start fetching players from (1-based, like `rank`). (optional)
	limit := int32(56) // int32 | The maximum number of players to fetch. (optional) (default to 100)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.PlayerScoreboard(context.Background()).SortBy(sortBy).SortDirection(sortDirection).GameMode(gameMode).MatchMode(matchMode).HeroId(heroId).HeroBuildId(heroBuildId).MinMatches(minMatches).MaxMatches(maxMatches).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).Start(start).Limit(limit).AccountIds(accountIds).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.PlayerScoreboard``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `PlayerScoreboard`: []PlayerEntry
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.PlayerScoreboard`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiPlayerScoreboardRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sortBy** | **string** | The field to sort by. | 
 **sortDirection** | **string** | The direction to sort players in. | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **heroId** | **int64** | Filter matches based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **heroBuildId** | **int64** | Only matches the player started with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | 
 **minMatches** | **int64** | The minimum number of matches played for a player to be included in the scoreboard. | [default to 20]
 **maxMatches** | **int64** | The maximum number of matches played for a player to be included in the scoreboard. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **start** | **int64** | The rank to start fetching players from (1-based, like &#x60;rank&#x60;). | 
 **limit** | **int32** | The maximum number of players to fetch. | [default to 100]
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 

### Return type

[**[]PlayerEntry**](PlayerEntry.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)


## PlayerStatsMetrics

> PlayerStatsMetricsResponse PlayerStatsMetrics(ctx).Bucket(bucket).HeroIds(heroIds).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MaxMatches(maxMatches).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountIds(accountIds).IncludeBuffMetrics(includeBuffMetrics).IncludePrebaseMetrics(includePrebaseMetrics).Execute()

Player Stats Metrics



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
	bucket := "bucket_example" // string | Bucket allows you to group the stats by a specific field. (optional)
	heroIds := "heroIds_example" // string | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	gameMode := "gameMode_example" // string | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to "normal")
	matchMode := "matchMode_example" // string | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
	minUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1796169600)
	maxUnixTimestamp := int64(789) // int64 | Filter matches based on their start time (Unix timestamp). (optional)
	minDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	maxDurationS := int32(56) // int32 | Filter matches based on their duration in seconds (up to 7000s). (optional)
	minNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	maxNetworth := int64(789) // int64 | Filter players based on their final net worth. (optional)
	minAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	maxAverageBadge := int32(56) // int32 | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
	minMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatchId := int64(789) // int64 | Filter matches based on their ID. (optional)
	maxMatches := int64(789) // int64 | The maximum number of matches to analyze. (optional)
	includeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	excludeItemIds := []int64{int64(123)} // []int64 | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
	abilityOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
	abilityUnlockOrderPrefix := []int64{int64(123)} // []int64 | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
	accountIds := []int64{int64(123)} // []int64 | Comma separated list of account ids to include (optional)
	includeBuffMetrics := true // bool | Also return the permanent buff (power-up) pickup metrics `permanent_buffs`, `permanent_buffs_per_min` and `first_permanent_buff_time_s`. Off by default because the buff columns are not in the per-hero projection, which roughly doubles the cost of hero-filtered requests. `first_permanent_buff_time_s` only covers matches since build 6712 (2026-09-29), which record pickup times; its values are `null` when the filter matches none of them. (optional) (default to false)
	includePrebaseMetrics := true // bool | Also return `prebase_boss_damage`: the objective damage a player dealt before the first enemy base structure (base guardian, shrine or patron) fell. Off by default because its column is not in the per-hero projection, like the buff metrics' columns. It is an estimate: matches record objective damage only every 3 to 5 minutes, so the interval in which the base fell is split in proportion to time. Its values are `null` when the filter matches no `normal` game mode match. (optional) (default to false)

	configuration := openapiclient.NewConfiguration()
	apiClient := openapiclient.NewAPIClient(configuration)
	resp, r, err := apiClient.AnalyticsAPI.PlayerStatsMetrics(context.Background()).Bucket(bucket).HeroIds(heroIds).GameMode(gameMode).MatchMode(matchMode).MinUnixTimestamp(minUnixTimestamp).MaxUnixTimestamp(maxUnixTimestamp).MinDurationS(minDurationS).MaxDurationS(maxDurationS).MinNetworth(minNetworth).MaxNetworth(maxNetworth).MinAverageBadge(minAverageBadge).MaxAverageBadge(maxAverageBadge).MinMatchId(minMatchId).MaxMatchId(maxMatchId).MaxMatches(maxMatches).IncludeItemIds(includeItemIds).ExcludeItemIds(excludeItemIds).AbilityOrderPrefix(abilityOrderPrefix).AbilityUnlockOrderPrefix(abilityUnlockOrderPrefix).AccountIds(accountIds).IncludeBuffMetrics(includeBuffMetrics).IncludePrebaseMetrics(includePrebaseMetrics).Execute()
	if err != nil {
		fmt.Fprintf(os.Stderr, "Error when calling `AnalyticsAPI.PlayerStatsMetrics``: %v\n", err)
		fmt.Fprintf(os.Stderr, "Full HTTP response: %v\n", r)
	}
	// response from `PlayerStatsMetrics`: PlayerStatsMetricsResponse
	fmt.Fprintf(os.Stdout, "Response from `AnalyticsAPI.PlayerStatsMetrics`: %v\n", resp)
}
```

### Path Parameters



### Other Parameters

Other parameters are passed through a pointer to a apiPlayerStatsMetricsRequest struct via the builder pattern


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **string** | Bucket allows you to group the stats by a specific field. | 
 **heroIds** | **string** | Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **gameMode** | **string** | Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [default to &quot;normal&quot;]
 **matchMode** | **string** | Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | 
 **minUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [default to 1796169600]
 **maxUnixTimestamp** | **int64** | Filter matches based on their start time (Unix timestamp). | 
 **minDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **maxDurationS** | **int32** | Filter matches based on their duration in seconds (up to 7000s). | 
 **minNetworth** | **int64** | Filter players based on their final net worth. | 
 **maxNetworth** | **int64** | Filter players based on their final net worth. | 
 **minAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **maxAverageBadge** | **int32** | Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | 
 **minMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatchId** | **int64** | Filter matches based on their ID. | 
 **maxMatches** | **int64** | The maximum number of matches to analyze. | 
 **includeItemIds** | **[]int64** | Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **excludeItemIds** | **[]int64** | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
 **abilityOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | 
 **abilityUnlockOrderPrefix** | **[]int64** | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **accountIds** | **[]int64** | Comma separated list of account ids to include | 
 **includeBuffMetrics** | **bool** | Also return the permanent buff (power-up) pickup metrics &#x60;permanent_buffs&#x60;, &#x60;permanent_buffs_per_min&#x60; and &#x60;first_permanent_buff_time_s&#x60;. Off by default because the buff columns are not in the per-hero projection, which roughly doubles the cost of hero-filtered requests. &#x60;first_permanent_buff_time_s&#x60; only covers matches since build 6712 (2026-09-29), which record pickup times; its values are &#x60;null&#x60; when the filter matches none of them. | [default to false]
 **includePrebaseMetrics** | **bool** | Also return &#x60;prebase_boss_damage&#x60;: the objective damage a player dealt before the first enemy base structure (base guardian, shrine or patron) fell. Off by default because its column is not in the per-hero projection, like the buff metrics&#39; columns. It is an estimate: matches record objective damage only every 3 to 5 minutes, so the interval in which the base fell is split in proportion to time. Its values are &#x60;null&#x60; when the filter matches no &#x60;normal&#x60; game mode match. | [default to false]

### Return type

[**PlayerStatsMetricsResponse**](PlayerStatsMetricsResponse.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints)
[[Back to Model list]](../README.md#documentation-for-models)
[[Back to README]](../README.md)

