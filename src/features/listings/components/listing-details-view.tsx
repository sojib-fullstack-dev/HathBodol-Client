"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Eye,
  Heart,
  MapPin,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
} from "lucide-react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

type ListingDetail = {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
  category: string;
  categorySlug: string;
  views: number;
  createdAt: string;
  seller: {
    id: string;
    name: string;
    businessName: string | null;
    image: string | null;
    averageRating: number | null;
    reviewCount: number;
  };
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function ListingDetailsView({ listingId }: { listingId: string }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [listing, setListing] = useState<ListingDetail | null>(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isWishlisting, setIsWishlisting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;
    setIsLoading(true);
    fetch(`${apiUrl}/api/v1/listings/${listingId}`)
      .then(async (res) => {
        if (!res.ok) {
          throw new Error(res.status === 404 ? "Listing not found." : "Could not load listing.");
        }
        return (await res.json()) as ListingDetail;
      })
      .then((data) => {
        if (!active) return;
        setListing(data);
        setSelectedImage(0);
      })
      .catch((error) => {
        if (!active) return;
        setErrorMessage(
          error instanceof Error ? error.message : "Could not load listing.",
        );
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [listingId]);

  async function handleSaveToWishlist() {
    if (!session?.user) {
      toast.add({
        title: "Sign in required",
        description: "Please sign in to save items to your wishlist.",
        type: "info",
      });
      router.push("/sign-in");
      return;
    }

    setIsWishlisting(true);
    try {
      const response = await fetch(`${apiUrl}/api/v1/buyers/wishlist/${listingId}`, {
        method: "POST",
        credentials: "include",
      });
      const data = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(data.message ?? "Could not save to wishlist.");
      }
      toast.add({
        title: "Saved to wishlist",
        description: "You can view this item anytime in your buyer wishlist.",
        type: "success",
      });
    } catch (error) {
      toast.add({
        title: "Wishlist error",
        description:
          error instanceof Error ? error.message : "Could not save to wishlist.",
        type: "error",
      });
    } finally {
      setIsWishlisting(false);
    }
  }

  function handleBuyNow() {
    if (!session?.user) {
      toast.add({
        title: "Sign in required",
        description: "Please sign in before continuing to checkout.",
        type: "info",
      });
      router.push("/sign-in");
      return;
    }
    toast.add({
      title: "Checkout coming next",
      description: "Stripe payment & checkout flow will be connected here next.",
      type: "info",
    });
  }

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="aspect-[4/3] animate-pulse rounded-3xl bg-white" />
          <div className="h-96 animate-pulse rounded-3xl bg-white" />
        </div>
      </div>
    );
  }

  if (errorMessage || !listing) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-6">
        <h1 className="text-2xl font-semibold text-foreground">
          {errorMessage || "Listing not found"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          This listing may have been sold, removed, or is still awaiting approval.
        </p>
        <Link
          href="/browse"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          <ArrowLeft aria-hidden="true" size={16} />
          Back to browse
        </Link>
      </div>
    );
  }

  const activePhoto = listing.images[selectedImage] ?? listing.images[0];

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14">
      <Link
        href="/browse"
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Back to listings
      </Link>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
        <div className="space-y-4">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-border bg-[#e8e4da]">
            {activePhoto ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={activePhoto}
                alt={listing.title}
                className="h-full w-full object-cover"
              />
            ) : null}
            <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold capitalize text-foreground shadow-sm">
              {listing.condition}
            </span>
          </div>

          {listing.images.length > 1 ? (
            <div className="flex flex-wrap gap-3">
              {listing.images.map((img, index) => (
                <button
                  key={`${img}-${index}`}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`size-20 overflow-hidden rounded-2xl border-2 transition ${
                    selectedImage === index
                      ? "border-primary"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${listing.title} photo ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/categories/${listing.categorySlug}`}
                className="rounded-full bg-[#f0eee6] px-3 py-1 text-xs font-semibold text-[#a35f42]"
              >
                {listing.category}
              </Link>
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Eye aria-hidden="true" size={14} />
                {listing.views} views
              </span>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {listing.title}
            </h1>

            <p className="mt-3 text-3xl font-bold tracking-tight text-primary">
              {taka(listing.price)}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MapPin aria-hidden="true" size={15} className="text-primary" />
                {listing.location}
              </span>
              <span className="inline-flex items-center gap-1.5 capitalize">
                <ShieldCheck aria-hidden="true" size={15} className="text-primary" />
                Condition: {listing.condition}
              </span>
            </div>

            <div className="mt-6 border-t border-border pt-5">
              <h2 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Description
              </h2>
              <p className="mt-2 whitespace-pre-line text-sm leading-7 text-foreground/90">
                {listing.description}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleBuyNow}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95"
              >
                <ShoppingBag aria-hidden="true" size={17} />
                Buy Now
              </button>
              <button
                type="button"
                disabled={isWishlisting}
                onClick={handleSaveToWishlist}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background px-5 py-3.5 text-sm font-semibold text-foreground transition hover:border-primary/50 disabled:opacity-60"
              >
                <Heart aria-hidden="true" size={17} className="text-[#a35f42]" />
                {isWishlisting ? "Saving..." : "Wishlist"}
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-border bg-white p-6">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              Seller information
            </p>
            <div className="mt-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid size-11 place-items-center rounded-2xl bg-[#e6ede5] text-primary">
                  <Store aria-hidden="true" size={20} />
                </span>
                <div>
                  <p className="font-semibold text-foreground">
                    {listing.seller.businessName || listing.seller.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Verified HathBodol Seller
                  </p>
                </div>
              </div>
              {listing.seller.averageRating !== null ? (
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#927845]">
                    <Star aria-hidden="true" size={14} fill="currentColor" />
                    {listing.seller.averageRating}
                  </span>
                  <p className="text-xs text-muted-foreground">
                    {listing.seller.reviewCount}{" "}
                    {listing.seller.reviewCount === 1 ? "review" : "reviews"}
                  </p>
                </div>
              ) : (
                <span className="text-xs text-muted-foreground">New seller</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
