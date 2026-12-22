
# PlayerPerformanceCurvePoint

## Properties
| Name | Type | Description | Notes |
| ------------ | ------------- | ------------- | ------------- |
| **assistsAvg** | **kotlin.Double** | Average assists at this time point |  |
| **assistsStd** | **kotlin.Double** | Standard deviation of assists at this time point |  |
| **bossDamageAvg** | **kotlin.Double** | Average damage dealt to objectives at this time point |  |
| **bossDamageStd** | **kotlin.Double** | Standard deviation of &#x60;boss_damage_avg&#x60; at this time point |  |
| **bossKillsAvg** | **kotlin.Double** | Average objectives killed (last hits) at this time point |  |
| **bossKillsStd** | **kotlin.Double** | Standard deviation of &#x60;boss_kills_avg&#x60; at this time point |  |
| **creepDamageAvg** | **kotlin.Double** | Average damage dealt to lane creeps at this time point |  |
| **creepDamageStd** | **kotlin.Double** | Standard deviation of &#x60;creep_damage_avg&#x60; at this time point |  |
| **creepKillsAvg** | **kotlin.Double** | Average lane creeps killed (last hits) at this time point |  |
| **creepKillsStd** | **kotlin.Double** | Standard deviation of &#x60;creep_kills_avg&#x60; at this time point |  |
| **deathsAvg** | **kotlin.Double** | Average deaths at this time point |  |
| **deathsStd** | **kotlin.Double** | Standard deviation of deaths at this time point |  |
| **deniesAvg** | **kotlin.Double** | Average lane creeps denied at this time point |  |
| **deniesStd** | **kotlin.Double** | Standard deviation of &#x60;denies_avg&#x60; at this time point |  |
| **gameTime** | **kotlin.Long** | The time point of the data. If &#x60;resolution&#x60; (default 10) is &gt; 0, this is a percentage (0, 10, ..., 100). If &#x60;resolution&#x60; is 0, this is the match time in seconds. |  |
| **gameTimeAvg** | **kotlin.Double** | Where in the match the stats snapshots of this point were taken on average, in the unit of &#x60;game_time&#x60;. Snapshots are taken every few minutes and at the end of the match, so with &#x60;resolution&#x60; &gt; 0 a point holds the snapshots from &#x60;game_time&#x60; up to the next point and this is usually about half a bucket later than &#x60;game_time&#x60;. Percentages are averaged from whole percents, so they can be off by a few tenths. |  |
| **goldAbilityAssassinateAvg** | **kotlin.Double** | Average souls earned from the Assassinate ability at this time point |  |
| **goldAbilityAssassinateStd** | **kotlin.Double** | Standard deviation of &#x60;gold_ability_assassinate_avg&#x60; at this time point |  |
| **goldAssistsAvg** | **kotlin.Double** | Average souls earned from assists at this time point (part of &#x60;gold_player_avg&#x60;) |  |
| **goldAssistsStd** | **kotlin.Double** | Standard deviation of &#x60;gold_assists_avg&#x60; at this time point |  |
| **goldBossAvg** | **kotlin.Double** | Average souls earned from objectives at this time point |  |
| **goldBossOrbAvg** | **kotlin.Double** | Average souls earned from secured objective orbs at this time point |  |
| **goldBossOrbStd** | **kotlin.Double** | Standard deviation of &#x60;gold_boss_orb_avg&#x60; at this time point |  |
| **goldBossStd** | **kotlin.Double** | Standard deviation of &#x60;gold_boss_avg&#x60; at this time point |  |
| **goldBreakableAvg** | **kotlin.Double** | Average souls earned from breakables (crates, statues) at this time point |  |
| **goldBreakableStd** | **kotlin.Double** | Standard deviation of &#x60;gold_breakable_avg&#x60; at this time point |  |
| **goldDeathLossAvg** | **kotlin.Double** | Average souls lost on death at this time point |  |
| **goldDeathLossStd** | **kotlin.Double** | Standard deviation of &#x60;gold_death_loss_avg&#x60; at this time point |  |
| **goldDeniedAvg** | **kotlin.Double** | Average souls denied to enemies at this time point |  |
| **goldDeniedStd** | **kotlin.Double** | Standard deviation of &#x60;gold_denied_avg&#x60; at this time point |  |
| **goldItemCharityKettleAvg** | **kotlin.Double** | Average souls earned from the Charity Kettle item at this time point |  |
| **goldItemCharityKettleStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_charity_kettle_avg&#x60; at this time point |  |
| **goldItemCultistSacrificeAvg** | **kotlin.Double** | Average souls earned from the Cultist Sacrifice item at this time point |  |
| **goldItemCultistSacrificeStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_cultist_sacrifice_avg&#x60; at this time point |  |
| **goldItemGooseEggAvg** | **kotlin.Double** | Average souls earned from the Golden Goose Egg item at this time point |  |
| **goldItemGooseEggStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_goose_egg_avg&#x60; at this time point |  |
| **goldItemNaughtyListAvg** | **kotlin.Double** | Average souls earned from the Naughty List item at this time point |  |
| **goldItemNaughtyListStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_naughty_list_avg&#x60; at this time point |  |
| **goldItemScroogesLedgerAvg** | **kotlin.Double** | Average souls earned from the Scrooge&#39;s Ledger item at this time point |  |
| **goldItemScroogesLedgerStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_scrooges_ledger_avg&#x60; at this time point |  |
| **goldItemSixGeeseALayingAvg** | **kotlin.Double** | Average souls earned from the Six Geese A Laying item at this time point |  |
| **goldItemSixGeeseALayingStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_six_geese_a_laying_avg&#x60; at this time point |  |
| **goldItemTrophyCollectorAvg** | **kotlin.Double** | Average souls earned from the Trophy Collector item at this time point |  |
| **goldItemTrophyCollectorStd** | **kotlin.Double** | Standard deviation of &#x60;gold_item_trophy_collector_avg&#x60; at this time point |  |
| **goldLaneCreepAvg** | **kotlin.Double** | Average souls earned from lane creeps at this time point |  |
| **goldLaneCreepOrbsAvg** | **kotlin.Double** | Average souls earned from secured lane-creep orbs at this time point |  |
| **goldLaneCreepOrbsStd** | **kotlin.Double** | Standard deviation of &#x60;gold_lane_creep_orbs_avg&#x60; at this time point |  |
| **goldLaneCreepStd** | **kotlin.Double** | Standard deviation of &#x60;gold_lane_creep_avg&#x60; at this time point |  |
| **goldNeutralCreepAvg** | **kotlin.Double** | Average souls earned from neutral (jungle) creeps at this time point |  |
| **goldNeutralCreepOrbsAvg** | **kotlin.Double** | Average souls earned from secured neutral-creep orbs at this time point |  |
| **goldNeutralCreepOrbsStd** | **kotlin.Double** | Standard deviation of &#x60;gold_neutral_creep_orbs_avg&#x60; at this time point |  |
| **goldNeutralCreepStd** | **kotlin.Double** | Standard deviation of &#x60;gold_neutral_creep_avg&#x60; at this time point |  |
| **goldPlayerAvg** | **kotlin.Double** | Average souls earned from hero kills at this time point, including assist souls (see &#x60;gold_assists_avg&#x60;) |  |
| **goldPlayerOrbsAvg** | **kotlin.Double** | Average souls earned from secured hero-kill orbs at this time point |  |
| **goldPlayerOrbsStd** | **kotlin.Double** | Standard deviation of &#x60;gold_player_orbs_avg&#x60; at this time point |  |
| **goldPlayerStd** | **kotlin.Double** | Standard deviation of &#x60;gold_player_avg&#x60; at this time point |  |
| **goldTeamBonusAvg** | **kotlin.Double** | Average souls earned from the team bonus at this time point |  |
| **goldTeamBonusStd** | **kotlin.Double** | Standard deviation of &#x60;gold_team_bonus_avg&#x60; at this time point |  |
| **goldTreasureAvg** | **kotlin.Double** | Average souls earned from the urn at this time point |  |
| **goldTreasureStd** | **kotlin.Double** | Standard deviation of &#x60;gold_treasure_avg&#x60; at this time point |  |
| **killsAvg** | **kotlin.Double** | Average kills at this time point |  |
| **killsStd** | **kotlin.Double** | Standard deviation of kills at this time point |  |
| **netWorthAvg** | **kotlin.Double** | Average net worth at this time point |  |
| **netWorthStd** | **kotlin.Double** | Standard deviation of net worth at this time point |  |
| **neutralDamageAvg** | **kotlin.Double** | Average damage dealt to neutral (jungle) creeps at this time point |  |
| **neutralDamageStd** | **kotlin.Double** | Standard deviation of &#x60;neutral_damage_avg&#x60; at this time point |  |
| **neutralKillsAvg** | **kotlin.Double** | Average neutral (jungle) creeps killed at this time point |  |
| **neutralKillsStd** | **kotlin.Double** | Standard deviation of &#x60;neutral_kills_avg&#x60; at this time point |  |
| **playerBarrieringAvg** | **kotlin.Double** | Average barrier (shield) provided at this time point |  |
| **playerBarrieringStd** | **kotlin.Double** | Standard deviation of &#x60;player_barriering_avg&#x60; at this time point |  |
| **playerDamageAvg** | **kotlin.Double** | Average damage dealt to enemy heroes at this time point |  |
| **playerDamageStd** | **kotlin.Double** | Standard deviation of &#x60;player_damage_avg&#x60; at this time point |  |
| **playerHealingAvg** | **kotlin.Double** | Average healing done at this time point |  |
| **playerHealingStd** | **kotlin.Double** | Standard deviation of &#x60;player_healing_avg&#x60; at this time point |  |
| **samples** | **kotlin.Long** | Number of stats snapshots (one per player per snapshot time) averaged in this point. Each match has a snapshot at 100%, but only some matches have one in any earlier bucket, and longer matches more often. |  |
| **selfDamageAvg** | **kotlin.Double** | Average self-inflicted damage at this time point |  |
| **selfDamageStd** | **kotlin.Double** | Standard deviation of &#x60;self_damage_avg&#x60; at this time point |  |
| **bucket** | **kotlin.Long** | The point&#39;s bucket with &#x60;bucket&#x60; set: the average badge for &#x60;bucket&#x3D;avg_badge&#x60;. Absent without bucketing. |  [optional] |
| **permanentBuffsAvg** | **kotlin.Double** | Average permanent buff (power-up) pickups collected up to this time point. Only matches since build 6712 (2026-09-29) record pickup times, so only players with at least one timed permanent pickup count; &#x60;null&#x60; when there are none. |  [optional] |
| **permanentBuffsStd** | **kotlin.Double** | Standard deviation of &#x60;permanent_buffs_avg&#x60; at this time point; &#x60;null&#x60; when there are no players with timed permanent pickups. |  [optional] |



