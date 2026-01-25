import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/components/ui/item";
import { fetchUserLeagues, getSleeperAvatarUrl } from "@/utils/sleeper";
import { createFileRoute } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";

const leaguesSearchSchema = z.object({
  year: z.number().default(new Date().getFullYear()),
});

export const Route = createFileRoute("/(app)/_authed/_nav/leagues")({
  validateSearch: zodValidator(leaguesSearchSchema),
  loaderDeps: ({ search: { year } }) => ({ year }),
  loader: ({ context: { user }, deps: { year } }) =>
    fetchUserLeagues({
      data: {
        userId: user.sleeperUserId,
        year,
      },
    }),
  component: Leagues,
});

function Leagues() {
  const leagues = Route.useLoaderData();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-row">
        <h1>Leagues</h1>
      </div>
      {leagues.map((league) => (
        <Item variant="outline">
          <ItemContent>
            <ItemTitle>
              <Avatar className="h-8 w-8 rounded-lg">
                <AvatarImage
                  src={getSleeperAvatarUrl(league.avatar)}
                  alt={league.name}
                />
                <AvatarFallback className="rounded-lg">
                  {league.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              {league.name}
            </ItemTitle>
            <ItemDescription>{league.season}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Button variant="outline" size="sm">
              Action
            </Button>
          </ItemActions>
        </Item>
      ))}
    </div>
  );
}
