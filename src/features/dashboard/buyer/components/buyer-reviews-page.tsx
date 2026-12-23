"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import type { BuyerReview } from "@/features/dashboard/buyer/data/buyer-overview-data";
import { buyerApi } from "@/features/dashboard/buyer/lib/buyer-api";

export default function BuyerReviewsPage() {
  const [reviews, setReviews] = useState<BuyerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setReviews(await buyerApi<BuyerReview[]>("/reviews"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load reviews.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadReviews);
  }, [loadReviews]);

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Your feedback</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">My reviews</h1>
        <p className="mt-2 text-sm text-muted-foreground">Reviews you have left for completed purchases.</p>
      </header>
      {loading ? (
        <p className="rounded-2xl border bg-white p-8 text-center text-sm">Loading reviews...</p>
      ) : error ? (
        <p role="alert" className="rounded-2xl border bg-white p-8 text-center text-sm text-red-700">{error}</p>
      ) : reviews.length ? (
        <ul className="space-y-3">
          {reviews.map((review) => (
            <li key={review.id} className="rounded-2xl border border-[#e8e6dd] bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <Link href={`/dashboard/buyer/orders/${review.orderId}`} className="font-semibold text-[#34483a] hover:text-primary">
                    {review.listing}
                  </Link>
                  <p className="mt-1 text-xs text-[#81877f]">Seller: {review.seller}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#927845]">
                  <Star aria-hidden="true" size={15} fill="currentColor" />
                  {review.rating}/5
                </span>
              </div>
              {review.comment && <p className="mt-3 text-sm leading-6 text-[#737b72]">{review.comment}</p>}
              <time dateTime={review.createdAt} className="mt-3 block text-xs text-[#92978f]">
                {new Intl.DateTimeFormat("en-BD", { dateStyle: "medium" }).format(new Date(review.createdAt))}
              </time>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center text-sm text-[#81877f]">
          No reviews yet. After a paid order is delivered, you can review it from its order details.
        </p>
      )}
    </section>
  );
}
