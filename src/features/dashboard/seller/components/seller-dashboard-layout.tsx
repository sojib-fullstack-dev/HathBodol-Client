"use client";

import type { ReactNode } from "react";
import {
  ClipboardList,
  LayoutDashboard,
  PackagePlus,
  Settings,
  ShoppingBag,
  Star,
  Store,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavigationItem,
} from "@/features/dashboard/shared/components/dashboard-shell";

const navigationItems: DashboardNavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "/dashboard/seller" },
  { label: "My Listings", icon: Store },
  { label: "Add New Listing", icon: PackagePlus },
  { label: "Orders", icon: ShoppingBag },
  { label: "Sales History", icon: ClipboardList },
  { label: "Reviews", icon: Star },
  { label: "Profile Settings", icon: Settings },
];

export default function SellerDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardLayout
      dashboardHref="/dashboard/seller"
      navigationItems={navigationItems}
      navigationLabel="Seller dashboard navigation"
      workspaceLabel="Seller workspace"
      workspaceDescription="Your thoughtful finds help make secondhand feel special."
    >
      {children}
    </DashboardLayout>
  );
}
