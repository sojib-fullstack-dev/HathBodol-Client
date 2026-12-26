"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import type { BuyerDashboardOrder } from "@/features/dashboard/buyer/data/buyer-overview-data";
import { buyerApi } from "@/features/dashboard/buyer/lib/buyer-api";

const statuses = [
  "all",
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
] as const;

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

function readableStatus(status: string) {
  return status === "shipped" ? "In transit" : status[0].toUpperCase() + status.slice(1);
}

export default function BuyerOrdersPage() {
  const [orders, setOrders] = useState<BuyerDashboardOrder[]>([]);
  const [filter, setFilter] = useState<(typeof statuses)[number]>("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setOrders(await buyerApi<BuyerDashboardOrder[]>("/orders"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load orders.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadOrders);
  }, [loadOrders]);

  const visibleOrders = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return orders.filter((order) => {
      const matchesStatus = filter === "all" || order.status === filter;
      const matchesSearch =
        !normalizedSearch ||
        `${order.id} ${order.item} ${order.seller}`
          .toLowerCase()
          .includes(normalizedSearch);
      return matchesStatus && matchesSearch;
    });
  }, [filter, orders, search]);

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Your purchases</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
          My orders
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Follow each purchase from confirmation through delivery.
        </p>
      </header>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#e8e6dd] bg-white p-4 sm:flex-row">
        <label className="relative flex-1">
          <span className="sr-only">Search orders</span>
          <Search
            aria-hidden="true"
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#92978f]"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search item, seller, or order ID"
            className="h-10 w-full rounded-xl border border-[#e6e3d9] pl-9 pr-3 text-sm outline-none focus:border-primary"
          />
        </label>
        <label>
          <span className="sr-only">Filter order status</span>
          <select
            value={filter}
            onChange={(event) =>
              setFilter(event.target.value as (typeof statuses)[number])
            }
            className="h-10 w-full rounded-xl border border-[#e6e3d9] bg-white px-3 text-sm capitalize text-[#526157] sm:w-44"
          >
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status === "all" ? "All statuses" : readableStatus(status)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {loading ? (
        <p className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-center text-sm text-[#81877f]">
          Loading your orders...
        </p>
      ) : error ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-center">
          <p className="text-sm text-[#9a5c48]">{error}</p>
          <button
            type="button"
            onClick={() => void loadOrders()}
            className="mt-4 rounded-xl border px-4 py-2 text-sm font-semibold"
          >
            Try again
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-[#e8e6dd] bg-white">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-[#fbfaf6] text-[11px] uppercase tracking-wide text-[#92978f]">
              <tr>
                <th className="px-5 py-4 font-semibold">Order</th>
                <th className="px-4 py-4 font-semibold">Item / seller</th>
                <th className="px-4 py-4 font-semibold">Date</th>
                <th className="px-4 py-4 font-semibold">Total</th>
                <th className="px-4 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0eee8]">
              {visibleOrders.map((order) => (
                <tr key={order.id}>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#34483a]">
                    {order.id.slice(-8).toUpperCase()}
                  </td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-[#34483a]">{order.item}</p>
                    <p className="mt-1 text-xs text-[#81877f]">{order.seller}</p>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-[#737b72]">
                    {new Intl.DateTimeFormat("en-BD", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    }).format(new Date(order.date))}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 font-medium text-[#34483a]">
                    {taka(order.amount)}
                  </td>
                  <td className="whitespace-nowrap px-4 py-4">
                    <span className="rounded-full bg-[#f5f4ee] px-2.5 py-1 text-xs font-semibold capitalize text-[#526157]">
                      {readableStatus(order.status)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-right">
                    <Link
                      href={`/dashboard/buyer/orders/${order.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e6e3d9] bg-white px-3 py-1.5 text-xs font-semibold text-primary transition hover:border-primary/40 hover:bg-[#f8f7f2]"
                    >
                      Details
                      <ArrowRight aria-hidden="true" size={13} />
                    </Link>
                  </td>
                </tr>
              ))}
              {visibleOrders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-[#81877f]">
                    {orders.length
                      ? "No orders match your search."
                      : "You haven't placed any orders yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
