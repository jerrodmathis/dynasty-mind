import { SleeperAvatar } from "@/components/sleeper-avatar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { fetchLeagues, getSleeperAvatarUrl } from "@/utils/sleeper";
import { createFileRoute, Link } from "@tanstack/react-router";
import { zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";

const leaguesSearchSchema = z.object({
  year: z.number().default(new Date().getFullYear()),
});

export const Route = createFileRoute("/(app)/_authed/_nav/leagues")({
  validateSearch: zodValidator(leaguesSearchSchema),
  loaderDeps: ({ search: { year } }) => ({ year }),
  loader: ({ context: { user }, deps: { year } }) =>
    fetchLeagues({
      data: {
        userId: user.sleeperUserId,
        year,
      },
    }),
  component: Leagues,
});

function Leagues() {
  const leagues = Route.useLoaderData();
  const navigate = Route.useNavigate();
  const search = Route.useSearch();

  const lastFiveYears = Array.from(
    { length: 5 },
    (_, i) => new Date().getFullYear() - i,
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-row items-center justify-between">
        <h1>Leagues</h1>
        <Select
          onValueChange={(value) => navigate({ search: { year: +value } })}
          value={search.year.toString()}
        >
          <SelectTrigger>
            <SelectValue placeholder="Year" />
          </SelectTrigger>
          <SelectContent position="popper">
            {lastFiveYears.map((year) => (
              <SelectItem value={year.toString()}>{year}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <Separator />
      {leagues.map((league) => (
        <Item variant="muted">
          <ItemMedia>
            <SleeperAvatar
              className="size-10"
              avatar={getSleeperAvatarUrl(league.avatar)}
              name={league.name}
            />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{league.name}</ItemTitle>
            <ItemDescription>{league.season}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <Link
              to="/leagues/$leagueId"
              search={{}}
              params={{ leagueId: league.league_id }}
            >
              <Button variant="outline" size="sm">
                View league
              </Button>
            </Link>
          </ItemActions>
        </Item>
      ))}
    </div>
  );
}
