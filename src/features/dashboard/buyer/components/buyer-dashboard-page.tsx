"use client";

import {
  Heart,
  PackageCheck,
  ShoppingBag,
  Wallet,
  RefreshCw,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";
import BuyerRecentOrdersCard from "@/features/dashboard/buyer/components/buyer-recent-orders-card";
import BuyerRecentReviewsCard from "@/features/dashboard/buyer/components/buyer-recent-reviews-card";
import BuyerRecentWishlistCard from "@/features/dashboard/buyer/components/buyer-recent-wishlist-card";
import BuyerStatCard from "@/features/dashboard/buyer/components/buyer-stat-card";
import type {
  BuyerDashboardData,
  BuyerStat,
} from "@/features/dashboard/buyer/data/buyer-overview-data";
import { buyerApi } from "@/features/dashboard/buyer/lib/buyer-api";

const statIcons: Record<BuyerStat["icon"], LucideIcon> = {
  orders: ShoppingBag,
  spent: Wallet,
  active: PackageCheck,
  wishlist: Heart,
};

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function BuyerDashboardPage() {
  const { data: session } = authClient.useSession();
  const [dashboard, setDashboard] = useState<BuyerDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      setDashboard(await buyerApi<BuyerDashboardData>("/dashboard"));
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load buyer dashboard.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadDashboard);
  }, [loadDashboard]);

  if (isLoading) {
    return (
      <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center text-sm text-[#81877f]">
        Loading your buyer dashboard...
      </div>
    );
  }

  if (!dashboard || errorMessage) {
    return (
      <div className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-[#23372b]">
          Dashboard unavailable
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#81877f]">
          {errorMessage || "No dashboard data was returned by the server."}
        </p>
        <button
          type="button"
          onClick={() => void loadDashboard()}
          className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-[#e6e3d9] px-4 text-sm font-semibold text-[#526157]"
        >
          <RefreshCw aria-hidden="true" size={15} />
          Try again
        </button>
      </div>
    );
  }

  const stats: BuyerStat[] = [
    {
      label: "Total orders",
      value: String(dashboard.totalOrders),
      change: "All time",
      description: "purchases",
      icon: "orders",
    },
    {
      label: "Amount spent",
      value: taka(dashboard.amountSpent),
      change: "Paid",
      description: "excluding refunds",
      icon: "spent",
    },
    {
      label: "Active orders",
      value: String(dashboard.activeOrders),
      change: "In progress",
      description: `${dashboard.completedOrders} delivered`,
      icon: "active",
    },
    {
      label: "Wishlist items",
      value: String(dashboard.wishlistCount),
      change: "Saved",
      description: "for later",
      icon: "wishlist",
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Good to see you</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Welcome back, {session?.user.name?.trim() || "Buyer"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Here&apos;s a little overview of your HathBodol activity.
          </p>
        </div>
      </div>

      <section
        aria-label="Buyer overview statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {stats.map((stat) => {
          const Icon = statIcons[stat.icon];

          return <BuyerStatCard key={stat.label} {...stat} icon={Icon} />;
        })}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <BuyerRecentOrdersCard orders={dashboard.recentOrders} />
        <BuyerRecentWishlistCard
          count={dashboard.wishlistCount}
          items={dashboard.recentWishlist}
        />
      </div>

      <BuyerRecentReviewsCard reviews={dashboard.recentReviews} />
    </div>
  );
}
