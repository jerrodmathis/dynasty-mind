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
}

// {
//   "settings": { settings object },
//   "scoring_settings": { scoring_settings object },
//   "roster_positions": [ roster positions array ],
// },
