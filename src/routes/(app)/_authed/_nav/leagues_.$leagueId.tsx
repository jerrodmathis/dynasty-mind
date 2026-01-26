import { SleeperAvatar } from "@/components/sleeper-avatar";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Separator } from "@/components/ui/separator";
import {
  fetchLeague,
  fetchLeagueRosters,
  fetchLeagueUsers,
  getSleeperAvatarUrl,
} from "@/utils/sleeper";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo } from "react";

export const Route = createFileRoute("/(app)/_authed/_nav/leagues_/$leagueId")({
  loader: async ({ params }) => {
    const league = await fetchLeague({ data: params.leagueId });
    const leagueRosters = await fetchLeagueRosters({ data: params.leagueId });
    const leagueUsers = await fetchLeagueUsers({ data: params.leagueId });

    return { league, rosters: leagueRosters, users: leagueUsers };
  },
  component: League,
});

function League() {
  return (
    <div className="flex flex-col gap-4">
      <LeagueHeader />
      <Separator />
      <div className="grid grid-cols-3">
        <div className="col-span-2">MORE LEAGUE STUFF</div>
        <LeagueStandings />
      </div>
    </div>
  );
}

function LeagueHeader() {
  const { league } = Route.useLoaderData();

  return (
    <div className="flex flex-row items-center">
      <SleeperAvatar
        className="size-10"
        avatar={getSleeperAvatarUrl(league.avatar)}
        name={league.name}
      />
      <h1 className="text-3xl pl-2">{league.name}</h1>
    </div>
  );
}

function LeagueStandings() {
  const { users, rosters } = Route.useLoaderData();

  const usersWithData = useMemo(() => {
    return users
      .map((user) => {
        const userRoster = rosters.find(
          (roster) => roster.owner_id === user.user_id,
        );
        return { ...user, roster: userRoster };
      })
      .sort(
        (userA, userB) =>
          (userB.roster?.settings.wins ?? 0) -
          (userA.roster?.settings.wins ?? 0),
      );
  }, [users, rosters]);

  return (
    <div className="flex flex-col gap-2 bg-muted rounded-md p-2">
      <h2 className="text-lg">Standings</h2>
      <Separator />
      <div className="flex flex-col gap-2">
        {usersWithData.map((user) => (
          <Item className="p-0 gap-2">
            <ItemMedia variant="icon">
              <SleeperAvatar
                className="w-8 h-8 rounded-lg"
                avatar={
                  user.metadata.avatar ?? getSleeperAvatarUrl(user.avatar)
                }
                name={user.display_name}
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="text-xs font-bold">
                {user.metadata.team_name ?? `Team ${user.display_name}`}
              </ItemTitle>
            </ItemContent>
            <ItemActions>
              <ItemTitle className="text-xs">
                {`${user.roster?.settings.wins ?? 0} - ${user.roster?.settings.losses ?? 0}`}
              </ItemTitle>
            </ItemActions>
          </Item>
        ))}
      </div>
    </div>
  );
}
