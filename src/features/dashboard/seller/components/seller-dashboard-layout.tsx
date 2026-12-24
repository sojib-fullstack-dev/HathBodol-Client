"use client";

import type { ReactNode } from "react";
import {
  ClipboardList,
  LayoutDashboard,
  PackagePlus,
  Settings,
  ShoppingBag,
  Store,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavigationItem,
} from "@/features/dashboard/shared/components/dashboard-shell";

const navigationItems: DashboardNavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "/dashboard/seller" },
  { label: "Application", icon: ClipboardList, href: "/dashboard/seller/application" },
  { label: "My Listings", icon: Store, href: "/dashboard/seller/listings" },
  { label: "Add New Listing", icon: PackagePlus, href: "/dashboard/seller/listings/new" },
  { label: "Orders", icon: ShoppingBag, href: "/dashboard/seller/orders" },
  { label: "Sales History", icon: ClipboardList, href: "/dashboard/seller/sales" },
  { label: "My Purchases", icon: ShoppingBag, href: "/dashboard/seller/purchases" },
  { label: "Profile Settings", icon: Settings, href: "/dashboard/profile" },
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
