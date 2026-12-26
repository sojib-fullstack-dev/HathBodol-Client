"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowLeft, CreditCard, LockKeyhole, ShieldCheck } from "lucide-react";
import { authClient } from "@/lib/auth-client";

type ListingDetail = {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  location: string;
  seller: {
    id: string;
    name: string;
    businessName: string | null;
  };
};

type InitiatePaymentResponse = {
  orderId?: string;
  transactionId?: string;
  checkoutUrl?: string;
  message?: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", {
    maximumFractionDigits: 0,
  }).format(value)}`;
}

function getMessage(value: unknown, fallback: string) {
  if (
    typeof value === "object" &&
    value !== null &&
    "message" in value &&
    typeof value.message === "string"
  ) {
    return value.message;
  }
  return fallback;
}

function localReturnPath(path: string) {
  return path.startsWith("/") && !path.startsWith("//") ? path : "/";
}

export default function CheckoutPage({ listingId }: { listingId: string }) {
  const { data: session, isPending: isSessionPending } = authClient.useSession();
  const [listingState, setListingState] = useState<{
    id: string;
    listing?: ListingDetail;
    error?: string;
  }>({ id: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!listingId) return;

    const controller = new AbortController();
    fetch(`${apiUrl}/api/v1/listings/${encodeURIComponent(listingId)}`, {
      signal: controller.signal,
    })
      .then(async (response) => {
        const data: unknown = await response.json();
        if (!response.ok) {
          throw new Error(getMessage(data, "Could not load this listing."));
        }
        return data as ListingDetail;
      })
      .then((data) => setListingState({ id: listingId, listing: data }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setListingState({
          id: listingId,
          error:
            error instanceof Error
              ? error.message
              : "Could not load this listing.",
        });
      });
    return () => controller.abort();
  }, [listingId]);

  const listing = listingState.id === listingId ? listingState.listing : null;
  const listingError =
    listingState.id === listingId ? listingState.error : undefined;
  const isLoading = Boolean(listingId) && listingState.id !== listingId;

  async function startPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!listing || !session?.user) return;

    setIsSubmitting(true);
    setErrorMessage("");
    try {
      const formData = new FormData(event.currentTarget);
      const response = await fetch(`${apiUrl}/api/v1/payments/initiate`, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          listingId: listing.id,
          phone: String(formData.get("phone") ?? ""),
          address: String(formData.get("address") ?? ""),
          city: String(formData.get("city") ?? ""),
          postalCode: String(formData.get("postalCode") ?? ""),
        }),
      });
      const data: unknown = await response.json();
      if (!response.ok) {
        throw new Error(getMessage(data, "Could not start payment."));
      }
      const result = data as InitiatePaymentResponse;
      if (!result.checkoutUrl) {
        throw new Error("The payment gateway did not return a checkout URL.");
      }
      window.location.assign(result.checkoutUrl);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not start payment.",
      );
      setIsSubmitting(false);
    }
  }

  const checkoutPath = localReturnPath(
    `/checkout?listingId=${encodeURIComponent(listingId)}`,
  );
  const signInPath = `/sign-in?returnTo=${encodeURIComponent(checkoutPath)}`;
  const signUpPath = `/sign-up?returnTo=${encodeURIComponent(checkoutPath)}`;
  const ownListing = Boolean(
    listing && session?.user.id && listing.seller.id === session.user.id,
  );

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14">
      <Link
        href={listing ? `/listings/${listing.id}` : "/browse"}
        className="inline-flex items-center gap-2 text-sm font-semibold text-primary"
      >
        <ArrowLeft aria-hidden="true" size={16} />
        Back to listing
      </Link>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
        <section className="rounded-3xl border border-border bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-[#e6ede5] text-primary">
              <LockKeyhole aria-hidden="true" size={20} />
            </span>
            <div>
              <p className="text-sm font-semibold text-primary">Secure checkout</p>
              <h1 className="text-2xl font-semibold tracking-tight text-foreground">
                Delivery details
              </h1>
            </div>
          </div>

          {isLoading || isSessionPending ? (
            <p className="mt-8 rounded-2xl bg-[#f8f7f2] p-6 text-sm text-muted-foreground">
              Loading checkout...
            </p>
          ) : !listingId ? (
            <div className="mt-8 rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
              No listing was selected for checkout.
            </div>
          ) : listingError && !listing ? (
            <div className="mt-8 rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
              {listingError}
            </div>
          ) : !session?.user ? (
            <div className="mt-8 rounded-2xl bg-[#f8f7f2] p-6">
              <h2 className="font-semibold text-foreground">Sign in to continue</h2>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Sign in or create an account to pay for this item. You will return
                here afterward.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={signInPath}
                  className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  Sign in
                </Link>
                <Link
                  href={signUpPath}
                  className="rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground"
                >
                  Create account
                </Link>
              </div>
            </div>
          ) : ownListing ? (
            <p className="mt-8 rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
              You cannot purchase your own listing.
            </p>
          ) : (
            <form onSubmit={startPayment} className="mt-7 space-y-5">
              <p className="text-sm leading-6 text-muted-foreground">
                Enter where the seller can deliver your purchase. These details
                are securely sent to SSLCommerz to start payment.
              </p>
              <div>
                <label htmlFor="checkout-phone" className="mb-2 block text-sm font-medium text-foreground">
                  Phone number
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  minLength={7}
                  maxLength={25}
                  defaultValue={session.user.phone ?? ""}
                  placeholder="+880 1XXX-XXXXXX"
                  className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div>
                <label htmlFor="checkout-address" className="mb-2 block text-sm font-medium text-foreground">
                  Delivery address
                </label>
                <input
                  id="checkout-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  required
                  minLength={5}
                  maxLength={250}
                  defaultValue={session.user.address ?? ""}
                  placeholder="House, road, and area"
                  className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkout-city" className="mb-2 block text-sm font-medium text-foreground">
                    City
                  </label>
                  <input
                    id="checkout-city"
                    name="city"
                    type="text"
                    autoComplete="address-level2"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Dhaka"
                    className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                  />
                </div>
                <div>
                  <label htmlFor="checkout-postal" className="mb-2 block text-sm font-medium text-foreground">
                    Postal code
                  </label>
                  <input
                    id="checkout-postal"
                    name="postalCode"
                    type="text"
                    autoComplete="postal-code"
                    required
                    minLength={3}
                    maxLength={20}
                    placeholder="1000"
                    className="h-12 w-full rounded-xl border border-border bg-white px-4 text-sm outline-none focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
                  />
                </div>
              </div>

              {errorMessage ? (
                <p role="alert" className="rounded-xl border border-[#ead4cb] bg-[#fbf1ed] p-3 text-sm text-[#8a3c2b]">
                  {errorMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <CreditCard aria-hidden="true" size={17} />
                {isSubmitting ? "Connecting to SSLCommerz..." : "Continue to payment"}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                <ShieldCheck aria-hidden="true" size={14} />
                Your payment is verified securely by SSLCommerz.
              </p>
            </form>
          )}
        </section>

        <aside className="rounded-3xl border border-border bg-white p-6">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Order summary
          </h2>
          {listing ? (
            <>
              <div className="mt-5 flex gap-4">
                <div className="size-20 shrink-0 overflow-hidden rounded-2xl bg-[#f1f0e8]">
                  {listing.images[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={listing.images[0]}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </div>
                <div className="min-w-0">
                  <h3 className="line-clamp-2 font-semibold text-foreground">
                    {listing.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Sold by {listing.seller.businessName || listing.seller.name}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{listing.location}</p>
                </div>
              </div>
              <div className="mt-6 flex justify-between border-t border-border pt-5 text-sm">
                <span className="text-muted-foreground">Total</span>
                <span className="font-bold text-foreground">{taka(listing.price)}</span>
              </div>
            </>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">
              The selected listing details could not be loaded.
            </p>
          )}
          <p className="mt-5 text-xs leading-5 text-muted-foreground">
            The listing is reserved for 15 minutes after payment starts. The final
            order is confirmed only after the payment is verified.
          </p>
        </aside>
      </div>
    </div>
  );
}
