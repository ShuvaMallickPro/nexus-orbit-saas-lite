import {
  Dot,
  Users,
  Settings,
  Blocks,
  Component,
  LayoutDashboard,
  type LucideIcon
} from "lucide-react";

export interface NavItem {
  title: string;
  url: string;
  isPro: boolean;
  icon?: LucideIcon;
  children?: NavItem[];
}

export interface NavGroup {
  title?: string;
  items: NavItem[];
}

export const NAVIGATION: NavGroup[] = [
  {
    items: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard, isPro: false },
      { title: "Users", url: "/dashboard/users", icon: Users, isPro: true },
      {
        url: "#",
        title: "Settings",
        icon: Settings,
        isPro: false,
        children: [
          { title: "General", url: "/dashboard/general", icon: Dot, isPro: true },
          { title: "Billing", url: "/dashboard/billing", icon: Dot, isPro: true },
          { title: "Delete Account", url: "/dashboard/delete", icon: Dot, isPro: true },
          { title: "Change Password", url: "/dashboard/password", icon: Dot, isPro: true }
        ]
      }
    ]
  },
  {
    title: "Others",
    items: [
      { title: "Components", url: "#components", icon: Component, isPro: false },
      { title: "Blocks", url: "#blocks", icon: Blocks, isPro: false }
    ]
  }
];
