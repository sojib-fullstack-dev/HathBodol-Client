import {
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Heart,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import BuyerRecentOrdersCard from "@/features/dashboard/buyer/components/buyer-recent-orders-card";
import BuyerRecentWishlistCard from "@/features/dashboard/buyer/components/buyer-recent-wishlist-card";
import BuyerStatCard from "@/features/dashboard/buyer/components/buyer-stat-card";
import { buyerStats } from "@/features/dashboard/buyer/data/buyer-overview-data";

const statIcons: Record<(typeof buyerStats)[number]["icon"], LucideIcon> = {
  orders: ShoppingBag,
  active: PackageCheck,
  completed: CheckCircle2,
  wishlist: Heart,
};

export default function BuyerDashboardPage() {
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Good to see you</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Welcome back, Ayesha
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Here&apos;s a little overview of your HathBodol activity.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-medium text-[#526157] shadow-sm">
          <CalendarDays aria-hidden="true" size={16} className="text-primary" />
          <span>Last 30 days</span>
        </div>
      </div>

      <section
        aria-label="Buyer overview statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {buyerStats.map((stat) => {
          const Icon = statIcons[stat.icon];

          return <BuyerStatCard key={stat.label} {...stat} icon={Icon} />;
        })}
      </section>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <BuyerRecentOrdersCard />
        <BuyerRecentWishlistCard />
      </div>

      <div className="flex items-center gap-2 border-t border-[#e6e3d9] pt-5 text-xs text-[#81877f]">
        <ArrowUpRight aria-hidden="true" size={14} />
        <span>Dashboard figures are sample data for layout preview.</span>
      </div>
    </div>
  );
}
