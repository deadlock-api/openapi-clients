# ItemWpaStats

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bucket** | **u32** | The bucket value (depends on the bucket query parameter; 0 without one). | 
**effective_purchases** | **f64** | Purchases after the age decay: the sample size the standard error comes from. | 
**grade** | [**models::WpaGrade**](WpaGrade.md) |  | 
**hero_weight** | Option<**f64**> | With `bucket=hero`: the share of `wpa` that is this hero's own data (the rest is the item's WPA over all heroes). Near 0 for rare hero × item pairs, near 1 for common ones. | [optional]
**hero_wpa_raw** | Option<**f64**> | With `bucket=hero`: this hero's own WPA for the item, before it is shrunk toward the item's. | [optional]
**item_id** | **u32** | See more: <https://api.deadlock-api.com/v1/assets/items> | 
**owned_weight** | Option<**f64**> | With `owned_item_id`: the share of `wpa` that comes from the holders' own purchases (the rest is `wpa_overall`). Near 0 for rare pairs, near 1 for common ones. | [optional]
**purchases** | **u64** | Purchases in the filter. | 
**standard_error** | **f64** | Standard error of `wpa` from sampling alone, in percentage points. | 
**wpa** | **f64** | Win probability added, in percentage points: how much more often the buyer's team won than with the other items bought at the same tier, by the same hero, at the same game time and win probability. `+1.5` means the buyer's team won 1.5 percentage points more often. | 
**wpa_high** | **f64** | High end of the interval of `wpa`. | 
**wpa_low** | **f64** | Low end of the interval of `wpa`: the 95% sampling interval widened for one undetected confounder (u = 0.35 pp). | 
**wpa_overall** | Option<**f64**> | With `owned_item_id`: the item's WPA over all buyers, compared the same way (the same filter and comparison cells). `wpa - wpa_overall` is how much more (or less) the item adds when the buyer already holds the owned item. | [optional]

[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


