export interface SleeperUser {
  user_id: string;
  username: string;
  display_name: string;
  avatar: string;
}

export interface SleeperLeague {
  league_id: string;
  previous_league_id: string;
  name: string;
  season: string;
  season_type: string;
  sport: string;
  status: "pre_draft" | "drafting" | "in_season" | "complete";
  avatar: string;
  total_rosters: number;
  draft_id: string;
  settings: {
    waiver_budget: number;
  };
  scoring_settings: {
    sack: number;
    fgm_40_49: number;
    bonus_rec_te: number;
    pass_int: number;
    pts_allow_0: number;
    pass_2pt: number;
    rec_0_4: number;
    st_td: number;
    rec_30_39: number;
    rec_td: number;
    rec_20_29: number;
    fgm_30_39: number;
    xpmiss: number;
    rush_td: number;
    rec_2pt: number;
    st_fum_rec: number;
    fgmiss: number;
    ff: number;
    rec: number;
    pts_allow_14_20: number;
    fgm_0_19: number;
    int: number;
    def_st_fum_rec: number;
    fum_lost: number;
    pts_allow_1_6: number;
    rec_5_9: number;
    fgm_20_29: number;
    pts_allow_21_27: number;
    xpm: number;
    rec_40p: number;
    rush_2pt: number;
    fum_rec: number;
    rec_10_19: number;
    def_st_td: number;
    fgm_50p: number;
    def_td: number;
    safe: number;
    pass_yd: number;
    blk_kick: number;
    pass_td: number;
    rush_yd: number;
    fum: number;
    pts_allow_28_34: number;
    pts_allow_35p: number;
    fum_rec_td: number;
    rec_yd: number;
    def_st_ff: number;
    pts_allow_7_13: number;
    st_ff: number;
  };
}

export interface SleeperLeagueRoster {
  league_id: string;
  owner_id: string;
  roster_id: string;
  players: string[];
  starters: string[];
  reserve: string[];
  taxi: string[];
  settings: {
    fpts: number;
    losses: number;
    ties: number;
    total_moves: number;
    waiver_budget_used: number;
    waiver_position: number;
    wins: number;
  };
}

export interface SleeperLeagueUser {
  league_id: string;
  user_id: string;
  avatar: string;
  display_name: string;
  metadata: {
    avatar?: string;
    team_name?: string;
  };
}

export interface NFLPlayer {
  // Identity
  player_id: string;
  first_name: string;
  last_name: string;
  full_name: string;
  search_first_name: string;
  search_last_name: string;
  search_full_name: string;
  hashtag: string;
  // Position & Sport
  sport: string;
  position: string;
  fantasy_positions: string[];
  // Physical
  height: string;
  weight: string;
  age: number;
  birth_date: string;
  // Career
  years_exp: number;
  number: number;
  status: string;
  active: boolean;
  college: string;
  // System
  player_shard: string;
  search_rank: number;
  competitions: unknown[];
  // External IDs
  fantasy_data_id: number;
  espn_id: number;
  yahoo_id: number;
  sportradar_id: string;
  // Team (nullable)
  team: string | null;
  team_abbr: string | null;
  team_changed_at: string | null;
  // Depth Chart (nullable)
  depth_chart_order: number | null;
  depth_chart_position: string | null;
  // Injury (nullable)
  injury_notes: string | null;
  injury_body_part: string | null;
  injury_status: string | null;
  injury_start_date: string | null;
  // Practice (nullable)
  practice_description: string | null;
  practice_participation: string | null;
  // Birth Info (nullable)
  birth_city: string | null;
  birth_state: string | null;
  birth_country: string | null;
  // Additional IDs (nullable)
  stats_id: number | null;
  rotowire_id: number | null;
  rotoworld_id: number | null;
  gsis_id: string | null;
  opta_id: string | null;
  oddsjam_id: string | null;
  swish_id: string | null;
  kalshi_id: string | null;
  pandascore_id: string | null;
  // Other (nullable)
  high_school: string | null;
  news_updated: string | null;
  metadata: unknown | null;
}

export interface NFLPLayerFile {
  updated_at: string;
  players: {
    [id: string]: NFLPLayer;
  };
}
