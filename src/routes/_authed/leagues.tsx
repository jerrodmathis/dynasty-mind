import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/_authed/leagues")({
  component: Leagues,
});

function Leagues() {
  return <div>LEAGUES</div>;
}
