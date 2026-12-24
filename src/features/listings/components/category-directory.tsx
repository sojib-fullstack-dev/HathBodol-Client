"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Tags } from "lucide-react";
import { homeCategories } from "@/features/home/data/home-data";

type PublicCategory = {
  id: string;
  name: string;
  description?: string;
  image?: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function toSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function CategoryDirectory() {
  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;
    void fetch(`${apiUrl}/api/v1/categories`)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Could not load marketplace categories.");
        }
        const result: unknown = await response.json();
        if (
          !Array.isArray(result) ||
          result.some(
            (category) =>
              !category ||
              typeof category.id !== "string" ||
              typeof category.name !== "string",
          )
        ) {
          throw new Error("The categories response was invalid.");
        }
        if (active) setCategories(result as PublicCategory[]);
      })
      .catch((error: unknown) => {
        if (active) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "Could not load marketplace categories.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-5 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a35f42]">
          Browse by category
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-5xl">
          Find a good next home
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          Explore active categories and discover approved finds from the community.
        </p>
      </div>

      {errorMessage ? (
        <p role="alert" className="mt-8 rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
          {errorMessage}
        </p>
      ) : isLoading ? (
        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="h-48 animate-pulse rounded-2xl border border-border bg-white" />
          ))}
        </div>
      ) : categories.length === 0 ? (
        <div className="mt-9 rounded-2xl border border-border bg-white p-10 text-center text-sm text-muted-foreground">
          Categories will appear here once the marketplace is set up.
        </div>
      ) : (
        <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const Icon =
              homeCategories.find((item) => item.slug === toSlug(category.name))
                ?.icon ?? Tags;
            return (
              <Link
                key={category.id}
                href={`/categories/${toSlug(category.name)}`}
                className="group flex min-h-48 flex-col rounded-2xl border border-border bg-white p-5 transition hover:-translate-y-1 hover:border-primary/30 hover:shadow-lg"
              >
                {category.image ? (
                  <img
                    src={category.image}
                    alt=""
                    className="h-24 w-full rounded-xl object-cover"
                  />
                ) : (
                  <span className="grid size-12 place-items-center rounded-2xl bg-[#e6ede5] text-primary">
                    <Icon aria-hidden="true" size={22} />
                  </span>
                )}
                <span className="mt-5 flex items-center justify-between gap-2">
                  <span className="font-semibold text-foreground">{category.name}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    size={16}
                    className="shrink-0 text-muted-foreground transition group-hover:text-primary"
                  />
                </span>
                {category.description ? (
                  <span className="mt-1 line-clamp-2 text-xs leading-5 text-muted-foreground">
                    {category.description}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
