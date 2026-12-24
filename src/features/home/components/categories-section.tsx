"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Tags } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { homeCategories } from "../data/home-data";

type Category = {
  id: string;
  name: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function toSlug(name: string) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let active = true;
    void fetch(`${apiUrl}/api/v1/categories`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load categories.");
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
        if (active) setCategories(result as Category[]);
      })
      .catch((error: unknown) => {
        if (active) {
          setErrorMessage(
            error instanceof Error ? error.message : "Could not load categories.",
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
    <section id="categories" className="bg-[#f0eee6] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#a35f42]">
                A PLACE FOR EVERY GOOD FIND
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
                What are you looking for?
              </h2>
            </div>
            <Link
              href="/categories"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
            >
              All categories <ArrowUpRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </Reveal>

        {errorMessage ? (
          <p role="alert" className="mt-8 text-sm text-[#8a3c2b]">
            {errorMessage}
          </p>
        ) : isLoading ? (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {Array.from({ length: 6 }, (_, index) => (
              <div key={index} className="h-40 animate-pulse rounded-2xl bg-white" />
            ))}
          </div>
        ) : categories.length === 0 ? (
          <p className="mt-8 text-sm text-muted-foreground">
            New marketplace categories will appear here.
          </p>
        ) : (
          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
            {categories.map((category, index) => {
              const Icon =
                homeCategories.find((item) => item.slug === toSlug(category.name))
                  ?.icon ?? Tags;
              const tagline =
                homeCategories.find((item) => item.slug === toSlug(category.name))
                  ?.itemCount ?? "Explore community finds";
              return (
                <Reveal key={category.id} delay={index * 0.06}>
                  <Link
                    href={`/categories/${toSlug(category.name)}`}
                    className="group relative flex min-h-40 flex-col justify-between overflow-hidden rounded-2xl border border-black/5 bg-background p-4 transition duration-200 hover:-translate-y-1 hover:border-primary/20 hover:shadow-lg sm:min-h-48 sm:p-5"
                  >
                    <span className={`grid size-11 place-items-center rounded-2xl ${
                      index % 2 === 0
                        ? "bg-[#e6ede5] text-primary"
                        : "bg-[#f4e8dd] text-[#a95132]"
                    }`}>
                      <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
                    </span>
                    <span className="mt-6">
                      <span className="block text-sm font-semibold tracking-tight text-foreground sm:text-base">
                        {category.name}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                        {tagline}
                      </span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      size={16}
                      className="absolute right-4 top-4 text-muted-foreground opacity-0 transition group-hover:opacity-100"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
