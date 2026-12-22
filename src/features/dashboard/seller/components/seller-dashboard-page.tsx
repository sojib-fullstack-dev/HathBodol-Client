"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  ClipboardList,
  Clock3,
  PackageCheck,
  RefreshCw,
  Wallet,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";

type SellerDashboardData = {
  listings: {
    total: number;
    active: number;
    pending: number;
    rejected: number;
    sold: number;
  };
  sales: {
    total: number;
    orders: number;
    monthly: { month: string; amount: number }[];
  };
  recentOrders: {
    id: string;
    buyer: string;
    listing: string;
    amount: number;
    status: string;
    paymentStatus: string;
    createdAt: string;
  }[];
  recentListings: {
    id: string;
    title: string;
    price: number;
    status: string;
    category: string;
    createdAt: string;
  }[];
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export default function SellerDashboardPage() {
  const { data: session } = authClient.useSession();
  const [dashboard, setDashboard] = useState<SellerDashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadDashboard = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch(`${apiUrl}/api/v1/sellers/dashboard`, {
        credentials: "include",
      });
      const data = await readApiResponse<
        SellerDashboardData | { message?: string; sellerStatus?: string }
      >(response);
      if (!response.ok) {
        throw new Error(
          ("message" in data ? data.message : undefined) ??
            "Could not load seller dashboard.",
        );
      }
      setDashboard(data as SellerDashboardData);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load seller dashboard.",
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
        Loading your seller dashboard...
      </div>
    );
  }

  if (errorMessage || !dashboard) {
    const needsApplication = errorMessage.includes("approved seller");
    return (
      <div className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-[#23372b]">
          {needsApplication ? "Seller approval required" : "Dashboard unavailable"}
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-sm text-[#81877f]">
          {errorMessage || "No dashboard data was returned by the server."}
        </p>
        {needsApplication ? (
          <Link
            href="/dashboard/seller/application"
            className="mt-5 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            View application
          </Link>
        ) : (
          <button
            type="button"
            onClick={() => void loadDashboard()}
            className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl border border-[#e6e3d9] px-4 text-sm font-semibold text-[#526157]"
          >
            <RefreshCw aria-hidden="true" size={15} />
            Try again
          </button>
        )}
      </div>
    );
  }

  const name = session?.user.name?.trim() || "Seller";
  const maximumSales = Math.max(1, ...dashboard.sales.monthly.map((item) => item.amount));
  const chartPoints = dashboard.sales.monthly.map((sale, index) => {
    const x = dashboard.sales.monthly.length <= 1
      ? 320
      : 14 + (index / (dashboard.sales.monthly.length - 1)) * 612;
    const y = 18 + (1 - sale.amount / maximumSales) * 164;
    return { ...sale, x, y };
  });
  const chartLine = chartPoints
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`)
    .join(" ");

  const stats = [
    {
      label: "Total listings",
      value: String(dashboard.listings.total),
      note: `${dashboard.listings.sold} sold`,
      icon: ClipboardList,
    },
    {
      label: "Active listings",
      value: String(dashboard.listings.active),
      note: "visible to buyers",
      icon: PackageCheck,
    },
    {
      label: "Pending review",
      value: String(dashboard.listings.pending),
      note: `${dashboard.listings.rejected} rejected`,
      icon: Clock3,
    },
    {
      label: "Paid sales",
      value: taka(dashboard.sales.total),
      note: `${dashboard.sales.orders} paid orders`,
      icon: Wallet,
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Seller overview</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Welcome back, {name}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Your listings and paid sales from the HathBodol database.
          </p>
        </div>
        <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-medium text-[#526157] shadow-sm">
          <CalendarDays aria-hidden="true" size={16} className="text-primary" />
          <span>Last 6 months</span>
        </div>
      </div>

      <section
        aria-label="Seller overview statistics"
        className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4"
      >
        {stats.map(({ label, value, note, icon: Icon }) => (
          <article
            key={label}
            className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-[#eaf0e7] text-primary">
              <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
            </span>
            <p className="mt-5 text-sm font-medium text-[#737b72]">{label}</p>
            <p className="mt-1 text-[1.7rem] font-semibold tracking-tight text-[#25372b]">
              {value}
            </p>
            <span className="text-[11px] text-[#92978f]">{note}</span>
          </article>
        ))}
      </section>

      <section className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)] sm:p-6">
        <h3 className="text-sm font-semibold text-[#2d3d32]">Paid sales by month</h3>
        <p className="mt-1 text-xs text-[#8a9188]">
          Based on completed payment records; unpaid orders are excluded.
        </p>
        <div className="mt-4 overflow-hidden">
          <svg
            viewBox="0 0 640 220"
            className="h-[190px] w-full sm:h-[220px]"
            role="img"
            aria-label="Seller paid sales for the last six months"
            preserveAspectRatio="none"
          >
            {[0, 1, 2, 3].map((line) => {
              const y = 18 + (line / 3) * 164;
              return (
                <line
                  key={line}
                  x1="12"
                  x2="628"
                  y1={y}
                  y2={y}
                  stroke="#eeece5"
                  strokeDasharray="4 6"
                />
              );
            })}
            {chartLine ? (
              <path
                d={chartLine}
                fill="none"
                stroke="#1d4b37"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="3"
                vectorEffect="non-scaling-stroke"
              />
            ) : null}
            {chartPoints.map((point) => (
              <g key={point.month}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="4"
                  fill="#fffefa"
                  stroke="#1d4b37"
                  strokeWidth="2.5"
                  vectorEffect="non-scaling-stroke"
                />
                <text
                  x={point.x}
                  y="212"
                  textAnchor="middle"
                  fill="#92978f"
                  fontSize="12"
                >
                  {point.month}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
          <div className="border-b border-[#eeece5] px-5 py-4">
            <h3 className="text-sm font-semibold text-[#2d3d32]">Recent orders</h3>
          </div>
          {dashboard.recentOrders.length ? (
            <ul className="divide-y divide-[#f0eee8] px-5">
              {dashboard.recentOrders.map((order) => (
                <li key={order.id} className="flex flex-wrap justify-between gap-3 py-4 text-xs">
                  <span>
                    <span className="block font-semibold text-[#34483a]">{order.listing}</span>
                    <span className="mt-1 block text-[#92978f]">
                      {order.buyer} · {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-semibold text-[#34483a]">{taka(order.amount)}</span>
                    <span className="mt-1 block capitalize text-[#92978f]">
                      {order.status} · {order.paymentStatus}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-6 text-sm text-[#81877f]">No orders have been recorded.</p>
          )}
          <Link
            href="/dashboard/seller/orders"
            className="block border-t border-[#eeece5] px-5 py-3 text-xs font-semibold text-primary"
          >
            View all orders
          </Link>
        </section>

        <section className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
          <div className="border-b border-[#eeece5] px-5 py-4">
            <h3 className="text-sm font-semibold text-[#2d3d32]">Recent listings</h3>
          </div>
          {dashboard.recentListings.length ? (
            <ul className="divide-y divide-[#f0eee8] px-5">
              {dashboard.recentListings.map((listing) => (
                <li key={listing.id} className="flex flex-wrap justify-between gap-3 py-4 text-xs">
                  <span>
                    <span className="block font-semibold text-[#34483a]">{listing.title}</span>
                    <span className="mt-1 block text-[#92978f]">
                      {listing.category} · {new Date(listing.createdAt).toLocaleDateString()}
                    </span>
                  </span>
                  <span className="text-right">
                    <span className="block font-semibold text-[#34483a]">{taka(listing.price)}</span>
                    <span className="mt-1 block capitalize text-[#92978f]">{listing.status}</span>
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="p-6 text-sm text-[#81877f]">You have not created a listing yet.</p>
          )}
          <Link
            href="/dashboard/seller/listings"
            className="block border-t border-[#eeece5] px-5 py-3 text-xs font-semibold text-primary"
          >
            Manage listings
          </Link>
        </section>
      </div>
    </div>
  );
}
