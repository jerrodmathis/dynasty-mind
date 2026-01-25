import { auth } from "@/lib/auth";
import { createFileRoute, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";

export const logoutFn = createServerFn().handler(async () => {
  const headers = getRequestHeaders();
  await auth.api.signOut({ headers });
  throw redirect({ href: "/" });
});

export const Route = createFileRoute("/(auth)/logout")({
  preload: false,
  loader: () => logoutFn(),
});
