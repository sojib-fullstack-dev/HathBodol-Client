"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, ChevronLeft, ChevronRight, Package, RefreshCw, Star, X } from "lucide-react";
import { toast } from "@/components/ui/toast";

type ListingStatus = "pending" | "approved" | "rejected" | "sold";
type AdminListing = {
  id: string;
  title: string;
  description: string;
  image: string | null;
  price: number;
  condition: string;
  location: string;
  status: ListingStatus;
  isFeatured: boolean;
  seller: string;
  category: string;
  createdAt: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const filters = ["all", "pending", "approved", "rejected", "sold"] as const;
const PAGE_SIZE = 10;

type PaginatedListingsResponse = {
  items: AdminListing[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

function statusColor(status: ListingStatus) {
  if (status === "approved") return "bg-[#edf5eb] text-[#397248]";
  if (status === "rejected") return "bg-[#f8ece5] text-[#9a5c48]";
  if (status === "sold") return "bg-[#edf2f7] text-[#4c6c8c]";
  return "bg-[#fff4df] text-[#9b6b18]";
}

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function AdminListingsPage() {
  const [listings, setListings] = useState<AdminListing[]>([]);
  const [selectedStatus, setSelectedStatus] =
    useState<(typeof filters)[number]>("pending");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadListings = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams();
      if (selectedStatus !== "all") params.set("status", selectedStatus);
      params.set("page", String(page));
      params.set("limit", String(PAGE_SIZE));
      const response = await fetch(
        `${apiUrl}/api/v1/admin/listings?${params.toString()}`,
        {
          credentials: "include",
        },
      );
      const data = await readApiResponse<
        PaginatedListingsResponse | AdminListing[] | { message?: string }
      >(response);
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) && "message" in data ? data.message : undefined) ??
            "Could not load listings.",
        );
      }
      if (Array.isArray(data)) {
        setListings(data);
        setTotal(data.length);
        setTotalPages(1);
      } else if ("items" in data) {
        setListings(data.items);
        setTotal(data.total);
        setTotalPages(data.totalPages);
        if (data.page !== page) setPage(data.page);
      }
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load listings.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [selectedStatus, page]);

  useEffect(() => {
    void Promise.resolve().then(loadListings);
  }, [loadListings]);

  async function reviewListing(listing: AdminListing, status: "approved" | "rejected") {
    if (!window.confirm(`${status === "approved" ? "Approve" : "Reject"} "${listing.title}"?`)) {
      return;
    }
    setIsUpdating(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/listings/${listing.id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not update listing status.");
      }
      toast.add({
        title: status === "approved" ? "Listing approved" : "Listing rejected",
        description: `"${listing.title}" was ${status}.`,
        type: "success",
      });
      await loadListings();
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error ? error.message : "Could not update listing status.",
        type: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  async function toggleFeatured(listing: AdminListing) {
    const isFeatured = !listing.isFeatured;
    setIsUpdating(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/listings/${listing.id}/featured`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isFeatured }),
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not update featured status.");
      }
      toast.add({
        title: isFeatured ? "Listing featured" : "Feature removed",
        description: `"${listing.title}" was ${isFeatured ? "added to" : "removed from"} home page highlights.`,
        type: "success",
      });
      await loadListings();
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error ? error.message : "Could not update featured status.",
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
          <p className="text-sm font-medium text-primary">Admin management</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Listing moderation
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Review seller submissions before they appear in the marketplace.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadListings()}
          disabled={isLoading}
          className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 text-sm font-semibold text-[#526157] shadow-sm disabled:opacity-60"
        >
          <RefreshCw aria-hidden="true" size={16} className={isLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => {
              setSelectedStatus(status);
              setPage(1);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
              selectedStatus === status
                ? "bg-primary text-primary-foreground"
                : "border border-[#e6e3d9] bg-white text-[#68746a]"
            }`}
          >
            {status === "all" ? "All listings" : status}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center text-sm text-[#81877f]">
          Loading listings...
        </div>
      ) : errorMessage ? (
        <div className="rounded-2xl border border-[#efddd5] bg-[#fffaf7] p-6 text-center">
          <p className="text-sm font-semibold text-[#965942]">{errorMessage}</p>
          <button
            type="button"
            onClick={() => void loadListings()}
            className="mt-3 rounded-xl border border-[#e6e3d9] bg-white px-4 py-2 text-sm font-semibold text-[#526157]"
          >
            Try again
          </button>
        </div>
      ) : listings.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <Package aria-hidden="true" size={26} className="mx-auto text-[#a2a99f]" />
          <p className="mt-3 text-sm font-semibold text-[#526157]">
            No {selectedStatus === "all" ? "" : selectedStatus} listings
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[900px] text-left">
              <thead className="border-b border-[#eeece5] bg-[#fbfaf6] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#92978f]">
                <tr>
                  <th className="px-5 py-4">Listing</th>
                  <th className="px-5 py-4">Seller / category</th>
                  <th className="px-5 py-4">Price</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {listings.map((listing) => (
                  <tr key={listing.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {listing.image ? (
                          <img src={listing.image} alt="" className="size-12 rounded-lg object-cover" />
                        ) : (
                          <span className="grid size-12 place-items-center rounded-lg bg-[#edf0e8] text-[#526c55]">
                            <Package aria-hidden="true" size={18} />
                          </span>
                        )}
                        <span className="max-w-xs">
                          <span className="block truncate text-sm font-semibold text-[#39483d]">
                            {listing.title}
                          </span>
                          <span className="mt-1 block text-xs text-[#92978f]">
                            {listing.condition} · {listing.location}
                          </span>
                          <span className="mt-1 block text-[11px] text-[#92978f]">
                            Submitted {new Date(listing.createdAt).toLocaleDateString()}
                          </span>
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#68746a]">
                      <span className="block font-medium text-[#39483d]">{listing.seller}</span>
                      <span className="mt-1 block">{listing.category}</span>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-[#39483d]">
                      {taka(listing.price)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusColor(listing.status)}`}>
                        {listing.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      {listing.status === "pending" ? (
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => void reviewListing(listing, "approved")}
                            disabled={isUpdating}
                            className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50"
                            aria-label={`Approve ${listing.title}`}
                          >
                            <Check aria-hidden="true" size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void reviewListing(listing, "rejected")}
                            disabled={isUpdating}
                            className="grid size-9 place-items-center rounded-lg border border-[#e8cfc4] text-[#9a5c48] disabled:opacity-50"
                            aria-label={`Reject ${listing.title}`}
                          >
                            <X aria-hidden="true" size={16} />
                          </button>
                        </div>
                      ) : listing.status === "approved" ? (
                        <button
                          type="button"
                          onClick={() => void toggleFeatured(listing)}
                          disabled={isUpdating}
                          className={`ml-auto inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-semibold disabled:opacity-50 ${
                            listing.isFeatured
                              ? "border-[#ead8ad] bg-[#fff4df] text-[#9b6b18]"
                              : "border-[#e6e3d9] text-[#68746a]"
                          }`}
                        >
                          <Star
                            aria-hidden="true"
                            size={13}
                            fill={listing.isFeatured ? "currentColor" : "none"}
                          />
                          {listing.isFeatured ? "Featured" : "Feature"}
                        </button>
                      ) : (
                        <span className="block text-right text-xs text-[#92978f]">Reviewed</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#eeece5] bg-[#fbfaf6] px-5 py-3.5 text-xs text-[#68746a] sm:flex-row">
            <span>
              Showing {(page - 1) * PAGE_SIZE + 1}–
              {Math.min(page * PAGE_SIZE, total)} of {total} listings
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPage((current) => Math.max(1, current - 1))}
                disabled={page <= 1 || isLoading}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e6e3d9] bg-white px-3 py-1.5 font-semibold text-[#39483d] transition hover:border-primary/40 disabled:opacity-50"
              >
                <ChevronLeft aria-hidden="true" size={14} />
                Previous
              </button>
              <span className="px-2 font-medium text-[#39483d]">
                Page {page} of {totalPages}
              </span>
              <button
                type="button"
                onClick={() =>
                  setPage((current) => Math.min(totalPages, current + 1))
                }
                disabled={page >= totalPages || isLoading}
                className="inline-flex items-center gap-1 rounded-lg border border-[#e6e3d9] bg-white px-3 py-1.5 font-semibold text-[#39483d] transition hover:border-primary/40 disabled:opacity-50"
              >
                Next
                <ChevronRight aria-hidden="true" size={14} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
