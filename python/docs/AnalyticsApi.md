# deadlock_api_client.AnalyticsApi

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**ability_max_first_stats**](AnalyticsApi.md#ability_max_first_stats) | **GET** /v1/analytics/ability-max-first-stats | Ability Max First Stats
[**ability_order_stats**](AnalyticsApi.md#ability_order_stats) | **GET** /v1/analytics/ability-order-stats | Ability Order Stats
[**ability_order_tree**](AnalyticsApi.md#ability_order_tree) | **GET** /v1/analytics/ability-order-tree | Ability Order Tree
[**badge_distribution**](AnalyticsApi.md#badge_distribution) | **GET** /v1/analytics/badge-distribution | Badge Distribution
[**buff_stats**](AnalyticsApi.md#buff_stats) | **GET** /v1/analytics/buff-stats | Buff Stats
[**build_item_stats**](AnalyticsApi.md#build_item_stats) | **GET** /v1/analytics/build-item-stats | Build Item Stats
[**game_stats**](AnalyticsApi.md#game_stats) | **GET** /v1/analytics/game-stats | Game Stats
[**hero_ban_stats**](AnalyticsApi.md#hero_ban_stats) | **GET** /v1/analytics/hero-ban-stats | Hero Ban Stats
[**hero_build_stats**](AnalyticsApi.md#hero_build_stats) | **GET** /v1/analytics/hero-build-stats/{hero_id} | Hero Build Stats (one hero)
[**hero_build_stats_by_heroes**](AnalyticsApi.md#hero_build_stats_by_heroes) | **GET** /v1/analytics/hero-build-stats | Hero Build Stats
[**hero_comb_stats**](AnalyticsApi.md#hero_comb_stats) | **GET** /v1/analytics/hero-comb-stats | Hero Comb Stats
[**hero_counters_stats**](AnalyticsApi.md#hero_counters_stats) | **GET** /v1/analytics/hero-counter-stats | Hero Counter Stats
[**hero_scoreboard**](AnalyticsApi.md#hero_scoreboard) | **GET** /v1/analytics/scoreboards/heroes | Hero Scoreboard
[**hero_stats**](AnalyticsApi.md#hero_stats) | **GET** /v1/analytics/hero-stats | Hero Stats
[**hero_swap_stats**](AnalyticsApi.md#hero_swap_stats) | **GET** /v1/analytics/hero-swap-stats | Hero Swap Stats
[**hero_synergies_stats**](AnalyticsApi.md#hero_synergies_stats) | **GET** /v1/analytics/hero-synergy-stats | Hero Synergy Stats
[**item_flow_stats**](AnalyticsApi.md#item_flow_stats) | **GET** /v1/analytics/item-flow-stats | Item Flow Stats
[**item_permutation_stats**](AnalyticsApi.md#item_permutation_stats) | **GET** /v1/analytics/item-permutation-stats | Item Permutation Stats
[**item_stats**](AnalyticsApi.md#item_stats) | **GET** /v1/analytics/item-stats | Item Stats
[**item_wpa_stats**](AnalyticsApi.md#item_wpa_stats) | **GET** /v1/analytics/item-wpa-stats | Item WPA Stats
[**kill_death_stats**](AnalyticsApi.md#kill_death_stats) | **GET** /v1/analytics/kill-death-stats | Kill Death Stats
[**lane_matchup_stats**](AnalyticsApi.md#lane_matchup_stats) | **GET** /v1/analytics/lane-matchup-stats | Lane Matchup Stats (Subject to Change)
[**lane_soul_curve**](AnalyticsApi.md#lane_soul_curve) | **GET** /v1/analytics/lane-soul-curve | Lane Soul Curve (Subject to Change)
[**player_performance_curve**](AnalyticsApi.md#player_performance_curve) | **GET** /v1/analytics/player-performance-curve | Player Performance Curve
[**player_scoreboard**](AnalyticsApi.md#player_scoreboard) | **GET** /v1/analytics/scoreboards/players | Player Scoreboard
[**player_stats_metrics**](AnalyticsApi.md#player_stats_metrics) | **GET** /v1/analytics/player-stats/metrics | Player Stats Metrics


# **ability_max_first_stats**
> List[AnalyticsAbilityMaxFirstStats] ability_max_first_stats(hero_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_ability_upgrades=min_ability_upgrades, max_ability_upgrades=max_ability_upgrades, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)

Ability Max First Stats


Retrieves which ability the players of a hero max first: one row per ability, with every player whose upgrade order
unlocks and upgrades it three times before any other ability, and one row (`ability_id` null) for the players who maxed
none. Every player is in exactly one row, so the rows add up to all the hero's players, and `min_matches` never drops
the null row. Unlike summing `/ability-order-tree` nodes, no player is lost to `min_matches` on a rare order.

In `street_brawl`, ability points come in blocks, and the upgrades within one block are sorted by ability id.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.analytics_ability_max_first_stats import AnalyticsAbilityMaxFirstStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    hero_id = 56 # int | See more: <https://api.deadlock-api.com/v1/assets/heroes>
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_ability_upgrades = 56 # int | Filter players based on their minimum number of ability upgrades over the whole match. (optional)
    max_ability_upgrades = 56 # int | Filter players based on their maximum number of ability upgrades over the whole match. (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_matches = 10 # int | The minimum number of matches played for an ability order (on `/ability-order-tree`: an order prefix, on `/ability-max-first-stats`: an ability) to be included in the response. (optional) (default to 10)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    hero_build_id = 56 # int | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

    try:
        # Ability Max First Stats
        api_response = api_instance.ability_max_first_stats(hero_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_ability_upgrades=min_ability_upgrades, max_ability_upgrades=max_ability_upgrades, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)
        print("The response of AnalyticsApi->ability_max_first_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->ability_max_first_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **hero_id** | **int**| See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_ability_upgrades** | **int**| Filter players based on their minimum number of ability upgrades over the whole match. | [optional] 
 **max_ability_upgrades** | **int**| Filter players based on their maximum number of ability upgrades over the whole match. | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_matches** | **int**| The minimum number of matches played for an ability order (on &#x60;/ability-order-tree&#x60;: an order prefix, on &#x60;/ability-max-first-stats&#x60;: an ability) to be included in the response. | [optional] [default to 10]
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **hero_build_id** | **int**| Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 

### Return type

[**List[AnalyticsAbilityMaxFirstStats]**](AnalyticsAbilityMaxFirstStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ability Max First Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch ability max first stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ability_order_stats**
> List[AnalyticsAbilityOrderStats] ability_order_stats(hero_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_ability_upgrades=min_ability_upgrades, max_ability_upgrades=max_ability_upgrades, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)

Ability Order Stats


Retrieves statistics for the ability order of a hero.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.analytics_ability_order_stats import AnalyticsAbilityOrderStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    hero_id = 56 # int | See more: <https://api.deadlock-api.com/v1/assets/heroes>
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_ability_upgrades = 56 # int | Filter players based on their minimum number of ability upgrades over the whole match. (optional)
    max_ability_upgrades = 56 # int | Filter players based on their maximum number of ability upgrades over the whole match. (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_matches = 10 # int | The minimum number of matches played for an ability order (on `/ability-order-tree`: an order prefix, on `/ability-max-first-stats`: an ability) to be included in the response. (optional) (default to 10)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    hero_build_id = 56 # int | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

    try:
        # Ability Order Stats
        api_response = api_instance.ability_order_stats(hero_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_ability_upgrades=min_ability_upgrades, max_ability_upgrades=max_ability_upgrades, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)
        print("The response of AnalyticsApi->ability_order_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->ability_order_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **hero_id** | **int**| See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_ability_upgrades** | **int**| Filter players based on their minimum number of ability upgrades over the whole match. | [optional] 
 **max_ability_upgrades** | **int**| Filter players based on their maximum number of ability upgrades over the whole match. | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_matches** | **int**| The minimum number of matches played for an ability order (on &#x60;/ability-order-tree&#x60;: an order prefix, on &#x60;/ability-max-first-stats&#x60;: an ability) to be included in the response. | [optional] [default to 10]
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **hero_build_id** | **int**| Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 

### Return type

[**List[AnalyticsAbilityOrderStats]**](AnalyticsAbilityOrderStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ability Order Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch ability order stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **ability_order_tree**
> List[AnalyticsAbilityOrderTreeNode] ability_order_tree(hero_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_ability_upgrades=min_ability_upgrades, max_ability_upgrades=max_ability_upgrades, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)

Ability Order Tree


Retrieves the ability upgrade orders of a hero as a tree: one node per order prefix, with the stats of every player
whose order starts with it. `min_matches` applies to each node, so a node counts all its players even when their full
orders are rare (which `/ability-order-stats`, grouping by full order, leaves out). A node's parent is always present.

In `street_brawl`, ability points come in blocks, and the upgrades within one block are sorted by ability id.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.analytics_ability_order_tree_node import AnalyticsAbilityOrderTreeNode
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    hero_id = 56 # int | See more: <https://api.deadlock-api.com/v1/assets/heroes>
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_ability_upgrades = 56 # int | Filter players based on their minimum number of ability upgrades over the whole match. (optional)
    max_ability_upgrades = 56 # int | Filter players based on their maximum number of ability upgrades over the whole match. (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_matches = 10 # int | The minimum number of matches played for an ability order (on `/ability-order-tree`: an order prefix, on `/ability-max-first-stats`: an ability) to be included in the response. (optional) (default to 10)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    hero_build_id = 56 # int | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

    try:
        # Ability Order Tree
        api_response = api_instance.ability_order_tree(hero_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_ability_upgrades=min_ability_upgrades, max_ability_upgrades=max_ability_upgrades, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)
        print("The response of AnalyticsApi->ability_order_tree:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->ability_order_tree: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **hero_id** | **int**| See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_ability_upgrades** | **int**| Filter players based on their minimum number of ability upgrades over the whole match. | [optional] 
 **max_ability_upgrades** | **int**| Filter players based on their maximum number of ability upgrades over the whole match. | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_matches** | **int**| The minimum number of matches played for an ability order (on &#x60;/ability-order-tree&#x60;: an order prefix, on &#x60;/ability-max-first-stats&#x60;: an ability) to be included in the response. | [optional] [default to 10]
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **hero_build_id** | **int**| Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 

### Return type

[**List[AnalyticsAbilityOrderTreeNode]**](AnalyticsAbilityOrderTreeNode.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Ability Order Tree |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch the ability order tree |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **badge_distribution**
> List[BadgeDistribution] badge_distribution(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, is_high_skill_range_parties=is_high_skill_range_parties, is_low_pri_pool=is_low_pri_pool, is_new_player_pool=is_new_player_pool, min_match_id=min_match_id, max_match_id=max_match_id)

Badge Distribution


This endpoint returns the player badge distribution.

`total_matches` counts matches by their average badge, while `unique_players` counts players by the
rank Valve reported at the end of their latest ranked match within the filtered range. Since only
ranked matches carry a rank, `unique_players` ignores the `match_mode` filter and always looks at
ranked matches.

Ranks exist only from the first ranked season on, so `min_unix_timestamp` is clamped to its start.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.badge_distribution import BadgeDistribution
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). Values below the start of the first ranked season (1785430800) are clamped to it. **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    is_high_skill_range_parties = True # bool | Filter matches based on whether they are in the high skill range. (optional)
    is_low_pri_pool = True # bool | Filter matches based on whether they are in the low priority pool. (optional)
    is_new_player_pool = True # bool | Filter matches based on whether they are in the new player pool. (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)

    try:
        # Badge Distribution
        api_response = api_instance.badge_distribution(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, is_high_skill_range_parties=is_high_skill_range_parties, is_low_pri_pool=is_low_pri_pool, is_new_player_pool=is_new_player_pool, min_match_id=min_match_id, max_match_id=max_match_id)
        print("The response of AnalyticsApi->badge_distribution:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->badge_distribution: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). Values below the start of the first ranked season (1785430800) are clamped to it. **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **is_high_skill_range_parties** | **bool**| Filter matches based on whether they are in the high skill range. | [optional] 
 **is_low_pri_pool** | **bool**| Filter matches based on whether they are in the low priority pool. | [optional] 
 **is_new_player_pool** | **bool**| Filter matches based on whether they are in the new player pool. | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 

### Return type

[**List[BadgeDistribution]**](BadgeDistribution.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Badge Distribution |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch badge distribution |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **buff_stats**
> List[AnalyticsBuffStats] buff_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_networth=min_networth, max_networth=max_networth, hero_ids=hero_ids, account_ids=account_ids)

Buff Stats


Retrieves pickup statistics per power-up buff type (e.g. `hp_permanent_pickup_lv2`): how often
players pick each one up and, for matches since build 6712 (2026-09-29), when they pick it up
and how much stat it grants.

Pickup counts cover every match. Pickup times and stat values are only recorded since build
6712, so `timed_matches`, `timed_pickups`, `total_stat_value` and the average times only cover
those matches. Temporary power-ups have no timings.

Buff display names, value units and graph colors: <https://api.deadlock-api.com/v1/assets/misc-entities>

Results are cached for **1 hour** based on the unique combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.analytics_buff_stats import AnalyticsBuffStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    hero_ids = [56] # List[int] | Comma separated list of hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Buff Stats
        api_response = api_instance.buff_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_networth=min_networth, max_networth=max_networth, hero_ids=hero_ids, account_ids=account_ids)
        print("The response of AnalyticsApi->buff_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->buff_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[AnalyticsBuffStats]**](AnalyticsBuffStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Buff Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch buff stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **build_item_stats**
> List[BuildItemStats] build_item_stats(hero_id=hero_id, min_last_updated_unix_timestamp=min_last_updated_unix_timestamp, max_last_updated_unix_timestamp=max_last_updated_unix_timestamp)

Build Item Stats


Retrieves item statistics from hero builds.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.build_item_stats import BuildItemStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    hero_id = 56 # int | Filter builds based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    min_last_updated_unix_timestamp = 1795996800 # int | Filter builds based on their last updated time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_last_updated_unix_timestamp = 56 # int | Filter builds based on their last updated time (Unix timestamp). (optional)

    try:
        # Build Item Stats
        api_response = api_instance.build_item_stats(hero_id=hero_id, min_last_updated_unix_timestamp=min_last_updated_unix_timestamp, max_last_updated_unix_timestamp=max_last_updated_unix_timestamp)
        print("The response of AnalyticsApi->build_item_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->build_item_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **hero_id** | **int**| Filter builds based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **min_last_updated_unix_timestamp** | **int**| Filter builds based on their last updated time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_last_updated_unix_timestamp** | **int**| Filter builds based on their last updated time (Unix timestamp). | [optional] 

### Return type

[**List[BuildItemStats]**](BuildItemStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Build Item Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch build item stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **game_stats**
> List[AnalyticsGameStats] game_stats(bucket=bucket, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_networth=min_networth, max_networth=max_networth, hero_ids=hero_ids, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_ids=account_ids)

Game Stats


Retrieves aggregate game-level statistics.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.analytics_game_stats import AnalyticsGameStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> Only works for `game_modes` with badge data (e.g. `normal`, not `street_brawl`). (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> Only works for `game_modes` with badge data (e.g. `normal`, not `street_brawl`). (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    hero_ids = [56] # List[int] | Comma separated list of hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Game Stats
        api_response = api_instance.game_stats(bucket=bucket, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_networth=min_networth, max_networth=max_networth, hero_ids=hero_ids, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_ids=account_ids)
        print("The response of AnalyticsApi->game_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->game_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; Only works for &#x60;game_modes&#x60; with badge data (e.g. &#x60;normal&#x60;, not &#x60;street_brawl&#x60;). | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; Only works for &#x60;game_modes&#x60; with badge data (e.g. &#x60;normal&#x60;, not &#x60;street_brawl&#x60;). | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[AnalyticsGameStats]**](AnalyticsGameStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Game Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch game stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_ban_stats**
> List[HeroBanStats] hero_ban_stats(game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id)

Hero Ban Stats


Retrieves ban statistics for each hero based on historical match data from demo analysis.

Only matches with successfully extracted ban data are included. `matches` counts them per bucket, so a hero's ban rate
is `bans / matches`. Matches where ban extraction failed (empty `banned_hero_ids`) are excluded entirely.

Results are cached for **1 hour** based on the combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_ban_stats import HeroBanStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)

    try:
        # Hero Ban Stats
        api_response = api_instance.hero_ban_stats(game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id)
        print("The response of AnalyticsApi->hero_ban_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_ban_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 

### Return type

[**List[HeroBanStats]**](HeroBanStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Ban Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero ban stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_build_stats**
> List[HeroBuildStats] hero_build_stats(hero_id, game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, hero_build_id=hero_build_id, include_performance=include_performance, min_matches=min_matches, account_id=account_id, account_ids=account_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)

Hero Build Stats (one hero)


**Deprecated:** use `/v1/analytics/hero-build-stats` with `hero_ids={hero_id}`, which returns the same, or leave `hero_ids` out to get every hero in one request. This route
keeps working.

Retrieves performance statistics for hero builds based on historical match data from demo analysis.

Only includes builds that exist in the hero builds database.

The `hero_build_id` is the first build the player had selected when the game started. It does not reflect any build changes made during the match.

Results are cached for **1 hour** based on the combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_build_stats import HeroBuildStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    hero_id = 56 # int | The hero ID to fetch build stats for. See more: <https://api.deadlock-api.com/v1/assets/heroes>
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. `min_matches` applies to each build and bucket. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    hero_build_id = 56 # int | Filter results for a specific hero build. (optional)
    include_performance = True # bool | Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. (optional)
    min_matches = 20 # int | The minimum number of matches played for a build to be included in the response. (optional) (default to 20)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

    try:
        # Hero Build Stats (one hero)
        api_response = api_instance.hero_build_stats(hero_id, game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, hero_build_id=hero_build_id, include_performance=include_performance, min_matches=min_matches, account_id=account_id, account_ids=account_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)
        print("The response of AnalyticsApi->hero_build_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_build_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **hero_id** | **int**| The hero ID to fetch build stats for. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. &#x60;min_matches&#x60; applies to each build and bucket. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **hero_build_id** | **int**| Filter results for a specific hero build. | [optional] 
 **include_performance** | **bool**| Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. | [optional] 
 **min_matches** | **int**| The minimum number of matches played for a build to be included in the response. | [optional] [default to 20]
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 

### Return type

[**List[HeroBuildStats]**](HeroBuildStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Build Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero build stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_build_stats_by_heroes**
> List[HeroBuildStats] hero_build_stats_by_heroes(hero_ids=hero_ids, game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, hero_build_id=hero_build_id, include_performance=include_performance, min_matches=min_matches, account_id=account_id, account_ids=account_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)

Hero Build Stats


Retrieves performance statistics for hero builds based on historical match data from demo analysis, for every hero
or the heroes in `hero_ids`, in one request.

Only includes builds that exist in the hero builds database.

The `hero_build_id` is the first build the player had selected when the game started. It does not reflect any build changes made during the match.

A request for more than one hero covers at most **31 days** and takes neither `bucket` nor `include_performance`:
request those per hero, with a single id in `hero_ids`.

Time ranges are rounded to whole hours. Round `min_unix_timestamp` and `max_unix_timestamp` to the hour yourself and
repeated requests are answered from the edge cache, without counting against your rate limit.

Results are cached for **1 hour** based on the combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_build_stats import HeroBuildStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    hero_ids = 'hero_ids_example' # str | Comma separated list of hero IDs to fetch build stats for. **Default:** all heroes. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. `min_matches` applies to each build and bucket. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    hero_build_id = 56 # int | Filter results for a specific hero build. (optional)
    include_performance = True # bool | Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. (optional)
    min_matches = 20 # int | The minimum number of matches played for a build to be included in the response. (optional) (default to 20)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)

    try:
        # Hero Build Stats
        api_response = api_instance.hero_build_stats_by_heroes(hero_ids=hero_ids, game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, hero_build_id=hero_build_id, include_performance=include_performance, min_matches=min_matches, account_id=account_id, account_ids=account_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix)
        print("The response of AnalyticsApi->hero_build_stats_by_heroes:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_build_stats_by_heroes: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **hero_ids** | **str**| Comma separated list of hero IDs to fetch build stats for. **Default:** all heroes. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. &#x60;min_matches&#x60; applies to each build and bucket. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **hero_build_id** | **int**| Filter results for a specific hero build. | [optional] 
 **include_performance** | **bool**| Add the performance totals (kills, souls, damage, healing, accuracy, match length, average badge) to every build. They make the query read about three times as much data, so they are left out unless asked for. | [optional] 
 **min_matches** | **int**| The minimum number of matches played for a build to be included in the response. | [optional] [default to 20]
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 

### Return type

[**List[HeroBuildStats]**](HeroBuildStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Build Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero build stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_comb_stats**
> List[HeroCombStats] hero_comb_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, include_hero_ids=include_hero_ids, exclude_hero_ids=exclude_hero_ids, include_enemy_hero_ids=include_enemy_hero_ids, exclude_enemy_hero_ids=exclude_enemy_hero_ids, min_matches=min_matches, max_matches=max_matches, comb_size=comb_size, account_id=account_id, account_ids=account_ids)

Hero Comb Stats


Retrieves overall statistics for each hero combination.

Results are cached for **1 hour**. The cache key is determined by the specific combination of filter parameters used in the query. Subsequent requests using the exact same filters within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_comb_stats import HeroCombStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    include_hero_ids = [56] # List[int] | Comma separated list of hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    exclude_hero_ids = [56] # List[int] | Comma separated list of hero ids to exclude. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    include_enemy_hero_ids = [56] # List[int] | Comma separated list of enemy hero ids to include. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    exclude_enemy_hero_ids = [56] # List[int] | Comma separated list of enemy hero ids to exclude. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    min_matches = 20 # int | The minimum number of matches played for a hero combination to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of matches played for a hero combination to be included in the response. (optional)
    comb_size = 6 # int | The combination size to return. (optional) (default to 6)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Hero Comb Stats
        api_response = api_instance.hero_comb_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, include_hero_ids=include_hero_ids, exclude_hero_ids=exclude_hero_ids, include_enemy_hero_ids=include_enemy_hero_ids, exclude_enemy_hero_ids=exclude_enemy_hero_ids, min_matches=min_matches, max_matches=max_matches, comb_size=comb_size, account_id=account_id, account_ids=account_ids)
        print("The response of AnalyticsApi->hero_comb_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_comb_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **include_hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **exclude_hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids to exclude. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **include_enemy_hero_ids** | [**List[int]**](int.md)| Comma separated list of enemy hero ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **exclude_enemy_hero_ids** | [**List[int]**](int.md)| Comma separated list of enemy hero ids to exclude. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **min_matches** | **int**| The minimum number of matches played for a hero combination to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of matches played for a hero combination to be included in the response. | [optional] 
 **comb_size** | **int**| The combination size to return. | [optional] [default to 6]
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[HeroCombStats]**](HeroCombStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Comb Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero comb stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_counters_stats**
> List[HeroCounterStats] hero_counters_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_enemy_networth=min_enemy_networth, max_enemy_networth=max_enemy_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, same_lane_filter=same_lane_filter, min_matches=min_matches, max_matches=max_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id)

Hero Counter Stats


Retrieves hero-versus-hero matchup statistics based on historical match data.

This endpoint analyzes completed matches to calculate how often a specific hero (`hero_id`) wins against an enemy hero (`enemy_hero_id`) and the total number of times they have faced each other under the specified filter conditions.

Results are cached for **1 hour** based on the combination of query parameters provided. Subsequent identical requests within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_counter_stats import HeroCounterStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_enemy_networth = 56 # int | Filter enemy players based on their net worth. (optional)
    max_enemy_networth = 56 # int | Filter enemy players based on their net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    same_lane_filter = True # bool | When `true`, only considers matchups where both `hero_id` and `enemy_hero_id` were assigned to the same lane (e.g., both Mid Lane). When `false`, considers all matchups regardless of assigned lane. (optional) (default to True)
    min_matches = 20 # int | The minimum number of matches played for a hero combination to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of matches played for a hero combination to be included in the response. (optional)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    hero_build_id = 56 # int | Only matchups where `hero_id`'s player started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)

    try:
        # Hero Counter Stats
        api_response = api_instance.hero_counters_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_enemy_networth=min_enemy_networth, max_enemy_networth=max_enemy_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, same_lane_filter=same_lane_filter, min_matches=min_matches, max_matches=max_matches, account_id=account_id, account_ids=account_ids, hero_build_id=hero_build_id)
        print("The response of AnalyticsApi->hero_counters_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_counters_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_enemy_networth** | **int**| Filter enemy players based on their net worth. | [optional] 
 **max_enemy_networth** | **int**| Filter enemy players based on their net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **same_lane_filter** | **bool**| When &#x60;true&#x60;, only considers matchups where both &#x60;hero_id&#x60; and &#x60;enemy_hero_id&#x60; were assigned to the same lane (e.g., both Mid Lane). When &#x60;false&#x60;, considers all matchups regardless of assigned lane. | [optional] [default to True]
 **min_matches** | **int**| The minimum number of matches played for a hero combination to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of matches played for a hero combination to be included in the response. | [optional] 
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **hero_build_id** | **int**| Only matchups where &#x60;hero_id&#x60;&#39;s player started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 

### Return type

[**List[HeroCounterStats]**](HeroCounterStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Counter Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero counter stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_scoreboard**
> List[HeroEntry] hero_scoreboard(sort_by, sort_direction=sort_direction, game_mode=game_mode, match_mode=match_mode, min_matches=min_matches, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, account_id=account_id, account_ids=account_ids)

Hero Scoreboard


This endpoint returns the hero scoreboard.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_entry import HeroEntry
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    sort_by = 'sort_by_example' # str | The field to sort by.
    sort_direction = 'sort_direction_example' # str | The direction to sort heroes in. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_matches = 56 # int | Filter by min number of matches played. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Hero Scoreboard
        api_response = api_instance.hero_scoreboard(sort_by, sort_direction=sort_direction, game_mode=game_mode, match_mode=match_mode, min_matches=min_matches, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, account_id=account_id, account_ids=account_ids)
        print("The response of AnalyticsApi->hero_scoreboard:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_scoreboard: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sort_by** | **str**| The field to sort by. | 
 **sort_direction** | **str**| The direction to sort heroes in. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_matches** | **int**| Filter by min number of matches played. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[HeroEntry]**](HeroEntry.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Scoreboard |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero scoreboard |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_stats**
> List[AnalyticsHeroStats] hero_stats(bucket=bucket, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_hero_matches=min_hero_matches, max_hero_matches=max_hero_matches, min_hero_matches_total=min_hero_matches_total, max_hero_matches_total=max_hero_matches_total, hero_matches_total_buckets=hero_matches_total_buckets, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_id=account_id, account_ids=account_ids)

Hero Stats


Retrieves performance statistics for each hero based on historical match data.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.analytics_hero_stats import AnalyticsHeroStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). With a single `include_item_ids` or `exclude_item_ids` item, rounded to the nearest minute. (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). With a single `include_item_ids` or `exclude_item_ids` item, rounded to the nearest minute (a value ending in 59 seconds, e.g. `1799`, is kept). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_hero_matches = 56 # int | Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). (optional)
    max_hero_matches = 56 # int | Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). (optional)
    min_hero_matches_total = 56 # int | Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. (optional)
    max_hero_matches_total = 56 # int | Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. (optional)
    hero_matches_total_buckets = [56] # List[int] | Comma separated list of entire-history hero match counts, each the lower bound of a bucket that ends where the next one starts (the last one is open-ended), e.g. `1,25,100` for 1-24, 25-99 and 100+ matches. Groups each player's matches by their entire-history match count on the hero (counted like `min_hero_matches_total`), and the `bucket` of each row is the lower bound of its bucket. Players below the first bound are left out. Only with `bucket=no_bucket`, at most 10 bounds. (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Hero Stats
        api_response = api_instance.hero_stats(bucket=bucket, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_hero_matches=min_hero_matches, max_hero_matches=max_hero_matches, min_hero_matches_total=min_hero_matches_total, max_hero_matches_total=max_hero_matches_total, hero_matches_total_buckets=hero_matches_total_buckets, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_id=account_id, account_ids=account_ids)
        print("The response of AnalyticsApi->hero_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). With a single &#x60;include_item_ids&#x60; or &#x60;exclude_item_ids&#x60; item, rounded to the nearest minute. | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). With a single &#x60;include_item_ids&#x60; or &#x60;exclude_item_ids&#x60; item, rounded to the nearest minute (a value ending in 59 seconds, e.g. &#x60;1799&#x60;, is kept). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_hero_matches** | **int**| Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). | [optional] 
 **max_hero_matches** | **int**| Filter players based on the number of matches they have played with a specific hero within the filtered time range (all durations, even with a duration filter). | [optional] 
 **min_hero_matches_total** | **int**| Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. | [optional] 
 **max_hero_matches_total** | **int**| Filter players based on the number of matches they have played with a specific hero in their entire history, counting matches across the selected game modes. The counts are refreshed every hour. | [optional] 
 **hero_matches_total_buckets** | [**List[int]**](int.md)| Comma separated list of entire-history hero match counts, each the lower bound of a bucket that ends where the next one starts (the last one is open-ended), e.g. &#x60;1,25,100&#x60; for 1-24, 25-99 and 100+ matches. Groups each player&#39;s matches by their entire-history match count on the hero (counted like &#x60;min_hero_matches_total&#x60;), and the &#x60;bucket&#x60; of each row is the lower bound of its bucket. Players below the first bound are left out. Only with &#x60;bucket&#x3D;no_bucket&#x60;, at most 10 bounds. | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[AnalyticsHeroStats]**](AnalyticsHeroStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_swap_stats**
> List[HeroSwapStats] hero_swap_stats(game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id)

Hero Swap Stats


Retrieves hero swap statistics for each hero based on historical match data from demo analysis.

A player swapped when the hero they had locked before the pre-game swap window (`pregame_hero_id`) differs from the hero they played. Only players whose pre-game hero was extracted from the demo are counted, so all fields share the same sample:

- **Swap-in rate:** `swapped_in / matches`, the share of this hero's players who swapped to it.
- **Swap-in win rate:** `swapped_in_wins / swapped_in`.
- **Swap-away rate:** `swapped_away / pregame_picks`, the share of players who had this hero locked and swapped away from it.

Results are cached for **1 hour** based on the combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_swap_stats import HeroSwapStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)

    try:
        # Hero Swap Stats
        api_response = api_instance.hero_swap_stats(game_mode=game_mode, match_mode=match_mode, bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id)
        print("The response of AnalyticsApi->hero_swap_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_swap_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. **Minimum:** March 1, 2026. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 

### Return type

[**List[HeroSwapStats]**](HeroSwapStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Swap Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero swap stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **hero_synergies_stats**
> List[HeroSynergyStats] hero_synergies_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, same_lane_filter=same_lane_filter, min_matches=min_matches, max_matches=max_matches, account_id=account_id, account_ids=account_ids)

Hero Synergy Stats


Retrieves hero pair synergy statistics based on historical match data.

This endpoint analyzes completed matches to calculate how often a specific pair of heroes (`hero_id1` and `hero_id2`) won when playing *together on the same team*, and the total number of times they have played together under the specified filter conditions.

Results are cached for **1 hour** based on the combination of query parameters provided. Subsequent identical requests within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.hero_synergy_stats import HeroSynergyStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    same_lane_filter = True # bool | When `true`, only considers matchups where both `hero_id1` and `hero_id2` were assigned to the same lane (e.g., both Mid Lane). When `false`, considers all matchups regardless of assigned lane. (optional) (default to True)
    min_matches = 20 # int | The minimum number of matches played for a hero combination to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of matches played for a hero combination to be included in the response. (optional)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Hero Synergy Stats
        api_response = api_instance.hero_synergies_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, same_lane_filter=same_lane_filter, min_matches=min_matches, max_matches=max_matches, account_id=account_id, account_ids=account_ids)
        print("The response of AnalyticsApi->hero_synergies_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->hero_synergies_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **same_lane_filter** | **bool**| When &#x60;true&#x60;, only considers matchups where both &#x60;hero_id1&#x60; and &#x60;hero_id2&#x60; were assigned to the same lane (e.g., both Mid Lane). When &#x60;false&#x60;, considers all matchups regardless of assigned lane. | [optional] [default to True]
 **min_matches** | **int**| The minimum number of matches played for a hero combination to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of matches played for a hero combination to be included in the response. | [optional] 
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[HeroSynergyStats]**](HeroSynergyStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Hero Synergy Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch hero synergy stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **item_flow_stats**
> ItemFlowStats item_flow_stats(phase_interval_s=phase_interval_s, phase_count=phase_count, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_ids=account_ids, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, locked_item_ids=locked_item_ids, locked_columns=locked_columns)

Item Flow Stats


Retrieves item build-flow statistics: per-phase item win/pick rates and the transitions between them.

Items are grouped into columns by the in-match phase they were bought in: fixed time phases (0-9m,
9-20m, 20-30m, 30m+) for `normal`, `phase_count` rounds for `street_brawl`. The response contains
`nodes` (items aggregated within a phase) and `edges` (transitions between an item and items in the
next phase). A locked build path can be supplied via `locked_item_ids` / `locked_columns` to
restrict the population to players who bought those items in the given stage columns.

Each node also carries `adjusted_win_rate`: the item's win rate standardized to the stage's
net-worth-at-buy distribution. Because players who are already ahead have more souls and buy items
sooner, raw win rate is heavily confounded by wealth; the adjusted figure re-weights each item's win
rate across net-worth buckets to the stage-wide distribution, isolating the item's contribution from
the buyer's lead. It is still observational, not a controlled/causal estimate. `reached_per_column`
gives the distinct baseline games that bought any upgrade in each column, so consumers can show how
survivorship-selected (e.g. long-game-only) a late stage is; `reached_wins_per_column` counts the won
ones among them, the win rate a build ending in that stage should be compared with.
`summary_reached_per_column` and `summary_reached_wins_per_column` count the same over the locked
build path's games, the win rate an item bought in that stage should be compared with.

Corrupted items (build 6712+, same item id as the normal item) are not counted as purchases; the
normal item they replaced still is.

Results are cached for **1 hour** based on the unique combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.item_flow_stats import ItemFlowStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    phase_interval_s = 600 # int | Deprecated/unused. `normal` mode uses fixed phase boundaries (0-9m, 9-20m, 20-30m, 30m+) aligned to the stats time-series; `street_brawl` columns are rounds. (optional) (default to 600)
    phase_count = 4 # int | Number of round columns when filtering to `street_brawl` alone. Other selections use fixed time phases so purchases from different modes share the same columns. **Default:** 4. (optional) (default to 4)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_matches = 20 # int | The minimum number of matches for a node or edge to be included in the response. (optional) (default to 20)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    locked_item_ids = [56] # List[int] | Comma separated list of item ids forming a \"locked\" build path. Pairs positionally with `locked_columns`: the i-th item must have been bought in the i-th `locked_columns` stage. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    locked_columns = [56] # List[int] | Comma separated 0-based stage column indices for each `locked_item_ids` entry (time phase for `normal`, round for `street_brawl`). Must have the same length as `locked_item_ids`. (optional)

    try:
        # Item Flow Stats
        api_response = api_instance.item_flow_stats(phase_interval_s=phase_interval_s, phase_count=phase_count, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_matches=min_matches, account_ids=account_ids, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, locked_item_ids=locked_item_ids, locked_columns=locked_columns)
        print("The response of AnalyticsApi->item_flow_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->item_flow_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **phase_interval_s** | **int**| Deprecated/unused. &#x60;normal&#x60; mode uses fixed phase boundaries (0-9m, 9-20m, 20-30m, 30m+) aligned to the stats time-series; &#x60;street_brawl&#x60; columns are rounds. | [optional] [default to 600]
 **phase_count** | **int**| Number of round columns when filtering to &#x60;street_brawl&#x60; alone. Other selections use fixed time phases so purchases from different modes share the same columns. **Default:** 4. | [optional] [default to 4]
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_matches** | **int**| The minimum number of matches for a node or edge to be included in the response. | [optional] [default to 20]
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **locked_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids forming a \&quot;locked\&quot; build path. Pairs positionally with &#x60;locked_columns&#x60;: the i-th item must have been bought in the i-th &#x60;locked_columns&#x60; stage. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **locked_columns** | [**List[int]**](int.md)| Comma separated 0-based stage column indices for each &#x60;locked_item_ids&#x60; entry (time phase for &#x60;normal&#x60;, round for &#x60;street_brawl&#x60;). Must have the same length as &#x60;locked_item_ids&#x60;. | [optional] 

### Return type

[**ItemFlowStats**](ItemFlowStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Item Flow Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch item flow stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **item_permutation_stats**
> List[ItemPermutationStats] item_permutation_stats(item_ids=item_ids, comb_size=comb_size, min_matches=min_matches, max_matches=max_matches, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, hero_id=hero_id, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, account_id=account_id, account_ids=account_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, include_corrupted_items=include_corrupted_items)

Item Permutation Stats


Retrieves item permutation statistics based on historical match data.

Results are cached for **1 hour** based on the unique combination of query parameters provided. Subsequent identical requests within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.item_permutation_stats import ItemPermutationStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    item_ids = [56] # List[int] | Comma separated list of item ids. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    comb_size = 2 # int | The combination size to return. (optional) (default to 2)
    min_matches = 20 # int | The minimum number of matches for an item combination to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of matches for an item combination to be included in the response. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    hero_id = 56 # int | Filter matches based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    include_corrupted_items = False # bool | Count corrupted items (build 6712+: a T3/T4 upgrade the Broker swapped for a corrupted version with the same item id) as the normal item. **Default:** `false`, corrupted purchases are ignored. (optional) (default to False)

    try:
        # Item Permutation Stats
        api_response = api_instance.item_permutation_stats(item_ids=item_ids, comb_size=comb_size, min_matches=min_matches, max_matches=max_matches, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, hero_id=hero_id, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, account_id=account_id, account_ids=account_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, include_corrupted_items=include_corrupted_items)
        print("The response of AnalyticsApi->item_permutation_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->item_permutation_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **item_ids** | [**List[int]**](int.md)| Comma separated list of item ids. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **comb_size** | **int**| The combination size to return. | [optional] [default to 2]
 **min_matches** | **int**| The minimum number of matches for an item combination to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of matches for an item combination to be included in the response. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **hero_id** | **int**| Filter matches based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **include_corrupted_items** | **bool**| Count corrupted items (build 6712+: a T3/T4 upgrade the Broker swapped for a corrupted version with the same item id) as the normal item. **Default:** &#x60;false&#x60;, corrupted purchases are ignored. | [optional] [default to False]

### Return type

[**List[ItemPermutationStats]**](ItemPermutationStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Item Permutation Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch item permutation stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **item_stats**
> List[ItemStats] item_stats(bucket=bucket, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, hero_id=hero_id, enemy_hero_ids=enemy_hero_ids, enemy_hero_ids_all_match=enemy_hero_ids_all_match, min_enemy_networth=min_enemy_networth, max_enemy_networth=max_enemy_networth, same_lane_filter=same_lane_filter, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, hero_build_id=hero_build_id, min_matches=min_matches, max_matches=max_matches, account_id=account_id, account_ids=account_ids, min_bought_at_s=min_bought_at_s, max_bought_at_s=max_bought_at_s, item_order=item_order, corrupted_items=corrupted_items, include_corrupted_items=include_corrupted_items, enhanced_items=enhanced_items)

Item Stats


Retrieves item statistics based on historical match data.

Results are cached for **1 hour** based on the unique combination of query parameters provided. Subsequent identical requests within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.item_stats import ItemStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    hero_id = 56 # int | Filter matches based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    enemy_hero_ids = 'enemy_hero_ids_example' # str | Filter to matches where one or more of these heroes were on the opposing team. Comma separated. When set, returns \"what items beat hero(es) X?\" stats. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    enemy_hero_ids_all_match = True # bool | When `true`, requires *all* of the specified `enemy_hero_ids` to be on the same enemy team. When `false` (default), matches if *any* of the specified hero(es) are on the enemy team. Ignored when `enemy_hero_ids` is unset. (optional)
    min_enemy_networth = 56 # int | Filter the specified enemy hero(es) by their final net worth. Ignored when `enemy_hero_ids` is unset. (optional)
    max_enemy_networth = 56 # int | Filter the specified enemy hero(es) by their final net worth. Ignored when `enemy_hero_ids` is unset. (optional)
    same_lane_filter = True # bool | When `true`, only counts buyers in the same `assigned_lane` as one of the specified enemy heroes. Ignored when `enemy_hero_ids` is unset. **Default:** `false`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    hero_build_id = 56 # int | Only players who started the match with this hero build selected (the first build they had selected when the game started). Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
    min_matches = 20 # int | The minimum number of matches played for an item to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of matches played for an item to be included in the response. (optional)
    account_id = 56 # int | Filter for matches with a specific player account ID. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    min_bought_at_s = 56 # int | Filter items bought after this game time (seconds). (optional)
    max_bought_at_s = 56 # int | Filter items bought before this game time (seconds). (optional)
    item_order = ['item_order_example'] # List[str] | Filter by purchase order. Each value is a comma-separated, ordered list of item ids (e.g. `1396247347,3977876567`). This is a *constraint*, not an inclusion filter: for each adjacent pair in the list, a match is excluded only when the player bought **both** items but bought the later one first. Builds missing either item are unaffected. Repeat the parameter for multiple independent orderings. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    corrupted_items = 'corrupted_items_example' # str | How to count corrupted items (build 6712+: a T3/T4 upgrade that the Broker swapped for a corrupted version with the same item id). `exclude`: only normal purchases. `include`: corrupted purchases count as the normal item. `only`: only corrupted purchases, so each row describes the corrupted variant of `item_id`. Compare it with the same request using `exclude`. Corrupted items only exist in matches from 2026-09-29 on, so `only` ignores earlier time and match-id bounds. `include` and `only` skip the pre-aggregated rollups, so those requests are slower. **Default:** `exclude`, or `include` if the deprecated `include_corrupted_items=true` is set. (optional)
    include_corrupted_items = False # bool | Deprecated alias of `corrupted_items=include`. `corrupted_items` takes precedence when both are set. (optional) (default to False)
    enhanced_items = 'enhanced_items_example' # str | How to count enhanced items (Street Brawl only: a draft pick that is the enhanced version of an upgrade, with the same item id). `include`: enhanced purchases count as the normal item. `exclude`: only normal purchases. `only`: only enhanced purchases, so each row describes the enhanced variant of `item_id`. Compare it with the same request using `exclude`. Matches before 2026-04-08 do not record which purchases were enhanced, so `exclude` and `only` ignore earlier time and match-id bounds. `exclude` and `only` require `game_mode=street_brawl` and skip the pre-aggregated rollups, so those requests are slower. **Default:** `include`. (optional)

    try:
        # Item Stats
        api_response = api_instance.item_stats(bucket=bucket, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, hero_id=hero_id, enemy_hero_ids=enemy_hero_ids, enemy_hero_ids_all_match=enemy_hero_ids_all_match, min_enemy_networth=min_enemy_networth, max_enemy_networth=max_enemy_networth, same_lane_filter=same_lane_filter, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, hero_build_id=hero_build_id, min_matches=min_matches, max_matches=max_matches, account_id=account_id, account_ids=account_ids, min_bought_at_s=min_bought_at_s, max_bought_at_s=max_bought_at_s, item_order=item_order, corrupted_items=corrupted_items, include_corrupted_items=include_corrupted_items, enhanced_items=enhanced_items)
        print("The response of AnalyticsApi->item_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->item_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **hero_id** | **int**| Filter matches based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **enemy_hero_ids** | **str**| Filter to matches where one or more of these heroes were on the opposing team. Comma separated. When set, returns \&quot;what items beat hero(es) X?\&quot; stats. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **enemy_hero_ids_all_match** | **bool**| When &#x60;true&#x60;, requires *all* of the specified &#x60;enemy_hero_ids&#x60; to be on the same enemy team. When &#x60;false&#x60; (default), matches if *any* of the specified hero(es) are on the enemy team. Ignored when &#x60;enemy_hero_ids&#x60; is unset. | [optional] 
 **min_enemy_networth** | **int**| Filter the specified enemy hero(es) by their final net worth. Ignored when &#x60;enemy_hero_ids&#x60; is unset. | [optional] 
 **max_enemy_networth** | **int**| Filter the specified enemy hero(es) by their final net worth. Ignored when &#x60;enemy_hero_ids&#x60; is unset. | [optional] 
 **same_lane_filter** | **bool**| When &#x60;true&#x60;, only counts buyers in the same &#x60;assigned_lane&#x60; as one of the specified enemy heroes. Ignored when &#x60;enemy_hero_ids&#x60; is unset. **Default:** &#x60;false&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **hero_build_id** | **int**| Only players who started the match with this hero build selected (the first build they had selected when the game started). Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 
 **min_matches** | **int**| The minimum number of matches played for an item to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of matches played for an item to be included in the response. | [optional] 
 **account_id** | **int**| Filter for matches with a specific player account ID. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **min_bought_at_s** | **int**| Filter items bought after this game time (seconds). | [optional] 
 **max_bought_at_s** | **int**| Filter items bought before this game time (seconds). | [optional] 
 **item_order** | [**List[str]**](str.md)| Filter by purchase order. Each value is a comma-separated, ordered list of item ids (e.g. &#x60;1396247347,3977876567&#x60;). This is a *constraint*, not an inclusion filter: for each adjacent pair in the list, a match is excluded only when the player bought **both** items but bought the later one first. Builds missing either item are unaffected. Repeat the parameter for multiple independent orderings. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **corrupted_items** | **str**| How to count corrupted items (build 6712+: a T3/T4 upgrade that the Broker swapped for a corrupted version with the same item id). &#x60;exclude&#x60;: only normal purchases. &#x60;include&#x60;: corrupted purchases count as the normal item. &#x60;only&#x60;: only corrupted purchases, so each row describes the corrupted variant of &#x60;item_id&#x60;. Compare it with the same request using &#x60;exclude&#x60;. Corrupted items only exist in matches from 2026-09-29 on, so &#x60;only&#x60; ignores earlier time and match-id bounds. &#x60;include&#x60; and &#x60;only&#x60; skip the pre-aggregated rollups, so those requests are slower. **Default:** &#x60;exclude&#x60;, or &#x60;include&#x60; if the deprecated &#x60;include_corrupted_items&#x3D;true&#x60; is set. | [optional] 
 **include_corrupted_items** | **bool**| Deprecated alias of &#x60;corrupted_items&#x3D;include&#x60;. &#x60;corrupted_items&#x60; takes precedence when both are set. | [optional] [default to False]
 **enhanced_items** | **str**| How to count enhanced items (Street Brawl only: a draft pick that is the enhanced version of an upgrade, with the same item id). &#x60;include&#x60;: enhanced purchases count as the normal item. &#x60;exclude&#x60;: only normal purchases. &#x60;only&#x60;: only enhanced purchases, so each row describes the enhanced variant of &#x60;item_id&#x60;. Compare it with the same request using &#x60;exclude&#x60;. Matches before 2026-04-08 do not record which purchases were enhanced, so &#x60;exclude&#x60; and &#x60;only&#x60; ignore earlier time and match-id bounds. &#x60;exclude&#x60; and &#x60;only&#x60; require &#x60;game_mode&#x3D;street_brawl&#x60; and skip the pre-aggregated rollups, so those requests are slower. **Default:** &#x60;include&#x60;. | [optional] 

### Return type

[**List[ItemStats]**](ItemStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Item Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch item stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **item_wpa_stats**
> List[ItemWpaStats] item_wpa_stats(bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, half_life_days=half_life_days, min_average_badge=min_average_badge, max_average_badge=max_average_badge, hero_ids=hero_ids, min_bought_at_s=min_bought_at_s, max_bought_at_s=max_bought_at_s, item_ids=item_ids, min_purchases=min_purchases)

Item WPA Stats


> **Experimental:** the method, the parameters and the response may still change without notice.

How much each item helps its buyer's team win: **win probability added (WPA)**, in percentage points.

A purchase is compared with the other items bought in the same situation: the same item tier, hero, game time (10
minutes) and win probability of the buyer's team when it was bought. That win probability is estimated from the match
state (minute, net-worth lead, item-value lead, objectives, dead players) and the draft: both teams' hero strength,
ally synergies and counters against the enemy heroes, from the last 30 days. Raw win rates mix up the item with when and by whom it is bought; WPA
compares like with like. Unlike win rates it says nothing about the buyer's skill beyond that situation.

**How to read a row:** `wpa = 1.5` means the buyer's team won 1.5 percentage points more often than with the other
items bought in the same situations. `wpa_low`..`wpa_high` is the interval and `grade` summarises it.

**Filters:** time range (whole UTC days, at most 62), age decay, rank range, heroes and game time of the purchase. The
comparison always stays within the filter: with a rank filter, buyers are compared with other buyers of that rank range.
`item_ids` and `min_purchases` only select rows.

**Buckets:** `bucket` groups the rows by hero, rank tier, start day / week / month, game time or the buyer's win
probability (see the parameter). Time periods and rank tiers are compared within themselves; with `bucket=hero` a
hero × item value is shrunk toward the item's, so rare pairs are not noise.

**Age decay:** by default a day's purchases weigh less the older they are, with a half-life calibrated daily from how
fast item values drift, so changes from a patch show up within days. `half_life_days=0` turns it off.

Data is live: a match counts once it is ingested. Only Normal-mode ranked and unranked matches count.

Results are cached for **1 hour** based on the combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.item_wpa_stats import ItemWpaStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. See [`WpaBucket`]. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the first one. **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the last one. **Default:** now. At most 62 days after `min_unix_timestamp`. (optional)
    half_life_days = 3.4 # float | Age decay: a day's purchases weigh `2^(-days before the last day / half_life_days)`, so the numbers follow balance changes without a hard cut. `0` weighs every day equally. **Default:** the half-life calibrated from how fast item values drift (see the description). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved, at tier resolution (the subtier is ignored). Setting a badge filter leaves out unranked matches, which have no badge. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | See `min_average_badge`. (optional)
    hero_ids = 'hero_ids_example' # str | Only purchases by these heroes, comma separated. Without `bucket=hero` this is the item's WPA among these heroes (compared with other purchases by these heroes). See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    min_bought_at_s = 56 # int | Only purchases at or after this game time (seconds). Purchase times are kept in 5-minute buckets: a bucket counts when it starts within `[min_bought_at_s, max_bought_at_s)`. (optional)
    max_bought_at_s = 56 # int | Only purchases before this game time (seconds). See `min_bought_at_s`. (optional)
    item_ids = 'item_ids_example' # str | Only return these items, comma separated. Does not change any value: every item is still compared with all other purchases. See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    min_purchases = 20 # int | Only return rows with at least this many purchases. Rows with few purchases have wide intervals and extreme values. **Default:** 20. (optional) (default to 20)

    try:
        # Item WPA Stats
        api_response = api_instance.item_wpa_stats(bucket=bucket, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, half_life_days=half_life_days, min_average_badge=min_average_badge, max_average_badge=max_average_badge, hero_ids=hero_ids, min_bought_at_s=min_bought_at_s, max_bought_at_s=max_bought_at_s, item_ids=item_ids, min_purchases=min_purchases)
        print("The response of AnalyticsApi->item_wpa_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->item_wpa_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. See [&#x60;WpaBucket&#x60;]. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the first one. **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). Counted in whole UTC days: the day of this timestamp is the last one. **Default:** now. At most 62 days after &#x60;min_unix_timestamp&#x60;. | [optional] 
 **half_life_days** | **float**| Age decay: a day&#39;s purchases weigh &#x60;2^(-days before the last day / half_life_days)&#x60;, so the numbers follow balance changes without a hard cut. &#x60;0&#x60; weighs every day equally. **Default:** the half-life calibrated from how fast item values drift (see the description). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved, at tier resolution (the subtier is ignored). Setting a badge filter leaves out unranked matches, which have no badge. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| See &#x60;min_average_badge&#x60;. | [optional] 
 **hero_ids** | **str**| Only purchases by these heroes, comma separated. Without &#x60;bucket&#x3D;hero&#x60; this is the item&#39;s WPA among these heroes (compared with other purchases by these heroes). See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **min_bought_at_s** | **int**| Only purchases at or after this game time (seconds). Purchase times are kept in 5-minute buckets: a bucket counts when it starts within &#x60;[min_bought_at_s, max_bought_at_s)&#x60;. | [optional] 
 **max_bought_at_s** | **int**| Only purchases before this game time (seconds). See &#x60;min_bought_at_s&#x60;. | [optional] 
 **item_ids** | **str**| Only return these items, comma separated. Does not change any value: every item is still compared with all other purchases. See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **min_purchases** | **int**| Only return rows with at least this many purchases. Rows with few purchases have wide intervals and extreme values. **Default:** 20. | [optional] [default to 20]

### Return type

[**List[ItemWpaStats]**](ItemWpaStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Item WPA stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch item WPA stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **kill_death_stats**
> List[KillDeathStats] kill_death_stats(team=team, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, account_ids=account_ids, hero_ids=hero_ids, min_networth=min_networth, max_networth=max_networth, is_high_skill_range_parties=is_high_skill_range_parties, is_low_pri_pool=is_low_pri_pool, is_new_player_pool=is_new_player_pool, min_match_id=min_match_id, max_match_id=max_match_id, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_kills_per_raster=min_kills_per_raster, max_kills_per_raster=max_kills_per_raster, min_deaths_per_raster=min_deaths_per_raster, max_deaths_per_raster=max_deaths_per_raster, min_game_time_s=min_game_time_s, max_game_time_s=max_game_time_s)

Kill Death Stats


This endpoint returns the kill-death statistics across a 128x128 pixel raster.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.kill_death_stats import KillDeathStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    team = 56 # int | Filter by team number. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    account_ids = [56] # List[int] | Filter matches by account IDs of players that participated in the match. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    is_high_skill_range_parties = True # bool | Filter matches based on whether they are in the high skill range. (optional)
    is_low_pri_pool = True # bool | Filter matches based on whether they are in the low priority pool. (optional)
    is_new_player_pool = True # bool | Filter matches based on whether they are in the new player pool. (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_kills_per_raster = 56 # int | Filter Raster cells based on minimum kills. (optional)
    max_kills_per_raster = 56 # int | Filter Raster cells based on maximum kills. (optional)
    min_deaths_per_raster = 56 # int | Filter Raster cells based on minimum deaths. (optional)
    max_deaths_per_raster = 56 # int | Filter Raster cells based on maximum deaths. (optional)
    min_game_time_s = 56 # int | Filter kills based on their game time. (optional)
    max_game_time_s = 56 # int | Filter kills based on their game time. (optional)

    try:
        # Kill Death Stats
        api_response = api_instance.kill_death_stats(team=team, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, account_ids=account_ids, hero_ids=hero_ids, min_networth=min_networth, max_networth=max_networth, is_high_skill_range_parties=is_high_skill_range_parties, is_low_pri_pool=is_low_pri_pool, is_new_player_pool=is_new_player_pool, min_match_id=min_match_id, max_match_id=max_match_id, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_kills_per_raster=min_kills_per_raster, max_kills_per_raster=max_kills_per_raster, min_deaths_per_raster=min_deaths_per_raster, max_deaths_per_raster=max_deaths_per_raster, min_game_time_s=min_game_time_s, max_game_time_s=max_game_time_s)
        print("The response of AnalyticsApi->kill_death_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->kill_death_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **team** | **int**| Filter by team number. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **account_ids** | [**List[int]**](int.md)| Filter matches by account IDs of players that participated in the match. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **is_high_skill_range_parties** | **bool**| Filter matches based on whether they are in the high skill range. | [optional] 
 **is_low_pri_pool** | **bool**| Filter matches based on whether they are in the low priority pool. | [optional] 
 **is_new_player_pool** | **bool**| Filter matches based on whether they are in the new player pool. | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_kills_per_raster** | **int**| Filter Raster cells based on minimum kills. | [optional] 
 **max_kills_per_raster** | **int**| Filter Raster cells based on maximum kills. | [optional] 
 **min_deaths_per_raster** | **int**| Filter Raster cells based on minimum deaths. | [optional] 
 **max_deaths_per_raster** | **int**| Filter Raster cells based on maximum deaths. | [optional] 
 **min_game_time_s** | **int**| Filter kills based on their game time. | [optional] 
 **max_game_time_s** | **int**| Filter kills based on their game time. | [optional] 

### Return type

[**List[KillDeathStats]**](KillDeathStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Kill Death Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch kill death stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **lane_matchup_stats**
> List[LaneMatchupStats] lane_matchup_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, sample_time_s=sample_time_s, assigned_lanes=assigned_lanes, hero_ids=hero_ids, enemy_hero_ids=enemy_hero_ids, stats=stats, group_by=group_by, min_matches=min_matches, max_matches=max_matches, account_ids=account_ids)

Lane Matchup Stats (Subject to Change)


> **⚠️ Subject to change:** This endpoint is newly added and not yet stable. Its parameters, response fields and semantics may change or be removed without notice.

Retrieves duo-versus-duo lane statistics: how a pair of heroes sharing a lane performed against the pair of heroes they laned against.

Win rate covers the whole match. Everything else is read at `sample_time_s` (900 by default, the last sample before the game's recording cadence coarsens) off the matchups that lasted that long, counted by `sample_matches`. Souls are always reported, in `net_worth_diff`; pass `stats` for any other per-tick stat the game records — kills, denies, player damage, healing, level and so on — each as the duo's own combined value *and* as its lead over the enemy duo.

Only lanes where *both* sides fielded exactly two players are counted, and each lane contributes one row per side, so every matchup appears twice with the two sides swapped.

`group_by` chooses what a row stands for. The default groups all three dimensions, giving one row per duo-versus-duo matchup per lane. Dropping `enemy_hero_ids` gives a duo's record across every opponent, dropping `hero_ids` gives what a duo is up against, and dropping `assigned_lane` merges the lanes. Folded dimensions come back as `0` / an empty array.

Pass `hero_ids` and `enemy_hero_ids` to scope the response to the duos you care about. Without them the full duo-versus-duo matrix is computed, which is a considerably more expensive query.

Results are cached for **1 hour**. The cache key is determined by the specific combination of filter parameters used in the query. Subsequent requests using the exact same filters within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.lane_matchup_stats import LaneMatchupStats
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    sample_time_s = 900 # int | Seconds into the match the stat readings are taken at. **Default:** 900. Matchups whose match ended earlier are still counted in `wins` and `matches_played`, but contribute no reading; `sample_matches` reports how many did. (optional) (default to 900)
    assigned_lanes = 'assigned_lanes_example' # str | Comma separated list of `assigned_lane` values to restrict the response to. See the `lane_info` array of <https://api.deadlock-api.com/v1/assets/generic-data>. (optional)
    hero_ids = [56] # List[int] | Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    enemy_hero_ids = [56] # List[int] | Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    stats = 'stats_example' # str | Comma separated list of extra per-tick stats to report, at most 8. **Default:** none. (optional)
    group_by = 'group_by_example' # str | Comma separated list of dimensions to group by. Valid values: `assigned_lane`, `hero_ids`, `enemy_hero_ids`. **Default:** all three. (optional)
    min_matches = 20 # int | The minimum number of lane matchups behind a row for it to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of lane matchups behind a row for it to be included in the response. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Lane Matchup Stats (Subject to Change)
        api_response = api_instance.lane_matchup_stats(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, sample_time_s=sample_time_s, assigned_lanes=assigned_lanes, hero_ids=hero_ids, enemy_hero_ids=enemy_hero_ids, stats=stats, group_by=group_by, min_matches=min_matches, max_matches=max_matches, account_ids=account_ids)
        print("The response of AnalyticsApi->lane_matchup_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->lane_matchup_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **sample_time_s** | **int**| Seconds into the match the stat readings are taken at. **Default:** 900. Matchups whose match ended earlier are still counted in &#x60;wins&#x60; and &#x60;matches_played&#x60;, but contribute no reading; &#x60;sample_matches&#x60; reports how many did. | [optional] [default to 900]
 **assigned_lanes** | **str**| Comma separated list of &#x60;assigned_lane&#x60; values to restrict the response to. See the &#x60;lane_info&#x60; array of &lt;https://api.deadlock-api.com/v1/assets/generic-data&gt;. | [optional] 
 **hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **enemy_hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **stats** | **str**| Comma separated list of extra per-tick stats to report, at most 8. **Default:** none. | [optional] 
 **group_by** | **str**| Comma separated list of dimensions to group by. Valid values: &#x60;assigned_lane&#x60;, &#x60;hero_ids&#x60;, &#x60;enemy_hero_ids&#x60;. **Default:** all three. | [optional] 
 **min_matches** | **int**| The minimum number of lane matchups behind a row for it to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of lane matchups behind a row for it to be included in the response. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[LaneMatchupStats]**](LaneMatchupStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Lane Matchup Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch lane matchup stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **lane_soul_curve**
> List[LaneSoulCurve] lane_soul_curve(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_time_s=min_time_s, max_time_s=max_time_s, assigned_lanes=assigned_lanes, hero_ids=hero_ids, enemy_hero_ids=enemy_hero_ids, stats=stats, group_by=group_by, min_matches=min_matches, max_matches=max_matches, account_ids=account_ids)

Lane Soul Curve (Subject to Change)


> **⚠️ Subject to change:** This endpoint is newly added and not yet stable. Its parameters, response fields and semantics may change or be removed without notice.

Retrieves how a duo's lead over the duo they laned against develops over the course of the match.

The curve is not interpolated: it carries exactly the samples the game records, which are every 180 seconds up to the 15 minute mark and every 300 seconds after that. It runs from `min_time_s` (180 by default) to `max_time_s`, which is open by default, so a matchup is followed until its matches end. `sample_matches` reports how many matchups were still running at each point, and thins out towards the end of the curve.

Only lanes where *both* sides fielded exactly two players are counted, and each lane contributes one row per side, so every matchup appears twice with the two sides swapped.

Souls are always reported, in `net_worth_diff`. Pass `stats` for curves of any other per-tick stat the game records — kills, denies, player damage, healing, level and so on — each as the duo's own combined value *and* as its lead over the enemy duo.

`group_by` chooses what a row stands for. The default groups all three dimensions, giving one row per duo-versus-duo matchup per lane. Dropping `enemy_hero_ids` gives a duo's curve across every opponent, dropping `hero_ids` gives what a duo is up against, and dropping `assigned_lane` merges the lanes. Folded dimensions come back as `0` / an empty array.

Pass `hero_ids` and `enemy_hero_ids` to scope the response to the duos you care about. Without them the full duo-versus-duo matrix is computed, which is a considerably more expensive query.

Results are cached for **1 hour** based on the combination of query parameters provided. Subsequent identical requests within this timeframe will receive the cached response.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.lane_soul_curve import LaneSoulCurve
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_time_s = 180 # int | Earliest sample to return, in seconds into the match. **Default:** 180. (optional) (default to 180)
    max_time_s = 56 # int | Latest sample to return, in seconds into the match. Omit to follow every matchup to the end of its match. (optional)
    assigned_lanes = 'assigned_lanes_example' # str | Comma separated list of `assigned_lane` values to restrict the response to. See the `lane_info` array of <https://api.deadlock-api.com/v1/assets/generic-data>. (optional)
    hero_ids = [56] # List[int] | Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    enemy_hero_ids = [56] # List[int] | Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    stats = 'stats_example' # str | Comma separated list of extra per-tick stats to return curves for, at most 8. **Default:** none. (optional)
    group_by = 'group_by_example' # str | Comma separated list of dimensions to group by. Valid values: `assigned_lane`, `hero_ids`, `enemy_hero_ids`. **Default:** all three. (optional)
    min_matches = 20 # int | The minimum number of lane matchups behind a row for it to be included in the response. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of lane matchups behind a row for it to be included in the response. (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Lane Soul Curve (Subject to Change)
        api_response = api_instance.lane_soul_curve(game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, min_time_s=min_time_s, max_time_s=max_time_s, assigned_lanes=assigned_lanes, hero_ids=hero_ids, enemy_hero_ids=enemy_hero_ids, stats=stats, group_by=group_by, min_matches=min_matches, max_matches=max_matches, account_ids=account_ids)
        print("The response of AnalyticsApi->lane_soul_curve:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->lane_soul_curve: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_time_s** | **int**| Earliest sample to return, in seconds into the match. **Default:** 180. | [optional] [default to 180]
 **max_time_s** | **int**| Latest sample to return, in seconds into the match. Omit to follow every matchup to the end of its match. | [optional] 
 **assigned_lanes** | **str**| Comma separated list of &#x60;assigned_lane&#x60; values to restrict the response to. See the &#x60;lane_info&#x60; array of &lt;https://api.deadlock-api.com/v1/assets/generic-data&gt;. | [optional] 
 **hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids the *ally* duo has to be drawn from, or a single hero id the *ally* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **enemy_hero_ids** | [**List[int]**](int.md)| Comma separated list of hero ids the *enemy* duo has to be drawn from, or a single hero id the *enemy* duo has to include. Omit to return every duo. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **stats** | **str**| Comma separated list of extra per-tick stats to return curves for, at most 8. **Default:** none. | [optional] 
 **group_by** | **str**| Comma separated list of dimensions to group by. Valid values: &#x60;assigned_lane&#x60;, &#x60;hero_ids&#x60;, &#x60;enemy_hero_ids&#x60;. **Default:** all three. | [optional] 
 **min_matches** | **int**| The minimum number of lane matchups behind a row for it to be included in the response. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of lane matchups behind a row for it to be included in the response. | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[LaneSoulCurve]**](LaneSoulCurve.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Lane Soul Curve |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch lane soul curve |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **player_performance_curve**
> List[PlayerPerformanceCurvePoint] player_performance_curve(bucket=bucket, resolution=resolution, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, hero_ids=hero_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_ids=account_ids)

Player Performance Curve


Retrieves player performance statistics (net worth, kills, deaths, assists, souls per source, damage and kills per target, healing, barriers and self damage) over time throughout matches.

With `bucket=avg_badge` the response holds the curve of every average badge from one request, each
point with an extra `bucket` field holding the badge. A curve for a range of badges costs about
as much as all badges at once, so fetch the buckets once instead of one request per badge range.
Wider ranges combine exactly from the buckets' points: with `n = samples`,
`avg = Σ n·avg / Σ n` and `std = sqrt(Σ n·(std² + avg²) / Σ n − avg²)` (`permanent_buffs` only
counts players with pickup timings, so it combines approximately).

Results are cached for **1 hour** based on the unique combination of query parameters provided.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.player_performance_curve_point import PlayerPerformanceCurvePoint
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    bucket = 'bucket_example' # str | Split the curve by a field. With `avg_badge` the response holds one curve per average badge, each point with the badge in `bucket`, ordered by badge and then `game_time`. (optional)
    resolution = 10 # int | Resolution for relative game times in percent (0-100). **Default:** 10 (buckets of 10%). Set to **0** to use absolute game time (seconds). (optional) (default to 10)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    hero_build_id = 56 # int | Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Player Performance Curve
        api_response = api_instance.player_performance_curve(bucket=bucket, resolution=resolution, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, hero_ids=hero_ids, hero_build_id=hero_build_id, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_ids=account_ids)
        print("The response of AnalyticsApi->player_performance_curve:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->player_performance_curve: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **str**| Split the curve by a field. With &#x60;avg_badge&#x60; the response holds one curve per average badge, each point with the badge in &#x60;bucket&#x60;, ordered by badge and then &#x60;game_time&#x60;. | [optional] 
 **resolution** | **int**| Resolution for relative game times in percent (0-100). **Default:** 10 (buckets of 10%). Set to **0** to use absolute game time (seconds). | [optional] [default to 10]
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **hero_build_id** | **int**| Only players who started the match with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[PlayerPerformanceCurvePoint]**](PlayerPerformanceCurvePoint.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Player Performance Curve |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch player performance curve |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **player_scoreboard**
> List[PlayerEntry] player_scoreboard(sort_by, sort_direction=sort_direction, game_mode=game_mode, match_mode=match_mode, hero_id=hero_id, hero_build_id=hero_build_id, min_matches=min_matches, max_matches=max_matches, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, start=start, limit=limit, account_ids=account_ids)

Player Scoreboard


This endpoint returns the player scoreboard.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.player_entry import PlayerEntry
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    sort_by = 'sort_by_example' # str | The field to sort by.
    sort_direction = 'sort_direction_example' # str | The direction to sort players in. (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    hero_id = 56 # int | Filter matches based on the hero ID. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    hero_build_id = 56 # int | Only matches the player started with this hero build selected. Matches without a processed demo record no build. See more: <https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}> (optional)
    min_matches = 20 # int | The minimum number of matches played for a player to be included in the scoreboard. (optional) (default to 20)
    max_matches = 56 # int | The maximum number of matches played for a player to be included in the scoreboard. (optional)
    min_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    start = 56 # int | The rank to start fetching players from (1-based, like `rank`). (optional)
    limit = 100 # int | The maximum number of players to fetch. (optional) (default to 100)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)

    try:
        # Player Scoreboard
        api_response = api_instance.player_scoreboard(sort_by, sort_direction=sort_direction, game_mode=game_mode, match_mode=match_mode, hero_id=hero_id, hero_build_id=hero_build_id, min_matches=min_matches, max_matches=max_matches, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, start=start, limit=limit, account_ids=account_ids)
        print("The response of AnalyticsApi->player_scoreboard:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->player_scoreboard: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **sort_by** | **str**| The field to sort by. | 
 **sort_direction** | **str**| The direction to sort players in. | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **hero_id** | **int**| Filter matches based on the hero ID. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **hero_build_id** | **int**| Only matches the player started with this hero build selected. Matches without a processed demo record no build. See more: &lt;https://api.deadlock-api.com/v1/analytics/hero-build-stats/{hero_id}&gt; | [optional] 
 **min_matches** | **int**| The minimum number of matches played for a player to be included in the scoreboard. | [optional] [default to 20]
 **max_matches** | **int**| The maximum number of matches played for a player to be included in the scoreboard. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **start** | **int**| The rank to start fetching players from (1-based, like &#x60;rank&#x60;). | [optional] 
 **limit** | **int**| The maximum number of players to fetch. | [optional] [default to 100]
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 

### Return type

[**List[PlayerEntry]**](PlayerEntry.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Player Scoreboard |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch player scoreboard |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **player_stats_metrics**
> PlayerStatsMetricsResponse player_stats_metrics(bucket=bucket, hero_ids=hero_ids, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, max_matches=max_matches, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_ids=account_ids, include_buff_metrics=include_buff_metrics, include_prebase_metrics=include_prebase_metrics)

Player Stats Metrics


Returns comprehensive statistical analysis of player performance.

`avg`, `std` and the percentiles describe the distribution over single matches: each player's
row in each matching match is one value, so players with more matches weigh more. With
`account_ids` it is the distribution of those players' matches. The percentiles rank a single
match, not a player: a player's average over many matches spreads much narrower than single
matches do, so read against these percentiles it looks less extreme than it is among players.

With `bucket=hero` the response is instead a list with one such object per hero, each with an
extra `bucket` field holding the hero id: `[{"bucket": 15, "kills": {...}, ...}, ...]`.
Combined with `hero_ids` it returns every listed hero's metrics from one request.

Results are cached for **1 hour** based on the unique combination of query parameters provided. Subsequent identical requests within this timeframe will receive the cached response.

> Note: Quantiles are estimated from a [bfloat16](https://clickhouse.com/docs/sql-reference/aggregate-functions/reference/quantilebfloat16) histogram, which rounds each value down to 8 significant bits, so they are not exact but have a relative error below 0.01.

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | 26000 MB/min, 65000 MB/h |
| Key | 104000 MB/min, 520000 MB/h |
| Global | - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.player_stats_metrics_response import PlayerStatsMetricsResponse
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
    api_instance = deadlock_api_client.AnalyticsApi(api_client)
    bucket = 'bucket_example' # str | Bucket allows you to group the stats by a specific field. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 1795996800 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795996800)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_networth = 56 # int | Filter players based on their final net worth. (optional)
    max_networth = 56 # int | Filter players based on their final net worth. (optional)
    min_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    max_average_badge = 56 # int | Filter matches based on the average badge level (tier = first digits, subtier = last digit) of *both* teams involved. See more: <https://api.deadlock-api.com/v1/assets/ranks> (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_matches = 56 # int | The maximum number of matches to analyze. (optional)
    include_item_ids = [56] # List[int] | Comma separated list of item ids to include (only players who have purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    exclude_item_ids = [56] # List[int] | Comma separated list of item ids to exclude (only players who have not purchased these items). See more: <https://api.deadlock-api.com/v1/assets/items> (optional)
    ability_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see `ability_unlock_order_prefix` to match only the unlock order). See more: <https://api.deadlock-api.com/v1/analytics/ability-order-stats> (optional)
    ability_unlock_order_prefix = [56] # List[int] | Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. `a,b` for players who unlocked `a` first and `b` second. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
    account_ids = [56] # List[int] | Comma separated list of account ids to include (optional)
    include_buff_metrics = False # bool | Also return the permanent buff (power-up) pickup metrics `permanent_buffs`, `permanent_buffs_per_min` and `first_permanent_buff_time_s`. Off by default because the buff columns are not in the per-hero projection, which roughly doubles the cost of hero-filtered requests. `first_permanent_buff_time_s` only covers matches since build 6712 (2026-09-29), which record pickup times; its values are `null` when the filter matches none of them. (optional) (default to False)
    include_prebase_metrics = False # bool | Also return `prebase_boss_damage`: the objective damage a player dealt before the first enemy base structure (base guardian, shrine or patron) fell. Off by default because its column is not in the per-hero projection, like the buff metrics' columns. It is an estimate: matches record objective damage only every 3 to 5 minutes, so the interval in which the base fell is split in proportion to time. Its values are `null` when the filter matches no `normal` game mode match. (optional) (default to False)

    try:
        # Player Stats Metrics
        api_response = api_instance.player_stats_metrics(bucket=bucket, hero_ids=hero_ids, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id, max_matches=max_matches, include_item_ids=include_item_ids, exclude_item_ids=exclude_item_ids, ability_order_prefix=ability_order_prefix, ability_unlock_order_prefix=ability_unlock_order_prefix, account_ids=account_ids, include_buff_metrics=include_buff_metrics, include_prebase_metrics=include_prebase_metrics)
        print("The response of AnalyticsApi->player_stats_metrics:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling AnalyticsApi->player_stats_metrics: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **bucket** | **str**| Bucket allows you to group the stats by a specific field. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795996800]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **max_networth** | **int**| Filter players based on their final net worth. | [optional] 
 **min_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **max_average_badge** | **int**| Filter matches based on the average badge level (tier &#x3D; first digits, subtier &#x3D; last digit) of *both* teams involved. See more: &lt;https://api.deadlock-api.com/v1/assets/ranks&gt; | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_matches** | **int**| The maximum number of matches to analyze. | [optional] 
 **include_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to include (only players who have purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **exclude_item_ids** | [**List[int]**](int.md)| Comma separated list of item ids to exclude (only players who have not purchased these items). See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | [optional] 
 **ability_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players whose ability upgrade order starts with exactly this sequence (one entry per ability point spent, unlocks included; see &#x60;ability_unlock_order_prefix&#x60; to match only the unlock order). See more: &lt;https://api.deadlock-api.com/v1/analytics/ability-order-stats&gt; | [optional] 
 **ability_unlock_order_prefix** | [**List[int]**](int.md)| Comma separated list of ability ids: only players who unlocked (put their first point into) their abilities in exactly this order, e.g. &#x60;a,b&#x60; for players who unlocked &#x60;a&#x60; first and &#x60;b&#x60; second. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids to include | [optional] 
 **include_buff_metrics** | **bool**| Also return the permanent buff (power-up) pickup metrics &#x60;permanent_buffs&#x60;, &#x60;permanent_buffs_per_min&#x60; and &#x60;first_permanent_buff_time_s&#x60;. Off by default because the buff columns are not in the per-hero projection, which roughly doubles the cost of hero-filtered requests. &#x60;first_permanent_buff_time_s&#x60; only covers matches since build 6712 (2026-09-29), which record pickup times; its values are &#x60;null&#x60; when the filter matches none of them. | [optional] [default to False]
 **include_prebase_metrics** | **bool**| Also return &#x60;prebase_boss_damage&#x60;: the objective damage a player dealt before the first enemy base structure (base guardian, shrine or patron) fell. Off by default because its column is not in the per-hero projection, like the buff metrics&#39; columns. It is an estimate: matches record objective damage only every 3 to 5 minutes, so the interval in which the base fell is split in proportion to time. Its values are &#x60;null&#x60; when the filter matches no &#x60;normal&#x60; game mode match. | [optional] [default to False]

### Return type

[**PlayerStatsMetricsResponse**](PlayerStatsMetricsResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Player Stats Metrics |  -  |
**400** | Provided parameters are invalid. |  -  |
**500** | Failed to fetch player stats metrics |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

