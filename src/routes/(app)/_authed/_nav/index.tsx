import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/_authed/_nav/")({
  component: App,
});

function App() {
  return <div>Welcome to DynastyMind!</div>;
}
