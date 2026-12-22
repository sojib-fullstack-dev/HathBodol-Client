"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Truck } from "lucide-react";
import { toast } from "@/components/ui/toast";

type SellerOrder = {
  id: string;
  buyer: string;
  listing: string;
  amount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function SellerOrdersPage({ salesOnly = false }: { salesOnly?: boolean }) {
  const [orders, setOrders] = useState<SellerOrder[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const endpoint = salesOnly ? "sales" : "orders";
      const response = await fetch(`${apiUrl}/api/v1/sellers/${endpoint}`, {
        credentials: "include",
      });
      const data = await readApiResponse<SellerOrder[] | { message?: string }>(
        response,
      );
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) ? data.message : undefined) ??
            "Could not load seller orders.",
        );
      }
      setOrders(Array.isArray(data) ? data : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load seller orders.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [salesOnly]);

  useEffect(() => {
    void Promise.resolve().then(loadOrders);
  }, [loadOrders]);

  async function markAsShipped(order: SellerOrder) {
    if (!window.confirm(`Mark the order for "${order.listing}" as shipped?`)) return;
    setUpdatingOrderId(order.id);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/sellers/orders/${order.id}/shipped`,
        { method: "PATCH", credentials: "include" },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not update this order.");
      }
      toast.add({
        title: "Order updated",
        description: "The order is now marked as shipped.",
        type: "success",
      });
      await loadOrders();
    } catch (error) {
      toast.add({
        title: "Order update failed",
        description:
          error instanceof Error ? error.message : "Could not update this order.",
        type: "error",
      });
    } finally {
      setUpdatingOrderId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Seller workspace</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            {salesOnly ? "Sales history" : "Orders"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {salesOnly
              ? "Orders with a recorded paid payment."
              : "Review your orders and update confirmed orders when shipped."}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadOrders()}
          disabled={isLoading}
          className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 text-sm font-semibold text-[#526157] disabled:opacity-60"
        >
          <RefreshCw aria-hidden="true" size={15} className={isLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-center text-sm text-[#81877f]">Loading orders...</div>
      ) : errorMessage ? (
        <div className="rounded-2xl border border-[#efddd5] bg-[#fffaf7] p-6">
          <p className="text-sm font-semibold text-[#965942]">{errorMessage}</p>
          <button type="button" onClick={() => void loadOrders()} className="mt-3 text-sm font-semibold text-primary">Try again</button>
        </div>
      ) : orders.length ? (
        <div className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-b border-[#eeece5] bg-[#fbfaf6] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#92978f]">
                <tr><th className="px-5 py-4">Product / buyer</th><th className="px-5 py-4">Order date</th><th className="px-5 py-4">Amount</th><th className="px-5 py-4">Payment</th><th className="px-5 py-4">Status</th>{!salesOnly ? <th className="px-5 py-4 text-right">Action</th> : null}</tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {orders.map((order) => (
                  <tr key={order.id} className="text-xs text-[#48554b]">
                    <td className="px-5 py-4"><span className="block font-semibold text-[#34483a]">{order.listing}</span><span className="mt-1 block text-[#92978f]">{order.buyer}</span></td>
                    <td className="whitespace-nowrap px-5 py-4 text-[#7c847b]">{new Date(order.createdAt).toLocaleDateString()}</td>
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#34483a]">{taka(order.amount)}</td>
                    <td className="px-5 py-4 capitalize">{order.paymentStatus}</td>
                    <td className="px-5 py-4"><span className="rounded-full bg-[#f5f4ee] px-2.5 py-1 capitalize text-[#69756a]">{order.status}</span></td>
                    {!salesOnly ? (
                      <td className="px-5 py-4 text-right">
                        {order.status === "confirmed" ? (
                          <button
                            type="button"
                            onClick={() => void markAsShipped(order)}
                            disabled={updatingOrderId === order.id}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-primary px-2.5 text-[11px] font-semibold text-primary-foreground disabled:opacity-60"
                          >
                            <Truck aria-hidden="true" size={13} />
                            {updatingOrderId === order.id ? "Updating..." : "Mark shipped"}
                          </button>
                        ) : <span className="text-[#92978f]">—</span>}
                      </td>
                    ) : null}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <p className="text-sm font-semibold text-[#526157]">
            {salesOnly ? "No paid sales recorded" : "No orders recorded"}
          </p>
          <p className="mt-2 text-xs text-[#92978f]">
            This list reflects real order records associated with your seller account.
          </p>
        </div>
      )}
    </div>
  );
}
