import {
  ArrowUpRight,
  CalendarDays,
  ClipboardList,
  PackageCheck,
  Clock3,
  Wallet,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import SellerRecentListingsCard from "@/features/dashboard/seller/components/seller-recent-listings-card";
import SellerRecentOrdersCard from "@/features/dashboard/seller/components/seller-recent-orders-card";
import SellerSalesOverviewCard from "@/features/dashboard/seller/components/seller-sales-overview-card";
import SellerStatCard from "@/features/dashboard/seller/components/seller-stat-card";
import { sellerStats } from "@/features/dashboard/seller/data/seller-overview-data";

const statIcons: Record<(typeof sellerStats)[number]["icon"], LucideIcon> = {
  listings: ClipboardList,
  active: PackageCheck,
  pending: Clock3,
  sales: Wallet,
};

export default function SellerDashboardPage() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Good to see you</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Welcome back, Sojib
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Here&apos;s how your shop is doing today.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-medium text-[#526157] shadow-sm">
          <CalendarDays aria-hidden="true" size={16} className="text-primary" />
          <span>Last 30 days</span>
        </div>
      </div>

      <section
        aria-label="Seller overview statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {sellerStats.map((stat) => {
          const Icon = statIcons[stat.icon];

          return <SellerStatCard key={stat.label} {...stat} icon={Icon} />;
        })}
      </section>

      <SellerSalesOverviewCard />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <SellerRecentOrdersCard />
        <SellerRecentListingsCard />
      </div>

      <div className="flex items-center gap-2 border-t border-[#e6e3d9] pt-5 text-xs text-[#81877f]">
        <ArrowUpRight aria-hidden="true" size={14} />
        <span>Dashboard figures are sample data for layout preview.</span>
      </div>
    </div>
  );
}
