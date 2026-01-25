import { SleeperLeague, SleeperUser } from "@/types/sleeper";
import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import axios from "redaxios";
import z from "zod";

const SLEEPER_API_URL = "https://api.sleeper.app/v1";

export const getSleeperAvatarUrl = (avatarId: string, thumbnail = false) => {
  return `https://sleepercdn.com/avatars${thumbnail ? "/thumbs" : ""}/${avatarId}`;
};

// input can be username or user_id
export const fetchSleeperUser = createServerFn({ method: "GET" })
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
    queryFn: () => fetchSleeperUser({ data: id }),
  });

const fetchUserLeaguesSchema = z.object({
  userId: z.string(),
  year: z.number(),
});

export const fetchUserLeagues = createServerFn({ method: "GET" })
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

export const sleeperUserLeaguesQueryOptions = (userId: string, year: number) =>
  queryOptions({
    queryKey: ["sleeperUser", userId, "leagues", year],
    queryFn: () => fetchUserLeagues({ data: { userId, year } }),
  });
