import { Home, Trophy, type LucideIcon } from "lucide-react";

import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Link } from "@tanstack/react-router";

interface NavItem {
  title: string;
  url: string;
  icon?: LucideIcon;
}

const items: NavItem[] = [
  { title: "Home", url: "/", icon: Home },
  {
    title: "Leagues",
    url: "/leagues",
    icon: Trophy,
  },
];

export function NavMain() {
  return (
    <SidebarGroup>
      <SidebarMenu>
        {items.map((item) => (
          <Link
            to={item.url}
            activeProps={{ className: "bg-accent rounded-md text-primary" }}
          >
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton tooltip={item.title}>
                {item.icon && <item.icon />}
                <span>{item.title}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </Link>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
