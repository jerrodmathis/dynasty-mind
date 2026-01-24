import z from "zod";
import { auth } from "@/lib/auth";
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { getRequestHeaders } from "@tanstack/react-start/server";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Sidenav } from "@/components/nav/sidenav";

const loginSchema = z.object({
  email: z.email(),
  password: z.string(),
});

export const loginFn = createServerFn({ method: "POST" })
  .inputValidator(loginSchema)
  .handler(async ({ data }) => {
    const { email, password } = data;
    return await auth.api.signInEmail({
      body: {
        email,
        password,
      },
    });
  });

export const getUserFn = createServerFn({ method: "GET" }).handler(async () => {
  const headers = getRequestHeaders();
  const session = await auth.api.getSession({ headers });
  return session?.user;
});

export const Route = createFileRoute("/_authed")({
  beforeLoad: async () => {
    const user = await getUserFn();

    if (!user) {
      throw redirect({ to: "/login" });
    }

    return { user };
  },
  component: LayoutComponent,
});

function LayoutComponent() {
  return (
    <SidebarProvider defaultOpen>
      <Sidenav />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
        </header>
        <div className="flex flex=1 flex-col gap-4 p-4 pt-0">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
