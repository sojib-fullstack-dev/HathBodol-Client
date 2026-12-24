"use client";

import { useCallback, useEffect, useState } from "react";
import {
  CalendarDays,
  PackageCheck,
  RefreshCw,
  ShoppingBag,
  Store,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { AdminDashboardData } from "@/features/dashboard/admin/data/admin-dashboard-data";
import AdminAnalyticsCard from "@/features/dashboard/admin/components/admin-analytics-card";
import ListingStatusCard from "@/features/dashboard/admin/components/listing-status-card";
import OverviewStatCard from "@/features/dashboard/admin/components/overview-stat-card";
import RecentOrdersCard from "@/features/dashboard/admin/components/recent-orders-card";
import RecentSellerApplicationsCard from "@/features/dashboard/admin/components/recent-seller-applications-card";

const statIcons: Record<"users" | "sellers" | "listings" | "orders", LucideIcon> = {
  users: UsersRound,
  sellers: Store,
  listings: PackageCheck,
  orders: ShoppingBag,
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function loadDashboard(): Promise<AdminDashboardData> {
  const response = await fetch(`${apiUrl}/api/v1/admin/dashboard`, {
    credentials: "include",
  });
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  const data: unknown = await response.json();
  if (!response.ok) {
    throw new Error(
      typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof data.message === "string"
        ? data.message
        : "Could not load the admin dashboard.",
    );
  }
  return data as AdminDashboardData;
}

export default function AdminDashboardPage() {
  const [dashboard, setDashboard] = useState<AdminDashboardData | null>(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const refreshDashboard = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      setDashboard(await loadDashboard());
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load the admin dashboard.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(refreshDashboard);
  }, [refreshDashboard]);

  const stats = dashboard
    ? [
        { label: "Total Users", value: dashboard.stats.totalUsers, icon: "users" as const },
        { label: "Total Sellers", value: dashboard.stats.totalSellers, icon: "sellers" as const },
        { label: "Total Listings", value: dashboard.stats.totalListings, icon: "listings" as const },
        { label: "Total Orders", value: dashboard.stats.totalOrders, icon: "orders" as const },
      ]
    : [];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Good to see you</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Welcome to your overview
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Here&apos;s what&apos;s happening across HathBodol.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-medium text-[#526157] shadow-sm">
          <CalendarDays aria-hidden="true" size={16} className="text-primary" />
          <span>Live overview</span>
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-[#efddd5] bg-[#fffaf7] p-6 text-center">
          <p className="text-sm font-semibold text-[#965942]">{errorMessage}</p>
          <button
            type="button"
            onClick={() => void refreshDashboard()}
            className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-4 py-2 text-sm font-semibold text-[#526157]"
          >
            <RefreshCw aria-hidden="true" size={15} />
            Try again
          </button>
        </div>
      ) : null}

      <section
        aria-label="Key platform statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {isLoading
          ? Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="h-36 animate-pulse rounded-2xl border border-[#e8e6dd] bg-white"
              />
            ))
          : stats.map((stat) => {
              const Icon = statIcons[stat.icon];

              return (
                <OverviewStatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value.toLocaleString()}
                  description="all time"
                  icon={Icon}
                />
              );
            })}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        {!isLoading && dashboard ? (
          <RecentOrdersCard orders={dashboard.recentOrders} />
        ) : null}
        <RecentSellerApplicationsCard />
      </div>

      {!isLoading && dashboard ? (
        <ListingStatusCard overview={dashboard.listingStatuses} />
      ) : null}
      {!isLoading && dashboard ? (
        <AdminAnalyticsCard analytics={dashboard.analytics} />
      ) : null}
    </div>
  );
}
