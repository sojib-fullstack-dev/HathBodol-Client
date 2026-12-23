import { Star } from "lucide-react";
import type { BuyerDashboardData } from "@/features/dashboard/buyer/data/buyer-overview-data";

export default function BuyerRecentReviewsCard({
  reviews,
}: {
  reviews: BuyerDashboardData["recentReviews"];
}) {
  return (
    <section
      aria-labelledby="buyer-recent-reviews-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
    >
      <div className="border-b border-[#eeece5] px-5 py-4 sm:px-6">
        <h2
          id="buyer-recent-reviews-heading"
          className="text-sm font-semibold text-[#2d3d32]"
        >
          Recent reviews
        </h2>
        <p className="mt-1 text-xs text-[#8a9188]">
          Feedback you&apos;ve shared with the community
        </p>
      </div>
      <ul className="divide-y divide-[#f0eee8] px-5 sm:px-6">
        {reviews.map((review) => (
          <li key={review.id} className="py-4">
            <div className="flex items-center justify-between gap-3">
              <p className="truncate text-xs font-semibold text-[#34483a]">
                {review.item}
              </p>
              <span
                className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[#927845]"
                aria-label={`${review.rating} out of 5 stars`}
              >
                <Star aria-hidden="true" size={14} fill="currentColor" />
                {review.rating}/5
              </span>
            </div>
            {review.comment && (
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#737b72]">
                {review.comment}
              </p>
            )}
            <time
              className="mt-2 block text-[11px] text-[#92978f]"
              dateTime={review.createdAt}
            >
              {new Intl.DateTimeFormat("en-BD", {
                day: "numeric",
                month: "short",
                year: "numeric",
              }).format(new Date(review.createdAt))}
            </time>
          </li>
        ))}
        {reviews.length === 0 && (
          <li className="py-10 text-center text-sm text-[#81877f]">
            You haven&apos;t reviewed any purchases yet.
          </li>
        )}
      </ul>
    </section>
  );
}
