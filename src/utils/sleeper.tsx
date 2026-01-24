import { queryOptions } from "@tanstack/react-query";
import { notFound } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import axios from "redaxios";

interface SleeperUser {
  user_id: string;
  username: string;
  display_name: string;
  avatar: string;
}

// input can be username or user_id
export const fetchSleeperUser = createServerFn({ method: "GET" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    console.info(`Fetching sleeper user with username or id ${data}...`);
    const user = await axios
      .get<SleeperUser>(`https://api.sleeper.app/v1/user/${data}`)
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
