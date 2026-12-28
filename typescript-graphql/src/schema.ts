// @ts-nocheck
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */

export type Scalars = {
    Boolean: boolean,
    DateTime: any,
    Float: number,
    ID: string,
    Int: number,
    JSON: any,
    JsonScalar: any,
    String: string,
    UInt32: number,
}

export interface Ability {
    class_name: Scalars['String']
    name: Scalars['String']
    start_trained: (Scalars['Boolean'] | null)
    image: (Scalars['String'] | null)
    image_webp: (Scalars['String'] | null)
    hero: (Scalars['Int'] | null)
    heroes: (Scalars['Int'][] | null)
    update_time: (Scalars['Int'] | null)
    grant_ammo_on_cast: (Scalars['Boolean'] | null)
    behaviours: (Scalars['String'][] | null)
    description: AbilityDescription
    ability_type: (AbilityType | null)
    boss_damage_scale: (Scalars['Float'] | null)
    dependant_abilities: (Scalars['String'][] | null)
    videos: (AbilityVideos | null)
    id: Scalars['UInt32']
    type: ItemType
    properties: Scalars['JSON']
    weapon_info: Scalars['JSON']
    tooltip_details: Scalars['JSON']
    upgrades: Scalars['JSON']
    dependent_abilities: Scalars['JSON']
    __typename: 'Ability'
}

export type AbilityActivation = 'HOLD_TOGGLE' | 'INSTANT_CAST' | 'ON_BUTTON_IS_DOWN' | 'PASSIVE' | 'PRESS' | 'PRESS_TOGGLE' | 'INSTANT_CAST_TOGGLE'

export interface AbilityDescription {
    desc: (Scalars['String'] | null)
    quip: (Scalars['String'] | null)
    t_1_desc: (Scalars['String'] | null)
    t_2_desc: (Scalars['String'] | null)
    t_3_desc: (Scalars['String'] | null)
    active: (Scalars['String'] | null)
    passive: (Scalars['String'] | null)
    __typename: 'AbilityDescription'
}

export type AbilityImbue = 'ACTIVE' | 'ACTIVE_NON_ULT' | 'MODIFIER_VALUE'

export type AbilityType = 'INNATE' | 'ITEM' | 'SIGNATURE' | 'ULTIMATE' | 'WEAPON' | 'MELEE' | 'COSMETIC' | 'HELD'

export interface AbilityVideos {
    webm: (Scalars['String'] | null)
    mp_4: (Scalars['String'] | null)
    __typename: 'AbilityVideos'
}

export type AssetItem = (Ability | Weapon | Upgrade) & { __isUnion?: true }

export interface Build {
    hero_build: BuildHero
    num_favorites: (Scalars['Int'] | null)
    num_ignores: (Scalars['Int'] | null)
    num_reports: (Scalars['Int'] | null)
    num_weekly_favorites: (Scalars['Int'] | null)
    rollup_category: (Scalars['Int'] | null)
    __typename: 'Build'
}

export interface BuildHero {
    /** See more: <https://api.deadlock-api.com/v1/assets/heroes> */
    hero_id: Scalars['Int']
    hero_build_id: Scalars['Int']
    author_account_id: Scalars['Int']
    last_updated_timestamp: (Scalars['Int'] | null)
    publish_timestamp: (Scalars['Int'] | null)
    name: Scalars['String']
    description: (Scalars['String'] | null)
    language: Scalars['Int']
    version: Scalars['Int']
    origin_build_id: Scalars['Int']
    tags: Scalars['Int'][]
    development_build: (Scalars['Boolean'] | null)
    details: BuildHeroDetails
    /** Hero asset metadata for this build's `hero_id` (latest version, English). */
    hero: (Hero | null)
    /**
     * Stored Steam profile of the build author (no live Steam fetch). `null`
     * for protected users and accounts without a stored profile.
     */
    author: (SteamProfile | null)
    __typename: 'BuildHero'
}

export interface BuildHeroDetails {
    mod_categories: BuildHeroDetailsCategory[]
    ability_order: (BuildHeroDetailsAbilityOrder | null)
    __typename: 'BuildHeroDetails'
}

export interface BuildHeroDetailsAbilityOrder {
    currency_changes: (BuildHeroDetailsAbilityOrderCurrencyChange[] | null)
    __typename: 'BuildHeroDetailsAbilityOrder'
}

export interface BuildHeroDetailsAbilityOrderCurrencyChange {
    currency_type: Scalars['Int']
    delta: Scalars['Int']
    annotation: (Scalars['String'] | null)
    ability_id: Scalars['UInt32']
    /** Catalog asset for this currency change's `ability_id`. */
    asset: (AssetItem | null)
    __typename: 'BuildHeroDetailsAbilityOrderCurrencyChange'
}

export interface BuildHeroDetailsCategory {
    name: Scalars['String']
    width: (Scalars['Float'] | null)
    height: (Scalars['Float'] | null)
    description: (Scalars['String'] | null)
    mods: (BuildHeroDetailsCategoryAbility[] | null)
    optional: (Scalars['Boolean'] | null)
    __typename: 'BuildHeroDetailsCategory'
}

export interface BuildHeroDetailsCategoryAbility {
    annotation: (Scalars['String'] | null)
    required_flex_slots: (Scalars['Int'] | null)
    sell_priority: (Scalars['Int'] | null)
    ability_id: Scalars['UInt32']
    imbue_target_ability_id: (Scalars['UInt32'] | null)
    /** Catalog asset for this build slot's `ability_id`. */
    asset: (AssetItem | null)
    __typename: 'BuildHeroDetailsCategoryAbility'
}

export type BuildLanguage = 'ENGLISH' | 'GERMAN' | 'FRENCH' | 'ITALIAN' | 'KOREAN' | 'SPANISH_SPAIN' | 'CHINESE_SIMPLIFIED' | 'RUSSIAN' | 'THAI' | 'JAPANESE' | 'PORTUGUESE_PORTUGAL' | 'POLISH' | 'CZECH' | 'TURKISH' | 'PORTUGUESE_BRAZIL' | 'UKRAINIAN' | 'SPANISH_LATIN_AMERICA' | 'VIETNAMESE'

export interface Hero {
    id: Scalars['Int']
    class_name: Scalars['String']
    name: Scalars['String']
    description: HeroDescription
    /**
     * Read from `m_bPlayerSelectable` on older builds; since build 6711 it is
     * derived as `development_state == release`.
     */
    player_selectable: Scalars['Boolean']
    /**
     * Hero development state (`m_eHeroDevelopmentState`, build 6711+). `null`
     * on older builds and on heroes that don't declare one.
     */
    development_state: (HeroDevelopmentState | null)
    disabled: Scalars['Boolean']
    in_development: Scalars['Boolean']
    needs_testing: Scalars['Boolean']
    /** `m_bAssignedPlayersOnly` was removed in build 6711; always `false` since. */
    assigned_players_only: Scalars['Boolean']
    /** Always emitted (empty if the hero declares no `m_vecHeroTags`). */
    tags: Scalars['String'][]
    gun_tag: (Scalars['String'] | null)
    hideout_rich_presence: (Scalars['String'] | null)
    hero_type: (HeroType | null)
    /** Hero gender (`m_strHeroGender`, build 6711+), e.g. `male` / `female`. */
    gender: (Scalars['String'] | null)
    /** Localized search name (`m_strHeroSearchName`, build 6711+). */
    search_name: (Scalars['String'] | null)
    /**
     * Valve's generated item pick / win rates per game phase
     * (`m_PopularItems`, build 6711+). `null` when the hero has no data.
     */
    popular_items: (HeroPopularItems | null)
    /**
     * Read from `m_bPrereleaseOnly` on older builds; since build 6711 it is
     * derived as `development_state == pre_release`.
     */
    prerelease_only: (Scalars['Boolean'] | null)
    limited_testing: Scalars['Boolean']
    complexity: Scalars['Int']
    skin: Scalars['Int']
    images: HeroImages
    physics: HeroPhysics
    shop_stat_display: ShopStatDisplay
    stats_display: StatsDisplay
    hero_stats_ui: HeroStatsUI
    item_draft_weights: Scalars['JSON']
    models: Scalars['JSON']
    items: Scalars['JSON']
    starting_stats: Scalars['JSON']
    item_slot_info: Scalars['JSON']
    colors: Scalars['JSON']
    cost_bonuses: Scalars['JSON']
    level_info: Scalars['JSON']
    scaling_stats: Scalars['JSON']
    /** @deprecated Removed from the game in build 6711; always empty for newer builds. */
    purchase_bonuses: Scalars['JSON']
    standard_level_up_upgrades: Scalars['JSON']
    item_draft_bucketing: Scalars['JSON']
    __typename: 'Hero'
}

export interface HeroDescription {
    lore: (Scalars['String'] | null)
    role: (Scalars['String'] | null)
    playstyle: (Scalars['String'] | null)
    __typename: 'HeroDescription'
}

export type HeroDevelopmentState = 'RELEASE' | 'PRE_RELEASE' | 'DEBUG_ONLY'

export interface HeroImages {
    icon_hero_card: (Scalars['String'] | null)
    icon_hero_card_webp: (Scalars['String'] | null)
    icon_image_small: (Scalars['String'] | null)
    icon_image_small_webp: (Scalars['String'] | null)
    minimap_image: (Scalars['String'] | null)
    minimap_image_webp: (Scalars['String'] | null)
    hero_card_critical: (Scalars['String'] | null)
    hero_card_critical_webp: (Scalars['String'] | null)
    hero_card_gloat: (Scalars['String'] | null)
    hero_card_gloat_webp: (Scalars['String'] | null)
    top_bar_vertical_image: (Scalars['String'] | null)
    top_bar_vertical_image_webp: (Scalars['String'] | null)
    weapon_image: (Scalars['String'] | null)
    weapon_image_webp: (Scalars['String'] | null)
    background_image: (Scalars['String'] | null)
    background_image_webp: (Scalars['String'] | null)
    name_image: (Scalars['String'] | null)
    /** Hero release vote sticker (`m_strVoteSticker`, build 6711+). */
    vote_sticker: (Scalars['String'] | null)
    vote_sticker_webp: (Scalars['String'] | null)
    __typename: 'HeroImages'
}

export interface HeroPhysics {
    stealth_speed_meters_per_second: Scalars['Float']
    collision_height: (Scalars['Float'] | null)
    collision_radius: (Scalars['Float'] | null)
    step_height: (Scalars['Float'] | null)
    footstep_sound_travel_distance_meters: (Scalars['Float'] | null)
    step_sound_time: (Scalars['Float'] | null)
    step_sound_time_sprinting: (Scalars['Float'] | null)
    __typename: 'HeroPhysics'
}

export interface HeroPopularItem {
    class_name: Scalars['String']
    /** Pick rate in percent (0-100). */
    pick_pct: Scalars['Float']
    /** Win rate in percent (0-100). */
    winrate_pct: Scalars['Float']
    /** Item id, derived from `class_name` like `/v2/items` ids. */
    item_id: Scalars['UInt32']
    __typename: 'HeroPopularItem'
}

export interface HeroPopularItems {
    /** Unix timestamp (seconds) at which Valve generated the data. */
    timestamp: (Scalars['Int'] | null)
    early_game: HeroPopularItem[]
    mid_game: HeroPopularItem[]
    late_game: HeroPopularItem[]
    __typename: 'HeroPopularItems'
}

export interface HeroStatsUI {
    weapon_stat_display: Scalars['String']
    display_stats: HeroStatsUIDisplay[]
    __typename: 'HeroStatsUI'
}

export interface HeroStatsUIDisplay {
    category: Scalars['String']
    stat_type: Scalars['String']
    __typename: 'HeroStatsUIDisplay'
}

export type HeroType = 'ASSASSIN' | 'BRAWLER' | 'MARKSMAN' | 'MYSTIC' | 'HEALER'

export interface Item {
    game_time_s: (Scalars['Int'] | null)
    sold_time_s: (Scalars['Int'] | null)
    flags: (Scalars['Int'] | null)
    upgrade_info: (Scalars['Int'] | null)
    /** The player's net worth in the last `stats` snapshot before the purchase. */
    net_worth_at_buy: (Scalars['Int'] | null)
    item_id: (Scalars['UInt32'] | null)
    upgrade_id: (Scalars['UInt32'] | null)
    imbued_ability_id: (Scalars['UInt32'] | null)
    /** Catalog asset for this purchased item, matched by `item_id` then `upgrade_id`. */
    asset: (AssetItem | null)
    __typename: 'Item'
}

export type ItemSlotType = 'WEAPON' | 'SPIRIT' | 'VITALITY'


/** Discriminator for the `type` field on every item variant. */
export type ItemType = 'ABILITY' | 'WEAPON' | 'UPGRADE'


/** Set of languages the upstream `localization/<lang>.json` files are keyed by. */
export type Language = 'BRAZILIAN' | 'BULGARIAN' | 'CZECH' | 'DANISH' | 'DUTCH' | 'ENGLISH' | 'FINNISH' | 'FRENCH' | 'GERMAN' | 'GREEK' | 'HUNGARIAN' | 'INDONESIAN' | 'ITALIAN' | 'JAPANESE' | 'KOREANA' | 'LATAM' | 'NORWEGIAN' | 'POLISH' | 'PORTUGUESE' | 'ROMANIAN' | 'RUSSIAN' | 'SCHINESE' | 'SPANISH' | 'SWEDISH' | 'TCHINESE' | 'THAI' | 'TURKISH' | 'UKRAINIAN' | 'VIETNAMESE'


/**
 * Field weights are row units per match (see `cost.rs`): `players` are a match's ~12 adjacent
 * rows, read and JSON-encoded in one `groupArray`.
 */
export interface Match {
    match_id: (Scalars['Int'] | null)
    start_time: (Scalars['Int'] | null)
    duration_s: (Scalars['Int'] | null)
    match_mode: (Scalars['String'] | null)
    game_mode: (Scalars['String'] | null)
    game_mode_version: (Scalars['Int'] | null)
    bot_difficulty: (Scalars['String'] | null)
    winning_team: (Scalars['String'] | null)
    match_outcome: (Scalars['String'] | null)
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_0: (Scalars['Int'] | null)
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_1: (Scalars['Int'] | null)
    average_badge: (Scalars['Int'] | null)
    is_high_skill_range_parties: (Scalars['Boolean'] | null)
    low_pri_pool: (Scalars['Boolean'] | null)
    new_player_pool: (Scalars['Boolean'] | null)
    not_scored: (Scalars['Boolean'] | null)
    ranked_type: (Scalars['String'] | null)
    rank_interval: (Scalars['Int'] | null)
    /** Seed the Broker's random corrupted-item penalties were rolled from. */
    corrupted_penalty_seed: (Scalars['Int'] | null)
    rewards_eligible: (Scalars['Boolean'] | null)
    earned_holiday_award_2025: (Scalars['Boolean'] | null)
    objectives_mask_team_0: (Scalars['Int'] | null)
    objectives_mask_team_1: (Scalars['Int'] | null)
    team_score: (Scalars['JsonScalar'] | null)
    match_tracked_stats: (Scalars['JsonScalar'] | null)
    team_0_tracked_stats: (Scalars['JsonScalar'] | null)
    team_1_tracked_stats: (Scalars['JsonScalar'] | null)
    objectives: (Scalars['JsonScalar'] | null)
    mid_boss: (Scalars['JsonScalar'] | null)
    street_brawl_rounds: (Scalars['JsonScalar'] | null)
    banned_hero_ids: (Scalars['JsonScalar'] | null)
    /**
     * Hero id of every player slot of the match, indexed by slot (index 0 is slot 0, which is
     * no player): resolves the slots of `players.damage_matrix`. 0 where no player has the slot.
     */
    slot_hero_ids: (Scalars['JsonScalar'] | null)
    first_mid_boss_time_s: (Scalars['Int'] | null)
    first_objective_destroyed_time_s: (Scalars['Int'] | null)
    players: (MatchPlayer[] | null)
    /**
     * Stored salts of this match (no on-demand Steam fetch). `null` when none
     * are stored.
     */
    salts: (MatchSalts | null)
    __typename: 'Match'
}


/**
 * One `player_match_history` row per (`account_id`, `match_id`) — the same
 * data as the REST `/v1/players/{account_id}/match-history` endpoint, minus
 * the on-demand Steam fetch (only what `ClickHouse` has stored).
 */
export interface MatchHistoryEntry {
    account_id: (Scalars['Int'] | null)
    match_id: (Scalars['Int'] | null)
    /** See more: <https://api.deadlock-api.com/v1/assets/heroes> */
    hero_id: (Scalars['Int'] | null)
    hero_level: (Scalars['Int'] | null)
    start_time: (Scalars['Int'] | null)
    game_mode: (Scalars['String'] | null)
    match_mode: (Scalars['String'] | null)
    player_team: (Scalars['String'] | null)
    player_kills: (Scalars['Int'] | null)
    player_deaths: (Scalars['Int'] | null)
    player_assists: (Scalars['Int'] | null)
    denies: (Scalars['Int'] | null)
    net_worth: (Scalars['Int'] | null)
    last_hits: (Scalars['Int'] | null)
    abandoned_time_s: (Scalars['Int'] | null)
    match_duration_s: (Scalars['Int'] | null)
    /** The winning team id. */
    match_result: (Scalars['Int'] | null)
    objectives_mask_team_0: (Scalars['Int'] | null)
    objectives_mask_team_1: (Scalars['Int'] | null)
    brawl_score_team_0: (Scalars['Int'] | null)
    brawl_score_team_1: (Scalars['Int'] | null)
    brawl_avg_round_time_s: (Scalars['Int'] | null)
    won: (Scalars['Boolean'] | null)
    /** How the match was scored for the player. */
    player_match_outcome: (Scalars['String'] | null)
    /** The ranked badge shown for the player after the match (tier = first digits, subtier = last digit), capped at Eternus 6. See more: <https://api.deadlock-api.com/v1/assets/ranks> */
    ranked_display_badge: (Scalars['Int'] | null)
    /** The ranked progress change the player got from this match. */
    ranked_delta: (Scalars['Int'] | null)
    /** Non-zero if this match counted towards the player's ranked calibration. */
    ranked_calibration_match: (Scalars['Int'] | null)
    /** Whether the player's demotion protection absorbed a loss in this match. */
    ranked_used_demotion_protection: (Scalars['Boolean'] | null)
    /** Whether the match was played in the low priority pool. Null for entries stored before this was recorded. */
    low_pri_pool: (Scalars['Boolean'] | null)
    /** Hero asset metadata for this entry's `hero_id` (latest version, English). */
    hero: (Hero | null)
    __typename: 'MatchHistoryEntry'
}


/**
 * Field weights are row units (see `cost.rs`), measured per row with each row in its own
 * granule; `items` / `upgrades` / `stats` weigh per selected subfield.
 */
export interface MatchPlayer {
    match_id: (Scalars['Int'] | null)
    /**
     * 0 for a player who opted out of tracking. A match can have several: tell them apart by
     * `player_slot`.
     */
    account_id: (Scalars['Int'] | null)
    player_slot: (Scalars['Int'] | null)
    team: (Scalars['String'] | null)
    hero_id: (Scalars['Int'] | null)
    party: (Scalars['Int'] | null)
    assigned_lane: (Scalars['Int'] | null)
    start_time: (Scalars['Int'] | null)
    duration_s: (Scalars['Int'] | null)
    match_mode: (Scalars['String'] | null)
    game_mode: (Scalars['String'] | null)
    winning_team: (Scalars['String'] | null)
    match_outcome: (Scalars['String'] | null)
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_0: (Scalars['Int'] | null)
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_1: (Scalars['Int'] | null)
    average_badge: (Scalars['Int'] | null)
    kills: (Scalars['Int'] | null)
    deaths: (Scalars['Int'] | null)
    assists: (Scalars['Int'] | null)
    net_worth: (Scalars['Int'] | null)
    last_hits: (Scalars['Int'] | null)
    denies: (Scalars['Int'] | null)
    ability_points: (Scalars['Int'] | null)
    player_level: (Scalars['Int'] | null)
    abandon_match_time_s: (Scalars['Int'] | null)
    mvp_rank: (Scalars['Int'] | null)
    won: (Scalars['Boolean'] | null)
    hero_xp: (Scalars['Int'] | null)
    hero_equips: (Scalars['Int'][] | null)
    /** When the row was ingested, as a unix timestamp. */
    created_at: (Scalars['Int'] | null)
    max_level: (Scalars['Int'] | null)
    max_player_damage: (Scalars['Int'] | null)
    max_player_damage_taken: (Scalars['Int'] | null)
    max_boss_damage: (Scalars['Int'] | null)
    max_creep_damage: (Scalars['Int'] | null)
    max_creep_kills: (Scalars['Int'] | null)
    max_neutral_kills: (Scalars['Int'] | null)
    max_neutral_damage: (Scalars['Int'] | null)
    max_max_health: (Scalars['Int'] | null)
    max_hero_bullets_hit: (Scalars['Int'] | null)
    max_hero_bullets_hit_crit: (Scalars['Int'] | null)
    max_shots_hit: (Scalars['Int'] | null)
    max_shots_missed: (Scalars['Int'] | null)
    max_self_healing: (Scalars['Int'] | null)
    max_player_healing: (Scalars['Int'] | null)
    max_gold_player: (Scalars['Int'] | null)
    max_gold_player_orbs: (Scalars['Int'] | null)
    max_gold_lane_creep: (Scalars['Int'] | null)
    max_gold_lane_creep_orbs: (Scalars['Int'] | null)
    max_gold_neutral_creep: (Scalars['Int'] | null)
    max_gold_neutral_creep_orbs: (Scalars['Int'] | null)
    max_gold_boss: (Scalars['Int'] | null)
    max_gold_boss_orb: (Scalars['Int'] | null)
    max_gold_treasure: (Scalars['Int'] | null)
    max_gold_denied: (Scalars['Int'] | null)
    max_gold_death_loss: (Scalars['Int'] | null)
    max_gold_assists: (Scalars['Int'] | null)
    max_gold_team_bonus: (Scalars['Int'] | null)
    max_gold_breakable: (Scalars['Int'] | null)
    max_gold_ability_assassinate: (Scalars['Int'] | null)
    max_gold_item_trophy_collector: (Scalars['Int'] | null)
    max_gold_item_cultist_sacrifice: (Scalars['Int'] | null)
    max_gold_item_goose_egg: (Scalars['Int'] | null)
    max_gold_item_scrooges_ledger: (Scalars['Int'] | null)
    max_gold_item_charity_kettle: (Scalars['Int'] | null)
    max_gold_item_six_geese_a_laying: (Scalars['Int'] | null)
    max_gold_item_naughty_list: (Scalars['Int'] | null)
    max_damage_mitigated: (Scalars['Int'] | null)
    max_absorption_provided: (Scalars['Int'] | null)
    max_heal_prevented: (Scalars['Int'] | null)
    max_possible_creeps: (Scalars['Int'] | null)
    max_weapon_power: (Scalars['Int'] | null)
    max_tech_power: (Scalars['Int'] | null)
    max_teammate_healing: (Scalars['Int'] | null)
    max_teammate_barriering: (Scalars['Int'] | null)
    /** The last `stats` snapshot of the match. */
    final_stats: (Stat | null)
    rewards_eligible: (Scalars['Boolean'] | null)
    earned_holiday_award_2025: (Scalars['Boolean'] | null)
    player_match_outcome: (Scalars['String'] | null)
    player_rank_initial_display_rank: (Scalars['Int'] | null)
    player_rank_initial_flat_progress: (Scalars['Int'] | null)
    player_rank_final_flat_progress: (Scalars['Int'] | null)
    player_rank_desired_progress_change: (Scalars['Int'] | null)
    player_rank_initial_calibration_games: (Scalars['Int'] | null)
    player_rank_initial_demotion_protection_games: (Scalars['Int'] | null)
    player_rank_consumed_demotion_protection: (Scalars['Boolean'] | null)
    player_rank_initial_win_streak: (Scalars['Int'] | null)
    hero_build_id: (Scalars['Int'] | null)
    /** Hero locked before the pre-game swap window; null when unknown. Differs from `hero_id` when the player swapped. */
    pregame_hero_id: (Scalars['Int'] | null)
    items: (Item[] | null)
    /**
     * The `items` entries that are purchased upgrade items (no abilities, no
     * starting items, no corrupted items: those keep the normal item's id and are
     * only in `items`, with bit 23 (`0x800000`) set in `upgrade_info`).
     */
    upgrades: (UpgradePurchase[] | null)
    stats: (Stat[] | null)
    death_details: (Scalars['JsonScalar'] | null)
    /**
     * End-of-match totals of the player's damage matrix, one object per (`stat_type`, `source`,
     * `dealer_slot`, `target_slot`): `stat_type` is `damage`, `healing`, `heal_prevented`,
     * `regen`, `crowd_control` (milliseconds) or `mitigated_by_source`; `source` is the ability,
     * item or weapon class name, a category (`Bullet`, `Ability`, `Melee`, `Misc`,
     * `UnknownAbility`, not always the sum of the specific sources) or the crowd control /
     * mitigation kind. `damage` entries also carry `mitigated` and `lethal`. Slot 0 is every
     * non-hero unit; `slot_hero_ids` gives the hero of each slot. For `mitigated_by_source` the
     * dealer is the defender and the target the attacker.
     */
    damage_matrix: (Scalars['JsonScalar'] | null)
    /**
     * Hero id of every player slot of the match, indexed by slot (index 0 is slot 0, which is
     * no player): resolves the slots of `players.damage_matrix`. 0 where no player has the slot.
     */
    slot_hero_ids: (Scalars['JsonScalar'] | null)
    accolades: (Scalars['JsonScalar'] | null)
    book_reward: (Scalars['JsonScalar'] | null)
    power_up_buffs: (Scalars['JsonScalar'] | null)
    ability_stats: (Scalars['JsonScalar'] | null)
    player_tracked_stats: (Scalars['JsonScalar'] | null)
    stats_type_stat: (Scalars['JsonScalar'] | null)
    hero_xp_rewards: (Scalars['JsonScalar'] | null)
    hero_release_votes: (Scalars['JsonScalar'] | null)
    /** The `items.item_id` entries that are abilities. */
    abilities: (Scalars['UInt32'][] | null)
    /** Hero asset metadata for this player's `hero_id` (latest version, English). */
    hero: (Hero | null)
    /**
     * Stored Steam profile for this player's `account_id` (no live Steam
     * fetch). `null` for protected users and accounts without a stored
     * profile.
     */
    steam: (SteamProfile | null)
    /**
     * Latest stored version of the build this player used, matched on
     * (`hero_id`, `hero_build_id`). `null` when the build is not in the
     * database.
     */
    hero_build: (Build | null)
    /**
     * Stored salts of this player's match (no on-demand Steam fetch). `null`
     * when none are stored.
     */
    salts: (MatchSalts | null)
    __typename: 'MatchPlayer'
}

export interface MatchSalts {
    match_id: Scalars['Int']
    cluster_id: (Scalars['Int'] | null)
    metadata_salt: (Scalars['Int'] | null)
    replay_salt: (Scalars['Int'] | null)
    /** When the salts were stored, as a unix timestamp. */
    created_at: Scalars['Int']
    metadata_url: (Scalars['String'] | null)
    /** `null` when no replay salt is stored for the match. */
    demo_url: (Scalars['String'] | null)
    __typename: 'MatchSalts'
}

export type OrderByHeroBuild = 'WEEKLY_FAVORITES' | 'FAVORITES' | 'IGNORES' | 'REPORTS' | 'UPDATED_AT' | 'PUBLISHED_AT' | 'VERSION'

export type OrderByMatch = 'MATCH_ID' | 'START_TIME' | 'AVERAGE_BADGE'

export type OrderByMatchHistory = 'MATCH_ID' | 'ACCOUNT_ID' | 'START_TIME'

export type OrderByMatchPlayer = 'MATCH_ID' | 'ACCOUNT_ID' | 'START_TIME' | 'LAST_HITS' | 'DENIES' | 'MVP_RANK' | 'PLAYER_RANK_INITIAL_DISPLAY_RANK' | 'PLAYER_RANK_INITIAL_FLAT_PROGRESS' | 'PLAYER_RANK_FINAL_FLAT_PROGRESS' | 'PLAYER_RANK_DESIRED_PROGRESS_CHANGE' | 'PLAYER_RANK_INITIAL_CALIBRATION_GAMES' | 'PLAYER_RANK_INITIAL_DEMOTION_PROTECTION_GAMES' | 'PLAYER_RANK_CONSUMED_DEMOTION_PROTECTION' | 'PLAYER_RANK_INITIAL_WIN_STREAK'

export type OrderDirection = 'DESC' | 'ASC'

export interface QueryRoot {
    /**
     * Match-grouped query — one node per `match_id` with players aggregated. Players who opted
     * out of tracking are in `players` with an `account_id` of 0; no filter matches them.
     */
    matches: Match[]
    /**
     * Player-row query — one node per (`match_id`, `account_id`). Players who opted out of
     * tracking are left out.
     */
    match_players: MatchPlayer[]
    /**
     * Player match history — one node per (`account_id`, `match_id`), from the
     * stored `player_match_history` table (no on-demand Steam fetch). Filter on
     * `account_id`: without it the query merges the whole table and exceeds the
     * complexity limit.
     */
    match_history: MatchHistoryEntry[]
    /**
     * Stored match salts — one node per `match_id`, the same data as the REST
     * `/v1/matches/{match_id}/salts` endpoint minus the on-demand Steam fetch.
     * Ordered by `match_id`. Salts that failed verification are dropped after
     * paging, so a page can hold slightly fewer than `limit` nodes.
     */
    match_salts: MatchSalts[]
    /**
     * Hero builds from the stored `hero_builds` table — the same data as the
     * REST `/v1/builds` search. Every version of a build is returned unless
     * `where.only_latest` is set.
     */
    hero_builds: Build[]
    /**
     * All heroes for the given client version (defaults to latest), localized
     * to `language` (defaults to English). Sourced from the versioned assets,
     * not `ClickHouse`.
     */
    heroes: Hero[]
    /**
     * All items (abilities, weapons, upgrades) for the given client version
     * (defaults to latest), localized to `language` (defaults to English).
     */
    items: AssetItem[]
    /**
     * All rank tiers for the given client version (defaults to latest),
     * localized to `language` (defaults to English).
     */
    ranks: Rank[]
    __typename: 'QueryRoot'
}

export interface Rank {
    tier: Scalars['Int']
    name: Scalars['String']
    images: RankImages
    color: Scalars['String']
    __typename: 'Rank'
}


/**
 * Image URLs for a single rank tier. Field declaration order is load-bearing:
 * it sets the JSON key order, which is stable across versions of this API.
 */
export interface RankImages {
    large: (Scalars['String'] | null)
    large_webp: (Scalars['String'] | null)
    chalk: (Scalars['String'] | null)
    chalk_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank1`. */
    large_subrank_1: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank1_webp`. */
    large_subrank_1_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank2`. */
    large_subrank_2: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank2_webp`. */
    large_subrank_2_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank3`. */
    large_subrank_3: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank3_webp`. */
    large_subrank_3_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank4`. */
    large_subrank_4: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank4_webp`. */
    large_subrank_4_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank5`. */
    large_subrank_5: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank5_webp`. */
    large_subrank_5_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank6`. */
    large_subrank_6: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank6_webp`. */
    large_subrank_6_webp: (Scalars['String'] | null)
    /** @deprecated No longer produced by the game assets; use `large`/`chalk` instead. */
    small: (Scalars['String'] | null)
    /** @deprecated No longer produced by the game assets; use `large`/`chalk` instead. */
    small_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank1`. */
    small_subrank_1: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank1_webp`. */
    small_subrank_1_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank2`. */
    small_subrank_2: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank2_webp`. */
    small_subrank_2_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank3`. */
    small_subrank_3: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank3_webp`. */
    small_subrank_3_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank4`. */
    small_subrank_4: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank4_webp`. */
    small_subrank_4_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank5`. */
    small_subrank_5: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank5_webp`. */
    small_subrank_5_webp: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank6`. */
    small_subrank_6: (Scalars['String'] | null)
    /** @deprecated Size variants are gone; this is an alias of `subrank6_webp`. */
    small_subrank_6_webp: (Scalars['String'] | null)
    /** Tier badge with the division numeral drawn on it, composed on demand by this API. */
    subrank_1: (Scalars['String'] | null)
    subrank_1_webp: (Scalars['String'] | null)
    subrank_2: (Scalars['String'] | null)
    subrank_2_webp: (Scalars['String'] | null)
    subrank_3: (Scalars['String'] | null)
    subrank_3_webp: (Scalars['String'] | null)
    subrank_4: (Scalars['String'] | null)
    subrank_4_webp: (Scalars['String'] | null)
    subrank_5: (Scalars['String'] | null)
    subrank_5_webp: (Scalars['String'] | null)
    subrank_6: (Scalars['String'] | null)
    subrank_6_webp: (Scalars['String'] | null)
    __typename: 'RankImages'
}

export interface ShopSpiritStatsDisplay {
    display_stats: Scalars['String'][]
    __typename: 'ShopSpiritStatsDisplay'
}

export interface ShopStatDisplay {
    spirit_stats_display: ShopSpiritStatsDisplay
    vitality_stats_display: ShopVitalityStatsDisplay
    weapon_stats_display: ShopWeaponStatsDisplay
    __typename: 'ShopStatDisplay'
}

export interface ShopVitalityStatsDisplay {
    display_stats: Scalars['String'][]
    other_display_stats: Scalars['String'][]
    __typename: 'ShopVitalityStatsDisplay'
}

export interface ShopWeaponStatsDisplay {
    display_stats: Scalars['String'][]
    other_display_stats: Scalars['String'][]
    weapon_attributes: (Scalars['String'][] | null)
    weapon_image: (Scalars['String'] | null)
    weapon_image_webp: (Scalars['String'] | null)
    __typename: 'ShopWeaponStatsDisplay'
}

export interface Stat {
    time_stamp_s: (Scalars['Int'] | null)
    net_worth: (Scalars['Int'] | null)
    gold_player: (Scalars['Int'] | null)
    gold_player_orbs: (Scalars['Int'] | null)
    gold_lane_creep_orbs: (Scalars['Int'] | null)
    gold_neutral_creep_orbs: (Scalars['Int'] | null)
    gold_boss: (Scalars['Int'] | null)
    gold_boss_orb: (Scalars['Int'] | null)
    gold_treasure: (Scalars['Int'] | null)
    gold_denied: (Scalars['Int'] | null)
    gold_death_loss: (Scalars['Int'] | null)
    gold_lane_creep: (Scalars['Int'] | null)
    gold_neutral_creep: (Scalars['Int'] | null)
    kills: (Scalars['Int'] | null)
    deaths: (Scalars['Int'] | null)
    assists: (Scalars['Int'] | null)
    creep_kills: (Scalars['Int'] | null)
    neutral_kills: (Scalars['Int'] | null)
    possible_creeps: (Scalars['Int'] | null)
    creep_damage: (Scalars['Int'] | null)
    player_damage: (Scalars['Int'] | null)
    neutral_damage: (Scalars['Int'] | null)
    boss_damage: (Scalars['Int'] | null)
    denies: (Scalars['Int'] | null)
    player_healing: (Scalars['Int'] | null)
    ability_points: (Scalars['Int'] | null)
    self_healing: (Scalars['Int'] | null)
    player_damage_taken: (Scalars['Int'] | null)
    max_health: (Scalars['Int'] | null)
    weapon_power: (Scalars['Int'] | null)
    tech_power: (Scalars['Int'] | null)
    shots_hit: (Scalars['Int'] | null)
    shots_missed: (Scalars['Int'] | null)
    damage_absorbed: (Scalars['Int'] | null)
    absorption_provided: (Scalars['Int'] | null)
    hero_bullets_hit: (Scalars['Int'] | null)
    hero_bullets_hit_crit: (Scalars['Int'] | null)
    heal_prevented: (Scalars['Int'] | null)
    heal_lost: (Scalars['Int'] | null)
    damage_mitigated: (Scalars['Int'] | null)
    level: (Scalars['Int'] | null)
    player_barriering: (Scalars['Int'] | null)
    teammate_healing: (Scalars['Int'] | null)
    teammate_barriering: (Scalars['Int'] | null)
    self_damage: (Scalars['Int'] | null)
    bullet_kills: (Scalars['Int'] | null)
    melee_kills: (Scalars['Int'] | null)
    ability_kills: (Scalars['Int'] | null)
    headshot_kills: (Scalars['Int'] | null)
    /**
     * Rebuilt from the delta-encoded `custom_user_stats_keys`/`_values` columns, one cumulative
     * sum per time stamp: measured 1.7-5 ms per row, ~40x a plain subfield.
     */
    custom_user_stats: (Scalars['JsonScalar'] | null)
    gold_source_players_kills: (Scalars['Int'] | null)
    gold_source_players_damage: (Scalars['Int'] | null)
    gold_source_players_gold: (Scalars['Int'] | null)
    gold_source_players_gold_orbs: (Scalars['Int'] | null)
    gold_source_lane_creeps_kills: (Scalars['Int'] | null)
    gold_source_lane_creeps_damage: (Scalars['Int'] | null)
    gold_source_lane_creeps_gold: (Scalars['Int'] | null)
    gold_source_lane_creeps_gold_orbs: (Scalars['Int'] | null)
    gold_source_neutrals_kills: (Scalars['Int'] | null)
    gold_source_neutrals_damage: (Scalars['Int'] | null)
    gold_source_neutrals_gold: (Scalars['Int'] | null)
    gold_source_neutrals_gold_orbs: (Scalars['Int'] | null)
    gold_source_bosses_kills: (Scalars['Int'] | null)
    gold_source_bosses_damage: (Scalars['Int'] | null)
    gold_source_bosses_gold: (Scalars['Int'] | null)
    gold_source_bosses_gold_orbs: (Scalars['Int'] | null)
    gold_source_treasure_kills: (Scalars['Int'] | null)
    gold_source_treasure_damage: (Scalars['Int'] | null)
    gold_source_treasure_gold: (Scalars['Int'] | null)
    gold_source_treasure_gold_orbs: (Scalars['Int'] | null)
    gold_source_assists_kills: (Scalars['Int'] | null)
    gold_source_assists_damage: (Scalars['Int'] | null)
    gold_source_assists_gold: (Scalars['Int'] | null)
    gold_source_assists_gold_orbs: (Scalars['Int'] | null)
    gold_source_denies_kills: (Scalars['Int'] | null)
    gold_source_denies_damage: (Scalars['Int'] | null)
    gold_source_denies_gold: (Scalars['Int'] | null)
    gold_source_denies_gold_orbs: (Scalars['Int'] | null)
    gold_source_team_bonus_kills: (Scalars['Int'] | null)
    gold_source_team_bonus_damage: (Scalars['Int'] | null)
    gold_source_team_bonus_gold: (Scalars['Int'] | null)
    gold_source_team_bonus_gold_orbs: (Scalars['Int'] | null)
    gold_source_ability_assassinate_kills: (Scalars['Int'] | null)
    gold_source_ability_assassinate_damage: (Scalars['Int'] | null)
    gold_source_ability_assassinate_gold: (Scalars['Int'] | null)
    gold_source_ability_assassinate_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_trophy_collector_kills: (Scalars['Int'] | null)
    gold_source_item_trophy_collector_damage: (Scalars['Int'] | null)
    gold_source_item_trophy_collector_gold: (Scalars['Int'] | null)
    gold_source_item_trophy_collector_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_cultist_sacrifice_kills: (Scalars['Int'] | null)
    gold_source_item_cultist_sacrifice_damage: (Scalars['Int'] | null)
    gold_source_item_cultist_sacrifice_gold: (Scalars['Int'] | null)
    gold_source_item_cultist_sacrifice_gold_orbs: (Scalars['Int'] | null)
    gold_source_breakable_kills: (Scalars['Int'] | null)
    gold_source_breakable_damage: (Scalars['Int'] | null)
    gold_source_breakable_gold: (Scalars['Int'] | null)
    gold_source_breakable_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_goose_egg_kills: (Scalars['Int'] | null)
    gold_source_item_goose_egg_damage: (Scalars['Int'] | null)
    gold_source_item_goose_egg_gold: (Scalars['Int'] | null)
    gold_source_item_goose_egg_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_scrooges_ledger_kills: (Scalars['Int'] | null)
    gold_source_item_scrooges_ledger_damage: (Scalars['Int'] | null)
    gold_source_item_scrooges_ledger_gold: (Scalars['Int'] | null)
    gold_source_item_scrooges_ledger_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_charity_kettle_kills: (Scalars['Int'] | null)
    gold_source_item_charity_kettle_damage: (Scalars['Int'] | null)
    gold_source_item_charity_kettle_gold: (Scalars['Int'] | null)
    gold_source_item_charity_kettle_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_six_geese_a_laying_kills: (Scalars['Int'] | null)
    gold_source_item_six_geese_a_laying_damage: (Scalars['Int'] | null)
    gold_source_item_six_geese_a_laying_gold: (Scalars['Int'] | null)
    gold_source_item_six_geese_a_laying_gold_orbs: (Scalars['Int'] | null)
    gold_source_item_naughty_list_kills: (Scalars['Int'] | null)
    gold_source_item_naughty_list_damage: (Scalars['Int'] | null)
    gold_source_item_naughty_list_gold: (Scalars['Int'] | null)
    gold_source_item_naughty_list_gold_orbs: (Scalars['Int'] | null)
    __typename: 'Stat'
}

export interface StatsDisplay {
    health_header_stats: Scalars['String'][]
    health_stats: Scalars['String'][]
    magic_header_stats: Scalars['String'][]
    magic_stats: Scalars['String'][]
    weapon_header_stats: Scalars['String'][]
    weapon_stats: Scalars['String'][]
    __typename: 'StatsDisplay'
}


/**
 * Stored Steam profile of a player, from the `steam_profiles` table (no live
 * Steam Web API fetch). Same data as the REST `/v1/players/steam` endpoint.
 */
export interface SteamProfile {
    account_id: Scalars['Int']
    personaname: Scalars['String']
    profileurl: Scalars['String']
    avatar: Scalars['String']
    avatarmedium: Scalars['String']
    avatarfull: Scalars['String']
    realname: (Scalars['String'] | null)
    countrycode: (Scalars['String'] | null)
    last_updated: Scalars['DateTime']
    __typename: 'SteamProfile'
}

export interface Upgrade {
    class_name: Scalars['String']
    name: Scalars['String']
    start_trained: (Scalars['Boolean'] | null)
    image: (Scalars['String'] | null)
    image_webp: (Scalars['String'] | null)
    hero: (Scalars['Int'] | null)
    heroes: (Scalars['Int'][] | null)
    update_time: (Scalars['Int'] | null)
    shop_image: (Scalars['String'] | null)
    shop_image_webp: (Scalars['String'] | null)
    shop_image_small: (Scalars['String'] | null)
    shop_image_small_webp: (Scalars['String'] | null)
    item_slot_type: ItemSlotType
    item_tier: Scalars['Int']
    disabled: (Scalars['Boolean'] | null)
    description: (UpgradeDescription | null)
    activation: AbilityActivation
    imbue: (AbilityImbue | null)
    component_items: (Scalars['String'][] | null)
    is_active_item: Scalars['Boolean']
    shopable: Scalars['Boolean']
    cost: (Scalars['Int'] | null)
    /**
     * Extra shop filters (`snake_case` `EShopFilter*` names, e.g. `status_grounded`)
     * this item shows up under, beyond those derived from its stats.
     */
    shop_filters: (Scalars['String'][] | null)
    /**
     * Shop filters (`snake_case` `EShopFilter*` names) this item is hidden from
     * even though its stats would match them.
     */
    disabled_shop_filters: (Scalars['String'][] | null)
    shop_version: (Scalars['Int'] | null)
    disable_item_target: (Scalars['String'] | null)
    id: Scalars['UInt32']
    type: ItemType
    weapon_info: Scalars['JSON']
    properties: Scalars['JSON']
    tooltip_sections: Scalars['JSON']
    upgrades: Scalars['JSON']
    corrupted_info: Scalars['JSON']
    __typename: 'Upgrade'
}

export interface UpgradeDescription {
    desc: (Scalars['String'] | null)
    desc_2: (Scalars['String'] | null)
    active: (Scalars['String'] | null)
    passive: (Scalars['String'] | null)
    __typename: 'UpgradeDescription'
}

export interface UpgradePurchase {
    game_time_s: (Scalars['Int'] | null)
    sold_time_s: (Scalars['Int'] | null)
    net_worth_at_buy: (Scalars['Int'] | null)
    item_id: (Scalars['UInt32'] | null)
    __typename: 'UpgradePurchase'
}

export interface Weapon {
    class_name: Scalars['String']
    name: Scalars['String']
    start_trained: (Scalars['Boolean'] | null)
    image: (Scalars['String'] | null)
    image_webp: (Scalars['String'] | null)
    hero: (Scalars['Int'] | null)
    heroes: (Scalars['Int'][] | null)
    update_time: (Scalars['Int'] | null)
    crosshair_css_class: (Scalars['String'] | null)
    use_custom_crosshair_settings: (Scalars['Boolean'] | null)
    id: Scalars['UInt32']
    type: ItemType
    properties: Scalars['JSON']
    weapon_info: Scalars['JSON']
    custom_crosshair_settings: Scalars['JSON']
    __typename: 'Weapon'
}

export type Query = QueryRoot

export interface AbilityGenqlSelection{
    class_name?: boolean | number
    name?: boolean | number
    start_trained?: boolean | number
    image?: boolean | number
    image_webp?: boolean | number
    hero?: boolean | number
    heroes?: boolean | number
    update_time?: boolean | number
    grant_ammo_on_cast?: boolean | number
    behaviours?: boolean | number
    description?: AbilityDescriptionGenqlSelection
    ability_type?: boolean | number
    boss_damage_scale?: boolean | number
    dependant_abilities?: boolean | number
    videos?: AbilityVideosGenqlSelection
    id?: boolean | number
    type?: boolean | number
    properties?: boolean | number
    weapon_info?: boolean | number
    tooltip_details?: boolean | number
    upgrades?: boolean | number
    dependent_abilities?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface AbilityDescriptionGenqlSelection{
    desc?: boolean | number
    quip?: boolean | number
    t_1_desc?: boolean | number
    t_2_desc?: boolean | number
    t_3_desc?: boolean | number
    active?: boolean | number
    passive?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface AbilityVideosGenqlSelection{
    webm?: boolean | number
    mp_4?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface AssetItemGenqlSelection{
    on_Ability?:AbilityGenqlSelection,
    on_Weapon?:WeaponGenqlSelection,
    on_Upgrade?:UpgradeGenqlSelection,
    __typename?: boolean | number
}

export interface BoolFilter {eq?: (Scalars['Boolean'] | null),is_null?: (Scalars['Boolean'] | null)}

export interface BuildGenqlSelection{
    hero_build?: BuildHeroGenqlSelection
    num_favorites?: boolean | number
    num_ignores?: boolean | number
    num_reports?: boolean | number
    num_weekly_favorites?: boolean | number
    rollup_category?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface BuildHeroGenqlSelection{
    /** See more: <https://api.deadlock-api.com/v1/assets/heroes> */
    hero_id?: boolean | number
    hero_build_id?: boolean | number
    author_account_id?: boolean | number
    last_updated_timestamp?: boolean | number
    publish_timestamp?: boolean | number
    name?: boolean | number
    description?: boolean | number
    language?: boolean | number
    version?: boolean | number
    origin_build_id?: boolean | number
    tags?: boolean | number
    development_build?: boolean | number
    details?: BuildHeroDetailsGenqlSelection
    /** Hero asset metadata for this build's `hero_id` (latest version, English). */
    hero?: HeroGenqlSelection
    /**
     * Stored Steam profile of the build author (no live Steam fetch). `null`
     * for protected users and accounts without a stored profile.
     */
    author?: SteamProfileGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface BuildHeroDetailsGenqlSelection{
    mod_categories?: BuildHeroDetailsCategoryGenqlSelection
    ability_order?: BuildHeroDetailsAbilityOrderGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface BuildHeroDetailsAbilityOrderGenqlSelection{
    currency_changes?: BuildHeroDetailsAbilityOrderCurrencyChangeGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface BuildHeroDetailsAbilityOrderCurrencyChangeGenqlSelection{
    currency_type?: boolean | number
    delta?: boolean | number
    annotation?: boolean | number
    ability_id?: boolean | number
    /** Catalog asset for this currency change's `ability_id`. */
    asset?: AssetItemGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface BuildHeroDetailsCategoryGenqlSelection{
    name?: boolean | number
    width?: boolean | number
    height?: boolean | number
    description?: boolean | number
    mods?: BuildHeroDetailsCategoryAbilityGenqlSelection
    optional?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface BuildHeroDetailsCategoryAbilityGenqlSelection{
    annotation?: boolean | number
    required_flex_slots?: boolean | number
    sell_priority?: boolean | number
    ability_id?: boolean | number
    imbue_target_ability_id?: boolean | number
    /** Catalog asset for this build slot's `ability_id`. */
    asset?: AssetItemGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroGenqlSelection{
    id?: boolean | number
    class_name?: boolean | number
    name?: boolean | number
    description?: HeroDescriptionGenqlSelection
    /**
     * Read from `m_bPlayerSelectable` on older builds; since build 6711 it is
     * derived as `development_state == release`.
     */
    player_selectable?: boolean | number
    /**
     * Hero development state (`m_eHeroDevelopmentState`, build 6711+). `null`
     * on older builds and on heroes that don't declare one.
     */
    development_state?: boolean | number
    disabled?: boolean | number
    in_development?: boolean | number
    needs_testing?: boolean | number
    /** `m_bAssignedPlayersOnly` was removed in build 6711; always `false` since. */
    assigned_players_only?: boolean | number
    /** Always emitted (empty if the hero declares no `m_vecHeroTags`). */
    tags?: boolean | number
    gun_tag?: boolean | number
    hideout_rich_presence?: boolean | number
    hero_type?: boolean | number
    /** Hero gender (`m_strHeroGender`, build 6711+), e.g. `male` / `female`. */
    gender?: boolean | number
    /** Localized search name (`m_strHeroSearchName`, build 6711+). */
    search_name?: boolean | number
    /**
     * Valve's generated item pick / win rates per game phase
     * (`m_PopularItems`, build 6711+). `null` when the hero has no data.
     */
    popular_items?: HeroPopularItemsGenqlSelection
    /**
     * Read from `m_bPrereleaseOnly` on older builds; since build 6711 it is
     * derived as `development_state == pre_release`.
     */
    prerelease_only?: boolean | number
    limited_testing?: boolean | number
    complexity?: boolean | number
    skin?: boolean | number
    images?: HeroImagesGenqlSelection
    physics?: HeroPhysicsGenqlSelection
    shop_stat_display?: ShopStatDisplayGenqlSelection
    stats_display?: StatsDisplayGenqlSelection
    hero_stats_ui?: HeroStatsUIGenqlSelection
    item_draft_weights?: boolean | number
    models?: boolean | number
    items?: boolean | number
    starting_stats?: boolean | number
    item_slot_info?: boolean | number
    colors?: boolean | number
    cost_bonuses?: boolean | number
    level_info?: boolean | number
    scaling_stats?: boolean | number
    /** @deprecated Removed from the game in build 6711; always empty for newer builds. */
    purchase_bonuses?: boolean | number
    standard_level_up_upgrades?: boolean | number
    item_draft_bucketing?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}


/**
 * Filters for the `hero_builds` query. All set fields are AND-ed. Mirrors
 * the REST `/v1/builds` search parameters.
 */
export interface HeroBuildWhere {
/** See more: <https://api.deadlock-api.com/v1/assets/heroes> */
hero_id?: (Scalars['Int'] | null),build_id?: (Scalars['Int'] | null),version?: (Scalars['Int'] | null),
/** The author's `SteamID3`. */
author_id?: (Scalars['Int'] | null),language?: (BuildLanguage | null),tag?: (Scalars['Int'] | null),rollup_category?: (Scalars['Int'] | null),
/** Case-insensitive substring match on the build name. */
search_name?: (Scalars['String'] | null),
/** Case-insensitive substring match on the build description. */
search_description?: (Scalars['String'] | null),
/** Only return the latest version of each build. */
only_latest?: (Scalars['Boolean'] | null),
/** Filter on `last_updated` (Unix timestamp). */
min_unix_timestamp?: (Scalars['Int'] | null),
/** Filter on `last_updated` (Unix timestamp). */
max_unix_timestamp?: (Scalars['Int'] | null),
/** Filter on the published time (Unix timestamp). */
min_published_unix_timestamp?: (Scalars['Int'] | null),
/** Filter on the published time (Unix timestamp). */
max_published_unix_timestamp?: (Scalars['Int'] | null)}

export interface HeroDescriptionGenqlSelection{
    lore?: boolean | number
    role?: boolean | number
    playstyle?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroImagesGenqlSelection{
    icon_hero_card?: boolean | number
    icon_hero_card_webp?: boolean | number
    icon_image_small?: boolean | number
    icon_image_small_webp?: boolean | number
    minimap_image?: boolean | number
    minimap_image_webp?: boolean | number
    hero_card_critical?: boolean | number
    hero_card_critical_webp?: boolean | number
    hero_card_gloat?: boolean | number
    hero_card_gloat_webp?: boolean | number
    top_bar_vertical_image?: boolean | number
    top_bar_vertical_image_webp?: boolean | number
    weapon_image?: boolean | number
    weapon_image_webp?: boolean | number
    background_image?: boolean | number
    background_image_webp?: boolean | number
    name_image?: boolean | number
    /** Hero release vote sticker (`m_strVoteSticker`, build 6711+). */
    vote_sticker?: boolean | number
    vote_sticker_webp?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroPhysicsGenqlSelection{
    stealth_speed_meters_per_second?: boolean | number
    collision_height?: boolean | number
    collision_radius?: boolean | number
    step_height?: boolean | number
    footstep_sound_travel_distance_meters?: boolean | number
    step_sound_time?: boolean | number
    step_sound_time_sprinting?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroPopularItemGenqlSelection{
    class_name?: boolean | number
    /** Pick rate in percent (0-100). */
    pick_pct?: boolean | number
    /** Win rate in percent (0-100). */
    winrate_pct?: boolean | number
    /** Item id, derived from `class_name` like `/v2/items` ids. */
    item_id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroPopularItemsGenqlSelection{
    /** Unix timestamp (seconds) at which Valve generated the data. */
    timestamp?: boolean | number
    early_game?: HeroPopularItemGenqlSelection
    mid_game?: HeroPopularItemGenqlSelection
    late_game?: HeroPopularItemGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroStatsUIGenqlSelection{
    weapon_stat_display?: boolean | number
    display_stats?: HeroStatsUIDisplayGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface HeroStatsUIDisplayGenqlSelection{
    category?: boolean | number
    stat_type?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface I32Filter {eq?: (Scalars['Int'] | null),in?: (Scalars['Int'][] | null),gt?: (Scalars['Int'] | null),gte?: (Scalars['Int'] | null),lt?: (Scalars['Int'] | null),lte?: (Scalars['Int'] | null),is_null?: (Scalars['Boolean'] | null)}

export interface I64Filter {eq?: (Scalars['Int'] | null),in?: (Scalars['Int'][] | null),gt?: (Scalars['Int'] | null),gte?: (Scalars['Int'] | null),lt?: (Scalars['Int'] | null),lte?: (Scalars['Int'] | null),is_null?: (Scalars['Boolean'] | null)}

export interface ItemGenqlSelection{
    game_time_s?: boolean | number
    sold_time_s?: boolean | number
    flags?: boolean | number
    upgrade_info?: boolean | number
    /** The player's net worth in the last `stats` snapshot before the purchase. */
    net_worth_at_buy?: boolean | number
    item_id?: boolean | number
    upgrade_id?: boolean | number
    imbued_ability_id?: boolean | number
    /** Catalog asset for this purchased item, matched by `item_id` then `upgrade_id`. */
    asset?: AssetItemGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}


/**
 * Field weights are row units per match (see `cost.rs`): `players` are a match's ~12 adjacent
 * rows, read and JSON-encoded in one `groupArray`.
 */
export interface MatchGenqlSelection{
    match_id?: boolean | number
    start_time?: boolean | number
    duration_s?: boolean | number
    match_mode?: boolean | number
    game_mode?: boolean | number
    game_mode_version?: boolean | number
    bot_difficulty?: boolean | number
    winning_team?: boolean | number
    match_outcome?: boolean | number
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_0?: boolean | number
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_1?: boolean | number
    average_badge?: boolean | number
    is_high_skill_range_parties?: boolean | number
    low_pri_pool?: boolean | number
    new_player_pool?: boolean | number
    not_scored?: boolean | number
    ranked_type?: boolean | number
    rank_interval?: boolean | number
    /** Seed the Broker's random corrupted-item penalties were rolled from. */
    corrupted_penalty_seed?: boolean | number
    rewards_eligible?: boolean | number
    earned_holiday_award_2025?: boolean | number
    objectives_mask_team_0?: boolean | number
    objectives_mask_team_1?: boolean | number
    team_score?: boolean | number
    match_tracked_stats?: boolean | number
    team_0_tracked_stats?: boolean | number
    team_1_tracked_stats?: boolean | number
    objectives?: boolean | number
    mid_boss?: boolean | number
    street_brawl_rounds?: boolean | number
    banned_hero_ids?: boolean | number
    /**
     * Hero id of every player slot of the match, indexed by slot (index 0 is slot 0, which is
     * no player): resolves the slots of `players.damage_matrix`. 0 where no player has the slot.
     */
    slot_hero_ids?: boolean | number
    first_mid_boss_time_s?: boolean | number
    first_objective_destroyed_time_s?: boolean | number
    players?: MatchPlayerGenqlSelection
    /**
     * Stored salts of this match (no on-demand Steam fetch). `null` when none
     * are stored.
     */
    salts?: MatchSaltsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}


/**
 * One `player_match_history` row per (`account_id`, `match_id`) — the same
 * data as the REST `/v1/players/{account_id}/match-history` endpoint, minus
 * the on-demand Steam fetch (only what `ClickHouse` has stored).
 */
export interface MatchHistoryEntryGenqlSelection{
    account_id?: boolean | number
    match_id?: boolean | number
    /** See more: <https://api.deadlock-api.com/v1/assets/heroes> */
    hero_id?: boolean | number
    hero_level?: boolean | number
    start_time?: boolean | number
    game_mode?: boolean | number
    match_mode?: boolean | number
    player_team?: boolean | number
    player_kills?: boolean | number
    player_deaths?: boolean | number
    player_assists?: boolean | number
    denies?: boolean | number
    net_worth?: boolean | number
    last_hits?: boolean | number
    abandoned_time_s?: boolean | number
    match_duration_s?: boolean | number
    /** The winning team id. */
    match_result?: boolean | number
    objectives_mask_team_0?: boolean | number
    objectives_mask_team_1?: boolean | number
    brawl_score_team_0?: boolean | number
    brawl_score_team_1?: boolean | number
    brawl_avg_round_time_s?: boolean | number
    won?: boolean | number
    /** How the match was scored for the player. */
    player_match_outcome?: boolean | number
    /** The ranked badge shown for the player after the match (tier = first digits, subtier = last digit), capped at Eternus 6. See more: <https://api.deadlock-api.com/v1/assets/ranks> */
    ranked_display_badge?: boolean | number
    /** The ranked progress change the player got from this match. */
    ranked_delta?: boolean | number
    /** Non-zero if this match counted towards the player's ranked calibration. */
    ranked_calibration_match?: boolean | number
    /** Whether the player's demotion protection absorbed a loss in this match. */
    ranked_used_demotion_protection?: boolean | number
    /** Whether the match was played in the low priority pool. Null for entries stored before this was recorded. */
    low_pri_pool?: boolean | number
    /** Hero asset metadata for this entry's `hero_id` (latest version, English). */
    hero?: HeroGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}


/** Filter input for the `match_history` query. Operations across fields are AND-ed. */
export interface MatchHistoryWhere {account_id?: (U32Filter | null),match_id?: (U64Filter | null),hero_id?: (U32Filter | null),hero_level?: (U32Filter | null),start_time?: (I64Filter | null),game_mode?: (StringFilter | null),match_mode?: (StringFilter | null),player_team?: (StringFilter | null),player_kills?: (U32Filter | null),player_deaths?: (U32Filter | null),player_assists?: (U32Filter | null),denies?: (U32Filter | null),net_worth?: (U32Filter | null),last_hits?: (U32Filter | null),match_duration_s?: (U32Filter | null),match_result?: (U32Filter | null),won?: (BoolFilter | null),player_match_outcome?: (StringFilter | null),ranked_display_badge?: (U32Filter | null),ranked_delta?: (I32Filter | null),ranked_calibration_match?: (U32Filter | null),ranked_used_demotion_protection?: (BoolFilter | null),low_pri_pool?: (BoolFilter | null)}


/**
 * Field weights are row units (see `cost.rs`), measured per row with each row in its own
 * granule; `items` / `upgrades` / `stats` weigh per selected subfield.
 */
export interface MatchPlayerGenqlSelection{
    match_id?: boolean | number
    /**
     * 0 for a player who opted out of tracking. A match can have several: tell them apart by
     * `player_slot`.
     */
    account_id?: boolean | number
    player_slot?: boolean | number
    team?: boolean | number
    hero_id?: boolean | number
    party?: boolean | number
    assigned_lane?: boolean | number
    start_time?: boolean | number
    duration_s?: boolean | number
    match_mode?: boolean | number
    game_mode?: boolean | number
    winning_team?: boolean | number
    match_outcome?: boolean | number
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_0?: boolean | number
    /** @deprecated Valve stopped sending per-team averages on 2026-07-30; use average_badge */
    average_badge_team_1?: boolean | number
    average_badge?: boolean | number
    kills?: boolean | number
    deaths?: boolean | number
    assists?: boolean | number
    net_worth?: boolean | number
    last_hits?: boolean | number
    denies?: boolean | number
    ability_points?: boolean | number
    player_level?: boolean | number
    abandon_match_time_s?: boolean | number
    mvp_rank?: boolean | number
    won?: boolean | number
    hero_xp?: boolean | number
    hero_equips?: boolean | number
    /** When the row was ingested, as a unix timestamp. */
    created_at?: boolean | number
    max_level?: boolean | number
    max_player_damage?: boolean | number
    max_player_damage_taken?: boolean | number
    max_boss_damage?: boolean | number
    max_creep_damage?: boolean | number
    max_creep_kills?: boolean | number
    max_neutral_kills?: boolean | number
    max_neutral_damage?: boolean | number
    max_max_health?: boolean | number
    max_hero_bullets_hit?: boolean | number
    max_hero_bullets_hit_crit?: boolean | number
    max_shots_hit?: boolean | number
    max_shots_missed?: boolean | number
    max_self_healing?: boolean | number
    max_player_healing?: boolean | number
    max_gold_player?: boolean | number
    max_gold_player_orbs?: boolean | number
    max_gold_lane_creep?: boolean | number
    max_gold_lane_creep_orbs?: boolean | number
    max_gold_neutral_creep?: boolean | number
    max_gold_neutral_creep_orbs?: boolean | number
    max_gold_boss?: boolean | number
    max_gold_boss_orb?: boolean | number
    max_gold_treasure?: boolean | number
    max_gold_denied?: boolean | number
    max_gold_death_loss?: boolean | number
    max_gold_assists?: boolean | number
    max_gold_team_bonus?: boolean | number
    max_gold_breakable?: boolean | number
    max_gold_ability_assassinate?: boolean | number
    max_gold_item_trophy_collector?: boolean | number
    max_gold_item_cultist_sacrifice?: boolean | number
    max_gold_item_goose_egg?: boolean | number
    max_gold_item_scrooges_ledger?: boolean | number
    max_gold_item_charity_kettle?: boolean | number
    max_gold_item_six_geese_a_laying?: boolean | number
    max_gold_item_naughty_list?: boolean | number
    max_damage_mitigated?: boolean | number
    max_absorption_provided?: boolean | number
    max_heal_prevented?: boolean | number
    max_possible_creeps?: boolean | number
    max_weapon_power?: boolean | number
    max_tech_power?: boolean | number
    max_teammate_healing?: boolean | number
    max_teammate_barriering?: boolean | number
    /** The last `stats` snapshot of the match. */
    final_stats?: StatGenqlSelection
    rewards_eligible?: boolean | number
    earned_holiday_award_2025?: boolean | number
    player_match_outcome?: boolean | number
    player_rank_initial_display_rank?: boolean | number
    player_rank_initial_flat_progress?: boolean | number
    player_rank_final_flat_progress?: boolean | number
    player_rank_desired_progress_change?: boolean | number
    player_rank_initial_calibration_games?: boolean | number
    player_rank_initial_demotion_protection_games?: boolean | number
    player_rank_consumed_demotion_protection?: boolean | number
    player_rank_initial_win_streak?: boolean | number
    hero_build_id?: boolean | number
    /** Hero locked before the pre-game swap window; null when unknown. Differs from `hero_id` when the player swapped. */
    pregame_hero_id?: boolean | number
    items?: ItemGenqlSelection
    /**
     * The `items` entries that are purchased upgrade items (no abilities, no
     * starting items, no corrupted items: those keep the normal item's id and are
     * only in `items`, with bit 23 (`0x800000`) set in `upgrade_info`).
     */
    upgrades?: UpgradePurchaseGenqlSelection
    stats?: StatGenqlSelection
    death_details?: boolean | number
    /**
     * End-of-match totals of the player's damage matrix, one object per (`stat_type`, `source`,
     * `dealer_slot`, `target_slot`): `stat_type` is `damage`, `healing`, `heal_prevented`,
     * `regen`, `crowd_control` (milliseconds) or `mitigated_by_source`; `source` is the ability,
     * item or weapon class name, a category (`Bullet`, `Ability`, `Melee`, `Misc`,
     * `UnknownAbility`, not always the sum of the specific sources) or the crowd control /
     * mitigation kind. `damage` entries also carry `mitigated` and `lethal`. Slot 0 is every
     * non-hero unit; `slot_hero_ids` gives the hero of each slot. For `mitigated_by_source` the
     * dealer is the defender and the target the attacker.
     */
    damage_matrix?: boolean | number
    /**
     * Hero id of every player slot of the match, indexed by slot (index 0 is slot 0, which is
     * no player): resolves the slots of `players.damage_matrix`. 0 where no player has the slot.
     */
    slot_hero_ids?: boolean | number
    accolades?: boolean | number
    book_reward?: boolean | number
    power_up_buffs?: boolean | number
    ability_stats?: boolean | number
    player_tracked_stats?: boolean | number
    stats_type_stat?: boolean | number
    hero_xp_rewards?: boolean | number
    hero_release_votes?: boolean | number
    /** The `items.item_id` entries that are abilities. */
    abilities?: boolean | number
    /** Hero asset metadata for this player's `hero_id` (latest version, English). */
    hero?: HeroGenqlSelection
    /**
     * Stored Steam profile for this player's `account_id` (no live Steam
     * fetch). `null` for protected users and accounts without a stored
     * profile.
     */
    steam?: SteamProfileGenqlSelection
    /**
     * Latest stored version of the build this player used, matched on
     * (`hero_id`, `hero_build_id`). `null` when the build is not in the
     * database.
     */
    hero_build?: BuildGenqlSelection
    /**
     * Stored salts of this player's match (no on-demand Steam fetch). `null`
     * when none are stored.
     */
    salts?: MatchSaltsGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}


/**
 * Filter input for the `matches` and (transitively) `match_players` queries.
 * All listed columns are filterable. Operations across fields are AND-ed.
 */
export interface MatchPlayerWhere {match_id?: (U64Filter | null),account_id?: (U32Filter | null),hero_id?: (U32Filter | null),player_slot?: (U32Filter | null),team?: (StringFilter | null),start_time?: (I64Filter | null),duration_s?: (U32Filter | null),match_mode?: (StringFilter | null),game_mode?: (StringFilter | null),winning_team?: (StringFilter | null),match_outcome?: (StringFilter | null),average_badge?: (U32Filter | null),is_high_skill_range_parties?: (BoolFilter | null),low_pri_pool?: (BoolFilter | null),new_player_pool?: (BoolFilter | null),not_scored?: (BoolFilter | null),rewards_eligible?: (BoolFilter | null),kills?: (U32Filter | null),deaths?: (U32Filter | null),assists?: (U32Filter | null),net_worth?: (U32Filter | null),player_level?: (U32Filter | null),assigned_lane?: (U32Filter | null),last_hits?: (U32Filter | null),denies?: (U32Filter | null),mvp_rank?: (U32Filter | null),player_rank_initial_display_rank?: (U32Filter | null),player_rank_initial_flat_progress?: (U32Filter | null),player_rank_final_flat_progress?: (U32Filter | null),player_rank_desired_progress_change?: (I32Filter | null),player_rank_initial_calibration_games?: (U32Filter | null),player_rank_initial_demotion_protection_games?: (U32Filter | null),player_rank_consumed_demotion_protection?: (BoolFilter | null),player_rank_initial_win_streak?: (U32Filter | null)}

export interface MatchSaltsGenqlSelection{
    match_id?: boolean | number
    cluster_id?: boolean | number
    metadata_salt?: boolean | number
    replay_salt?: boolean | number
    /** When the salts were stored, as a unix timestamp. */
    created_at?: boolean | number
    metadata_url?: boolean | number
    /** `null` when no replay salt is stored for the match. */
    demo_url?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}


/** Filter input for the `match_salts` query. Operations across fields are AND-ed. */
export interface MatchSaltsWhere {match_id?: (U64Filter | null),cluster_id?: (U32Filter | null)}

export interface QueryRootGenqlSelection{
    /**
     * Match-grouped query — one node per `match_id` with players aggregated. Players who opted
     * out of tracking are in `players` with an `account_id` of 0; no filter matches them.
     */
    matches?: (MatchGenqlSelection & { __args?: {where?: (MatchPlayerWhere | null), order_by?: (OrderByMatch | null), order_direction?: (OrderDirection | null), limit?: Scalars['Int'], offset?: Scalars['Int']} })
    /**
     * Player-row query — one node per (`match_id`, `account_id`). Players who opted out of
     * tracking are left out.
     */
    match_players?: (MatchPlayerGenqlSelection & { __args?: {where?: (MatchPlayerWhere | null), order_by?: (OrderByMatchPlayer | null), order_direction?: (OrderDirection | null), limit?: Scalars['Int'], offset?: Scalars['Int']} })
    /**
     * Player match history — one node per (`account_id`, `match_id`), from the
     * stored `player_match_history` table (no on-demand Steam fetch). Filter on
     * `account_id`: without it the query merges the whole table and exceeds the
     * complexity limit.
     */
    match_history?: (MatchHistoryEntryGenqlSelection & { __args?: {where?: (MatchHistoryWhere | null), order_by?: (OrderByMatchHistory | null), order_direction?: (OrderDirection | null), limit?: Scalars['Int'], offset?: Scalars['Int']} })
    /**
     * Stored match salts — one node per `match_id`, the same data as the REST
     * `/v1/matches/{match_id}/salts` endpoint minus the on-demand Steam fetch.
     * Ordered by `match_id`. Salts that failed verification are dropped after
     * paging, so a page can hold slightly fewer than `limit` nodes.
     */
    match_salts?: (MatchSaltsGenqlSelection & { __args?: {where?: (MatchSaltsWhere | null), order_direction?: (OrderDirection | null), limit?: Scalars['Int'], offset?: Scalars['Int']} })
    /**
     * Hero builds from the stored `hero_builds` table — the same data as the
     * REST `/v1/builds` search. Every version of a build is returned unless
     * `where.only_latest` is set.
     */
    hero_builds?: (BuildGenqlSelection & { __args?: {where?: (HeroBuildWhere | null), order_by?: (OrderByHeroBuild | null), order_direction?: (OrderDirection | null), limit?: Scalars['Int'], offset?: Scalars['Int']} })
    /**
     * All heroes for the given client version (defaults to latest), localized
     * to `language` (defaults to English). Sourced from the versioned assets,
     * not `ClickHouse`.
     */
    heroes?: (HeroGenqlSelection & { __args?: {client_version?: (Scalars['Int'] | null), language?: (Language | null)} })
    /**
     * All items (abilities, weapons, upgrades) for the given client version
     * (defaults to latest), localized to `language` (defaults to English).
     */
    items?: (AssetItemGenqlSelection & { __args?: {client_version?: (Scalars['Int'] | null), language?: (Language | null)} })
    /**
     * All rank tiers for the given client version (defaults to latest),
     * localized to `language` (defaults to English).
     */
    ranks?: (RankGenqlSelection & { __args?: {client_version?: (Scalars['Int'] | null), language?: (Language | null)} })
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface RankGenqlSelection{
    tier?: boolean | number
    name?: boolean | number
    images?: RankImagesGenqlSelection
    color?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}


/**
 * Image URLs for a single rank tier. Field declaration order is load-bearing:
 * it sets the JSON key order, which is stable across versions of this API.
 */
export interface RankImagesGenqlSelection{
    large?: boolean | number
    large_webp?: boolean | number
    chalk?: boolean | number
    chalk_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank1`. */
    large_subrank_1?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank1_webp`. */
    large_subrank_1_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank2`. */
    large_subrank_2?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank2_webp`. */
    large_subrank_2_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank3`. */
    large_subrank_3?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank3_webp`. */
    large_subrank_3_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank4`. */
    large_subrank_4?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank4_webp`. */
    large_subrank_4_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank5`. */
    large_subrank_5?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank5_webp`. */
    large_subrank_5_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank6`. */
    large_subrank_6?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank6_webp`. */
    large_subrank_6_webp?: boolean | number
    /** @deprecated No longer produced by the game assets; use `large`/`chalk` instead. */
    small?: boolean | number
    /** @deprecated No longer produced by the game assets; use `large`/`chalk` instead. */
    small_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank1`. */
    small_subrank_1?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank1_webp`. */
    small_subrank_1_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank2`. */
    small_subrank_2?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank2_webp`. */
    small_subrank_2_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank3`. */
    small_subrank_3?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank3_webp`. */
    small_subrank_3_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank4`. */
    small_subrank_4?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank4_webp`. */
    small_subrank_4_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank5`. */
    small_subrank_5?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank5_webp`. */
    small_subrank_5_webp?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank6`. */
    small_subrank_6?: boolean | number
    /** @deprecated Size variants are gone; this is an alias of `subrank6_webp`. */
    small_subrank_6_webp?: boolean | number
    /** Tier badge with the division numeral drawn on it, composed on demand by this API. */
    subrank_1?: boolean | number
    subrank_1_webp?: boolean | number
    subrank_2?: boolean | number
    subrank_2_webp?: boolean | number
    subrank_3?: boolean | number
    subrank_3_webp?: boolean | number
    subrank_4?: boolean | number
    subrank_4_webp?: boolean | number
    subrank_5?: boolean | number
    subrank_5_webp?: boolean | number
    subrank_6?: boolean | number
    subrank_6_webp?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface ShopSpiritStatsDisplayGenqlSelection{
    display_stats?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface ShopStatDisplayGenqlSelection{
    spirit_stats_display?: ShopSpiritStatsDisplayGenqlSelection
    vitality_stats_display?: ShopVitalityStatsDisplayGenqlSelection
    weapon_stats_display?: ShopWeaponStatsDisplayGenqlSelection
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface ShopVitalityStatsDisplayGenqlSelection{
    display_stats?: boolean | number
    other_display_stats?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface ShopWeaponStatsDisplayGenqlSelection{
    display_stats?: boolean | number
    other_display_stats?: boolean | number
    weapon_attributes?: boolean | number
    weapon_image?: boolean | number
    weapon_image_webp?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface StatGenqlSelection{
    time_stamp_s?: boolean | number
    net_worth?: boolean | number
    gold_player?: boolean | number
    gold_player_orbs?: boolean | number
    gold_lane_creep_orbs?: boolean | number
    gold_neutral_creep_orbs?: boolean | number
    gold_boss?: boolean | number
    gold_boss_orb?: boolean | number
    gold_treasure?: boolean | number
    gold_denied?: boolean | number
    gold_death_loss?: boolean | number
    gold_lane_creep?: boolean | number
    gold_neutral_creep?: boolean | number
    kills?: boolean | number
    deaths?: boolean | number
    assists?: boolean | number
    creep_kills?: boolean | number
    neutral_kills?: boolean | number
    possible_creeps?: boolean | number
    creep_damage?: boolean | number
    player_damage?: boolean | number
    neutral_damage?: boolean | number
    boss_damage?: boolean | number
    denies?: boolean | number
    player_healing?: boolean | number
    ability_points?: boolean | number
    self_healing?: boolean | number
    player_damage_taken?: boolean | number
    max_health?: boolean | number
    weapon_power?: boolean | number
    tech_power?: boolean | number
    shots_hit?: boolean | number
    shots_missed?: boolean | number
    damage_absorbed?: boolean | number
    absorption_provided?: boolean | number
    hero_bullets_hit?: boolean | number
    hero_bullets_hit_crit?: boolean | number
    heal_prevented?: boolean | number
    heal_lost?: boolean | number
    damage_mitigated?: boolean | number
    level?: boolean | number
    player_barriering?: boolean | number
    teammate_healing?: boolean | number
    teammate_barriering?: boolean | number
    self_damage?: boolean | number
    bullet_kills?: boolean | number
    melee_kills?: boolean | number
    ability_kills?: boolean | number
    headshot_kills?: boolean | number
    /**
     * Rebuilt from the delta-encoded `custom_user_stats_keys`/`_values` columns, one cumulative
     * sum per time stamp: measured 1.7-5 ms per row, ~40x a plain subfield.
     */
    custom_user_stats?: boolean | number
    gold_source_players_kills?: boolean | number
    gold_source_players_damage?: boolean | number
    gold_source_players_gold?: boolean | number
    gold_source_players_gold_orbs?: boolean | number
    gold_source_lane_creeps_kills?: boolean | number
    gold_source_lane_creeps_damage?: boolean | number
    gold_source_lane_creeps_gold?: boolean | number
    gold_source_lane_creeps_gold_orbs?: boolean | number
    gold_source_neutrals_kills?: boolean | number
    gold_source_neutrals_damage?: boolean | number
    gold_source_neutrals_gold?: boolean | number
    gold_source_neutrals_gold_orbs?: boolean | number
    gold_source_bosses_kills?: boolean | number
    gold_source_bosses_damage?: boolean | number
    gold_source_bosses_gold?: boolean | number
    gold_source_bosses_gold_orbs?: boolean | number
    gold_source_treasure_kills?: boolean | number
    gold_source_treasure_damage?: boolean | number
    gold_source_treasure_gold?: boolean | number
    gold_source_treasure_gold_orbs?: boolean | number
    gold_source_assists_kills?: boolean | number
    gold_source_assists_damage?: boolean | number
    gold_source_assists_gold?: boolean | number
    gold_source_assists_gold_orbs?: boolean | number
    gold_source_denies_kills?: boolean | number
    gold_source_denies_damage?: boolean | number
    gold_source_denies_gold?: boolean | number
    gold_source_denies_gold_orbs?: boolean | number
    gold_source_team_bonus_kills?: boolean | number
    gold_source_team_bonus_damage?: boolean | number
    gold_source_team_bonus_gold?: boolean | number
    gold_source_team_bonus_gold_orbs?: boolean | number
    gold_source_ability_assassinate_kills?: boolean | number
    gold_source_ability_assassinate_damage?: boolean | number
    gold_source_ability_assassinate_gold?: boolean | number
    gold_source_ability_assassinate_gold_orbs?: boolean | number
    gold_source_item_trophy_collector_kills?: boolean | number
    gold_source_item_trophy_collector_damage?: boolean | number
    gold_source_item_trophy_collector_gold?: boolean | number
    gold_source_item_trophy_collector_gold_orbs?: boolean | number
    gold_source_item_cultist_sacrifice_kills?: boolean | number
    gold_source_item_cultist_sacrifice_damage?: boolean | number
    gold_source_item_cultist_sacrifice_gold?: boolean | number
    gold_source_item_cultist_sacrifice_gold_orbs?: boolean | number
    gold_source_breakable_kills?: boolean | number
    gold_source_breakable_damage?: boolean | number
    gold_source_breakable_gold?: boolean | number
    gold_source_breakable_gold_orbs?: boolean | number
    gold_source_item_goose_egg_kills?: boolean | number
    gold_source_item_goose_egg_damage?: boolean | number
    gold_source_item_goose_egg_gold?: boolean | number
    gold_source_item_goose_egg_gold_orbs?: boolean | number
    gold_source_item_scrooges_ledger_kills?: boolean | number
    gold_source_item_scrooges_ledger_damage?: boolean | number
    gold_source_item_scrooges_ledger_gold?: boolean | number
    gold_source_item_scrooges_ledger_gold_orbs?: boolean | number
    gold_source_item_charity_kettle_kills?: boolean | number
    gold_source_item_charity_kettle_damage?: boolean | number
    gold_source_item_charity_kettle_gold?: boolean | number
    gold_source_item_charity_kettle_gold_orbs?: boolean | number
    gold_source_item_six_geese_a_laying_kills?: boolean | number
    gold_source_item_six_geese_a_laying_damage?: boolean | number
    gold_source_item_six_geese_a_laying_gold?: boolean | number
    gold_source_item_six_geese_a_laying_gold_orbs?: boolean | number
    gold_source_item_naughty_list_kills?: boolean | number
    gold_source_item_naughty_list_damage?: boolean | number
    gold_source_item_naughty_list_gold?: boolean | number
    gold_source_item_naughty_list_gold_orbs?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface StatsDisplayGenqlSelection{
    health_header_stats?: boolean | number
    health_stats?: boolean | number
    magic_header_stats?: boolean | number
    magic_stats?: boolean | number
    weapon_header_stats?: boolean | number
    weapon_stats?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}


/**
 * Stored Steam profile of a player, from the `steam_profiles` table (no live
 * Steam Web API fetch). Same data as the REST `/v1/players/steam` endpoint.
 */
export interface SteamProfileGenqlSelection{
    account_id?: boolean | number
    personaname?: boolean | number
    profileurl?: boolean | number
    avatar?: boolean | number
    avatarmedium?: boolean | number
    avatarfull?: boolean | number
    realname?: boolean | number
    countrycode?: boolean | number
    last_updated?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface StringFilter {eq?: (Scalars['String'] | null),in?: (Scalars['String'][] | null),is_null?: (Scalars['Boolean'] | null)}

export interface U32Filter {eq?: (Scalars['Int'] | null),in?: (Scalars['Int'][] | null),gt?: (Scalars['Int'] | null),gte?: (Scalars['Int'] | null),lt?: (Scalars['Int'] | null),lte?: (Scalars['Int'] | null),is_null?: (Scalars['Boolean'] | null)}

export interface U64Filter {eq?: (Scalars['Int'] | null),in?: (Scalars['Int'][] | null),gt?: (Scalars['Int'] | null),gte?: (Scalars['Int'] | null),lt?: (Scalars['Int'] | null),lte?: (Scalars['Int'] | null),is_null?: (Scalars['Boolean'] | null)}

export interface UpgradeGenqlSelection{
    class_name?: boolean | number
    name?: boolean | number
    start_trained?: boolean | number
    image?: boolean | number
    image_webp?: boolean | number
    hero?: boolean | number
    heroes?: boolean | number
    update_time?: boolean | number
    shop_image?: boolean | number
    shop_image_webp?: boolean | number
    shop_image_small?: boolean | number
    shop_image_small_webp?: boolean | number
    item_slot_type?: boolean | number
    item_tier?: boolean | number
    disabled?: boolean | number
    description?: UpgradeDescriptionGenqlSelection
    activation?: boolean | number
    imbue?: boolean | number
    component_items?: boolean | number
    is_active_item?: boolean | number
    shopable?: boolean | number
    cost?: boolean | number
    /**
     * Extra shop filters (`snake_case` `EShopFilter*` names, e.g. `status_grounded`)
     * this item shows up under, beyond those derived from its stats.
     */
    shop_filters?: boolean | number
    /**
     * Shop filters (`snake_case` `EShopFilter*` names) this item is hidden from
     * even though its stats would match them.
     */
    disabled_shop_filters?: boolean | number
    shop_version?: boolean | number
    disable_item_target?: boolean | number
    id?: boolean | number
    type?: boolean | number
    weapon_info?: boolean | number
    properties?: boolean | number
    tooltip_sections?: boolean | number
    upgrades?: boolean | number
    corrupted_info?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface UpgradeDescriptionGenqlSelection{
    desc?: boolean | number
    desc_2?: boolean | number
    active?: boolean | number
    passive?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface UpgradePurchaseGenqlSelection{
    game_time_s?: boolean | number
    sold_time_s?: boolean | number
    net_worth_at_buy?: boolean | number
    item_id?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export interface WeaponGenqlSelection{
    class_name?: boolean | number
    name?: boolean | number
    start_trained?: boolean | number
    image?: boolean | number
    image_webp?: boolean | number
    hero?: boolean | number
    heroes?: boolean | number
    update_time?: boolean | number
    crosshair_css_class?: boolean | number
    use_custom_crosshair_settings?: boolean | number
    id?: boolean | number
    type?: boolean | number
    properties?: boolean | number
    weapon_info?: boolean | number
    custom_crosshair_settings?: boolean | number
    __typename?: boolean | number
    __scalar?: boolean | number
}

export type QueryGenqlSelection = QueryRootGenqlSelection


    const Ability_possibleTypes: string[] = ['Ability']
    export const isAbility = (obj?: { __typename?: any } | null): obj is Ability => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isAbility"')
      return Ability_possibleTypes.includes(obj.__typename)
    }
    


    const AbilityDescription_possibleTypes: string[] = ['AbilityDescription']
    export const isAbilityDescription = (obj?: { __typename?: any } | null): obj is AbilityDescription => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isAbilityDescription"')
      return AbilityDescription_possibleTypes.includes(obj.__typename)
    }
    


    const AbilityVideos_possibleTypes: string[] = ['AbilityVideos']
    export const isAbilityVideos = (obj?: { __typename?: any } | null): obj is AbilityVideos => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isAbilityVideos"')
      return AbilityVideos_possibleTypes.includes(obj.__typename)
    }
    


    const AssetItem_possibleTypes: string[] = ['Ability','Weapon','Upgrade']
    export const isAssetItem = (obj?: { __typename?: any } | null): obj is AssetItem => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isAssetItem"')
      return AssetItem_possibleTypes.includes(obj.__typename)
    }
    


    const Build_possibleTypes: string[] = ['Build']
    export const isBuild = (obj?: { __typename?: any } | null): obj is Build => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuild"')
      return Build_possibleTypes.includes(obj.__typename)
    }
    


    const BuildHero_possibleTypes: string[] = ['BuildHero']
    export const isBuildHero = (obj?: { __typename?: any } | null): obj is BuildHero => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuildHero"')
      return BuildHero_possibleTypes.includes(obj.__typename)
    }
    


    const BuildHeroDetails_possibleTypes: string[] = ['BuildHeroDetails']
    export const isBuildHeroDetails = (obj?: { __typename?: any } | null): obj is BuildHeroDetails => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuildHeroDetails"')
      return BuildHeroDetails_possibleTypes.includes(obj.__typename)
    }
    


    const BuildHeroDetailsAbilityOrder_possibleTypes: string[] = ['BuildHeroDetailsAbilityOrder']
    export const isBuildHeroDetailsAbilityOrder = (obj?: { __typename?: any } | null): obj is BuildHeroDetailsAbilityOrder => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuildHeroDetailsAbilityOrder"')
      return BuildHeroDetailsAbilityOrder_possibleTypes.includes(obj.__typename)
    }
    


    const BuildHeroDetailsAbilityOrderCurrencyChange_possibleTypes: string[] = ['BuildHeroDetailsAbilityOrderCurrencyChange']
    export const isBuildHeroDetailsAbilityOrderCurrencyChange = (obj?: { __typename?: any } | null): obj is BuildHeroDetailsAbilityOrderCurrencyChange => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuildHeroDetailsAbilityOrderCurrencyChange"')
      return BuildHeroDetailsAbilityOrderCurrencyChange_possibleTypes.includes(obj.__typename)
    }
    


    const BuildHeroDetailsCategory_possibleTypes: string[] = ['BuildHeroDetailsCategory']
    export const isBuildHeroDetailsCategory = (obj?: { __typename?: any } | null): obj is BuildHeroDetailsCategory => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuildHeroDetailsCategory"')
      return BuildHeroDetailsCategory_possibleTypes.includes(obj.__typename)
    }
    


    const BuildHeroDetailsCategoryAbility_possibleTypes: string[] = ['BuildHeroDetailsCategoryAbility']
    export const isBuildHeroDetailsCategoryAbility = (obj?: { __typename?: any } | null): obj is BuildHeroDetailsCategoryAbility => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isBuildHeroDetailsCategoryAbility"')
      return BuildHeroDetailsCategoryAbility_possibleTypes.includes(obj.__typename)
    }
    


    const Hero_possibleTypes: string[] = ['Hero']
    export const isHero = (obj?: { __typename?: any } | null): obj is Hero => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHero"')
      return Hero_possibleTypes.includes(obj.__typename)
    }
    


    const HeroDescription_possibleTypes: string[] = ['HeroDescription']
    export const isHeroDescription = (obj?: { __typename?: any } | null): obj is HeroDescription => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroDescription"')
      return HeroDescription_possibleTypes.includes(obj.__typename)
    }
    


    const HeroImages_possibleTypes: string[] = ['HeroImages']
    export const isHeroImages = (obj?: { __typename?: any } | null): obj is HeroImages => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroImages"')
      return HeroImages_possibleTypes.includes(obj.__typename)
    }
    


    const HeroPhysics_possibleTypes: string[] = ['HeroPhysics']
    export const isHeroPhysics = (obj?: { __typename?: any } | null): obj is HeroPhysics => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroPhysics"')
      return HeroPhysics_possibleTypes.includes(obj.__typename)
    }
    


    const HeroPopularItem_possibleTypes: string[] = ['HeroPopularItem']
    export const isHeroPopularItem = (obj?: { __typename?: any } | null): obj is HeroPopularItem => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroPopularItem"')
      return HeroPopularItem_possibleTypes.includes(obj.__typename)
    }
    


    const HeroPopularItems_possibleTypes: string[] = ['HeroPopularItems']
    export const isHeroPopularItems = (obj?: { __typename?: any } | null): obj is HeroPopularItems => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroPopularItems"')
      return HeroPopularItems_possibleTypes.includes(obj.__typename)
    }
    


    const HeroStatsUI_possibleTypes: string[] = ['HeroStatsUI']
    export const isHeroStatsUI = (obj?: { __typename?: any } | null): obj is HeroStatsUI => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroStatsUI"')
      return HeroStatsUI_possibleTypes.includes(obj.__typename)
    }
    


    const HeroStatsUIDisplay_possibleTypes: string[] = ['HeroStatsUIDisplay']
    export const isHeroStatsUIDisplay = (obj?: { __typename?: any } | null): obj is HeroStatsUIDisplay => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isHeroStatsUIDisplay"')
      return HeroStatsUIDisplay_possibleTypes.includes(obj.__typename)
    }
    


    const Item_possibleTypes: string[] = ['Item']
    export const isItem = (obj?: { __typename?: any } | null): obj is Item => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isItem"')
      return Item_possibleTypes.includes(obj.__typename)
    }
    


    const Match_possibleTypes: string[] = ['Match']
    export const isMatch = (obj?: { __typename?: any } | null): obj is Match => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isMatch"')
      return Match_possibleTypes.includes(obj.__typename)
    }
    


    const MatchHistoryEntry_possibleTypes: string[] = ['MatchHistoryEntry']
    export const isMatchHistoryEntry = (obj?: { __typename?: any } | null): obj is MatchHistoryEntry => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isMatchHistoryEntry"')
      return MatchHistoryEntry_possibleTypes.includes(obj.__typename)
    }
    


    const MatchPlayer_possibleTypes: string[] = ['MatchPlayer']
    export const isMatchPlayer = (obj?: { __typename?: any } | null): obj is MatchPlayer => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isMatchPlayer"')
      return MatchPlayer_possibleTypes.includes(obj.__typename)
    }
    


    const MatchSalts_possibleTypes: string[] = ['MatchSalts']
    export const isMatchSalts = (obj?: { __typename?: any } | null): obj is MatchSalts => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isMatchSalts"')
      return MatchSalts_possibleTypes.includes(obj.__typename)
    }
    


    const QueryRoot_possibleTypes: string[] = ['QueryRoot']
    export const isQueryRoot = (obj?: { __typename?: any } | null): obj is QueryRoot => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isQueryRoot"')
      return QueryRoot_possibleTypes.includes(obj.__typename)
    }
    


    const Rank_possibleTypes: string[] = ['Rank']
    export const isRank = (obj?: { __typename?: any } | null): obj is Rank => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isRank"')
      return Rank_possibleTypes.includes(obj.__typename)
    }
    


    const RankImages_possibleTypes: string[] = ['RankImages']
    export const isRankImages = (obj?: { __typename?: any } | null): obj is RankImages => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isRankImages"')
      return RankImages_possibleTypes.includes(obj.__typename)
    }
    


    const ShopSpiritStatsDisplay_possibleTypes: string[] = ['ShopSpiritStatsDisplay']
    export const isShopSpiritStatsDisplay = (obj?: { __typename?: any } | null): obj is ShopSpiritStatsDisplay => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isShopSpiritStatsDisplay"')
      return ShopSpiritStatsDisplay_possibleTypes.includes(obj.__typename)
    }
    


    const ShopStatDisplay_possibleTypes: string[] = ['ShopStatDisplay']
    export const isShopStatDisplay = (obj?: { __typename?: any } | null): obj is ShopStatDisplay => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isShopStatDisplay"')
      return ShopStatDisplay_possibleTypes.includes(obj.__typename)
    }
    


    const ShopVitalityStatsDisplay_possibleTypes: string[] = ['ShopVitalityStatsDisplay']
    export const isShopVitalityStatsDisplay = (obj?: { __typename?: any } | null): obj is ShopVitalityStatsDisplay => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isShopVitalityStatsDisplay"')
      return ShopVitalityStatsDisplay_possibleTypes.includes(obj.__typename)
    }
    


    const ShopWeaponStatsDisplay_possibleTypes: string[] = ['ShopWeaponStatsDisplay']
    export const isShopWeaponStatsDisplay = (obj?: { __typename?: any } | null): obj is ShopWeaponStatsDisplay => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isShopWeaponStatsDisplay"')
      return ShopWeaponStatsDisplay_possibleTypes.includes(obj.__typename)
    }
    


    const Stat_possibleTypes: string[] = ['Stat']
    export const isStat = (obj?: { __typename?: any } | null): obj is Stat => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isStat"')
      return Stat_possibleTypes.includes(obj.__typename)
    }
    


    const StatsDisplay_possibleTypes: string[] = ['StatsDisplay']
    export const isStatsDisplay = (obj?: { __typename?: any } | null): obj is StatsDisplay => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isStatsDisplay"')
      return StatsDisplay_possibleTypes.includes(obj.__typename)
    }
    


    const SteamProfile_possibleTypes: string[] = ['SteamProfile']
    export const isSteamProfile = (obj?: { __typename?: any } | null): obj is SteamProfile => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isSteamProfile"')
      return SteamProfile_possibleTypes.includes(obj.__typename)
    }
    


    const Upgrade_possibleTypes: string[] = ['Upgrade']
    export const isUpgrade = (obj?: { __typename?: any } | null): obj is Upgrade => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isUpgrade"')
      return Upgrade_possibleTypes.includes(obj.__typename)
    }
    


    const UpgradeDescription_possibleTypes: string[] = ['UpgradeDescription']
    export const isUpgradeDescription = (obj?: { __typename?: any } | null): obj is UpgradeDescription => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isUpgradeDescription"')
      return UpgradeDescription_possibleTypes.includes(obj.__typename)
    }
    


    const UpgradePurchase_possibleTypes: string[] = ['UpgradePurchase']
    export const isUpgradePurchase = (obj?: { __typename?: any } | null): obj is UpgradePurchase => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isUpgradePurchase"')
      return UpgradePurchase_possibleTypes.includes(obj.__typename)
    }
    


    const Weapon_possibleTypes: string[] = ['Weapon']
    export const isWeapon = (obj?: { __typename?: any } | null): obj is Weapon => {
      if (!obj?.__typename) throw new Error('__typename is missing in "isWeapon"')
      return Weapon_possibleTypes.includes(obj.__typename)
    }
    

export const enumAbilityActivation = {
   HOLD_TOGGLE: 'HOLD_TOGGLE' as const,
   INSTANT_CAST: 'INSTANT_CAST' as const,
   ON_BUTTON_IS_DOWN: 'ON_BUTTON_IS_DOWN' as const,
   PASSIVE: 'PASSIVE' as const,
   PRESS: 'PRESS' as const,
   PRESS_TOGGLE: 'PRESS_TOGGLE' as const,
   INSTANT_CAST_TOGGLE: 'INSTANT_CAST_TOGGLE' as const
}

export const enumAbilityImbue = {
   ACTIVE: 'ACTIVE' as const,
   ACTIVE_NON_ULT: 'ACTIVE_NON_ULT' as const,
   MODIFIER_VALUE: 'MODIFIER_VALUE' as const
}

export const enumAbilityType = {
   INNATE: 'INNATE' as const,
   ITEM: 'ITEM' as const,
   SIGNATURE: 'SIGNATURE' as const,
   ULTIMATE: 'ULTIMATE' as const,
   WEAPON: 'WEAPON' as const,
   MELEE: 'MELEE' as const,
   COSMETIC: 'COSMETIC' as const,
   HELD: 'HELD' as const
}

export const enumBuildLanguage = {
   ENGLISH: 'ENGLISH' as const,
   GERMAN: 'GERMAN' as const,
   FRENCH: 'FRENCH' as const,
   ITALIAN: 'ITALIAN' as const,
   KOREAN: 'KOREAN' as const,
   SPANISH_SPAIN: 'SPANISH_SPAIN' as const,
   CHINESE_SIMPLIFIED: 'CHINESE_SIMPLIFIED' as const,
   RUSSIAN: 'RUSSIAN' as const,
   THAI: 'THAI' as const,
   JAPANESE: 'JAPANESE' as const,
   PORTUGUESE_PORTUGAL: 'PORTUGUESE_PORTUGAL' as const,
   POLISH: 'POLISH' as const,
   CZECH: 'CZECH' as const,
   TURKISH: 'TURKISH' as const,
   PORTUGUESE_BRAZIL: 'PORTUGUESE_BRAZIL' as const,
   UKRAINIAN: 'UKRAINIAN' as const,
   SPANISH_LATIN_AMERICA: 'SPANISH_LATIN_AMERICA' as const,
   VIETNAMESE: 'VIETNAMESE' as const
}

export const enumHeroDevelopmentState = {
   RELEASE: 'RELEASE' as const,
   PRE_RELEASE: 'PRE_RELEASE' as const,
   DEBUG_ONLY: 'DEBUG_ONLY' as const
}

export const enumHeroType = {
   ASSASSIN: 'ASSASSIN' as const,
   BRAWLER: 'BRAWLER' as const,
   MARKSMAN: 'MARKSMAN' as const,
   MYSTIC: 'MYSTIC' as const,
   HEALER: 'HEALER' as const
}

export const enumItemSlotType = {
   WEAPON: 'WEAPON' as const,
   SPIRIT: 'SPIRIT' as const,
   VITALITY: 'VITALITY' as const
}

export const enumItemType = {
   ABILITY: 'ABILITY' as const,
   WEAPON: 'WEAPON' as const,
   UPGRADE: 'UPGRADE' as const
}

export const enumLanguage = {
   BRAZILIAN: 'BRAZILIAN' as const,
   BULGARIAN: 'BULGARIAN' as const,
   CZECH: 'CZECH' as const,
   DANISH: 'DANISH' as const,
   DUTCH: 'DUTCH' as const,
   ENGLISH: 'ENGLISH' as const,
   FINNISH: 'FINNISH' as const,
   FRENCH: 'FRENCH' as const,
   GERMAN: 'GERMAN' as const,
   GREEK: 'GREEK' as const,
   HUNGARIAN: 'HUNGARIAN' as const,
   INDONESIAN: 'INDONESIAN' as const,
   ITALIAN: 'ITALIAN' as const,
   JAPANESE: 'JAPANESE' as const,
   KOREANA: 'KOREANA' as const,
   LATAM: 'LATAM' as const,
   NORWEGIAN: 'NORWEGIAN' as const,
   POLISH: 'POLISH' as const,
   PORTUGUESE: 'PORTUGUESE' as const,
   ROMANIAN: 'ROMANIAN' as const,
   RUSSIAN: 'RUSSIAN' as const,
   SCHINESE: 'SCHINESE' as const,
   SPANISH: 'SPANISH' as const,
   SWEDISH: 'SWEDISH' as const,
   TCHINESE: 'TCHINESE' as const,
   THAI: 'THAI' as const,
   TURKISH: 'TURKISH' as const,
   UKRAINIAN: 'UKRAINIAN' as const,
   VIETNAMESE: 'VIETNAMESE' as const
}

export const enumOrderByHeroBuild = {
   WEEKLY_FAVORITES: 'WEEKLY_FAVORITES' as const,
   FAVORITES: 'FAVORITES' as const,
   IGNORES: 'IGNORES' as const,
   REPORTS: 'REPORTS' as const,
   UPDATED_AT: 'UPDATED_AT' as const,
   PUBLISHED_AT: 'PUBLISHED_AT' as const,
   VERSION: 'VERSION' as const
}

export const enumOrderByMatch = {
   MATCH_ID: 'MATCH_ID' as const,
   START_TIME: 'START_TIME' as const,
   AVERAGE_BADGE: 'AVERAGE_BADGE' as const
}

export const enumOrderByMatchHistory = {
   MATCH_ID: 'MATCH_ID' as const,
   ACCOUNT_ID: 'ACCOUNT_ID' as const,
   START_TIME: 'START_TIME' as const
}

export const enumOrderByMatchPlayer = {
   MATCH_ID: 'MATCH_ID' as const,
   ACCOUNT_ID: 'ACCOUNT_ID' as const,
   START_TIME: 'START_TIME' as const,
   LAST_HITS: 'LAST_HITS' as const,
   DENIES: 'DENIES' as const,
   MVP_RANK: 'MVP_RANK' as const,
   PLAYER_RANK_INITIAL_DISPLAY_RANK: 'PLAYER_RANK_INITIAL_DISPLAY_RANK' as const,
   PLAYER_RANK_INITIAL_FLAT_PROGRESS: 'PLAYER_RANK_INITIAL_FLAT_PROGRESS' as const,
   PLAYER_RANK_FINAL_FLAT_PROGRESS: 'PLAYER_RANK_FINAL_FLAT_PROGRESS' as const,
   PLAYER_RANK_DESIRED_PROGRESS_CHANGE: 'PLAYER_RANK_DESIRED_PROGRESS_CHANGE' as const,
   PLAYER_RANK_INITIAL_CALIBRATION_GAMES: 'PLAYER_RANK_INITIAL_CALIBRATION_GAMES' as const,
   PLAYER_RANK_INITIAL_DEMOTION_PROTECTION_GAMES: 'PLAYER_RANK_INITIAL_DEMOTION_PROTECTION_GAMES' as const,
   PLAYER_RANK_CONSUMED_DEMOTION_PROTECTION: 'PLAYER_RANK_CONSUMED_DEMOTION_PROTECTION' as const,
   PLAYER_RANK_INITIAL_WIN_STREAK: 'PLAYER_RANK_INITIAL_WIN_STREAK' as const
}

export const enumOrderDirection = {
   DESC: 'DESC' as const,
   ASC: 'ASC' as const
}
