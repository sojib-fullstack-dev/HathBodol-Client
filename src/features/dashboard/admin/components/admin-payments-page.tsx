"use client";

import { useCallback, useEffect, useState } from "react";
import { CreditCard, RefreshCw, Search } from "lucide-react";

type PaymentItem = {
  id: string;
  transactionId: string;
  orderId: string;
  buyerName: string;
  sellerName: string;
  amount: number;
  method: string;
  status: "pending" | "paid" | "failed" | "refunded" | "refund-required";
  refundRequired?: boolean;
  createdAt: string;
};

type PaymentsResponse = {
  totalRevenue: number;
  totalCount: number;
  payments: PaymentItem[];
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const statusFilters = [
  "all",
  "paid",
  "pending",
  "failed",
  "refunded",
  "refund-required",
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

function statusBadge(status: PaymentItem["status"]) {
  if (status === "paid") return "bg-[#edf5eb] text-[#397248]";
  if (
    status === "failed" ||
    status === "refunded" ||
    status === "refund-required"
  ) {
    return "bg-[#f8ece5] text-[#9a5c48]";
  }
  return "bg-[#fff4df] text-[#9b6b18]";
}

function readablePaymentStatus(status: PaymentItem["status"]) {
  return status === "refund-required" ? "Refund required" : status;
}

export default function AdminPaymentsPage() {
  const [data, setData] = useState<PaymentsResponse>({
    totalRevenue: 0,
    totalCount: 0,
    payments: [],
  });
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusFilters)[number]>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const loadPayments = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams();
      if (statusFilter !== "all") params.set("status", statusFilter);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      const query = params.toString() ? `?${params.toString()}` : "";

      const response = await fetch(`${apiUrl}/api/v1/admin/payments${query}`, {
        credentials: "include",
      });
      const payload = await readApiResponse<
        PaymentsResponse | { message?: string }
      >(response);
      if (!response.ok) {
        throw new Error(
          ("message" in payload ? payload.message : undefined) ??
            "Could not load payments.",
        );
      }
      if ("payments" in payload) {
        setData(payload);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load payments.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [statusFilter, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadPayments();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadPayments]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Revenue &amp; ledger</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Payments
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Track platform transactions, payment methods, and verified revenue.
          </p>
        </div>

        <button
          type="button"
          onClick={loadPayments}
          disabled={isLoading}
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

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8a9188]">
            Verified Revenue
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-primary">
            {taka(data.totalRevenue)}
          </p>
        </div>
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#8a9188]">
            Transactions Shown
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-[#23372b]">
            {data.totalCount}
          </p>
        </div>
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
            placeholder="Search transaction, order, user..."
            aria-label="Search payments"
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
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-16 animate-pulse rounded-2xl border border-[#e8e6dd] bg-white"
            />
          ))}
        </div>
      ) : data.payments.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f1f0e8] text-primary">
            <CreditCard aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-[#23372b]">
            No payment transactions yet
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Completed checkout transactions will be recorded and listed here.
          </p>
        </div>
      ) : (
        <section className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="bg-[#fbfaf6] text-[10px] uppercase tracking-[0.08em] text-[#92978f]">
                <tr>
                  <th className="px-5 py-3.5 font-semibold sm:px-6">Transaction</th>
                  <th className="px-4 py-3.5 font-semibold">Order</th>
                  <th className="px-4 py-3.5 font-semibold">Buyer / Seller</th>
                  <th className="px-4 py-3.5 font-semibold">Method</th>
                  <th className="px-4 py-3.5 font-semibold">Amount</th>
                  <th className="px-4 py-3.5 font-semibold">Status</th>
                  <th className="px-5 py-3.5 font-semibold sm:px-6">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {data.payments.map((payment) => (
                  <tr key={payment.id} className="text-[#48554b]">
                    <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#23372b] sm:px-6">
                      {payment.transactionId}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 text-[#69756a]">
                      {payment.orderId ? `#${payment.orderId.slice(-6).toUpperCase()}` : "—"}
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-[#23372b]">{payment.buyerName}</p>
                      <p className="mt-0.5 text-[11px] text-[#8a9188]">
                        Seller: {payment.sellerName}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 uppercase text-[#69756a]">
                      {payment.method}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4 font-semibold text-[#23372b]">
                      {taka(payment.amount)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[11px] font-semibold capitalize ${statusBadge(payment.status)}`}
                      >
                        {readablePaymentStatus(payment.status)}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 text-[#7c847b] sm:px-6">
                      {new Date(payment.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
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

