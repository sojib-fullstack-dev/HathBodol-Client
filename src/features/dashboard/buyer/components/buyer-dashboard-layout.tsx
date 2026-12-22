"use client";

import type { ReactNode } from "react";
import {
  ClipboardList,
  Heart,
  LayoutDashboard,
  Settings,
  ShoppingBag,
  Star,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavigationItem,
} from "@/features/dashboard/shared/components/dashboard-shell";

const navigationItems: DashboardNavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "/dashboard/buyer" },
  { label: "My Orders", icon: ShoppingBag },
  { label: "Wishlist", icon: Heart },
  { label: "Purchase History", icon: ClipboardList },
  { label: "My Reviews", icon: Star },
  { label: "Profile Settings", icon: Settings },
];

export default function BuyerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardLayout
      dashboardHref="/dashboard/buyer"
      navigationItems={navigationItems}
      navigationLabel="Buyer dashboard navigation"
      workspaceLabel="Buyer workspace"
      workspaceDescription="Every thoughtful purchase gives a much-loved item a new home."
    >
      {children}
    </DashboardLayout>
  );
}
