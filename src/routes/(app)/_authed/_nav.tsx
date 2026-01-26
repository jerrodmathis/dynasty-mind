import { Sidenav } from "@/components/nav/sidenav";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/(app)/_authed/_nav")({
  component: NavLayout,
});

function NavLayout() {
  const { user } = Route.useRouteContext();

  return (
    <SidebarProvider defaultOpen>
      <Sidenav user={user} />
      <SidebarInset>
        <div className="flex flex=1 flex-col gap-4 p-4">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
