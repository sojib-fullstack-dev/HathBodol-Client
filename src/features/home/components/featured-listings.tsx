"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

type FeaturedListing = {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  category: string;
  condition: string;
  location: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function FeaturedListings() {
  const [listings, setListings] = useState<FeaturedListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;

    async function loadFeaturedListings() {
      try {
        const featuredResponse = await fetch(
          `${apiUrl}/api/v1/listings?featured=true&limit=4&sort=popular`,
        );
        if (!featuredResponse.ok) {
          throw new Error("Could not load featured listings.");
        }
        const featuredResult: unknown = await featuredResponse.json();
        if (
          !featuredResult ||
          typeof featuredResult !== "object" ||
          !("items" in featuredResult) ||
          !Array.isArray(featuredResult.items)
        ) {
          throw new Error("The featured listings response was invalid.");
        }

        let combined = featuredResult.items as FeaturedListing[];

        if (combined.length < 4) {
          const fallbackResponse = await fetch(
            `${apiUrl}/api/v1/listings?limit=8&sort=popular`,
          );
          if (fallbackResponse.ok) {
            const fallbackResult: unknown = await fallbackResponse.json();
            if (
              fallbackResult &&
              typeof fallbackResult === "object" &&
              "items" in fallbackResult &&
              Array.isArray(fallbackResult.items)
            ) {
              const existingIds = new Set(combined.map((item) => item.id));
              const extras = (fallbackResult.items as FeaturedListing[]).filter(
                (item) => !existingIds.has(item.id),
              );
              combined = [...combined, ...extras].slice(0, 4);
            }
          }
        }

        if (active) setListings(combined);
      } catch (error: unknown) {
        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Could not load featured listings.",
          );
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void loadFeaturedListings();
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="featured-listings" className="bg-background py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#a35f42]">
                FOUND A GOOD ONE
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
                Finds worth passing on
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                Approved community finds, selected by the HathBodol team.
              </p>
            </div>
            <Link
              href="/browse"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
            >
              Browse all listings <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </Reveal>

        {errorMessage ? (
          <p role="alert" className="mt-8 text-sm text-[#8a3c2b]">
            {errorMessage}
          </p>
        ) : isLoading ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="h-80 animate-pulse rounded-2xl border border-border bg-white" />
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-border bg-white p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Featured finds will appear here after an admin selects approved listings.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-4">
            {listings.map((listing, index) => (
              <Reveal key={listing.id} delay={index * 0.08}>
                <article className="group overflow-hidden rounded-2xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-28px_rgba(30,57,41,0.45)]">
                  <Link
                    href={`/listings/${listing.id}`}
                    className="relative block aspect-[1.22] overflow-hidden bg-[#e8e4da]"
                  >
                    {listing.images[0] ? (
                      <img
                        src={listing.images[0]}
                        alt={listing.title}
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      />
                    ) : null}
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold capitalize text-foreground shadow-sm">
                      {listing.condition}
                    </span>
                  </Link>
                  <div className="p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-[#a35f42]">
                        {listing.category}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin aria-hidden="true" size={13} />
                        {listing.location}
                      </span>
                    </div>
                    <Link
                      href={`/listings/${listing.id}`}
                      className="mt-2 block line-clamp-1 text-[17px] font-semibold tracking-tight text-foreground transition hover:text-primary"
                    >
                      {listing.title}
                    </Link>
                    <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
                      {listing.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
                      <p className="text-lg font-bold tracking-tight text-primary">
                        {taka(listing.price)}
                      </p>
                      <Link
                        href={`/listings/${listing.id}`}
                        className="rounded-full border border-border px-3.5 py-2 text-xs font-semibold text-foreground transition hover:border-primary hover:bg-primary hover:text-white"
                      >
                        View details
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
