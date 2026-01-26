import {
  NFLPLayerFile,
  SleeperLeague,
  SleeperLeagueRoster,
  SleeperLeagueUser,
  SleeperUser,
} from "@/types/sleeper";
import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import axios from "redaxios";
import z from "zod";
import * as fs from "node:fs";

const NFL_PLAYERS_FILE = "src/data/nfl-players.json";
const SLEEPER_API_URL = "https://api.sleeper.app/v1";

export const getSleeperAvatarUrl = (avatarId: string, thumbnail = false) => {
  return `https://sleepercdn.com/avatars${thumbnail ? "/thumbs" : ""}/${avatarId}`;
};

// input can be username or user_id
export const fetchUser = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    console.info(`Fetching sleeper user with username or id ${data}...`);
    const user = await axios
      .get<SleeperUser>(`${SLEEPER_API_URL}/user/${data}`)
      .then((r) => r.data)
      .catch((err) => {
        console.error(err);
        if (err.status === 404) {
          throw notFound();
        }
        throw err;
      });

    return user;
  });

export const sleeperUserQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["sleeperUser", id],
    queryFn: () => fetchUser({ data: id }),
  });

const fetchUserLeaguesSchema = z.object({
  userId: z.string(),
  year: z.number(),
});

export const fetchLeagues = createServerFn({ method: "GET" })
  .inputValidator(fetchUserLeaguesSchema)
  .handler(async ({ data }) => {
    console.info(`Fetching ${data.year} leagues for user ${data.userId}`);
    const leagues = await axios
      .get<SleeperLeague[]>(
        `${SLEEPER_API_URL}/user/${data.userId}/leagues/nfl/${data.year}`,
      )
      .then((r) => r.data)
      .catch((err) => {
        console.error(err);
        if (err.status === 404) {
          throw notFound();
        }
        throw err;
      });

    return leagues;
  });

export const leaguesQueryOptions = (userId: string, year: number) =>
  queryOptions({
    queryKey: ["sleeperUser", userId, "leagues", year],
    queryFn: () => fetchLeagues({ data: { userId, year } }),
  });

export const fetchLeague = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    console.info(`Fetching league with id ${data}`);
    const league = await axios
      .get<SleeperLeague>(`${SLEEPER_API_URL}/league/${data}`)
      .then((r) => r.data)
      .catch((err) => {
        console.error(err);
        if (err.status === 404) {
          throw notFound();
        }
        throw err;
      });

    return league;
  });

export const leagueQueryOptions = (id: string) =>
  queryOptions({
    queryKey: ["league", id],
    queryFn: () => fetchLeague({ data: id }),
  });

export const fetchLeagueRosters = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    console.info(`Fetching league rosters with id ${data}`);
    const rosters = await axios
      .get<SleeperLeagueRoster[]>(`${SLEEPER_API_URL}/league/${data}/rosters`)
      .then((r) => r.data)
      .catch((err) => {
        console.error(err);
        if (err.status === 404) {
          throw notFound();
        }
        throw err;
      });

    return rosters;
  });

export const fetchLeagueUsers = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    console.info(`Fetching league rosters with id ${data}`);
    const users = await axios
      .get<SleeperLeagueUser[]>(`${SLEEPER_API_URL}/league/${data}/users`)
      .then((r) => r.data)
      .catch((err) => {
        console.error(err);
        if (err.status === 404) {
          throw notFound();
        }
        throw err;
      });

    return users;
  });

export const getAllPlayers = createServerFn({ method: "GET" }).handler(
  async () => {
    const data = await fs.promises.readFile(NFL_PLAYERS_FILE, "utf-8");
    const parsedData = JSON.parse(data) as NFLPLayerFile;
    return parsedData.players;
  },
);

export const getPlayerById = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    const allPlayers = await getAllPlayers();
    return allPlayers[data];
  });
