"use client";

import type { ReactNode } from "react";
import {
  CreditCard,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Star,
  Store,
  Tags,
  UsersRound,
} from "lucide-react";
import {
  DashboardLayout,
  type DashboardNavigationItem,
} from "@/features/dashboard/shared/components/dashboard-shell";

const navigationItems: DashboardNavigationItem[] = [
  { label: "Overview", icon: LayoutDashboard, href: "/dashboard/admin" },
  { label: "Users", icon: UsersRound, href: "/dashboard/admin/users" },
  { label: "Seller Applications", icon: Store, href: "/dashboard/admin/seller-applications" },
  { label: "Listings", icon: Package, href: "/dashboard/admin/listings" },
  { label: "Categories", icon: Tags, href: "/dashboard/admin/categories" },
  { label: "Orders", icon: ShoppingCart, href: "/dashboard/admin/orders" },
  { label: "Payments", icon: CreditCard, href: "/dashboard/admin/payments" },
  { label: "Reviews", icon: Star, href: "/dashboard/admin/reviews" },
];

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <DashboardLayout
      dashboardHref="/dashboard/admin"
      navigationItems={navigationItems}
      navigationLabel="Admin dashboard navigation"
      workspaceLabel="Admin workspace"
      workspaceDescription="Management tools will appear here as they are added."
    >
      {children}
    </DashboardLayout>
  );
}
