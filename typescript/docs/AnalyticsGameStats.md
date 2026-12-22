# AnalyticsGameStats


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**abandon_rate** | **number** |  | [default to undefined]
**avg_accuracy** | **number** |  | [default to undefined]
**avg_assists** | **number** |  | [default to undefined]
**avg_boss_damage** | **number** |  | [default to undefined]
**avg_creep_damage** | **number** |  | [default to undefined]
**avg_creep_kills** | **number** |  | [default to undefined]
**avg_crit_rate** | **number** |  | [default to undefined]
**avg_damage_absorbed** | **number** |  | [default to undefined]
**avg_damage_mitigated** | **number** |  | [default to undefined]
**avg_deaths** | **number** |  | [default to undefined]
**avg_denies** | **number** |  | [default to undefined]
**avg_duration_s** | **number** |  | [default to undefined]
**avg_ending_level** | **number** |  | [default to undefined]
**avg_first_mid_boss_time_s** | **number** |  | [default to undefined]
**avg_first_objective_destroyed_time_s** | **number** |  | [default to undefined]
**avg_first_permanent_buff_time_s** | **number** | Average game time (seconds) of a player\&#39;s first permanent buff pickup. Only matches since build 6712 (2026-09-29) record pickup times; &#x60;null&#x60; when the bucket has none. | [optional] [default to undefined]
**avg_gold_ability_assassinate** | **number** | Average souls per player per match from the Assassinate ability | [default to undefined]
**avg_gold_assists** | **number** | Average souls per player per match from assists (part of the hero kill souls) | [default to undefined]
**avg_gold_boss** | **number** |  | [default to undefined]
**avg_gold_boss_orb** | **number** |  | [default to undefined]
**avg_gold_breakable** | **number** | Average souls per player per match from breakables (crates, statues) | [default to undefined]
**avg_gold_death_loss** | **number** |  | [default to undefined]
**avg_gold_denied** | **number** |  | [default to undefined]
**avg_gold_item_charity_kettle** | **number** | Average souls per player per match from the Charity Kettle item | [default to undefined]
**avg_gold_item_cultist_sacrifice** | **number** | Average souls per player per match from the Cultist Sacrifice item | [default to undefined]
**avg_gold_item_goose_egg** | **number** | Average souls per player per match from the Golden Goose Egg item | [default to undefined]
**avg_gold_item_naughty_list** | **number** | Average souls per player per match from the Naughty List item | [default to undefined]
**avg_gold_item_scrooges_ledger** | **number** | Average souls per player per match from the Scrooge\&#39;s Ledger item | [default to undefined]
**avg_gold_item_six_geese_a_laying** | **number** | Average souls per player per match from the Six Geese A Laying item | [default to undefined]
**avg_gold_item_trophy_collector** | **number** | Average souls per player per match from the Trophy Collector item | [default to undefined]
**avg_gold_lane_creep** | **number** |  | [default to undefined]
**avg_gold_lane_creep_orbs** | **number** |  | [default to undefined]
**avg_gold_neutral_creep** | **number** |  | [default to undefined]
**avg_gold_neutral_creep_orbs** | **number** |  | [default to undefined]
**avg_gold_player** | **number** |  | [default to undefined]
**avg_gold_player_orbs** | **number** |  | [default to undefined]
**avg_gold_team_bonus** | **number** | Average souls per player per match from the team bonus | [default to undefined]
**avg_gold_treasure** | **number** |  | [default to undefined]
**avg_heal_prevented** | **number** |  | [default to undefined]
**avg_kd_ratio** | **number** |  | [default to undefined]
**avg_kills** | **number** |  | [default to undefined]
**avg_last_hits** | **number** |  | [default to undefined]
**avg_max_health** | **number** |  | [default to undefined]
**avg_net_worth** | **number** |  | [default to undefined]
**avg_neutral_damage** | **number** |  | [default to undefined]
**avg_neutral_kills** | **number** |  | [default to undefined]
**avg_permanent_buffs** | **number** | Average permanent buff (power-up) pickups per player per match. Buff types: &lt;https://api.deadlock-api.com/v1/assets/misc-entities&gt; | [default to undefined]
**avg_permanent_buffs_per_min** | **number** | Average permanent buff pickups per player per minute of match time. | [default to undefined]
**avg_player_damage** | **number** |  | [default to undefined]
**avg_player_damage_taken** | **number** |  | [default to undefined]
**avg_player_healing** | **number** |  | [default to undefined]
**avg_possible_creeps** | **number** |  | [default to undefined]
**avg_self_healing** | **number** |  | [default to undefined]
**avg_tech_power** | **number** |  | [default to undefined]
**avg_weapon_power** | **number** |  | [default to undefined]
**bucket** | **number** |  | [default to undefined]
**mid_boss_kill_rate** | **number** |  | [default to undefined]
**team0_wins** | **number** |  | [default to undefined]
**team1_wins** | **number** |  | [default to undefined]
**total_matches** | **number** |  | [default to undefined]
**total_players** | **number** |  | [default to undefined]

## Example

```typescript
import { AnalyticsGameStats } from 'deadlock_api_client';

const instance: AnalyticsGameStats = {
    abandon_rate,
    avg_accuracy,
    avg_assists,
    avg_boss_damage,
    avg_creep_damage,
    avg_creep_kills,
    avg_crit_rate,
    avg_damage_absorbed,
    avg_damage_mitigated,
    avg_deaths,
    avg_denies,
    avg_duration_s,
    avg_ending_level,
    avg_first_mid_boss_time_s,
    avg_first_objective_destroyed_time_s,
    avg_first_permanent_buff_time_s,
    avg_gold_ability_assassinate,
    avg_gold_assists,
    avg_gold_boss,
    avg_gold_boss_orb,
    avg_gold_breakable,
    avg_gold_death_loss,
    avg_gold_denied,
    avg_gold_item_charity_kettle,
    avg_gold_item_cultist_sacrifice,
    avg_gold_item_goose_egg,
    avg_gold_item_naughty_list,
    avg_gold_item_scrooges_ledger,
    avg_gold_item_six_geese_a_laying,
    avg_gold_item_trophy_collector,
    avg_gold_lane_creep,
    avg_gold_lane_creep_orbs,
    avg_gold_neutral_creep,
    avg_gold_neutral_creep_orbs,
    avg_gold_player,
    avg_gold_player_orbs,
    avg_gold_team_bonus,
    avg_gold_treasure,
    avg_heal_prevented,
    avg_kd_ratio,
    avg_kills,
    avg_last_hits,
    avg_max_health,
    avg_net_worth,
    avg_neutral_damage,
    avg_neutral_kills,
    avg_permanent_buffs,
    avg_permanent_buffs_per_min,
    avg_player_damage,
    avg_player_damage_taken,
    avg_player_healing,
    avg_possible_creeps,
    avg_self_healing,
    avg_tech_power,
    avg_weapon_power,
    bucket,
    mid_boss_kill_rate,
    team0_wins,
    team1_wins,
    total_matches,
    total_players,
};
```

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)
