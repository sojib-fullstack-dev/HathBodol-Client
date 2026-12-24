"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  PackageSearch,
  Search,
  SlidersHorizontal,
} from "lucide-react";

type PublicListing = {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
  category: string;
  categorySlug: string;
  sellerName: string;
  views: number;
  createdAt: string;
};

type PublicListingsResponse = {
  items: PublicListing[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

type PublicCategory = {
  id: string;
  name: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

function toSlug(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const conditionLabels: Record<PublicListing["condition"], string> = {
  new: "New",
  "like-new": "Like New",
  used: "Used",
  refurbished: "Refurbished",
};

function BrowseListingsContent({
  initialCategory = "",
}: {
  initialCategory?: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [queryInput, setQueryInput] = useState(searchParams.get("q") ?? "");
  const [category, setCategory] = useState(
    initialCategory || searchParams.get("category") || "",
  );
  const [condition, setCondition] = useState(searchParams.get("condition") ?? "");
  const [location, setLocation] = useState(searchParams.get("location") ?? "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") ?? "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") ?? "");
  const [sort, setSort] = useState(searchParams.get("sort") ?? "newest");
  const [page, setPage] = useState(Number(searchParams.get("page")) || 1);

  const [categories, setCategories] = useState<PublicCategory[]>([]);
  const [categoryError, setCategoryError] = useState("");
  const [data, setData] = useState<PublicListingsResponse>({
    items: [],
    total: 0,
    page: 1,
    limit: 8,
    totalPages: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const categoryTitle =
    categories.find(
      (item) =>
        item.id === category || toSlug(item.name) === category.toLowerCase(),
    )?.name ?? initialCategory;

  useEffect(() => {
    void fetch(`${apiUrl}/api/v1/categories`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Could not load product categories.");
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
        setCategories(result as PublicCategory[]);
      })
      .catch((error: unknown) => {
        setCategoryError(
          error instanceof Error
            ? error.message
            : "Could not load product categories.",
        );
      });
  }, []);

  const fetchListings = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const params = new URLSearchParams();
      if (queryInput.trim()) params.set("q", queryInput.trim());
      if (category) params.set("category", category);
      if (condition) params.set("condition", condition);
      if (location.trim()) params.set("location", location.trim());
      if (minPrice.trim()) params.set("minPrice", minPrice.trim());
      if (maxPrice.trim()) params.set("maxPrice", maxPrice.trim());
      if (sort) params.set("sort", sort);
      params.set("page", String(page));
      params.set("limit", "8");

      const response = await fetch(
        `${apiUrl}/api/v1/listings?${params.toString()}`,
      );
      if (!response.ok) {
        throw new Error("Could not load marketplace listings.");
      }
      const payload = (await response.json()) as PublicListingsResponse;
      setData(payload);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load listings.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [queryInput, category, condition, location, minPrice, maxPrice, sort, page]);

  useEffect(() => {
    void Promise.resolve().then(fetchListings);
  }, [fetchListings]);

  function handleSearchSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    if (!initialCategory) {
      const params = new URLSearchParams();
      if (queryInput.trim()) params.set("q", queryInput.trim());
      if (category) params.set("category", category);
      router.replace(`/browse${params.toString() ? `?${params.toString()}` : ""}`);
    }
  }

  function resetFilters() {
    setQueryInput("");
    if (!initialCategory) setCategory("");
    setCondition("");
    setLocation("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setPage(1);
    if (!initialCategory) router.replace("/browse");
  }

  return (
    <div className="mx-auto max-w-7xl px-5 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#a35f42]">
            COMMUNITY MARKETPLACE
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-[-0.055em] text-foreground sm:text-4xl">
            {initialCategory ? `${categoryTitle} finds` : "Browse approved listings"}
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {isLoading
              ? "Searching approved pre-loved items..."
              : `${data.total} verified ${data.total === 1 ? "item" : "items"} available`}
          </p>
        </div>

        <form
          onSubmit={handleSearchSubmit}
          className="flex w-full items-center rounded-full border border-border bg-white p-1.5 shadow-sm sm:w-96"
        >
          <Search aria-hidden="true" size={16} className="ml-3 text-muted-foreground" />
          <input
            type="search"
            value={queryInput}
            onChange={(event) => {
              setQueryInput(event.target.value);
              setPage(1);
            }}
            placeholder="Search by title or description..."
            className="min-w-0 flex-1 bg-transparent px-3 py-1.5 text-sm text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:opacity-95"
          >
            Search
          </button>
        </form>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        <aside className="h-fit rounded-2xl border border-border bg-white p-5">
          <div className="flex items-center justify-between border-b border-border pb-3">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-foreground">
              <SlidersHorizontal aria-hidden="true" size={15} className="text-primary" />
              Filters
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-semibold text-primary hover:underline"
            >
              Reset
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {!initialCategory ? (
              <div>
                <label
                  htmlFor="filter-category"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  Category
                </label>
                <select
                  id="filter-category"
                  value={category}
                  onChange={(event) => {
                    setCategory(event.target.value);
                    setPage(1);
                  }}
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                >
                  <option value="">All categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                {categoryError ? (
                  <p role="alert" className="mt-1 text-xs text-[#8a3c2b]">
                    {categoryError}
                  </p>
                ) : null}
              </div>
            ) : null}

            <div>
              <label
                htmlFor="filter-condition"
                className="mb-1.5 block text-xs font-semibold text-foreground"
              >
                Condition
              </label>
              <select
                id="filter-condition"
                value={condition}
                onChange={(event) => {
                  setCondition(event.target.value);
                  setPage(1);
                }}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              >
                <option value="">Any condition</option>
                <option value="new">New</option>
                <option value="like-new">Like New</option>
                <option value="used">Used</option>
                <option value="refurbished">Refurbished</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-location"
                className="mb-1.5 block text-xs font-semibold text-foreground"
              >
                Location
              </label>
              <input
                id="filter-location"
                type="text"
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value);
                  setPage(1);
                }}
                placeholder="e.g. Dhaka, Sylhet"
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-foreground">
                Price range (BDT)
              </span>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  min={0}
                  value={minPrice}
                  onChange={(event) => {
                    setMinPrice(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Min"
                  aria-label="Minimum price"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                />
                <input
                  type="number"
                  min={0}
                  value={maxPrice}
                  onChange={(event) => {
                    setMaxPrice(event.target.value);
                    setPage(1);
                  }}
                  placeholder="Max"
                  aria-label="Maximum price"
                  className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1.5 block text-xs font-semibold text-foreground"
              >
                Sort by
              </label>
              <select
                id="filter-sort"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value);
                  setPage(1);
                }}
                className="h-10 w-full rounded-xl border border-border bg-background px-3 text-sm outline-none focus:border-primary"
              >
                <option value="newest">Newest first</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="popular">Most popular (views)</option>
              </select>
            </div>
          </div>
        </aside>

        <div>
          {errorMessage ? (
            <div className="rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-6 text-sm text-[#8a3c2b]">
              {errorMessage}
            </div>
          ) : isLoading ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-80 animate-pulse rounded-2xl border border-border bg-white"
                />
              ))}
            </div>
          ) : data.items.length === 0 ? (
            <div className="rounded-2xl border border-border bg-white p-12 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f0eee6] text-primary">
                <PackageSearch aria-hidden="true" size={24} />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-foreground">
                No matching listings found
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Try clearing some filters or searching for another item.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-full bg-primary px-5 py-2.5 text-xs font-semibold text-primary-foreground"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {data.items.map((listing) => (
                  <article
                    key={listing.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_-28px_rgba(30,57,41,0.45)]"
                  >
                    <Link
                      href={`/listings/${listing.id}`}
                      className="relative block aspect-[1.22] overflow-hidden bg-[#e8e4da]"
                    >
                      {listing.images[0] ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={listing.images[0]}
                          alt={listing.title}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                        />
                      ) : null}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-foreground shadow-sm">
                        {conditionLabels[listing.condition] ?? listing.condition}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col p-4 sm:p-5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-medium text-[#a35f42]">
                          {listing.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin aria-hidden="true" size={12} />
                          {listing.location}
                        </span>
                      </div>

                      <Link
                        href={`/listings/${listing.id}`}
                        className="mt-2 line-clamp-1 text-[17px] font-semibold tracking-tight text-foreground transition hover:text-primary"
                      >
                        {listing.title}
                      </Link>
                      <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-5 text-muted-foreground">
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
                ))}
              </div>

              {data.totalPages > 1 ? (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={data.page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary disabled:opacity-50"
                  >
                    <ChevronLeft aria-hidden="true" size={15} />
                    Previous
                  </button>
                  <span className="text-xs font-medium text-muted-foreground">
                    Page {data.page} of {data.totalPages}
                  </span>
                  <button
                    type="button"
                    disabled={data.page >= data.totalPages}
                    onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-white px-4 py-2 text-xs font-semibold text-foreground transition hover:border-primary disabled:opacity-50"
                  >
                    Next
                    <ChevronRight aria-hidden="true" size={15} />
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BrowseListingsView({
  initialCategory = "",
}: {
  initialCategory?: string;
}) {
  const searchParams = useSearchParams();
  const searchKey = searchParams.toString();

  return (
    <BrowseListingsContent
      key={`${initialCategory}:${searchKey}`}
      initialCategory={initialCategory}
    />
  );
}
