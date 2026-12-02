# ItemWpaStats


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**bucket** | **int** | The bucket value (depends on the bucket query parameter; 0 without one). | 
**effective_purchases** | **float** | Purchases after the age decay: the sample size the standard error comes from. | 
**grade** | [**WpaGrade**](WpaGrade.md) |  | 
**hero_weight** | **float** | With &#x60;bucket&#x3D;hero&#x60;: the share of &#x60;wpa&#x60; that is this hero&#39;s own data (the rest is the item&#39;s WPA over all heroes). Near 0 for rare hero × item pairs, near 1 for common ones. | [optional] 
**hero_wpa_raw** | **float** | With &#x60;bucket&#x3D;hero&#x60;: this hero&#39;s own WPA for the item, before it is shrunk toward the item&#39;s. | [optional] 
**item_id** | **int** | See more: &lt;https://api.deadlock-api.com/v1/assets/items&gt; | 
**owned_weight** | **float** | With &#x60;owned_item_id&#x60;: the share of &#x60;wpa&#x60; that comes from the holders&#39; own purchases (the rest is &#x60;wpa_overall&#x60;). Near 0 for rare pairs, near 1 for common ones. | [optional] 
**purchases** | **int** | Purchases in the filter. | 
**standard_error** | **float** | Standard error of &#x60;wpa&#x60; from sampling alone, in percentage points. | 
**wpa** | **float** | Win probability added, in percentage points: how much more often the buyer&#39;s team won than with the other items bought at the same tier, by the same hero, at the same game time and win probability. &#x60;+1.5&#x60; means the buyer&#39;s team won 1.5 percentage points more often. | 
**wpa_high** | **float** | High end of the interval of &#x60;wpa&#x60;. | 
**wpa_low** | **float** | Low end of the interval of &#x60;wpa&#x60;: the 95% sampling interval widened for one undetected confounder (u &#x3D; 0.35 pp). | 
**wpa_overall** | **float** | With &#x60;owned_item_id&#x60;: the item&#39;s WPA over all buyers, compared the same way (the same filter and comparison cells). &#x60;wpa - wpa_overall&#x60; is how much more (or less) the item adds when the buyer already holds the owned item. | [optional] 

## Example

```python
from deadlock_api_client.models.item_wpa_stats import ItemWpaStats

# TODO update the JSON string below
json = "{}"
# create an instance of ItemWpaStats from a JSON string
item_wpa_stats_instance = ItemWpaStats.from_json(json)
# print the JSON string representation of the object
print(ItemWpaStats.to_json())

# convert the object into a dict
item_wpa_stats_dict = item_wpa_stats_instance.to_dict()
# create an instance of ItemWpaStats from a dict
item_wpa_stats_from_dict = ItemWpaStats.from_dict(item_wpa_stats_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


