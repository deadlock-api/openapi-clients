# ItemWpaStats

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**Bucket** | **int64** | The bucket value (depends on the bucket query parameter; 0 without one). | 
**EffectivePurchases** | **float64** | Purchases after the age decay: the sample size the standard error comes from. | 
**Grade** | [**WpaGrade**](WpaGrade.md) |  | 
**HeroWeight** | Pointer to **NullableFloat64** | With &#x60;bucket&#x3D;hero&#x60;: the share of &#x60;wpa&#x60; that is this hero&#39;s own data (the rest is the item&#39;s WPA over all heroes). Near 0 for rare hero × item pairs, near 1 for common ones. | [optional] 
**HeroWpaRaw** | Pointer to **NullableFloat64** | With &#x60;bucket&#x3D;hero&#x60;: this hero&#39;s own WPA for the item, before it is shrunk toward the item&#39;s. | [optional] 
**ItemId** | **int64** | See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
**OwnedWeight** | Pointer to **NullableFloat64** | With &#x60;owned_item_id&#x60;: the share of &#x60;wpa&#x60; that comes from the holders&#39; own purchases (the rest is &#x60;wpa_overall&#x60;). Near 0 for rare pairs, near 1 for common ones. | [optional] 
**Purchases** | **int64** | Purchases in the filter. | 
**StandardError** | **float64** | Standard error of &#x60;wpa&#x60; from sampling alone, in percentage points. | 
**Wpa** | **float64** | Win probability added, in percentage points: how much more often the buyer&#39;s team won than with the other items bought at the same tier, by the same hero, at the same game time and win probability. &#x60;+1.5&#x60; means the buyer&#39;s team won 1.5 percentage points more often. | 
**WpaHigh** | **float64** | High end of the interval of &#x60;wpa&#x60;. | 
**WpaLow** | **float64** | Low end of the interval of &#x60;wpa&#x60;: the 95% sampling interval widened for one undetected confounder (u &#x3D; 0.35 pp). | 
**WpaOverall** | Pointer to **NullableFloat64** | With &#x60;owned_item_id&#x60;: the item&#39;s WPA over all buyers, compared the same way (the same filter and comparison cells). &#x60;wpa - wpa_overall&#x60; is how much more (or less) the item adds when the buyer already holds the owned item. | [optional] 

## Methods

### NewItemWpaStats

`func NewItemWpaStats(bucket int64, effectivePurchases float64, grade WpaGrade, itemId int64, purchases int64, standardError float64, wpa float64, wpaHigh float64, wpaLow float64, ) *ItemWpaStats`

NewItemWpaStats instantiates a new ItemWpaStats object
This constructor will assign default values to properties that have it defined,
and makes sure properties required by API are set, but the set of arguments
will change when the set of required properties is changed

### NewItemWpaStatsWithDefaults

`func NewItemWpaStatsWithDefaults() *ItemWpaStats`

NewItemWpaStatsWithDefaults instantiates a new ItemWpaStats object
This constructor will only assign default values to properties that have it defined,
but it doesn't guarantee that properties required by API are set

### GetBucket

`func (o *ItemWpaStats) GetBucket() int64`

GetBucket returns the Bucket field if non-nil, zero value otherwise.

### GetBucketOk

`func (o *ItemWpaStats) GetBucketOk() (*int64, bool)`

GetBucketOk returns a tuple with the Bucket field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetBucket

`func (o *ItemWpaStats) SetBucket(v int64)`

SetBucket sets Bucket field to given value.


### GetEffectivePurchases

`func (o *ItemWpaStats) GetEffectivePurchases() float64`

GetEffectivePurchases returns the EffectivePurchases field if non-nil, zero value otherwise.

### GetEffectivePurchasesOk

`func (o *ItemWpaStats) GetEffectivePurchasesOk() (*float64, bool)`

GetEffectivePurchasesOk returns a tuple with the EffectivePurchases field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetEffectivePurchases

`func (o *ItemWpaStats) SetEffectivePurchases(v float64)`

SetEffectivePurchases sets EffectivePurchases field to given value.


### GetGrade

`func (o *ItemWpaStats) GetGrade() WpaGrade`

GetGrade returns the Grade field if non-nil, zero value otherwise.

### GetGradeOk

`func (o *ItemWpaStats) GetGradeOk() (*WpaGrade, bool)`

GetGradeOk returns a tuple with the Grade field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetGrade

`func (o *ItemWpaStats) SetGrade(v WpaGrade)`

SetGrade sets Grade field to given value.


### GetHeroWeight

`func (o *ItemWpaStats) GetHeroWeight() float64`

GetHeroWeight returns the HeroWeight field if non-nil, zero value otherwise.

### GetHeroWeightOk

`func (o *ItemWpaStats) GetHeroWeightOk() (*float64, bool)`

GetHeroWeightOk returns a tuple with the HeroWeight field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHeroWeight

`func (o *ItemWpaStats) SetHeroWeight(v float64)`

SetHeroWeight sets HeroWeight field to given value.

### HasHeroWeight

`func (o *ItemWpaStats) HasHeroWeight() bool`

HasHeroWeight returns a boolean if a field has been set.

### SetHeroWeightNil

`func (o *ItemWpaStats) SetHeroWeightNil(b bool)`

 SetHeroWeightNil sets the value for HeroWeight to be an explicit nil

### UnsetHeroWeight
`func (o *ItemWpaStats) UnsetHeroWeight()`

UnsetHeroWeight ensures that no value is present for HeroWeight, not even an explicit nil
### GetHeroWpaRaw

`func (o *ItemWpaStats) GetHeroWpaRaw() float64`

GetHeroWpaRaw returns the HeroWpaRaw field if non-nil, zero value otherwise.

### GetHeroWpaRawOk

`func (o *ItemWpaStats) GetHeroWpaRawOk() (*float64, bool)`

GetHeroWpaRawOk returns a tuple with the HeroWpaRaw field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetHeroWpaRaw

`func (o *ItemWpaStats) SetHeroWpaRaw(v float64)`

SetHeroWpaRaw sets HeroWpaRaw field to given value.

### HasHeroWpaRaw

`func (o *ItemWpaStats) HasHeroWpaRaw() bool`

HasHeroWpaRaw returns a boolean if a field has been set.

### SetHeroWpaRawNil

`func (o *ItemWpaStats) SetHeroWpaRawNil(b bool)`

 SetHeroWpaRawNil sets the value for HeroWpaRaw to be an explicit nil

### UnsetHeroWpaRaw
`func (o *ItemWpaStats) UnsetHeroWpaRaw()`

UnsetHeroWpaRaw ensures that no value is present for HeroWpaRaw, not even an explicit nil
### GetItemId

`func (o *ItemWpaStats) GetItemId() int64`

GetItemId returns the ItemId field if non-nil, zero value otherwise.

### GetItemIdOk

`func (o *ItemWpaStats) GetItemIdOk() (*int64, bool)`

GetItemIdOk returns a tuple with the ItemId field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetItemId

`func (o *ItemWpaStats) SetItemId(v int64)`

SetItemId sets ItemId field to given value.


### GetOwnedWeight

`func (o *ItemWpaStats) GetOwnedWeight() float64`

GetOwnedWeight returns the OwnedWeight field if non-nil, zero value otherwise.

### GetOwnedWeightOk

`func (o *ItemWpaStats) GetOwnedWeightOk() (*float64, bool)`

GetOwnedWeightOk returns a tuple with the OwnedWeight field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetOwnedWeight

`func (o *ItemWpaStats) SetOwnedWeight(v float64)`

SetOwnedWeight sets OwnedWeight field to given value.

### HasOwnedWeight

`func (o *ItemWpaStats) HasOwnedWeight() bool`

HasOwnedWeight returns a boolean if a field has been set.

### SetOwnedWeightNil

`func (o *ItemWpaStats) SetOwnedWeightNil(b bool)`

 SetOwnedWeightNil sets the value for OwnedWeight to be an explicit nil

### UnsetOwnedWeight
`func (o *ItemWpaStats) UnsetOwnedWeight()`

UnsetOwnedWeight ensures that no value is present for OwnedWeight, not even an explicit nil
### GetPurchases

`func (o *ItemWpaStats) GetPurchases() int64`

GetPurchases returns the Purchases field if non-nil, zero value otherwise.

### GetPurchasesOk

`func (o *ItemWpaStats) GetPurchasesOk() (*int64, bool)`

GetPurchasesOk returns a tuple with the Purchases field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetPurchases

`func (o *ItemWpaStats) SetPurchases(v int64)`

SetPurchases sets Purchases field to given value.


### GetStandardError

`func (o *ItemWpaStats) GetStandardError() float64`

GetStandardError returns the StandardError field if non-nil, zero value otherwise.

### GetStandardErrorOk

`func (o *ItemWpaStats) GetStandardErrorOk() (*float64, bool)`

GetStandardErrorOk returns a tuple with the StandardError field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetStandardError

`func (o *ItemWpaStats) SetStandardError(v float64)`

SetStandardError sets StandardError field to given value.


### GetWpa

`func (o *ItemWpaStats) GetWpa() float64`

GetWpa returns the Wpa field if non-nil, zero value otherwise.

### GetWpaOk

`func (o *ItemWpaStats) GetWpaOk() (*float64, bool)`

GetWpaOk returns a tuple with the Wpa field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetWpa

`func (o *ItemWpaStats) SetWpa(v float64)`

SetWpa sets Wpa field to given value.


### GetWpaHigh

`func (o *ItemWpaStats) GetWpaHigh() float64`

GetWpaHigh returns the WpaHigh field if non-nil, zero value otherwise.

### GetWpaHighOk

`func (o *ItemWpaStats) GetWpaHighOk() (*float64, bool)`

GetWpaHighOk returns a tuple with the WpaHigh field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetWpaHigh

`func (o *ItemWpaStats) SetWpaHigh(v float64)`

SetWpaHigh sets WpaHigh field to given value.


### GetWpaLow

`func (o *ItemWpaStats) GetWpaLow() float64`

GetWpaLow returns the WpaLow field if non-nil, zero value otherwise.

### GetWpaLowOk

`func (o *ItemWpaStats) GetWpaLowOk() (*float64, bool)`

GetWpaLowOk returns a tuple with the WpaLow field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetWpaLow

`func (o *ItemWpaStats) SetWpaLow(v float64)`

SetWpaLow sets WpaLow field to given value.


### GetWpaOverall

`func (o *ItemWpaStats) GetWpaOverall() float64`

GetWpaOverall returns the WpaOverall field if non-nil, zero value otherwise.

### GetWpaOverallOk

`func (o *ItemWpaStats) GetWpaOverallOk() (*float64, bool)`

GetWpaOverallOk returns a tuple with the WpaOverall field if it's non-nil, zero value otherwise
and a boolean to check if the value has been set.

### SetWpaOverall

`func (o *ItemWpaStats) SetWpaOverall(v float64)`

SetWpaOverall sets WpaOverall field to given value.

### HasWpaOverall

`func (o *ItemWpaStats) HasWpaOverall() bool`

HasWpaOverall returns a boolean if a field has been set.

### SetWpaOverallNil

`func (o *ItemWpaStats) SetWpaOverallNil(b bool)`

 SetWpaOverallNil sets the value for WpaOverall to be an explicit nil

### UnsetWpaOverall
`func (o *ItemWpaStats) UnsetWpaOverall()`

UnsetWpaOverall ensures that no value is present for WpaOverall, not even an explicit nil

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


