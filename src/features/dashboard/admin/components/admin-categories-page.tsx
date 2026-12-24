"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Pencil, Plus, RefreshCw, Search, Tags, Trash2, X } from "lucide-react";
import { toast } from "@/components/ui/toast";

type AdminCategory = {
  id: string;
  name: string;
  description?: string;
  image?: string;
  isActive: boolean;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";
const statusFilters = ["all", "active", "inactive"] as const;

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<AdminCategory[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<(typeof statusFilters)[number]>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [isActive, setIsActive] = useState(true);

  const loadCategories = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch(`${apiUrl}/api/v1/admin/categories`, {
        credentials: "include",
      });
      const data = await readApiResponse<AdminCategory[] | { message?: string }>(
        response,
      );
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) ? data.message : undefined) ??
            "Could not load categories.",
        );
      }
      setCategories(Array.isArray(data) ? data : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load categories.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadCategories);
  }, [loadCategories]);

  function openCreateForm() {
    setEditingCategory(null);
    setName("");
    setDescription("");
    setImage("");
    setIsActive(true);
    setIsFormOpen(true);
  }

  function openEditForm(category: AdminCategory) {
    setEditingCategory(category);
    setName(category.name);
    setDescription(category.description ?? "");
    setImage(category.image ?? "");
    setIsActive(category.isActive);
    setIsFormOpen(true);
  }

  function closeForm() {
    setIsFormOpen(false);
    setEditingCategory(null);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedName = name.trim();
    if (trimmedName.length < 2 || trimmedName.length > 80) {
      toast.add({
        title: "Invalid category name",
        description: "Category name must be between 2 and 80 characters.",
        type: "error",
      });
      return;
    }

    setIsSaving(true);
    try {
      const endpoint = editingCategory
        ? `${apiUrl}/api/v1/admin/categories/${editingCategory.id}`
        : `${apiUrl}/api/v1/admin/categories`;
      const method = editingCategory ? "PATCH" : "POST";

      const payload: Record<string, unknown> = {
        name: trimmedName,
        description: description.trim(),
        image: image.trim(),
      };
      if (editingCategory) {
        payload.isActive = isActive;
      }

      const response = await fetch(endpoint, {
        method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not save category.");
      }

      toast.add({
        title: editingCategory ? "Category updated" : "Category created",
        description: `"${trimmedName}" has been saved.`,
        type: "success",
      });
      closeForm();
      await loadCategories();
    } catch (error) {
      toast.add({
        title: "Save failed",
        description:
          error instanceof Error ? error.message : "Could not save category.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleToggleActive(category: AdminCategory) {
    setIsSaving(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/categories/${category.id}`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ isActive: !category.isActive }),
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not update category status.");
      }
      toast.add({
        title: !category.isActive ? "Category activated" : "Category deactivated",
        description: `"${category.name}" is now ${!category.isActive ? "active" : "inactive"}.`,
        type: "success",
      });
      await loadCategories();
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error
            ? error.message
            : "Could not update category status.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(category: AdminCategory) {
    if (!window.confirm(`Delete category "${category.name}"?`)) {
      return;
    }
    setIsSaving(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/categories/${category.id}`,
        {
          method: "DELETE",
          credentials: "include",
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not delete category.");
      }
      toast.add({
        title: "Category deleted",
        description: `"${category.name}" has been removed.`,
        type: "success",
      });
      await loadCategories();
    } catch (error) {
      toast.add({
        title: "Delete failed",
        description:
          error instanceof Error ? error.message : "Could not delete category.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  const filteredCategories = categories.filter((category) => {
    const matchesStatus =
      statusFilter === "all" ||
      (statusFilter === "active" ? category.isActive : !category.isActive);
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      category.name.toLowerCase().includes(q) ||
      (category.description ?? "").toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Marketplace taxonomy</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Categories
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Create, edit, activate, or remove product categories across HathBodol.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={loadCategories}
            disabled={isLoading || isSaving}
            className="inline-flex items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-60"
          >
            <RefreshCw
              aria-hidden="true"
              size={15}
              className={isLoading ? "animate-spin" : ""}
            />
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreateForm}
            disabled={isSaving}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95 disabled:opacity-60"
          >
            <Plus aria-hidden="true" size={16} />
            New category
          </button>
        </div>
      </div>

      {isFormOpen ? (
        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#e6e3d9] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.04)] sm:p-6"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[#eeece5] pb-4">
            <div>
              <h3 className="text-base font-semibold text-[#23372b]">
                {editingCategory ? `Edit "${editingCategory.name}"` : "Add new category"}
              </h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                Categories with attached listings cannot be deleted, only deactivated.
              </p>
            </div>
            <button
              type="button"
              onClick={closeForm}
              className="grid size-8 place-items-center rounded-lg text-[#68746a] transition hover:bg-[#f1f0e9]"
              aria-label="Close category form"
            >
              <X aria-hidden="true" size={17} />
            </button>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="category-name"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5a665d]"
              >
                Name *
              </label>
              <input
                id="category-name"
                type="text"
                required
                minLength={2}
                maxLength={80}
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="e.g. Electronics"
                className="h-11 w-full rounded-xl border border-[#e6e3d9] bg-[#fbfaf6] px-3.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <div>
              <label
                htmlFor="category-image"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5a665d]"
              >
                Image URL
              </label>
              <input
                id="category-image"
                type="url"
                value={image}
                onChange={(event) => setImage(event.target.value)}
                placeholder="https://example.com/category.jpg"
                className="h-11 w-full rounded-xl border border-[#e6e3d9] bg-[#fbfaf6] px-3.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="category-description"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#5a665d]"
              >
                Description
              </label>
              <textarea
                id="category-description"
                rows={3}
                maxLength={500}
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Short summary of items in this category..."
                className="w-full rounded-xl border border-[#e6e3d9] bg-[#fbfaf6] p-3.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:bg-white focus:ring-4 focus:ring-primary/10"
              />
            </div>

            {editingCategory ? (
              <div className="sm:col-span-2">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-medium text-[#314136]">
                  <input
                    type="checkbox"
                    checked={isActive}
                    onChange={(event) => setIsActive(event.target.checked)}
                    className="size-4 rounded border-[#d6d3c7] accent-primary"
                  />
                  Active (visible to buyers and sellers)
                </label>
              </div>
            ) : null}
          </div>

          <div className="mt-5 flex items-center justify-end gap-2.5 border-t border-[#eeece5] pt-4">
            <button
              type="button"
              onClick={closeForm}
              disabled={isSaving}
              className="rounded-xl border border-[#e6e3d9] bg-white px-4 py-2 text-sm font-semibold text-[#526157] transition hover:bg-[#f6f5ef]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="rounded-xl bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:opacity-95 disabled:opacity-60"
            >
              {isSaving
                ? "Saving..."
                : editingCategory
                  ? "Save changes"
                  : "Create category"}
            </button>
          </div>
        </form>
      ) : null}

      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setStatusFilter(filter)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                statusFilter === filter
                  ? "bg-primary text-primary-foreground"
                  : "border border-[#e6e3d9] bg-white text-[#526157] hover:border-primary/40"
              }`}
            >
              {filter}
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
            placeholder="Search categories..."
            aria-label="Search categories"
            className="h-10 w-full rounded-xl border border-[#e6e3d9] bg-white pl-9 pr-3.5 text-sm text-foreground outline-none transition focus:border-primary/60 focus:ring-4 focus:ring-primary/10"
          />
        </div>
      </div>

      {errorMessage ? (
        <div className="rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-5 text-sm text-[#8a3c2b]">
          {errorMessage}
        </div>
      ) : null}

      {isLoading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="h-40 animate-pulse rounded-2xl border border-[#e8e6dd] bg-white p-5"
            />
          ))}
        </div>
      ) : filteredCategories.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <span className="mx-auto grid size-12 place-items-center rounded-2xl bg-[#f1f0e8] text-primary">
            <Tags aria-hidden="true" size={22} />
          </span>
          <h3 className="mt-4 text-base font-semibold text-[#23372b]">
            No categories found
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {categories.length === 0
              ? "Create your first marketplace category to organize listings."
              : "Try adjusting your search or filter."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.map((category) => (
            <article
              key={category.id}
              className="flex flex-col justify-between rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {category.image ? (
                      <img
                        src={category.image}
                        alt={category.name}
                        className="size-11 rounded-xl border border-[#e6e3d9] object-cover"
                      />
                    ) : (
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf2ec] text-primary">
                        <Tags aria-hidden="true" size={19} />
                      </span>
                    )}
                    <div>
                      <h3 className="text-base font-semibold text-[#23372b]">
                        {category.name}
                      </h3>
                      <span
                        className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          category.isActive
                            ? "bg-[#edf5eb] text-[#397248]"
                            : "bg-[#f8ece5] text-[#9a5c48]"
                        }`}
                      >
                        {category.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {category.description || "No description provided."}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#eeece5] pt-4">
                <button
                  type="button"
                  onClick={() => handleToggleActive(category)}
                  disabled={isSaving}
                  className="rounded-lg border border-[#e6e3d9] px-3 py-1.5 text-xs font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-60"
                >
                  {category.isActive ? "Deactivate" : "Activate"}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditForm(category)}
                    disabled={isSaving}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#e6e3d9] px-2.5 py-1.5 text-xs font-semibold text-[#314136] transition hover:border-primary/40 disabled:opacity-60"
                  >
                    <Pencil aria-hidden="true" size={13} />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(category)}
                    disabled={isSaving}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#ead4cb] bg-[#fbf1ed] px-2.5 py-1.5 text-xs font-semibold text-[#8a3c2b] transition hover:bg-[#f6e3dc] disabled:opacity-60"
                  >
                    <Trash2 aria-hidden="true" size={13} />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

