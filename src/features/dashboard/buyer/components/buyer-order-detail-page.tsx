"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Printer, Star } from "lucide-react";
import { toast } from "@/components/ui/toast";
import type { BuyerOrderDetail } from "@/features/dashboard/buyer/data/buyer-overview-data";
import { buyerApi } from "@/features/dashboard/buyer/lib/buyer-api";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function BuyerOrderDetailPage({ orderId }: { orderId: string }) {
  const router = useRouter();
  const [order, setOrder] = useState<BuyerOrderDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const loadOrder = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setOrder(await buyerApi<BuyerOrderDetail>(`/orders/${orderId}`));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load order.");
    } finally {
      setLoading(false);
    }
  }, [orderId]);

  useEffect(() => {
    void Promise.resolve().then(loadOrder);
  }, [loadOrder]);

  async function markDelivered() {
    setBusy(true);
    setError("");
    try {
      await buyerApi(`/orders/${orderId}/delivered`, { method: "PATCH" });
      await loadOrder();
      router.refresh();
      toast.add({
        title: "Order updated",
        description: "Your order is marked as delivered.",
        type: "success",
      });
    } catch (reason) {
      const message =
        reason instanceof Error ? reason.message : "Could not update order.";
      setError(message);
      toast.add({
        title: "Could not update order",
        description: message,
        type: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  async function submitReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await buyerApi(`/orders/${orderId}/review`, {
        method: "POST",
        body: JSON.stringify({ rating, comment }),
      });
      await loadOrder();
      toast.add({
        title: "Review submitted",
        description: "Thank you for sharing your experience.",
        type: "success",
      });
    } catch (reason) {
      const message =
        reason instanceof Error ? reason.message : "Could not submit review.";
      setError(message);
      toast.add({
        title: "Could not submit review",
        description: message,
        type: "error",
      });
    } finally {
      setBusy(false);
    }
  }

  if (loading) {
    return <p className="rounded-2xl border bg-white p-8 text-center text-sm">Loading order...</p>;
  }
  if (error && !order) {
    return <p role="alert" className="rounded-2xl border bg-white p-8 text-center text-sm text-red-700">{error}</p>;
  }
  if (!order) return null;

  return (
    <div className="space-y-6">
      <Link
        href="/dashboard/buyer/orders"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Back to orders
      </Link>
      <section className="rounded-2xl border border-[#e8e6dd] bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-[#81877f]">Order {order.id}</p>
            <h1 className="mt-1 text-2xl font-semibold text-[#23372b]">
              {order.listing?.title ?? "Listing unavailable"}
            </h1>
            <p className="mt-2 text-sm text-[#737b72]">Sold by {order.seller}</p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-xl border border-[#e6e3d9] px-3 py-2 text-sm font-semibold text-[#526157]"
          >
            <Printer aria-hidden="true" size={15} />
            Print receipt
          </button>
        </div>
        <dl className="mt-6 grid gap-4 border-t border-[#eeece5] pt-5 sm:grid-cols-3">
          <div><dt className="text-xs text-[#81877f]">Order status</dt><dd className="mt-1 font-semibold capitalize text-[#34483a]">{order.status}</dd></div>
          <div><dt className="text-xs text-[#81877f]">Payment status</dt><dd className="mt-1 font-semibold capitalize text-[#34483a]">{order.paymentStatus}</dd></div>
          <div><dt className="text-xs text-[#81877f]">Total paid</dt><dd className="mt-1 font-semibold text-[#34483a]">{taka(order.amount)}</dd></div>
        </dl>
        {order.listing?.description && (
          <p className="mt-5 border-t border-[#eeece5] pt-5 text-sm leading-6 text-[#737b72]">
            {order.listing.description}
          </p>
        )}
        <p className="mt-4 text-xs text-[#92978f]">
          Placed {new Intl.DateTimeFormat("en-BD", { dateStyle: "medium" }).format(new Date(order.createdAt))}
          {" · "}Last updated {new Intl.DateTimeFormat("en-BD", { dateStyle: "medium" }).format(new Date(order.updatedAt))}
        </p>
        {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
        {order.status === "shipped" && order.paymentStatus === "paid" && (
          <button
            type="button"
            disabled={busy}
            onClick={() => void markDelivered()}
            className="mt-6 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {busy ? "Updating..." : "Mark as delivered"}
          </button>
        )}
      </section>

      {order.review ? (
        <section className="rounded-2xl border border-[#e8e6dd] bg-white p-5">
          <h2 className="font-semibold text-[#34483a]">Your review</h2>
          <p className="mt-2 inline-flex items-center gap-2 text-sm text-[#927845]">
            <Star aria-hidden="true" size={16} fill="currentColor" />
            {order.review.rating} out of 5
          </p>
          {order.review.comment && <p className="mt-2 text-sm text-[#737b72]">{order.review.comment}</p>}
        </section>
      ) : order.status === "delivered" && order.paymentStatus === "paid" ? (
        <form onSubmit={submitReview} className="space-y-4 rounded-2xl border border-[#e8e6dd] bg-white p-5">
          <h2 className="font-semibold text-[#34483a]">Review this purchase</h2>
          <label className="block text-sm font-medium text-[#526157]">
            Rating
            <select
              value={rating}
              onChange={(event) => setRating(Number(event.target.value))}
              className="mt-2 block h-10 w-full rounded-xl border border-[#e6e3d9] bg-white px-3 sm:max-w-48"
            >
              {[5, 4, 3, 2, 1].map((value) => <option key={value} value={value}>{value} stars</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium text-[#526157]">
            Comment
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={1000}
              rows={4}
              className="mt-2 block w-full rounded-xl border border-[#e6e3d9] p-3"
              placeholder="Share your experience (optional)"
            />
          </label>
          <button disabled={busy} className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60">
            {busy ? "Submitting..." : "Submit review"}
          </button>
        </form>
      ) : null}
    </div>
  );
}
