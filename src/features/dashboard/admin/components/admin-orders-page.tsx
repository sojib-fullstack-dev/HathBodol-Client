"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, RotateCcw, Search, ShoppingCart, XCircle } from "lucide-react";
import { toast } from "@/components/ui/toast";

type AdminOrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

type AdminOrder = {
  id: string;
  buyerName: string;
  buyerEmail: string;
  sellerName: string;
  listingTitle: string;
  amount: number;
  status: AdminOrderStatus;
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
  createdAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const statusFilters = [
  "all",
  "pending",
  "confirmed",
  "shipped",
  "delivered",
  "cancelled",
  "refunded",
] as const;

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

function orderBadge(status: AdminOrderStatus) {
  if (status === "delivered") return "bg-[#edf5eb] text-[#397248]";
  if (status === "shipped" || status === "confirmed") return "bg-[#edf2f7] text-[#4c6c8c]";
  if (status === "cancelled" || status === "refunded") return "bg-[#f8ece5] text-[#9a5c48]";
  return "bg-[#fff4df] text-[#9b6b18]";
}

function paymentBadge(status: AdminOrder["paymentStatus"]) {
  if (status === "paid") return "bg-[#edf5eb] text-[#397248]";
  if (status === "failed" || status === "refunded") return "bg-[#f8ece5] text-[#9a5c48]";
  return "bg-[#fff4df] text-[#9b6b18]";
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusFilters)[number]>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      const query = params.toString() ? `?${params.toString()}` : "";

      const response = await fetch(`${apiUrl}/api/v1/admin/orders${query}`, {
        credentials: "include",
      });
      const data = await readApiResponse<AdminOrder[] | { message?: string }>(
        response,
      );
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) ? data.message : undefined) ??
            "Could not load orders.",
        );
      }
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load orders.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadOrders();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadOrders]);

  async function updateOrderStatus(
    order: AdminOrder,
    status: "cancelled" | "refunded",
  ) {
    const label = status === "refunded" ? "Refund" : "Cancel";
    if (!window.confirm(`${label} order #${order.id.slice(-6)} (${order.listingTitle})?`)) {
      return;
    }

    setIsUpdating(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/orders/${order.id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not update order status.");
      }
      toast.add({
        title: status === "refunded" ? "Order refunded" : "Order cancelled",
        description: `Order #${order.id.slice(-6)} marked as ${status}.`,
        type: "success",
      });
      await loadOrders();
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error ? error.message : "Could not update order.",
        type: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Order oversight</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Orders
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Monitor marketplace orders, filter by status, and handle cancellations or refunds.
          </p>
        </div>

        <button
          type="button"
          onClick={loadOrders}
          disabled={isLoading || isUpdating}
          className="inline-flex w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-60"
        >
          <RefreshCw
            aria-hidden="true"
            size={15}
            className={isLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-[#e8e6dd] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatusFilter(filter)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                statusFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "border border-[#e6e3d9] bg-[#fbfaf6] text-[#526157] hover:border-primary/40"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            aria-hidden="true"
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8a9188]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search order, buyer, listing..."
            aria-label="Search orders"
            className="h-10 w-full rounded-xl border border-[#e6e3d9] bg-[#fbfaf6] pl-9 pr-3.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
          {errorMessage}
        </div>
      ) : null}

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse rounded-2xl border border-[#e8e6dd] bg-white"
            />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f1f0e8] text-primary">
            <ShoppingCart aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-[#23372b]">
            No orders found
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Orders placed by buyers will appear here.
          </p>
        </div>
      ) : (
        <section className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[820px] text-left text-xs">
              <thead className="bg-[#fbfaf6] text-[10px] uppercase tracking-[0.08em] text-[#92978f]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold sm:px-6">Order</th>
                  <th className="px-4 py-3.5 font-semibold">Listing &amp; Seller</th>
                  <th className="px-4 py-3.5 font-semibold">Buyer</th>
                  <th className="px-4 py-3.5 font-semibold">Amount</th>
                  <th className="px-4 py-3.5 font-semibold">Payment</th>
                  <th className="px-4 py-3.5 font-semibold">Order status</th>
                  <th className="px-5 py-3.5 text-right font-semibold sm:px-6">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {orders.map((order) => (
                  <tr key={order.id} className="text-[#48554b]">
                    <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                      <p className="font-semibold text-[#23372b]">
                        #{order.id.slice(-6).toUpperCase()}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#8a9188]">
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-[#23372b]">{order.listingTitle}</p>
                      <p className="mt-0.5 text-[11px] text-[#8a9188]">
                        Seller: {order.sellerName}
                      </p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-[#3d4a40]">{order.buyerName}</p>
                      {order.buyerEmail ? (
                        <p className="mt-0.5 text-[11px] text-[#8a9188]">
                          {order.buyerEmail}
                        </p>
                      ) : null}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 font-semibold text-[#23372b]">
                      {taka(order.amount)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${paymentBadge(order.paymentStatus)}`}
                      >
                        {order.paymentStatus}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${orderBadge(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-right sm:px-6">
                      {order.status !== "cancelled" && order.status !== "refunded" ? (
                        <div className="inline-flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order, "cancelled")}
                            disabled={isUpdating}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#e6e3d9] px-2.5 py-1.5 text-[11px] font-semibold text-[#526157] transition hover:border-primary/40 disabled:opacity-60"
                          >
                            <XCircle aria-hidden="true" size={12} />
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => updateOrderStatus(order, "refunded")}
                            disabled={isUpdating}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#ead4cb] bg-[#fbf1ed] px-2.5 py-1.5 text-[11px] font-semibold text-[#8a3c2b] transition hover:bg-[#f6e3dc] disabled:opacity-60"
                          >
                            <RotateCcw aria-hidden="true" size={12} />
                            Refund
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-[#92978f]">Closed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}

