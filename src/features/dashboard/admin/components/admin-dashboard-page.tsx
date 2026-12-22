import {
  ArrowUpRight,
  CalendarDays,
  PackageCheck,
  ShoppingBag,
  Store,
  UsersRound,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import {
  listingStatusOverview,
  overviewStats,
} from "@/features/dashboard/admin/data/admin-dashboard-data";
import ListingStatusCard from "@/features/dashboard/admin/components/listing-status-card";
import OverviewStatCard from "@/features/dashboard/admin/components/overview-stat-card";
import RecentOrdersCard from "@/features/dashboard/admin/components/recent-orders-card";
import RecentSellerApplicationsCard from "@/features/dashboard/admin/components/recent-seller-applications-card";

const statIcons: Record<(typeof overviewStats)[number]["icon"], LucideIcon> = {
  users: UsersRound,
  sellers: Store,
  listings: PackageCheck,
  orders: ShoppingBag,
};

export default function AdminDashboardPage() {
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
          <span>Last 30 days</span>
        </div>
      </div>

      <section
        aria-label="Key platform statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {overviewStats.map((stat) => {
          const Icon = statIcons[stat.icon];

          return <OverviewStatCard key={stat.label} {...stat} icon={Icon} />;
        })}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <RecentOrdersCard />
        <RecentSellerApplicationsCard />
      </div>

      <ListingStatusCard overview={listingStatusOverview} />

      <div className="flex items-center gap-2 border-t border-[#e6e3d9] pt-5 text-xs text-[#81877f]">
        <ArrowUpRight aria-hidden="true" size={14} />
        <span>Dashboard figures are sample data for layout preview.</span>
      </div>
    </div>
  );
}
