"use client";

import { useCallback, useEffect, useState } from "react";
import { RefreshCw, Search, Star, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";

type AdminReview = {
  id: string;
  orderId: string;
  reviewerName: string;
  sellerName: string;
  listingTitle: string;
  rating: number;
  comment: string;
  createdAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const ratingFilters = ["all", "5", "4", "3", "2", "1"] as const;

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export default function AdminReviewsPage() {
  const [reviews, setReviews] = useState<AdminReview[]>([]);
  const [ratingFilter, setRatingFilter] =
    useState<(typeof ratingFilters)[number]>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadReviews = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams();
      if (ratingFilter !== "all") params.set("rating", ratingFilter);
      if (searchQuery.trim()) params.set("search", searchQuery.trim());
      const query = params.toString() ? `?${params.toString()}` : "";

      const response = await fetch(`${apiUrl}/api/v1/admin/reviews${query}`, {
        credentials: "include",
      });
      const data = await readApiResponse<AdminReview[] | { message?: string }>(
        response,
      );
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) ? data.message : undefined) ??
            "Could not load reviews.",
        );
      }
      setReviews(Array.isArray(data) ? data : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load reviews.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [ratingFilter, searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadReviews();
    }, 200);
    return () => clearTimeout(timer);
  }, [loadReviews]);

  async function handleDeleteReview(review: AdminReview) {
    if (
      !window.confirm(
        `Remove review by "${review.reviewerName}" for "${review.listingTitle}"?`,
      )
    ) {
      return;
    }

    setIsDeleting(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/reviews/${review.id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not delete review.");
      }
      toast.add({
        title: "Review removed",
        description: "The review has been deleted from the marketplace.",
        type: "success",
      });
      await loadReviews();
    } catch (error) {
      toast.add({
        title: "Delete failed",
        description:
          error instanceof Error ? error.message : "Could not delete review.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Trust &amp; moderation</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Reviews
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Inspect buyer feedback and remove abusive or fraudulent reviews.
          </p>
        </div>

        <button
          type="button"
          onClick={loadReviews}
          disabled={isLoading || isDeleting}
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
          {ratingFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setRatingFilter(filter)}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                ratingFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "border border-[#e6e3d9] bg-[#fbfaf6] text-[#526157] hover:border-primary/40"
              }`}
            >
              {filter === "all" ? (
                "All ratings"
              ) : (
                <>
                  {filter}
                  <Star aria-hidden="true" size={11} fill="currentColor" />
                </>
              )}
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
            placeholder="Search comment, buyer, listing..."
            aria-label="Search reviews"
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
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-40 animate-pulse rounded-2xl border border-[#e8e6dd] bg-white"
            />
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f1f0e8] text-primary">
            <Star aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-[#23372b]">
            No reviews found
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Submitted buyer reviews will appear here for moderation.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-[#23372b]">
                      {review.listingTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#8a9188]">
                      By {review.reviewerName} · Seller: {review.sellerName}
                    </p>
                  </div>
                  <div
                    aria-label={`${review.rating} out of 5 stars`}
                    className="flex shrink-0 items-center gap-0.5 text-[#ba704c]"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        aria-hidden="true"
                        size={14}
                        fill={index < review.rating ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-sm leading-6 text-[#3d4a40]">
                  &ldquo;{review.comment}&rdquo;
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#eeece5] pt-3.5">
                <span className="text-xs text-[#8a9188]">
                  {new Date(review.createdAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </span>
                <button
                  type="button"
                  onClick={() => handleDeleteReview(review)}
                  disabled={isDeleting}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#ead4cb] bg-[#fbf1ed] px-3 py-1.5 text-xs font-semibold text-[#8a3c2b] transition hover:bg-[#f6e3dc] disabled:opacity-60"
                >
                  <Trash2 aria-hidden="true" size={13} />
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

