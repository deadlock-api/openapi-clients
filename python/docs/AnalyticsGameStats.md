# AnalyticsGameStats


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**abandon_rate** | **float** |  | 
**avg_accuracy** | **float** |  | 
**avg_assists** | **float** |  | 
**avg_boss_damage** | **float** |  | 
**avg_creep_damage** | **float** |  | 
**avg_creep_kills** | **float** |  | 
**avg_crit_rate** | **float** |  | 
**avg_damage_absorbed** | **float** |  | 
**avg_damage_mitigated** | **float** |  | 
**avg_deaths** | **float** |  | 
**avg_denies** | **float** |  | 
**avg_duration_s** | **float** |  | 
**avg_ending_level** | **float** |  | 
**avg_first_mid_boss_time_s** | **float** |  | 
**avg_first_objective_destroyed_time_s** | **float** |  | 
**avg_first_permanent_buff_time_s** | **float** | Average game time (seconds) of a player&#39;s first permanent buff pickup. Only matches since build 6712 (2026-09-29) record pickup times; &#x60;null&#x60; when the bucket has none. | [optional] 
**avg_gold_ability_assassinate** | **float** | Average souls per player per match from the Assassinate ability | 
**avg_gold_assists** | **float** | Average souls per player per match from assists (part of the hero kill souls) | 
**avg_gold_boss** | **float** |  | 
**avg_gold_boss_orb** | **float** |  | 
**avg_gold_breakable** | **float** | Average souls per player per match from breakables (crates, statues) | 
**avg_gold_death_loss** | **float** |  | 
**avg_gold_denied** | **float** |  | 
**avg_gold_item_charity_kettle** | **float** | Average souls per player per match from the Charity Kettle item | 
**avg_gold_item_cultist_sacrifice** | **float** | Average souls per player per match from the Cultist Sacrifice item | 
**avg_gold_item_goose_egg** | **float** | Average souls per player per match from the Golden Goose Egg item | 
**avg_gold_item_naughty_list** | **float** | Average souls per player per match from the Naughty List item | 
**avg_gold_item_scrooges_ledger** | **float** | Average souls per player per match from the Scrooge&#39;s Ledger item | 
**avg_gold_item_six_geese_a_laying** | **float** | Average souls per player per match from the Six Geese A Laying item | 
**avg_gold_item_trophy_collector** | **float** | Average souls per player per match from the Trophy Collector item | 
**avg_gold_lane_creep** | **float** |  | 
**avg_gold_lane_creep_orbs** | **float** |  | 
**avg_gold_neutral_creep** | **float** |  | 
**avg_gold_neutral_creep_orbs** | **float** |  | 
**avg_gold_player** | **float** |  | 
**avg_gold_player_orbs** | **float** |  | 
**avg_gold_team_bonus** | **float** | Average souls per player per match from the team bonus | 
**avg_gold_treasure** | **float** |  | 
**avg_heal_prevented** | **float** |  | 
**avg_kd_ratio** | **float** |  | 
**avg_kills** | **float** |  | 
**avg_last_hits** | **float** |  | 
**avg_max_health** | **float** |  | 
**avg_net_worth** | **float** |  | 
**avg_neutral_damage** | **float** |  | 
**avg_neutral_kills** | **float** |  | 
**avg_permanent_buffs** | **float** | Average permanent buff (power-up) pickups per player per match. Buff types: &lt;https://api.deadlock-api.com/v1/assets/misc-entities&gt; | 
**avg_permanent_buffs_per_min** | **float** | Average permanent buff pickups per player per minute of match time. | 
**avg_player_damage** | **float** |  | 
**avg_player_damage_taken** | **float** |  | 
**avg_player_healing** | **float** |  | 
**avg_possible_creeps** | **float** |  | 
**avg_self_healing** | **float** |  | 
**avg_tech_power** | **float** |  | 
**avg_weapon_power** | **float** |  | 
**bucket** | **int** |  | 
**mid_boss_kill_rate** | **float** |  | 
**team0_wins** | **int** |  | 
**team1_wins** | **int** |  | 
**total_matches** | **int** |  | 
**total_players** | **int** |  | 

## Example

```python
from deadlock_api_client.models.analytics_game_stats import AnalyticsGameStats

# TODO update the JSON string below
json = "{}"
# create an instance of AnalyticsGameStats from a JSON string
analytics_game_stats_instance = AnalyticsGameStats.from_json(json)
# print the JSON string representation of the object
print(AnalyticsGameStats.to_json())

# convert the object into a dict
analytics_game_stats_dict = analytics_game_stats_instance.to_dict()
# create an instance of AnalyticsGameStats from a dict
analytics_game_stats_from_dict = AnalyticsGameStats.from_dict(analytics_game_stats_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


