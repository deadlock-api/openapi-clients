# deadlock_api_client.PlayersApi

All URIs are relative to *https://api.deadlock-api.com*

Method | HTTP request | Description
------------- | ------------- | -------------
[**enemy_stats**](PlayersApi.md#enemy_stats) | **GET** /v1/players/{account_id}/enemy-stats | Enemy Stats
[**match_history**](PlayersApi.md#match_history) | **GET** /v1/players/{account_id}/match-history | Match History
[**mate_stats**](PlayersApi.md#mate_stats) | **GET** /v1/players/{account_id}/mate-stats | Mate Stats
[**player_hero_stats**](PlayersApi.md#player_hero_stats) | **GET** /v1/players/hero-stats | Hero Stats
[**rank**](PlayersApi.md#rank) | **GET** /v1/players/{account_id}/rank | Rank
[**rank_avg_image**](PlayersApi.md#rank_avg_image) | **GET** /v1/players/rank/image | Rank Avg Image
[**rank_batch**](PlayersApi.md#rank_batch) | **GET** /v1/players/rank | Batch Rank
[**rank_distribution**](PlayersApi.md#rank_distribution) | **GET** /v1/players/rank/distribution | Rank Distribution
[**rank_image**](PlayersApi.md#rank_image) | **GET** /v1/players/{account_id}/rank/image | Rank Image
[**region**](PlayersApi.md#region) | **GET** /v1/players/{account_id}/region | Region
[**region_batch**](PlayersApi.md#region_batch) | **GET** /v1/players/region | Batch Region


# **enemy_stats**
> List[EnemyStats] enemy_stats(account_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_match_id=min_match_id, max_match_id=max_match_id, min_matches_played=min_matches_played, max_matches_played=max_matches_played)

Enemy Stats


This endpoint returns the enemy stats.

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
from deadlock_api_client.models.enemy_stats import EnemyStats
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_id = 56 # int | The players `SteamID3`
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Comma-separated match modes. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`, `new_player_placement` (alias `calibration`). **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_matches_played = 56 # int | Filter based on the number of matches played. (optional)
    max_matches_played = 56 # int | Filter based on the number of matches played. (optional)

    try:
        # Enemy Stats
        api_response = api_instance.enemy_stats(account_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_match_id=min_match_id, max_match_id=max_match_id, min_matches_played=min_matches_played, max_matches_played=max_matches_played)
        print("The response of PlayersApi->enemy_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->enemy_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_id** | **int**| The players &#x60;SteamID3&#x60; | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Comma-separated match modes. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;, &#x60;new_player_placement&#x60; (alias &#x60;calibration&#x60;). **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_matches_played** | **int**| Filter based on the number of matches played. | [optional] 
 **max_matches_played** | **int**| Filter based on the number of matches played. | [optional] 

### Return type

[**List[EnemyStats]**](EnemyStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Enemy Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
**500** | Failed to fetch enemy stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **match_history**
> List[PlayerMatchHistoryEntry] match_history(account_id, force_refetch=force_refetch)

Match History


This endpoint returns the player match history for the given `account_id`.

If the account is friends with one of our bots, the match history is a combination of the data from **Steam** and **ClickHouse**, so you always get the most up-to-date data and full history.
If the account is not friends with a bot, only the stored match history from **ClickHouse** is returned.

Protobuf definitions can be found here: [https://github.com/SteamDatabase/Protobufs](https://github.com/SteamDatabase/Protobufs)

Relevant Protobuf Messages:
- CMsgClientToGcGetMatchHistory
- CMsgClientToGcGetMatchHistoryResponse

### Rate Limits:
> The ClickHouse budget is shared by analytics routes and their aliases, player rank distribution, hero stats, mate stats, enemy stats, year recap, match history, recent matches, both command resolvers, `GET /v1/matches/metadata` and `POST /v1/graphql`. Requests are charged for the compressed megabytes ClickHouse reads (see the `X-CH-Read-Compressed-Bytes` response header). Each megabyte counts as one unit by default, 2.7 units on `GET /v1/matches/metadata` and 1.5 units on `POST /v1/graphql`. Responses served from a cache cost next to nothing. A request is admitted while any budget is left, so an expensive one can take you past the limit until its cost leaves the window. Queries that time out or that you cancel are charged for what they read. Narrow time ranges and filters, request fewer matches or select fewer fields to read less. At most 16 of your requests to these endpoints run at once on each server; more get a 429 with `Retry-After: 1`.

| Type | Limit |
| ---- | ----- |
| IP | Steam for bot friends: 10req/h<br>Steam with `force_refetch=true`: 1req/h<br>ClickHouse reads: 26000 MB/min, 65000 MB/h |
| Key | Steam for bot friends: 300req/h<br>Steam with `force_refetch=true`: 5req/h<br>ClickHouse reads: 104000 MB/min, 520000 MB/h |
| Global | Steam for bot friends: 1500req/h<br>Steam with `force_refetch=true`: 10req/h<br>ClickHouse reads: - |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.player_match_history_entry import PlayerMatchHistoryEntry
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_id = 56 # int | The players `SteamID3`
    force_refetch = True # bool | Refetch the match history from Steam, even if it is already cached in `ClickHouse`. Only use this if you are sure that the data in `ClickHouse` is outdated. Enabling this flag results in a strict rate limit. (optional)

    try:
        # Match History
        api_response = api_instance.match_history(account_id, force_refetch=force_refetch)
        print("The response of PlayersApi->match_history:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->match_history: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_id** | **int**| The players &#x60;SteamID3&#x60; | 
 **force_refetch** | **bool**| Refetch the match history from Steam, even if it is already cached in &#x60;ClickHouse&#x60;. Only use this if you are sure that the data in &#x60;ClickHouse&#x60; is outdated. Enabling this flag results in a strict rate limit. | [optional] 

### Return type

[**List[PlayerMatchHistoryEntry]**](PlayerMatchHistoryEntry.md)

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
**429** | If the Steam quota is exhausted, returns stored history as a fallback unless &#x60;force_refetch&#x3D;true&#x60;. Forced refresh refusals and ClickHouse budget or concurrency refusals return an error object. |  -  |
**500** | Fetching player match history failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **mate_stats**
> List[MateStats] mate_stats(account_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_match_id=min_match_id, max_match_id=max_match_id, min_matches_played=min_matches_played, max_matches_played=max_matches_played, same_party=same_party)

Mate Stats


This endpoint returns the mate stats.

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
from deadlock_api_client.models.mate_stats import MateStats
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_id = 56 # int | The players `SteamID3`
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Comma-separated match modes. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`, `new_player_placement` (alias `calibration`). **Default:** `ranked,unranked`. (optional)
    min_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)
    min_matches_played = 56 # int | Filter based on the number of matches played. (optional)
    max_matches_played = 56 # int | Filter based on the number of matches played. (optional)
    same_party = False # bool | Filter based on whether the mates were on the same party. Two players are considered to be in the same party if they were on the same team and are Steam friends as of the match start time (per the `steam_profiles` friends list). (optional) (default to False)

    try:
        # Mate Stats
        api_response = api_instance.mate_stats(account_id, game_mode=game_mode, match_mode=match_mode, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_match_id=min_match_id, max_match_id=max_match_id, min_matches_played=min_matches_played, max_matches_played=max_matches_played, same_party=same_party)
        print("The response of PlayersApi->mate_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->mate_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_id** | **int**| The players &#x60;SteamID3&#x60; | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Comma-separated match modes. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;, &#x60;new_player_placement&#x60; (alias &#x60;calibration&#x60;). **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **min_matches_played** | **int**| Filter based on the number of matches played. | [optional] 
 **max_matches_played** | **int**| Filter based on the number of matches played. | [optional] 
 **same_party** | **bool**| Filter based on whether the mates were on the same party. Two players are considered to be in the same party if they were on the same team and are Steam friends as of the match start time (per the &#x60;steam_profiles&#x60; friends list). | [optional] [default to False]

### Return type

[**List[MateStats]**](MateStats.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Mate Stats |  -  |
**400** | Provided parameters are invalid. |  -  |
**429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
**500** | Failed to fetch mate stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **player_hero_stats**
> List[HeroStats] player_hero_stats(account_ids, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id)

Hero Stats


This endpoint returns statistics for each hero played by a given player account.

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
from deadlock_api_client.models.hero_stats import HeroStats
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_ids = [56] # List[int] | Comma separated list of account ids, in `SteamID3` or `SteamID64` format.
    game_mode = 'normal' # str | Comma-separated game modes. Valid values: `normal`, `street_brawl`. **Default:** `normal`. (optional) (default to 'normal')
    match_mode = 'match_mode_example' # str | Filter matches based on the match mode. Valid values: `unranked`, `private_lobby`, `coop_bot`, `ranked`, `server_test`, `tutorial`, `hero_labs`. **Default:** `ranked,unranked`. (optional)
    hero_ids = 'hero_ids_example' # str | Filter matches based on the hero IDs. See more: <https://api.deadlock-api.com/v1/assets/heroes> (optional)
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

    try:
        # Hero Stats
        api_response = api_instance.player_hero_stats(account_ids, game_mode=game_mode, match_mode=match_mode, hero_ids=hero_ids, min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, min_networth=min_networth, max_networth=max_networth, min_average_badge=min_average_badge, max_average_badge=max_average_badge, min_match_id=min_match_id, max_match_id=max_match_id)
        print("The response of PlayersApi->player_hero_stats:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->player_hero_stats: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. | 
 **game_mode** | **str**| Comma-separated game modes. Valid values: &#x60;normal&#x60;, &#x60;street_brawl&#x60;. **Default:** &#x60;normal&#x60;. | [optional] [default to &#39;normal&#39;]
 **match_mode** | **str**| Filter matches based on the match mode. Valid values: &#x60;unranked&#x60;, &#x60;private_lobby&#x60;, &#x60;coop_bot&#x60;, &#x60;ranked&#x60;, &#x60;server_test&#x60;, &#x60;tutorial&#x60;, &#x60;hero_labs&#x60;. **Default:** &#x60;ranked,unranked&#x60;. | [optional] 
 **hero_ids** | **str**| Filter matches based on the hero IDs. See more: &lt;https://api.deadlock-api.com/v1/assets/heroes&gt; | [optional] 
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

### Return type

[**List[HeroStats]**](HeroStats.md)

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
**429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
**500** | Failed to fetch hero stats |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rank**
> RankResponse rank(account_id)

Rank


Returns the player's rank at the end of their latest ranked match, i.e. the rank they entered that
match with plus the progress the match awarded. Subranks span the points of the match's ranked
interval (`sub_rank_xp` in `/v1/assets/ranked-seasons`: 1000 each in Beta Season 2, the last of
a tier 1500), so a single match can move the badge. Eternus subranks are instead percentile cuts Valve recomputes daily, so
within Eternus the badge is the one the player entered the match with.

Only ranked matches carry a rank, and it stays unset while the player is in placement games.
When none of the player's recent ranked matches reports a rank, `badge`, `rank` and `subrank` are
all `0`, which is the `Obscurus` (unranked) tier, and `last_match` is `null`.

`last_match` carries the rank metadata Valve reported on that match, e.g. rank progress, remaining
placement games and demotion protection.

### Rate Limits:
> Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.

| Type | Limit |
| ---- | ----- |
| IP | 10000 accounts/min, 100000 accounts/h |
| Key | 50000 accounts/min, 500000 accounts/h |
| Global | 60000 accounts/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.rank_response import RankResponse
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_id = 56 # int | The players `SteamID3`

    try:
        # Rank
        api_response = api_instance.rank(account_id)
        print("The response of PlayersApi->rank:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->rank: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_id** | **int**| The players &#x60;SteamID3&#x60; | 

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
**200** | OK |  -  |
**400** | Invalid account ID |  -  |
**403** | User is protected or endpoint unavailable |  -  |
**500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rank_avg_image**
> List[int] rank_avg_image(account_ids, format=format)

Rank Avg Image

Returns the average rank badge image (binary) for a comma-separated list of account IDs. Accounts without a rank are left out of the average; if none of them has one, the `Obscurus` image is returned. Use `?format=webp` for WebP.

### Rate Limits:
> Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.

| Type | Limit |
| ---- | ----- |
| IP | 10000 accounts/min, 100000 accounts/h |
| Key | 50000 accounts/min, 500000 accounts/h |
| Global | 60000 accounts/min |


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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_ids = [56] # List[int] | Comma-separated list of account IDs (max 12).
    format = 'format_example' # str | Image format. Defaults to `png`. Supported: `png`, `webp`. (optional)

    try:
        # Rank Avg Image
        api_response = api_instance.rank_avg_image(account_ids, format=format)
        print("The response of PlayersApi->rank_avg_image:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->rank_avg_image: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_ids** | [**List[int]**](int.md)| Comma-separated list of account IDs (max 12). | 
 **format** | **str**| Image format. Defaults to &#x60;png&#x60;. Supported: &#x60;png&#x60;, &#x60;webp&#x60;. | [optional] 

### Return type

**List[int]**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: image/png, image/webp

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Average rank badge image |  -  |
**400** | Invalid or missing account IDs |  -  |
**403** | One of the users is protected |  -  |
**404** | No image available for the rank |  -  |
**500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rank_batch**
> List[AccountRank] rank_batch(account_ids)

Batch Rank


Returns the rank of each player at the end of their latest ranked match, the batch form of
`/v1/players/{account_id}/rank`. See that endpoint for how the badge is derived.

Every requested account is returned once, in no particular order. Players none of whose recent
ranked matches reports a rank get `badge`, `rank` and `subrank` of `0` and a `null` `last_match`.
Protected accounts are left out.

### Rate Limits:
> Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.

| Type | Limit |
| ---- | ----- |
| IP | 10000 accounts/min, 100000 accounts/h |
| Key | 50000 accounts/min, 500000 accounts/h |
| Global | 60000 accounts/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.account_rank import AccountRank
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_ids = [56] # List[int] | Comma separated list of account ids, in `SteamID3` or `SteamID64` format.

    try:
        # Batch Rank
        api_response = api_instance.rank_batch(account_ids)
        print("The response of PlayersApi->rank_batch:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->rank_batch: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. | 

### Return type

[**List[AccountRank]**](AccountRank.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Invalid or missing account IDs |  -  |
**500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rank_distribution**
> List[RankDistributionEntry] rank_distribution(min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, is_high_skill_range_parties=is_high_skill_range_parties, is_low_pri_pool=is_low_pri_pool, is_new_player_pool=is_new_player_pool, min_match_id=min_match_id, max_match_id=max_match_id)

Rank Distribution


Counts players by the rank Valve reported at the end of their latest ranked match within the
filtered range, i.e. the rank `/v1/players/{account_id}/rank` would return for them. Only ranked
matches carry a rank, so the filters only ever select ranked matches, and players still in
placement games are not counted.

`/v1/analytics/badge-distribution` reports the same player counts as `unique_players` next to the
match counts by average badge; use this endpoint when you only need the players.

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
from deadlock_api_client.models.rank_distribution_entry import RankDistributionEntry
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    min_unix_timestamp = 1795824000 # int | Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. (optional) (default to 1795824000)
    max_unix_timestamp = 56 # int | Filter matches based on their start time (Unix timestamp). (optional)
    min_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    max_duration_s = 56 # int | Filter matches based on their duration in seconds (up to 7000s). (optional)
    is_high_skill_range_parties = True # bool | Filter matches based on whether they are in the high skill range. (optional)
    is_low_pri_pool = True # bool | Filter matches based on whether they are in the low priority pool. (optional)
    is_new_player_pool = True # bool | Filter matches based on whether they are in the new player pool. (optional)
    min_match_id = 56 # int | Filter matches based on their ID. (optional)
    max_match_id = 56 # int | Filter matches based on their ID. (optional)

    try:
        # Rank Distribution
        api_response = api_instance.rank_distribution(min_unix_timestamp=min_unix_timestamp, max_unix_timestamp=max_unix_timestamp, min_duration_s=min_duration_s, max_duration_s=max_duration_s, is_high_skill_range_parties=is_high_skill_range_parties, is_low_pri_pool=is_low_pri_pool, is_new_player_pool=is_new_player_pool, min_match_id=min_match_id, max_match_id=max_match_id)
        print("The response of PlayersApi->rank_distribution:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->rank_distribution: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **min_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). **Default:** 30 days ago. | [optional] [default to 1795824000]
 **max_unix_timestamp** | **int**| Filter matches based on their start time (Unix timestamp). | [optional] 
 **min_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **max_duration_s** | **int**| Filter matches based on their duration in seconds (up to 7000s). | [optional] 
 **is_high_skill_range_parties** | **bool**| Filter matches based on whether they are in the high skill range. | [optional] 
 **is_low_pri_pool** | **bool**| Filter matches based on whether they are in the low priority pool. | [optional] 
 **is_new_player_pool** | **bool**| Filter matches based on whether they are in the new player pool. | [optional] 
 **min_match_id** | **int**| Filter matches based on their ID. | [optional] 
 **max_match_id** | **int**| Filter matches based on their ID. | [optional] 

### Return type

[**List[RankDistributionEntry]**](RankDistributionEntry.md)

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
**429** | ClickHouse read budget exhausted or too many requests in flight. |  -  |
**500** | Failed to fetch rank distribution |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **rank_image**
> List[int] rank_image(account_id, format=format)

Rank Image

Returns the rank badge image directly (binary), not a URL, with the player's I-VI division numeral drawn on it. Players whose recent ranked matches carry no rank, and players still in placement, get the plain tier badge. Use `?format=webp` for WebP.

### Rate Limits:
> Shared by all rank endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.

| Type | Limit |
| ---- | ----- |
| IP | 10000 accounts/min, 100000 accounts/h |
| Key | 50000 accounts/min, 500000 accounts/h |
| Global | 60000 accounts/min |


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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_id = 56 # int | The players `SteamID3`
    format = 'format_example' # str | Image format. Defaults to `png`. Supported: `png`, `webp`. (optional)

    try:
        # Rank Image
        api_response = api_instance.rank_image(account_id, format=format)
        print("The response of PlayersApi->rank_image:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->rank_image: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_id** | **int**| The players &#x60;SteamID3&#x60; | 
 **format** | **str**| Image format. Defaults to &#x60;png&#x60;. Supported: &#x60;png&#x60;, &#x60;webp&#x60;. | [optional] 

### Return type

**List[int]**

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: image/png, image/webp

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | Rank badge image |  -  |
**400** | Invalid account ID |  -  |
**403** | User is protected or endpoint unavailable |  -  |
**404** | No image available for the rank |  -  |
**500** | Rank lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **region**
> PlayerRegionResponse region(account_id)

Region


The server region a player plays in, from the game servers of their matches.

Each match's server cluster comes from its salts, and the cluster's region and datacenter from the
server names in replays. `region` is the region with the most matches in the player's latest month
with a known region; `history` lists their matches per month and cluster, newest month first, so
region changes show up month by month.

Only matches with known salts count. Clusters not yet seen in a replay have no region. Valve names
some partner-hosted servers separately (e.g. `dpkt-frankfurt` or `helsinki` next to `eu_west`).

### Rate Limits:
> Shared by both region endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.

| Type | Limit |
| ---- | ----- |
| IP | 10000 accounts/min, 100000 accounts/h |
| Key | 50000 accounts/min, 500000 accounts/h |
| Global | 60000 accounts/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.player_region_response import PlayerRegionResponse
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_id = 56 # int | The players `SteamID3`

    try:
        # Region
        api_response = api_instance.region(account_id)
        print("The response of PlayersApi->region:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->region: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_id** | **int**| The players &#x60;SteamID3&#x60; | 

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
**200** | OK |  -  |
**400** | Invalid account ID |  -  |
**403** | User is protected |  -  |
**500** | Region lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

# **region_batch**
> List[PlayerRegionResponse] region_batch(account_ids)

Batch Region


Returns the server region of each player, the batch form of `/v1/players/{account_id}/region`.
See that endpoint for how the region is derived.

Every requested account is returned once, in no particular order. Players without any match with a
known region get a `null` `region`. Protected accounts are left out.

### Rate Limits:
> Shared by both region endpoints. Each requested account counts as one, so a batch of 100 accounts uses as much as 100 single lookups.

| Type | Limit |
| ---- | ----- |
| IP | 10000 accounts/min, 100000 accounts/h |
| Key | 50000 accounts/min, 500000 accounts/h |
| Global | 60000 accounts/min |


### Example


```python
import deadlock_api_client
from deadlock_api_client.models.player_region_response import PlayerRegionResponse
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
    api_instance = deadlock_api_client.PlayersApi(api_client)
    account_ids = [56] # List[int] | Comma separated list of account ids, in `SteamID3` or `SteamID64` format.

    try:
        # Batch Region
        api_response = api_instance.region_batch(account_ids)
        print("The response of PlayersApi->region_batch:\n")
        pprint(api_response)
    except Exception as e:
        print("Exception when calling PlayersApi->region_batch: %s\n" % e)
```



### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **account_ids** | [**List[int]**](int.md)| Comma separated list of account ids, in &#x60;SteamID3&#x60; or &#x60;SteamID64&#x60; format. | 

### Return type

[**List[PlayerRegionResponse]**](PlayerRegionResponse.md)

### Authorization

No authorization required

### HTTP request headers

 - **Content-Type**: Not defined
 - **Accept**: application/json

### HTTP response details

| Status code | Description | Response headers |
|-------------|-------------|------------------|
**200** | OK |  -  |
**400** | Invalid or missing account IDs |  -  |
**500** | Region lookup failed |  -  |

[[Back to top]](#) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to Model list]](../README.md#documentation-for-models) [[Back to README]](../README.md)

