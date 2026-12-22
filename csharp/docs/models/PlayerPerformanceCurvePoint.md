# DeadlockApiClient.Model.PlayerPerformanceCurvePoint

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AssistsAvg** | **double** | Average assists at this time point | 
**AssistsStd** | **double** | Standard deviation of assists at this time point | 
**BossDamageAvg** | **double** | Average damage dealt to objectives at this time point | 
**BossDamageStd** | **double** | Standard deviation of &#x60;boss_damage_avg&#x60; at this time point | 
**BossKillsAvg** | **double** | Average objectives killed (last hits) at this time point | 
**BossKillsStd** | **double** | Standard deviation of &#x60;boss_kills_avg&#x60; at this time point | 
**CreepDamageAvg** | **double** | Average damage dealt to lane creeps at this time point | 
**CreepDamageStd** | **double** | Standard deviation of &#x60;creep_damage_avg&#x60; at this time point | 
**CreepKillsAvg** | **double** | Average lane creeps killed (last hits) at this time point | 
**CreepKillsStd** | **double** | Standard deviation of &#x60;creep_kills_avg&#x60; at this time point | 
**DeathsAvg** | **double** | Average deaths at this time point | 
**DeathsStd** | **double** | Standard deviation of deaths at this time point | 
**DeniesAvg** | **double** | Average lane creeps denied at this time point | 
**DeniesStd** | **double** | Standard deviation of &#x60;denies_avg&#x60; at this time point | 
**GameTime** | **long** | The time point of the data. If &#x60;resolution&#x60; (default 10) is &gt; 0, this is a percentage (0, 10, ..., 100). If &#x60;resolution&#x60; is 0, this is the match time in seconds. | 
**GameTimeAvg** | **double** | Where in the match the stats snapshots of this point were taken on average, in the unit of &#x60;game_time&#x60;. Snapshots are taken every few minutes and at the end of the match, so with &#x60;resolution&#x60; &gt; 0 a point holds the snapshots from &#x60;game_time&#x60; up to the next point and this is usually about half a bucket later than &#x60;game_time&#x60;. Percentages are averaged from whole percents, so they can be off by a few tenths. | 
**GoldAbilityAssassinateAvg** | **double** | Average souls earned from the Assassinate ability at this time point | 
**GoldAbilityAssassinateStd** | **double** | Standard deviation of &#x60;gold_ability_assassinate_avg&#x60; at this time point | 
**GoldAssistsAvg** | **double** | Average souls earned from assists at this time point (part of &#x60;gold_player_avg&#x60;) | 
**GoldAssistsStd** | **double** | Standard deviation of &#x60;gold_assists_avg&#x60; at this time point | 
**GoldBossAvg** | **double** | Average souls earned from objectives at this time point | 
**GoldBossOrbAvg** | **double** | Average souls earned from secured objective orbs at this time point | 
**GoldBossOrbStd** | **double** | Standard deviation of &#x60;gold_boss_orb_avg&#x60; at this time point | 
**GoldBossStd** | **double** | Standard deviation of &#x60;gold_boss_avg&#x60; at this time point | 
**GoldBreakableAvg** | **double** | Average souls earned from breakables (crates, statues) at this time point | 
**GoldBreakableStd** | **double** | Standard deviation of &#x60;gold_breakable_avg&#x60; at this time point | 
**GoldDeathLossAvg** | **double** | Average souls lost on death at this time point | 
**GoldDeathLossStd** | **double** | Standard deviation of &#x60;gold_death_loss_avg&#x60; at this time point | 
**GoldDeniedAvg** | **double** | Average souls denied to enemies at this time point | 
**GoldDeniedStd** | **double** | Standard deviation of &#x60;gold_denied_avg&#x60; at this time point | 
**GoldItemCharityKettleAvg** | **double** | Average souls earned from the Charity Kettle item at this time point | 
**GoldItemCharityKettleStd** | **double** | Standard deviation of &#x60;gold_item_charity_kettle_avg&#x60; at this time point | 
**GoldItemCultistSacrificeAvg** | **double** | Average souls earned from the Cultist Sacrifice item at this time point | 
**GoldItemCultistSacrificeStd** | **double** | Standard deviation of &#x60;gold_item_cultist_sacrifice_avg&#x60; at this time point | 
**GoldItemGooseEggAvg** | **double** | Average souls earned from the Golden Goose Egg item at this time point | 
**GoldItemGooseEggStd** | **double** | Standard deviation of &#x60;gold_item_goose_egg_avg&#x60; at this time point | 
**GoldItemNaughtyListAvg** | **double** | Average souls earned from the Naughty List item at this time point | 
**GoldItemNaughtyListStd** | **double** | Standard deviation of &#x60;gold_item_naughty_list_avg&#x60; at this time point | 
**GoldItemScroogesLedgerAvg** | **double** | Average souls earned from the Scrooge&#39;s Ledger item at this time point | 
**GoldItemScroogesLedgerStd** | **double** | Standard deviation of &#x60;gold_item_scrooges_ledger_avg&#x60; at this time point | 
**GoldItemSixGeeseALayingAvg** | **double** | Average souls earned from the Six Geese A Laying item at this time point | 
**GoldItemSixGeeseALayingStd** | **double** | Standard deviation of &#x60;gold_item_six_geese_a_laying_avg&#x60; at this time point | 
**GoldItemTrophyCollectorAvg** | **double** | Average souls earned from the Trophy Collector item at this time point | 
**GoldItemTrophyCollectorStd** | **double** | Standard deviation of &#x60;gold_item_trophy_collector_avg&#x60; at this time point | 
**GoldLaneCreepAvg** | **double** | Average souls earned from lane creeps at this time point | 
**GoldLaneCreepOrbsAvg** | **double** | Average souls earned from secured lane-creep orbs at this time point | 
**GoldLaneCreepOrbsStd** | **double** | Standard deviation of &#x60;gold_lane_creep_orbs_avg&#x60; at this time point | 
**GoldLaneCreepStd** | **double** | Standard deviation of &#x60;gold_lane_creep_avg&#x60; at this time point | 
**GoldNeutralCreepAvg** | **double** | Average souls earned from neutral (jungle) creeps at this time point | 
**GoldNeutralCreepOrbsAvg** | **double** | Average souls earned from secured neutral-creep orbs at this time point | 
**GoldNeutralCreepOrbsStd** | **double** | Standard deviation of &#x60;gold_neutral_creep_orbs_avg&#x60; at this time point | 
**GoldNeutralCreepStd** | **double** | Standard deviation of &#x60;gold_neutral_creep_avg&#x60; at this time point | 
**GoldPlayerAvg** | **double** | Average souls earned from hero kills at this time point, including assist souls (see &#x60;gold_assists_avg&#x60;) | 
**GoldPlayerOrbsAvg** | **double** | Average souls earned from secured hero-kill orbs at this time point | 
**GoldPlayerOrbsStd** | **double** | Standard deviation of &#x60;gold_player_orbs_avg&#x60; at this time point | 
**GoldPlayerStd** | **double** | Standard deviation of &#x60;gold_player_avg&#x60; at this time point | 
**GoldTeamBonusAvg** | **double** | Average souls earned from the team bonus at this time point | 
**GoldTeamBonusStd** | **double** | Standard deviation of &#x60;gold_team_bonus_avg&#x60; at this time point | 
**GoldTreasureAvg** | **double** | Average souls earned from the urn at this time point | 
**GoldTreasureStd** | **double** | Standard deviation of &#x60;gold_treasure_avg&#x60; at this time point | 
**KillsAvg** | **double** | Average kills at this time point | 
**KillsStd** | **double** | Standard deviation of kills at this time point | 
**NetWorthAvg** | **double** | Average net worth at this time point | 
**NetWorthStd** | **double** | Standard deviation of net worth at this time point | 
**NeutralDamageAvg** | **double** | Average damage dealt to neutral (jungle) creeps at this time point | 
**NeutralDamageStd** | **double** | Standard deviation of &#x60;neutral_damage_avg&#x60; at this time point | 
**NeutralKillsAvg** | **double** | Average neutral (jungle) creeps killed at this time point | 
**NeutralKillsStd** | **double** | Standard deviation of &#x60;neutral_kills_avg&#x60; at this time point | 
**PlayerBarrieringAvg** | **double** | Average barrier (shield) provided at this time point | 
**PlayerBarrieringStd** | **double** | Standard deviation of &#x60;player_barriering_avg&#x60; at this time point | 
**PlayerDamageAvg** | **double** | Average damage dealt to enemy heroes at this time point | 
**PlayerDamageStd** | **double** | Standard deviation of &#x60;player_damage_avg&#x60; at this time point | 
**PlayerHealingAvg** | **double** | Average healing done at this time point | 
**PlayerHealingStd** | **double** | Standard deviation of &#x60;player_healing_avg&#x60; at this time point | 
**Samples** | **long** | Number of stats snapshots (one per player per snapshot time) averaged in this point. Each match has a snapshot at 100%, but only some matches have one in any earlier bucket, and longer matches more often. | 
**SelfDamageAvg** | **double** | Average self-inflicted damage at this time point | 
**SelfDamageStd** | **double** | Standard deviation of &#x60;self_damage_avg&#x60; at this time point | 
**Bucket** | **long** | The point&#39;s bucket with &#x60;bucket&#x60; set: the average badge for &#x60;bucket&#x3D;avg_badge&#x60;. Absent without bucketing. | [optional] 
**PermanentBuffsAvg** | **double** | Average permanent buff (power-up) pickups collected up to this time point. Only matches since build 6712 (2026-09-29) record pickup times, so only players with at least one timed permanent pickup count; &#x60;null&#x60; when there are none. | [optional] 
**PermanentBuffsStd** | **double** | Standard deviation of &#x60;permanent_buffs_avg&#x60; at this time point; &#x60;null&#x60; when there are no players with timed permanent pickups. | [optional] 

[[Back to Model list]](../../README.md#documentation-for-models) [[Back to API list]](../../README.md#documentation-for-api-endpoints) [[Back to README]](../../README.md)

