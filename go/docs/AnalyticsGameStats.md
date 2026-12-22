# AnalyticsGameStats

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**AbandonRate** | **float64** |  | 
**AvgAccuracy** | **float64** |  | 
**AvgAssists** | **float64** |  | 
**AvgBossDamage** | **float64** |  | 
**AvgCreepDamage** | **float64** |  | 
**AvgCreepKills** | **float64** |  | 
**AvgCritRate** | **float64** |  | 
**AvgDamageAbsorbed** | **float64** |  | 
**AvgDamageMitigated** | **float64** |  | 
**AvgDeaths** | **float64** |  | 
**AvgDenies** | **float64** |  | 
**AvgDurationS** | **float64** |  | 
**AvgEndingLevel** | **float64** |  | 
**AvgFirstMidBossTimeS** | **float64** |  | 
**AvgFirstObjectiveDestroyedTimeS** | **float64** |  | 
**AvgFirstPermanentBuffTimeS** | Pointer to **NullableFloat64** | Average game time (seconds) of a player&#39;s first permanent buff pickup. Only matches since build 6712 (2026-09-29) record pickup times; &#x60;null&#x60; when the bucket has none. | [optional] 
**AvgGoldAbilityAssassinate** | **float64** | Average souls per player per match from the Assassinate ability | 
**AvgGoldAssists** | **float64** | Average souls per player per match from assists (part of the hero kill souls) | 
**AvgGoldBoss** | **float64** |  | 
**AvgGoldBossOrb** | **float64** |  | 
**AvgGoldBreakable** | **float64** | Average souls per player per match from breakables (crates, statues) | 
**AvgGoldDeathLoss** | **float64** |  | 
**AvgGoldDenied** | **float64** |  | 
**AvgGoldItemCharityKettle** | **float64** | Average souls per player per match from the Charity Kettle item | 
**AvgGoldItemCultistSacrifice** | **float64** | Average souls per player per match from the Cultist Sacrifice item | 
**AvgGoldItemGooseEgg** | **float64** | Average souls per player per match from the Golden Goose Egg item | 
**AvgGoldItemNaughtyList** | **float64** | Average souls per player per match from the Naughty List item | 
**AvgGoldItemScroogesLedger** | **float64** | Average souls per player per match from the Scrooge&#39;s Ledger item | 
**AvgGoldItemSixGeeseALaying** | **float64** | Average souls per player per match from the Six Geese A Laying item | 
**AvgGoldItemTrophyCollector** | **float64** | Average souls per player per match from the Trophy Collector item | 
**AvgGoldLaneCreep** | **float64** |  | 
**AvgGoldLaneCreepOrbs** | **float64** |  | 
**AvgGoldNeutralCreep** | **float64** |  | 
**AvgGoldNeutralCreepOrbs** | **float64** |  | 
**AvgGoldPlayer** | **float64** |  | 
**AvgGoldPlayerOrbs** | **float64** |  | 
**AvgGoldTeamBonus** | **float64** | Average souls per player per match from the team bonus | 
**AvgGoldTreasure** | **float64** |  | 
**AvgHealPrevented** | **float64** |  | 
**AvgKdRatio** | **float64** |  | 
**AvgKills** | **float64** |  | 
**AvgLastHits** | **float64** |  | 
**AvgMaxHealth** | **float64** |  | 
**AvgNetWorth** | **float64** |  | 
**AvgNeutralDamage** | **float64** |  | 
**AvgNeutralKills** | **float64** |  | 
**AvgPermanentBuffs** | **float64** | Average permanent buff (power-up) pickups per player per match. Buff types: &lt;https://api.deadlock-api.com/v1/assets/misc-entities&gt; | 
**AvgPermanentBuffsPerMin** | **float64** | Average permanent buff pickups per player per minute of match time. | 
**AvgPlayerDamage** | **float64** |  | 
**AvgPlayerDamageTaken** | **float64** |  | 
**AvgPlayerHealing** | **float64** |  | 
**AvgPossibleCreeps** | **float64** |  | 
**AvgSelfHealing** | **float64** |  | 
**AvgTechPower** | **float64** |  | 
**AvgWeaponPower** | **float64** |  | 
**Bucket** | **int64** |  | 
**MidBossKillRate** | **float64** |  | 
**Team0Wins** | **int64** |  | 
**Team1Wins** | **int64** |  | 
**TotalMatches** | **int64** |  | 
**TotalPlayers** | **int64** |  | 

## Methods

### NewAnalyticsGameStats

`func NewAnalyticsGameStats(abandonRate float64, avgAccuracy float64, avgAssists float64, avgBossDamage float64, avgCreepDamage float64, avgCreepKills float64, avgCritRate float64, avgDamageAbsorbed float64, avgDamageMitigated float64, avgDeaths float64, avgDenies float64, avgDurationS float64, avgEndingLevel float64, avgFirstMidBossTimeS float64, avgFirstObjectiveDestroyedTimeS float64, avgGoldAbilityAssassinate float64, avgGoldAssists float64, avgGoldBoss float64, avgGoldBossOrb float64, avgGoldBreakable float64, avgGoldDeathLoss float64, avgGoldDenied float64, avgGoldItemCharityKettle float64, avgGoldItemCultistSacrifice float64, avgGoldItemGooseEgg float64, avgGoldItemNaughtyList float64, avgGoldItemScroogesLedger float64, avgGoldItemSixGeeseALaying float64, avgGoldItemTrophyCollector float64, avgGoldLaneCreep float64, avgGoldLaneCreepOrbs float64, avgGoldNeutralCreep float64, avgGoldNeutralCreepOrbs float64, avgGoldPlayer float64, avgGoldPlayerOrbs float64, avgGoldTeamBonus float64, avgGoldTreasure float64, avgHealPrevented float64, avgKdRatio float64, avgKills float64, avgLastHits float64, avgMaxHealth float64, avgNetWorth float64, avgNeutralDamage float64, avgNeutralKills float64, avgPermanentBuffs float64, avgPermanentBuffsPerMin float64, avgPlayerDamage float64, avgPlayerDamageTaken float64, avgPlayerHealing float64, avgPossibleCreeps float64, avgSelfHealing float64, avgTechPower float64, avgWeaponPower float64, bucket int64, midBossKillRate float64, team0Wins int64, team1Wins int64, totalMatches int64, totalPlayers int64, ) *AnalyticsGameStats`

NewAnalyticsGameStats instantiates a new AnalyticsGameStats object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewAnalyticsGameStatsWithDefaults

`func NewAnalyticsGameStatsWithDefaults() *AnalyticsGameStats`

NewAnalyticsGameStatsWithDefaults instantiates a new AnalyticsGameStats object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetAbandonRate

`func (o *AnalyticsGameStats) GetAbandonRate() float64`

GetAbandonRate returns the AbandonRate field if non-nil, zero value otherwise.

### GetAbandonRateOk

`func (o *AnalyticsGameStats) GetAbandonRateOk() (*float64, bool)`

GetAbandonRateOk returns a tuple with the AbandonRate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAbandonRate

`func (o *AnalyticsGameStats) SetAbandonRate(v float64)`

SetAbandonRate sets AbandonRate field to given value.


### GetAvgAccuracy

`func (o *AnalyticsGameStats) GetAvgAccuracy() float64`

GetAvgAccuracy returns the AvgAccuracy field if non-nil, zero value otherwise.

### GetAvgAccuracyOk

`func (o *AnalyticsGameStats) GetAvgAccuracyOk() (*float64, bool)`

GetAvgAccuracyOk returns a tuple with the AvgAccuracy field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgAccuracy

`func (o *AnalyticsGameStats) SetAvgAccuracy(v float64)`

SetAvgAccuracy sets AvgAccuracy field to given value.


### GetAvgAssists

`func (o *AnalyticsGameStats) GetAvgAssists() float64`

GetAvgAssists returns the AvgAssists field if non-nil, zero value otherwise.

### GetAvgAssistsOk

`func (o *AnalyticsGameStats) GetAvgAssistsOk() (*float64, bool)`

GetAvgAssistsOk returns a tuple with the AvgAssists field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgAssists

`func (o *AnalyticsGameStats) SetAvgAssists(v float64)`

SetAvgAssists sets AvgAssists field to given value.


### GetAvgBossDamage

`func (o *AnalyticsGameStats) GetAvgBossDamage() float64`

GetAvgBossDamage returns the AvgBossDamage field if non-nil, zero value otherwise.

### GetAvgBossDamageOk

`func (o *AnalyticsGameStats) GetAvgBossDamageOk() (*float64, bool)`

GetAvgBossDamageOk returns a tuple with the AvgBossDamage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgBossDamage

`func (o *AnalyticsGameStats) SetAvgBossDamage(v float64)`

SetAvgBossDamage sets AvgBossDamage field to given value.


### GetAvgCreepDamage

`func (o *AnalyticsGameStats) GetAvgCreepDamage() float64`

GetAvgCreepDamage returns the AvgCreepDamage field if non-nil, zero value otherwise.

### GetAvgCreepDamageOk

`func (o *AnalyticsGameStats) GetAvgCreepDamageOk() (*float64, bool)`

GetAvgCreepDamageOk returns a tuple with the AvgCreepDamage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgCreepDamage

`func (o *AnalyticsGameStats) SetAvgCreepDamage(v float64)`

SetAvgCreepDamage sets AvgCreepDamage field to given value.


### GetAvgCreepKills

`func (o *AnalyticsGameStats) GetAvgCreepKills() float64`

GetAvgCreepKills returns the AvgCreepKills field if non-nil, zero value otherwise.

### GetAvgCreepKillsOk

`func (o *AnalyticsGameStats) GetAvgCreepKillsOk() (*float64, bool)`

GetAvgCreepKillsOk returns a tuple with the AvgCreepKills field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgCreepKills

`func (o *AnalyticsGameStats) SetAvgCreepKills(v float64)`

SetAvgCreepKills sets AvgCreepKills field to given value.


### GetAvgCritRate

`func (o *AnalyticsGameStats) GetAvgCritRate() float64`

GetAvgCritRate returns the AvgCritRate field if non-nil, zero value otherwise.

### GetAvgCritRateOk

`func (o *AnalyticsGameStats) GetAvgCritRateOk() (*float64, bool)`

GetAvgCritRateOk returns a tuple with the AvgCritRate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgCritRate

`func (o *AnalyticsGameStats) SetAvgCritRate(v float64)`

SetAvgCritRate sets AvgCritRate field to given value.


### GetAvgDamageAbsorbed

`func (o *AnalyticsGameStats) GetAvgDamageAbsorbed() float64`

GetAvgDamageAbsorbed returns the AvgDamageAbsorbed field if non-nil, zero value otherwise.

### GetAvgDamageAbsorbedOk

`func (o *AnalyticsGameStats) GetAvgDamageAbsorbedOk() (*float64, bool)`

GetAvgDamageAbsorbedOk returns a tuple with the AvgDamageAbsorbed field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgDamageAbsorbed

`func (o *AnalyticsGameStats) SetAvgDamageAbsorbed(v float64)`

SetAvgDamageAbsorbed sets AvgDamageAbsorbed field to given value.


### GetAvgDamageMitigated

`func (o *AnalyticsGameStats) GetAvgDamageMitigated() float64`

GetAvgDamageMitigated returns the AvgDamageMitigated field if non-nil, zero value otherwise.

### GetAvgDamageMitigatedOk

`func (o *AnalyticsGameStats) GetAvgDamageMitigatedOk() (*float64, bool)`

GetAvgDamageMitigatedOk returns a tuple with the AvgDamageMitigated field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgDamageMitigated

`func (o *AnalyticsGameStats) SetAvgDamageMitigated(v float64)`

SetAvgDamageMitigated sets AvgDamageMitigated field to given value.


### GetAvgDeaths

`func (o *AnalyticsGameStats) GetAvgDeaths() float64`

GetAvgDeaths returns the AvgDeaths field if non-nil, zero value otherwise.

### GetAvgDeathsOk

`func (o *AnalyticsGameStats) GetAvgDeathsOk() (*float64, bool)`

GetAvgDeathsOk returns a tuple with the AvgDeaths field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgDeaths

`func (o *AnalyticsGameStats) SetAvgDeaths(v float64)`

SetAvgDeaths sets AvgDeaths field to given value.


### GetAvgDenies

`func (o *AnalyticsGameStats) GetAvgDenies() float64`

GetAvgDenies returns the AvgDenies field if non-nil, zero value otherwise.

### GetAvgDeniesOk

`func (o *AnalyticsGameStats) GetAvgDeniesOk() (*float64, bool)`

GetAvgDeniesOk returns a tuple with the AvgDenies field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgDenies

`func (o *AnalyticsGameStats) SetAvgDenies(v float64)`

SetAvgDenies sets AvgDenies field to given value.


### GetAvgDurationS

`func (o *AnalyticsGameStats) GetAvgDurationS() float64`

GetAvgDurationS returns the AvgDurationS field if non-nil, zero value otherwise.

### GetAvgDurationSOk

`func (o *AnalyticsGameStats) GetAvgDurationSOk() (*float64, bool)`

GetAvgDurationSOk returns a tuple with the AvgDurationS field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgDurationS

`func (o *AnalyticsGameStats) SetAvgDurationS(v float64)`

SetAvgDurationS sets AvgDurationS field to given value.


### GetAvgEndingLevel

`func (o *AnalyticsGameStats) GetAvgEndingLevel() float64`

GetAvgEndingLevel returns the AvgEndingLevel field if non-nil, zero value otherwise.

### GetAvgEndingLevelOk

`func (o *AnalyticsGameStats) GetAvgEndingLevelOk() (*float64, bool)`

GetAvgEndingLevelOk returns a tuple with the AvgEndingLevel field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgEndingLevel

`func (o *AnalyticsGameStats) SetAvgEndingLevel(v float64)`

SetAvgEndingLevel sets AvgEndingLevel field to given value.


### GetAvgFirstMidBossTimeS

`func (o *AnalyticsGameStats) GetAvgFirstMidBossTimeS() float64`

GetAvgFirstMidBossTimeS returns the AvgFirstMidBossTimeS field if non-nil, zero value otherwise.

### GetAvgFirstMidBossTimeSOk

`func (o *AnalyticsGameStats) GetAvgFirstMidBossTimeSOk() (*float64, bool)`

GetAvgFirstMidBossTimeSOk returns a tuple with the AvgFirstMidBossTimeS field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgFirstMidBossTimeS

`func (o *AnalyticsGameStats) SetAvgFirstMidBossTimeS(v float64)`

SetAvgFirstMidBossTimeS sets AvgFirstMidBossTimeS field to given value.


### GetAvgFirstObjectiveDestroyedTimeS

`func (o *AnalyticsGameStats) GetAvgFirstObjectiveDestroyedTimeS() float64`

GetAvgFirstObjectiveDestroyedTimeS returns the AvgFirstObjectiveDestroyedTimeS field if non-nil, zero value otherwise.

### GetAvgFirstObjectiveDestroyedTimeSOk

`func (o *AnalyticsGameStats) GetAvgFirstObjectiveDestroyedTimeSOk() (*float64, bool)`

GetAvgFirstObjectiveDestroyedTimeSOk returns a tuple with the AvgFirstObjectiveDestroyedTimeS field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgFirstObjectiveDestroyedTimeS

`func (o *AnalyticsGameStats) SetAvgFirstObjectiveDestroyedTimeS(v float64)`

SetAvgFirstObjectiveDestroyedTimeS sets AvgFirstObjectiveDestroyedTimeS field to given value.


### GetAvgFirstPermanentBuffTimeS

`func (o *AnalyticsGameStats) GetAvgFirstPermanentBuffTimeS() float64`

GetAvgFirstPermanentBuffTimeS returns the AvgFirstPermanentBuffTimeS field if non-nil, zero value otherwise.

### GetAvgFirstPermanentBuffTimeSOk

`func (o *AnalyticsGameStats) GetAvgFirstPermanentBuffTimeSOk() (*float64, bool)`

GetAvgFirstPermanentBuffTimeSOk returns a tuple with the AvgFirstPermanentBuffTimeS field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgFirstPermanentBuffTimeS

`func (o *AnalyticsGameStats) SetAvgFirstPermanentBuffTimeS(v float64)`

SetAvgFirstPermanentBuffTimeS sets AvgFirstPermanentBuffTimeS field to given value.

### HasAvgFirstPermanentBuffTimeS

`func (o *AnalyticsGameStats) HasAvgFirstPermanentBuffTimeS() bool`

HasAvgFirstPermanentBuffTimeS returns a boolean if a field has been set.

### SetAvgFirstPermanentBuffTimeSNil

`func (o *AnalyticsGameStats) SetAvgFirstPermanentBuffTimeSNil(b bool)`

 SetAvgFirstPermanentBuffTimeSNil sets the value for AvgFirstPermanentBuffTimeS to be an explicit nil

### UnsetAvgFirstPermanentBuffTimeS
`func (o *AnalyticsGameStats) UnsetAvgFirstPermanentBuffTimeS()`

UnsetAvgFirstPermanentBuffTimeS ensures that no value is present for AvgFirstPermanentBuffTimeS, not even an explicit nil
### GetAvgGoldAbilityAssassinate

`func (o *AnalyticsGameStats) GetAvgGoldAbilityAssassinate() float64`

GetAvgGoldAbilityAssassinate returns the AvgGoldAbilityAssassinate field if non-nil, zero value otherwise.

### GetAvgGoldAbilityAssassinateOk

`func (o *AnalyticsGameStats) GetAvgGoldAbilityAssassinateOk() (*float64, bool)`

GetAvgGoldAbilityAssassinateOk returns a tuple with the AvgGoldAbilityAssassinate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldAbilityAssassinate

`func (o *AnalyticsGameStats) SetAvgGoldAbilityAssassinate(v float64)`

SetAvgGoldAbilityAssassinate sets AvgGoldAbilityAssassinate field to given value.


### GetAvgGoldAssists

`func (o *AnalyticsGameStats) GetAvgGoldAssists() float64`

GetAvgGoldAssists returns the AvgGoldAssists field if non-nil, zero value otherwise.

### GetAvgGoldAssistsOk

`func (o *AnalyticsGameStats) GetAvgGoldAssistsOk() (*float64, bool)`

GetAvgGoldAssistsOk returns a tuple with the AvgGoldAssists field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldAssists

`func (o *AnalyticsGameStats) SetAvgGoldAssists(v float64)`

SetAvgGoldAssists sets AvgGoldAssists field to given value.


### GetAvgGoldBoss

`func (o *AnalyticsGameStats) GetAvgGoldBoss() float64`

GetAvgGoldBoss returns the AvgGoldBoss field if non-nil, zero value otherwise.

### GetAvgGoldBossOk

`func (o *AnalyticsGameStats) GetAvgGoldBossOk() (*float64, bool)`

GetAvgGoldBossOk returns a tuple with the AvgGoldBoss field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldBoss

`func (o *AnalyticsGameStats) SetAvgGoldBoss(v float64)`

SetAvgGoldBoss sets AvgGoldBoss field to given value.


### GetAvgGoldBossOrb

`func (o *AnalyticsGameStats) GetAvgGoldBossOrb() float64`

GetAvgGoldBossOrb returns the AvgGoldBossOrb field if non-nil, zero value otherwise.

### GetAvgGoldBossOrbOk

`func (o *AnalyticsGameStats) GetAvgGoldBossOrbOk() (*float64, bool)`

GetAvgGoldBossOrbOk returns a tuple with the AvgGoldBossOrb field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldBossOrb

`func (o *AnalyticsGameStats) SetAvgGoldBossOrb(v float64)`

SetAvgGoldBossOrb sets AvgGoldBossOrb field to given value.


### GetAvgGoldBreakable

`func (o *AnalyticsGameStats) GetAvgGoldBreakable() float64`

GetAvgGoldBreakable returns the AvgGoldBreakable field if non-nil, zero value otherwise.

### GetAvgGoldBreakableOk

`func (o *AnalyticsGameStats) GetAvgGoldBreakableOk() (*float64, bool)`

GetAvgGoldBreakableOk returns a tuple with the AvgGoldBreakable field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldBreakable

`func (o *AnalyticsGameStats) SetAvgGoldBreakable(v float64)`

SetAvgGoldBreakable sets AvgGoldBreakable field to given value.


### GetAvgGoldDeathLoss

`func (o *AnalyticsGameStats) GetAvgGoldDeathLoss() float64`

GetAvgGoldDeathLoss returns the AvgGoldDeathLoss field if non-nil, zero value otherwise.

### GetAvgGoldDeathLossOk

`func (o *AnalyticsGameStats) GetAvgGoldDeathLossOk() (*float64, bool)`

GetAvgGoldDeathLossOk returns a tuple with the AvgGoldDeathLoss field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldDeathLoss

`func (o *AnalyticsGameStats) SetAvgGoldDeathLoss(v float64)`

SetAvgGoldDeathLoss sets AvgGoldDeathLoss field to given value.


### GetAvgGoldDenied

`func (o *AnalyticsGameStats) GetAvgGoldDenied() float64`

GetAvgGoldDenied returns the AvgGoldDenied field if non-nil, zero value otherwise.

### GetAvgGoldDeniedOk

`func (o *AnalyticsGameStats) GetAvgGoldDeniedOk() (*float64, bool)`

GetAvgGoldDeniedOk returns a tuple with the AvgGoldDenied field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldDenied

`func (o *AnalyticsGameStats) SetAvgGoldDenied(v float64)`

SetAvgGoldDenied sets AvgGoldDenied field to given value.


### GetAvgGoldItemCharityKettle

`func (o *AnalyticsGameStats) GetAvgGoldItemCharityKettle() float64`

GetAvgGoldItemCharityKettle returns the AvgGoldItemCharityKettle field if non-nil, zero value otherwise.

### GetAvgGoldItemCharityKettleOk

`func (o *AnalyticsGameStats) GetAvgGoldItemCharityKettleOk() (*float64, bool)`

GetAvgGoldItemCharityKettleOk returns a tuple with the AvgGoldItemCharityKettle field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemCharityKettle

`func (o *AnalyticsGameStats) SetAvgGoldItemCharityKettle(v float64)`

SetAvgGoldItemCharityKettle sets AvgGoldItemCharityKettle field to given value.


### GetAvgGoldItemCultistSacrifice

`func (o *AnalyticsGameStats) GetAvgGoldItemCultistSacrifice() float64`

GetAvgGoldItemCultistSacrifice returns the AvgGoldItemCultistSacrifice field if non-nil, zero value otherwise.

### GetAvgGoldItemCultistSacrificeOk

`func (o *AnalyticsGameStats) GetAvgGoldItemCultistSacrificeOk() (*float64, bool)`

GetAvgGoldItemCultistSacrificeOk returns a tuple with the AvgGoldItemCultistSacrifice field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemCultistSacrifice

`func (o *AnalyticsGameStats) SetAvgGoldItemCultistSacrifice(v float64)`

SetAvgGoldItemCultistSacrifice sets AvgGoldItemCultistSacrifice field to given value.


### GetAvgGoldItemGooseEgg

`func (o *AnalyticsGameStats) GetAvgGoldItemGooseEgg() float64`

GetAvgGoldItemGooseEgg returns the AvgGoldItemGooseEgg field if non-nil, zero value otherwise.

### GetAvgGoldItemGooseEggOk

`func (o *AnalyticsGameStats) GetAvgGoldItemGooseEggOk() (*float64, bool)`

GetAvgGoldItemGooseEggOk returns a tuple with the AvgGoldItemGooseEgg field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemGooseEgg

`func (o *AnalyticsGameStats) SetAvgGoldItemGooseEgg(v float64)`

SetAvgGoldItemGooseEgg sets AvgGoldItemGooseEgg field to given value.


### GetAvgGoldItemNaughtyList

`func (o *AnalyticsGameStats) GetAvgGoldItemNaughtyList() float64`

GetAvgGoldItemNaughtyList returns the AvgGoldItemNaughtyList field if non-nil, zero value otherwise.

### GetAvgGoldItemNaughtyListOk

`func (o *AnalyticsGameStats) GetAvgGoldItemNaughtyListOk() (*float64, bool)`

GetAvgGoldItemNaughtyListOk returns a tuple with the AvgGoldItemNaughtyList field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemNaughtyList

`func (o *AnalyticsGameStats) SetAvgGoldItemNaughtyList(v float64)`

SetAvgGoldItemNaughtyList sets AvgGoldItemNaughtyList field to given value.


### GetAvgGoldItemScroogesLedger

`func (o *AnalyticsGameStats) GetAvgGoldItemScroogesLedger() float64`

GetAvgGoldItemScroogesLedger returns the AvgGoldItemScroogesLedger field if non-nil, zero value otherwise.

### GetAvgGoldItemScroogesLedgerOk

`func (o *AnalyticsGameStats) GetAvgGoldItemScroogesLedgerOk() (*float64, bool)`

GetAvgGoldItemScroogesLedgerOk returns a tuple with the AvgGoldItemScroogesLedger field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemScroogesLedger

`func (o *AnalyticsGameStats) SetAvgGoldItemScroogesLedger(v float64)`

SetAvgGoldItemScroogesLedger sets AvgGoldItemScroogesLedger field to given value.


### GetAvgGoldItemSixGeeseALaying

`func (o *AnalyticsGameStats) GetAvgGoldItemSixGeeseALaying() float64`

GetAvgGoldItemSixGeeseALaying returns the AvgGoldItemSixGeeseALaying field if non-nil, zero value otherwise.

### GetAvgGoldItemSixGeeseALayingOk

`func (o *AnalyticsGameStats) GetAvgGoldItemSixGeeseALayingOk() (*float64, bool)`

GetAvgGoldItemSixGeeseALayingOk returns a tuple with the AvgGoldItemSixGeeseALaying field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemSixGeeseALaying

`func (o *AnalyticsGameStats) SetAvgGoldItemSixGeeseALaying(v float64)`

SetAvgGoldItemSixGeeseALaying sets AvgGoldItemSixGeeseALaying field to given value.


### GetAvgGoldItemTrophyCollector

`func (o *AnalyticsGameStats) GetAvgGoldItemTrophyCollector() float64`

GetAvgGoldItemTrophyCollector returns the AvgGoldItemTrophyCollector field if non-nil, zero value otherwise.

### GetAvgGoldItemTrophyCollectorOk

`func (o *AnalyticsGameStats) GetAvgGoldItemTrophyCollectorOk() (*float64, bool)`

GetAvgGoldItemTrophyCollectorOk returns a tuple with the AvgGoldItemTrophyCollector field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldItemTrophyCollector

`func (o *AnalyticsGameStats) SetAvgGoldItemTrophyCollector(v float64)`

SetAvgGoldItemTrophyCollector sets AvgGoldItemTrophyCollector field to given value.


### GetAvgGoldLaneCreep

`func (o *AnalyticsGameStats) GetAvgGoldLaneCreep() float64`

GetAvgGoldLaneCreep returns the AvgGoldLaneCreep field if non-nil, zero value otherwise.

### GetAvgGoldLaneCreepOk

`func (o *AnalyticsGameStats) GetAvgGoldLaneCreepOk() (*float64, bool)`

GetAvgGoldLaneCreepOk returns a tuple with the AvgGoldLaneCreep field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldLaneCreep

`func (o *AnalyticsGameStats) SetAvgGoldLaneCreep(v float64)`

SetAvgGoldLaneCreep sets AvgGoldLaneCreep field to given value.


### GetAvgGoldLaneCreepOrbs

`func (o *AnalyticsGameStats) GetAvgGoldLaneCreepOrbs() float64`

GetAvgGoldLaneCreepOrbs returns the AvgGoldLaneCreepOrbs field if non-nil, zero value otherwise.

### GetAvgGoldLaneCreepOrbsOk

`func (o *AnalyticsGameStats) GetAvgGoldLaneCreepOrbsOk() (*float64, bool)`

GetAvgGoldLaneCreepOrbsOk returns a tuple with the AvgGoldLaneCreepOrbs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldLaneCreepOrbs

`func (o *AnalyticsGameStats) SetAvgGoldLaneCreepOrbs(v float64)`

SetAvgGoldLaneCreepOrbs sets AvgGoldLaneCreepOrbs field to given value.


### GetAvgGoldNeutralCreep

`func (o *AnalyticsGameStats) GetAvgGoldNeutralCreep() float64`

GetAvgGoldNeutralCreep returns the AvgGoldNeutralCreep field if non-nil, zero value otherwise.

### GetAvgGoldNeutralCreepOk

`func (o *AnalyticsGameStats) GetAvgGoldNeutralCreepOk() (*float64, bool)`

GetAvgGoldNeutralCreepOk returns a tuple with the AvgGoldNeutralCreep field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldNeutralCreep

`func (o *AnalyticsGameStats) SetAvgGoldNeutralCreep(v float64)`

SetAvgGoldNeutralCreep sets AvgGoldNeutralCreep field to given value.


### GetAvgGoldNeutralCreepOrbs

`func (o *AnalyticsGameStats) GetAvgGoldNeutralCreepOrbs() float64`

GetAvgGoldNeutralCreepOrbs returns the AvgGoldNeutralCreepOrbs field if non-nil, zero value otherwise.

### GetAvgGoldNeutralCreepOrbsOk

`func (o *AnalyticsGameStats) GetAvgGoldNeutralCreepOrbsOk() (*float64, bool)`

GetAvgGoldNeutralCreepOrbsOk returns a tuple with the AvgGoldNeutralCreepOrbs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldNeutralCreepOrbs

`func (o *AnalyticsGameStats) SetAvgGoldNeutralCreepOrbs(v float64)`

SetAvgGoldNeutralCreepOrbs sets AvgGoldNeutralCreepOrbs field to given value.


### GetAvgGoldPlayer

`func (o *AnalyticsGameStats) GetAvgGoldPlayer() float64`

GetAvgGoldPlayer returns the AvgGoldPlayer field if non-nil, zero value otherwise.

### GetAvgGoldPlayerOk

`func (o *AnalyticsGameStats) GetAvgGoldPlayerOk() (*float64, bool)`

GetAvgGoldPlayerOk returns a tuple with the AvgGoldPlayer field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldPlayer

`func (o *AnalyticsGameStats) SetAvgGoldPlayer(v float64)`

SetAvgGoldPlayer sets AvgGoldPlayer field to given value.


### GetAvgGoldPlayerOrbs

`func (o *AnalyticsGameStats) GetAvgGoldPlayerOrbs() float64`

GetAvgGoldPlayerOrbs returns the AvgGoldPlayerOrbs field if non-nil, zero value otherwise.

### GetAvgGoldPlayerOrbsOk

`func (o *AnalyticsGameStats) GetAvgGoldPlayerOrbsOk() (*float64, bool)`

GetAvgGoldPlayerOrbsOk returns a tuple with the AvgGoldPlayerOrbs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldPlayerOrbs

`func (o *AnalyticsGameStats) SetAvgGoldPlayerOrbs(v float64)`

SetAvgGoldPlayerOrbs sets AvgGoldPlayerOrbs field to given value.


### GetAvgGoldTeamBonus

`func (o *AnalyticsGameStats) GetAvgGoldTeamBonus() float64`

GetAvgGoldTeamBonus returns the AvgGoldTeamBonus field if non-nil, zero value otherwise.

### GetAvgGoldTeamBonusOk

`func (o *AnalyticsGameStats) GetAvgGoldTeamBonusOk() (*float64, bool)`

GetAvgGoldTeamBonusOk returns a tuple with the AvgGoldTeamBonus field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldTeamBonus

`func (o *AnalyticsGameStats) SetAvgGoldTeamBonus(v float64)`

SetAvgGoldTeamBonus sets AvgGoldTeamBonus field to given value.


### GetAvgGoldTreasure

`func (o *AnalyticsGameStats) GetAvgGoldTreasure() float64`

GetAvgGoldTreasure returns the AvgGoldTreasure field if non-nil, zero value otherwise.

### GetAvgGoldTreasureOk

`func (o *AnalyticsGameStats) GetAvgGoldTreasureOk() (*float64, bool)`

GetAvgGoldTreasureOk returns a tuple with the AvgGoldTreasure field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgGoldTreasure

`func (o *AnalyticsGameStats) SetAvgGoldTreasure(v float64)`

SetAvgGoldTreasure sets AvgGoldTreasure field to given value.


### GetAvgHealPrevented

`func (o *AnalyticsGameStats) GetAvgHealPrevented() float64`

GetAvgHealPrevented returns the AvgHealPrevented field if non-nil, zero value otherwise.

### GetAvgHealPreventedOk

`func (o *AnalyticsGameStats) GetAvgHealPreventedOk() (*float64, bool)`

GetAvgHealPreventedOk returns a tuple with the AvgHealPrevented field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgHealPrevented

`func (o *AnalyticsGameStats) SetAvgHealPrevented(v float64)`

SetAvgHealPrevented sets AvgHealPrevented field to given value.


### GetAvgKdRatio

`func (o *AnalyticsGameStats) GetAvgKdRatio() float64`

GetAvgKdRatio returns the AvgKdRatio field if non-nil, zero value otherwise.

### GetAvgKdRatioOk

`func (o *AnalyticsGameStats) GetAvgKdRatioOk() (*float64, bool)`

GetAvgKdRatioOk returns a tuple with the AvgKdRatio field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgKdRatio

`func (o *AnalyticsGameStats) SetAvgKdRatio(v float64)`

SetAvgKdRatio sets AvgKdRatio field to given value.


### GetAvgKills

`func (o *AnalyticsGameStats) GetAvgKills() float64`

GetAvgKills returns the AvgKills field if non-nil, zero value otherwise.

### GetAvgKillsOk

`func (o *AnalyticsGameStats) GetAvgKillsOk() (*float64, bool)`

GetAvgKillsOk returns a tuple with the AvgKills field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgKills

`func (o *AnalyticsGameStats) SetAvgKills(v float64)`

SetAvgKills sets AvgKills field to given value.


### GetAvgLastHits

`func (o *AnalyticsGameStats) GetAvgLastHits() float64`

GetAvgLastHits returns the AvgLastHits field if non-nil, zero value otherwise.

### GetAvgLastHitsOk

`func (o *AnalyticsGameStats) GetAvgLastHitsOk() (*float64, bool)`

GetAvgLastHitsOk returns a tuple with the AvgLastHits field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgLastHits

`func (o *AnalyticsGameStats) SetAvgLastHits(v float64)`

SetAvgLastHits sets AvgLastHits field to given value.


### GetAvgMaxHealth

`func (o *AnalyticsGameStats) GetAvgMaxHealth() float64`

GetAvgMaxHealth returns the AvgMaxHealth field if non-nil, zero value otherwise.

### GetAvgMaxHealthOk

`func (o *AnalyticsGameStats) GetAvgMaxHealthOk() (*float64, bool)`

GetAvgMaxHealthOk returns a tuple with the AvgMaxHealth field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgMaxHealth

`func (o *AnalyticsGameStats) SetAvgMaxHealth(v float64)`

SetAvgMaxHealth sets AvgMaxHealth field to given value.


### GetAvgNetWorth

`func (o *AnalyticsGameStats) GetAvgNetWorth() float64`

GetAvgNetWorth returns the AvgNetWorth field if non-nil, zero value otherwise.

### GetAvgNetWorthOk

`func (o *AnalyticsGameStats) GetAvgNetWorthOk() (*float64, bool)`

GetAvgNetWorthOk returns a tuple with the AvgNetWorth field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgNetWorth

`func (o *AnalyticsGameStats) SetAvgNetWorth(v float64)`

SetAvgNetWorth sets AvgNetWorth field to given value.


### GetAvgNeutralDamage

`func (o *AnalyticsGameStats) GetAvgNeutralDamage() float64`

GetAvgNeutralDamage returns the AvgNeutralDamage field if non-nil, zero value otherwise.

### GetAvgNeutralDamageOk

`func (o *AnalyticsGameStats) GetAvgNeutralDamageOk() (*float64, bool)`

GetAvgNeutralDamageOk returns a tuple with the AvgNeutralDamage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgNeutralDamage

`func (o *AnalyticsGameStats) SetAvgNeutralDamage(v float64)`

SetAvgNeutralDamage sets AvgNeutralDamage field to given value.


### GetAvgNeutralKills

`func (o *AnalyticsGameStats) GetAvgNeutralKills() float64`

GetAvgNeutralKills returns the AvgNeutralKills field if non-nil, zero value otherwise.

### GetAvgNeutralKillsOk

`func (o *AnalyticsGameStats) GetAvgNeutralKillsOk() (*float64, bool)`

GetAvgNeutralKillsOk returns a tuple with the AvgNeutralKills field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgNeutralKills

`func (o *AnalyticsGameStats) SetAvgNeutralKills(v float64)`

SetAvgNeutralKills sets AvgNeutralKills field to given value.


### GetAvgPermanentBuffs

`func (o *AnalyticsGameStats) GetAvgPermanentBuffs() float64`

GetAvgPermanentBuffs returns the AvgPermanentBuffs field if non-nil, zero value otherwise.

### GetAvgPermanentBuffsOk

`func (o *AnalyticsGameStats) GetAvgPermanentBuffsOk() (*float64, bool)`

GetAvgPermanentBuffsOk returns a tuple with the AvgPermanentBuffs field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgPermanentBuffs

`func (o *AnalyticsGameStats) SetAvgPermanentBuffs(v float64)`

SetAvgPermanentBuffs sets AvgPermanentBuffs field to given value.


### GetAvgPermanentBuffsPerMin

`func (o *AnalyticsGameStats) GetAvgPermanentBuffsPerMin() float64`

GetAvgPermanentBuffsPerMin returns the AvgPermanentBuffsPerMin field if non-nil, zero value otherwise.

### GetAvgPermanentBuffsPerMinOk

`func (o *AnalyticsGameStats) GetAvgPermanentBuffsPerMinOk() (*float64, bool)`

GetAvgPermanentBuffsPerMinOk returns a tuple with the AvgPermanentBuffsPerMin field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgPermanentBuffsPerMin

`func (o *AnalyticsGameStats) SetAvgPermanentBuffsPerMin(v float64)`

SetAvgPermanentBuffsPerMin sets AvgPermanentBuffsPerMin field to given value.


### GetAvgPlayerDamage

`func (o *AnalyticsGameStats) GetAvgPlayerDamage() float64`

GetAvgPlayerDamage returns the AvgPlayerDamage field if non-nil, zero value otherwise.

### GetAvgPlayerDamageOk

`func (o *AnalyticsGameStats) GetAvgPlayerDamageOk() (*float64, bool)`

GetAvgPlayerDamageOk returns a tuple with the AvgPlayerDamage field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgPlayerDamage

`func (o *AnalyticsGameStats) SetAvgPlayerDamage(v float64)`

SetAvgPlayerDamage sets AvgPlayerDamage field to given value.


### GetAvgPlayerDamageTaken

`func (o *AnalyticsGameStats) GetAvgPlayerDamageTaken() float64`

GetAvgPlayerDamageTaken returns the AvgPlayerDamageTaken field if non-nil, zero value otherwise.

### GetAvgPlayerDamageTakenOk

`func (o *AnalyticsGameStats) GetAvgPlayerDamageTakenOk() (*float64, bool)`

GetAvgPlayerDamageTakenOk returns a tuple with the AvgPlayerDamageTaken field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgPlayerDamageTaken

`func (o *AnalyticsGameStats) SetAvgPlayerDamageTaken(v float64)`

SetAvgPlayerDamageTaken sets AvgPlayerDamageTaken field to given value.


### GetAvgPlayerHealing

`func (o *AnalyticsGameStats) GetAvgPlayerHealing() float64`

GetAvgPlayerHealing returns the AvgPlayerHealing field if non-nil, zero value otherwise.

### GetAvgPlayerHealingOk

`func (o *AnalyticsGameStats) GetAvgPlayerHealingOk() (*float64, bool)`

GetAvgPlayerHealingOk returns a tuple with the AvgPlayerHealing field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgPlayerHealing

`func (o *AnalyticsGameStats) SetAvgPlayerHealing(v float64)`

SetAvgPlayerHealing sets AvgPlayerHealing field to given value.


### GetAvgPossibleCreeps

`func (o *AnalyticsGameStats) GetAvgPossibleCreeps() float64`

GetAvgPossibleCreeps returns the AvgPossibleCreeps field if non-nil, zero value otherwise.

### GetAvgPossibleCreepsOk

`func (o *AnalyticsGameStats) GetAvgPossibleCreepsOk() (*float64, bool)`

GetAvgPossibleCreepsOk returns a tuple with the AvgPossibleCreeps field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgPossibleCreeps

`func (o *AnalyticsGameStats) SetAvgPossibleCreeps(v float64)`

SetAvgPossibleCreeps sets AvgPossibleCreeps field to given value.


### GetAvgSelfHealing

`func (o *AnalyticsGameStats) GetAvgSelfHealing() float64`

GetAvgSelfHealing returns the AvgSelfHealing field if non-nil, zero value otherwise.

### GetAvgSelfHealingOk

`func (o *AnalyticsGameStats) GetAvgSelfHealingOk() (*float64, bool)`

GetAvgSelfHealingOk returns a tuple with the AvgSelfHealing field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgSelfHealing

`func (o *AnalyticsGameStats) SetAvgSelfHealing(v float64)`

SetAvgSelfHealing sets AvgSelfHealing field to given value.


### GetAvgTechPower

`func (o *AnalyticsGameStats) GetAvgTechPower() float64`

GetAvgTechPower returns the AvgTechPower field if non-nil, zero value otherwise.

### GetAvgTechPowerOk

`func (o *AnalyticsGameStats) GetAvgTechPowerOk() (*float64, bool)`

GetAvgTechPowerOk returns a tuple with the AvgTechPower field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgTechPower

`func (o *AnalyticsGameStats) SetAvgTechPower(v float64)`

SetAvgTechPower sets AvgTechPower field to given value.


### GetAvgWeaponPower

`func (o *AnalyticsGameStats) GetAvgWeaponPower() float64`

GetAvgWeaponPower returns the AvgWeaponPower field if non-nil, zero value otherwise.

### GetAvgWeaponPowerOk

`func (o *AnalyticsGameStats) GetAvgWeaponPowerOk() (*float64, bool)`

GetAvgWeaponPowerOk returns a tuple with the AvgWeaponPower field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetAvgWeaponPower

`func (o *AnalyticsGameStats) SetAvgWeaponPower(v float64)`

SetAvgWeaponPower sets AvgWeaponPower field to given value.


### GetBucket

`func (o *AnalyticsGameStats) GetBucket() int64`

GetBucket returns the Bucket field if non-nil, zero value otherwise.

### GetBucketOk

`func (o *AnalyticsGameStats) GetBucketOk() (*int64, bool)`

GetBucketOk returns a tuple with the Bucket field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBucket

`func (o *AnalyticsGameStats) SetBucket(v int64)`

SetBucket sets Bucket field to given value.


### GetMidBossKillRate

`func (o *AnalyticsGameStats) GetMidBossKillRate() float64`

GetMidBossKillRate returns the MidBossKillRate field if non-nil, zero value otherwise.

### GetMidBossKillRateOk

`func (o *AnalyticsGameStats) GetMidBossKillRateOk() (*float64, bool)`

GetMidBossKillRateOk returns a tuple with the MidBossKillRate field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetMidBossKillRate

`func (o *AnalyticsGameStats) SetMidBossKillRate(v float64)`

SetMidBossKillRate sets MidBossKillRate field to given value.


### GetTeam0Wins

`func (o *AnalyticsGameStats) GetTeam0Wins() int64`

GetTeam0Wins returns the Team0Wins field if non-nil, zero value otherwise.

### GetTeam0WinsOk

`func (o *AnalyticsGameStats) GetTeam0WinsOk() (*int64, bool)`

GetTeam0WinsOk returns a tuple with the Team0Wins field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTeam0Wins

`func (o *AnalyticsGameStats) SetTeam0Wins(v int64)`

SetTeam0Wins sets Team0Wins field to given value.


### GetTeam1Wins

`func (o *AnalyticsGameStats) GetTeam1Wins() int64`

GetTeam1Wins returns the Team1Wins field if non-nil, zero value otherwise.

### GetTeam1WinsOk

`func (o *AnalyticsGameStats) GetTeam1WinsOk() (*int64, bool)`

GetTeam1WinsOk returns a tuple with the Team1Wins field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTeam1Wins

`func (o *AnalyticsGameStats) SetTeam1Wins(v int64)`

SetTeam1Wins sets Team1Wins field to given value.


### GetTotalMatches

`func (o *AnalyticsGameStats) GetTotalMatches() int64`

GetTotalMatches returns the TotalMatches field if non-nil, zero value otherwise.

### GetTotalMatchesOk

`func (o *AnalyticsGameStats) GetTotalMatchesOk() (*int64, bool)`

GetTotalMatchesOk returns a tuple with the TotalMatches field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTotalMatches

`func (o *AnalyticsGameStats) SetTotalMatches(v int64)`

SetTotalMatches sets TotalMatches field to given value.


### GetTotalPlayers

`func (o *AnalyticsGameStats) GetTotalPlayers() int64`

GetTotalPlayers returns the TotalPlayers field if non-nil, zero value otherwise.

### GetTotalPlayersOk

`func (o *AnalyticsGameStats) GetTotalPlayersOk() (*int64, bool)`

GetTotalPlayersOk returns a tuple with the TotalPlayers field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetTotalPlayers

`func (o *AnalyticsGameStats) SetTotalPlayers(v int64)`

SetTotalPlayers sets TotalPlayers field to given value.



[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


