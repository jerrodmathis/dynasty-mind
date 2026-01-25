import { getSessionUserFn } from "@/utils/auth";
import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/_authed")({
  beforeLoad: async () => {
    const user = await getSessionUserFn();

    if (!user) {
      throw redirect({ to: "/login" });
    }

    return { user };
  },
});
