"use client";

import { useCallback, useEffect, useState } from "react";
import { Heart, Trash2 } from "lucide-react";
import { toast } from "@/components/ui/toast";
import type { BuyerWishlistItem } from "@/features/dashboard/buyer/data/buyer-overview-data";
import { buyerApi } from "@/features/dashboard/buyer/lib/buyer-api";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function BuyerWishlistPage() {
  const [items, setItems] = useState<BuyerWishlistItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState("");

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await buyerApi<BuyerWishlistItem[]>("/wishlist"));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not load wishlist.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadItems);
  }, [loadItems]);

  async function removeItem(id: string) {
    setRemovingId(id);
    setError("");
    try {
      await buyerApi(`/wishlist/${id}`, { method: "DELETE" });
      setItems((current) => current.filter((item) => item.id !== id));
      toast.add({
        title: "Removed from wishlist",
        description: "The item is no longer in your saved list.",
        type: "success",
      });
    } catch (reason) {
      const message =
        reason instanceof Error ? reason.message : "Could not remove item.";
      setError(message);
      toast.add({
        title: "Could not remove item",
        description: message,
        type: "error",
      });
    } finally {
      setRemovingId("");
    }
  }

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Saved for later</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">Wishlist</h1>
        <p className="mt-2 text-sm text-muted-foreground">{items.length} active items saved.</p>
      </header>
      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {loading ? (
        <p className="rounded-2xl border bg-white p-8 text-center text-sm">Loading wishlist...</p>
      ) : items.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <li key={item.id} className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
              {item.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.image} alt="" className="h-44 w-full object-cover" />
              ) : (
                <div className="grid h-44 place-items-center bg-[#f5f4ee] text-[#9aa196]">
                  <Heart aria-hidden="true" size={30} />
                </div>
              )}
              <div className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="font-semibold text-[#34483a]">{item.title}</h2>
                  <p className="shrink-0 text-sm font-semibold text-primary">{taka(item.price)}</p>
                </div>
                <p className="mt-2 text-xs text-[#81877f]">{item.condition} · {item.location}</p>
                <p className="mt-1 text-xs text-[#81877f]">Seller: {item.seller}</p>
                <button
                  type="button"
                  disabled={removingId === item.id}
                  onClick={() => void removeItem(item.id)}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#9a5c48] disabled:opacity-50"
                >
                  <Trash2 aria-hidden="true" size={15} />
                  {removingId === item.id ? "Removing..." : "Remove"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center text-sm text-[#81877f]">
          Your wishlist is empty.
        </p>
      )}
    </section>
  );
}
