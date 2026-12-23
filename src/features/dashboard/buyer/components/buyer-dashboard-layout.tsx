"use client";

import type { ReactNode } from "react";
import {
  Store,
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
  { label: "My Orders", icon: ShoppingBag, href: "/dashboard/buyer/orders" },
  { label: "Wishlist", icon: Heart, href: "/dashboard/buyer/wishlist" },
  { label: "My Reviews", icon: Star, href: "/dashboard/buyer/reviews" },
  {
    label: "Become a seller",
    icon: Store,
    href: "/dashboard/buyer/become-seller",
  },
  { label: "Profile Settings", icon: Settings, href: "/dashboard/profile" },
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
