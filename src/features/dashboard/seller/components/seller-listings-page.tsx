"use client";

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Pencil, Plus, RefreshCw, Trash2, Upload, X } from "lucide-react";
import { toast } from "@/components/ui/toast";

type Listing = {
  id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  categoryId: string;
  condition: "new" | "like-new" | "used" | "refurbished";
  location: string;
  status: "pending" | "approved" | "rejected" | "sold";
  createdAt: string;
};

type Category = { id: string; name: string };

type ListingForm = Omit<Listing, "id" | "status" | "createdAt">;

const emptyForm: ListingForm = {
  title: "",
  description: "",
  images: [],
  price: 0,
  categoryId: "",
  condition: "used",
  location: "",
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`The API returned a non-JSON response (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

function readFileAsBase64(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read the selected image."));
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("The selected image could not be read."));
        return;
      }
      const encodedContents = reader.result.split(",")[1];
      if (!encodedContents) {
        reject(new Error("The selected image could not be encoded."));
        return;
      }
      resolve(encodedContents);
    };
    reader.readAsDataURL(file);
  });
}

function statusColor(status: Listing["status"]) {
  if (status === "approved") return "bg-[#edf5eb] text-[#397248]";
  if (status === "rejected") return "bg-[#f8ece5] text-[#9a5c48]";
  if (status === "sold") return "bg-[#edf2f7] text-[#4c6c8c]";
  return "bg-[#fff4df] text-[#9b6b18]";
}

export default function SellerListingsPage({
  createMode = false,
  editListingId,
}: {
  createMode?: boolean;
  editListingId?: string;
}) {
  const router = useRouter();
  const [listings, setListings] = useState<Listing[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form, setForm] = useState<ListingForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(createMode);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadPage = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const [listingResponse, categoryResponse] = await Promise.all([
        fetch(`${apiUrl}/api/v1/sellers/listings`, { credentials: "include" }),
        fetch(`${apiUrl}/api/v1/categories`, { credentials: "include" }),
      ]);
      const [listingData, categoryData] = await Promise.all([
        readApiResponse<Listing[] | { message?: string }>(listingResponse),
        readApiResponse<Category[] | { message?: string }>(categoryResponse),
      ]);
      if (!listingResponse.ok) {
        throw new Error(
          (!Array.isArray(listingData) ? listingData.message : undefined) ??
            "Could not load your listings.",
        );
      }
      if (!categoryResponse.ok) {
        throw new Error(
          (!Array.isArray(categoryData) ? categoryData.message : undefined) ??
            "Could not load product categories.",
        );
      }
      setListings(Array.isArray(listingData) ? listingData : []);
      setCategories(Array.isArray(categoryData) ? categoryData : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "Could not load your listings.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadPage);
  }, [loadPage]);

  useEffect(() => {
    if (!editListingId || listings.length === 0 || editingId === editListingId) {
      return;
    }
    const target = listings.find((item) => item.id === editListingId);
    if (target) {
      editListing(target);
    }
  }, [editListingId, listings, editingId]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setIsFormOpen(false);
    if (createMode || editListingId) router.push("/dashboard/seller/listings");
  }

  function editListing(listing: Listing) {
    setForm({
      title: listing.title,
      description: listing.description,
      images: [...listing.images],
      price: listing.price,
      categoryId: listing.categoryId,
      condition: listing.condition,
      location: listing.location,
    });
    setEditingId(listing.id);
    setIsFormOpen(true);
  }

  async function uploadImages(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!files.length) return;
    if (form.images.length + files.length > 5) {
      toast.add({
        title: "Too many images",
        description: "Each listing can have up to five photos.",
        type: "error",
      });
      return;
    }
    setIsSaving(true);
    try {
      const uploadedUrls = await Promise.all(
        files.map(async (file) => {
          if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            throw new Error("Choose JPEG, PNG, or WebP photos.");
          }
          if (file.size > 5 * 1024 * 1024) {
            throw new Error("Each photo must be 5 MB or smaller.");
          }
          const response = await fetch(`${apiUrl}/api/v1/sellers/listings/images`, {
            method: "POST",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              imageBase64: await readFileAsBase64(file),
              mimeType: file.type,
              fileName: file.name,
            }),
          });
          const data = await readApiResponse<{ imageUrl?: string; message?: string }>(
            response,
          );
          if (!response.ok || !data.imageUrl) {
            throw new Error(data.message ?? "Could not upload a listing photo.");
          }
          return data.imageUrl;
        }),
      );
      setForm((current) => ({
        ...current,
        images: [...current.images, ...uploadedUrls],
      }));
    } catch (error) {
      toast.add({
        title: "Photo upload failed",
        description: error instanceof Error ? error.message : "Could not upload photos.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function saveListing(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.categoryId) {
      toast.add({
        title: "Category required",
        description: "Choose an active product category.",
        type: "error",
      });
      return;
    }
    setIsSaving(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/sellers/listings${editingId ? `/${editingId}` : ""}`,
        {
          method: editingId ? "PATCH" : "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );
      const data = await readApiResponse<Listing | { message?: string }>(response);
      if (!response.ok) {
        throw new Error(
          !("id" in data) ? data.message ?? "Could not save the listing." : "Could not save the listing.",
        );
      }
      toast.add({
        title: editingId ? "Listing updated" : "Listing submitted",
        description: "The listing was saved and sent for admin review.",
        type: "success",
      });
      resetForm();
      await loadPage();
    } catch (error) {
      toast.add({
        title: "Save failed",
        description: error instanceof Error ? error.message : "Could not save the listing.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  }

  async function deleteListing(listing: Listing) {
    if (!window.confirm(`Delete "${listing.title}"?`)) return;
    try {
      const response = await fetch(`${apiUrl}/api/v1/sellers/listings/${listing.id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not delete the listing.");
      }
      toast.add({
        title: "Listing deleted",
        description: "The listing was removed.",
        type: "success",
      });
      await loadPage();
    } catch (error) {
      toast.add({
        title: "Delete failed",
        description: error instanceof Error ? error.message : "Could not delete the listing.",
        type: "error",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Seller workspace</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            {createMode ? "Add a listing" : "My listings"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Manage your real product listings and review status.
          </p>
        </div>
        {!createMode && !isFormOpen ? (
          <Link
            href="/dashboard/seller/listings/new"
            className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground"
          >
            <Plus aria-hidden="true" size={16} />
            Add listing
          </Link>
        ) : null}
        {!createMode && isFormOpen ? (
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-4 text-sm font-semibold text-[#526157]"
          >
            <X aria-hidden="true" size={16} />
            Cancel
          </button>
        ) : null}
      </div>

      {isFormOpen || createMode ? (
        <form
          onSubmit={saveListing}
          className="grid gap-5 rounded-2xl border border-[#e8e6dd] bg-white p-5 sm:grid-cols-2 sm:p-6"
        >
          <div className="sm:col-span-2">
            <label htmlFor="listing-title" className="mb-2 block text-sm font-medium text-[#46564a]">Title</label>
            <input id="listing-title" required minLength={5} maxLength={120} value={form.title} onChange={(event) => setForm({ ...form, title: event.target.value })} className="h-11 w-full rounded-xl border border-[#dedfd5] px-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="listing-description" className="mb-2 block text-sm font-medium text-[#46564a]">Description</label>
            <textarea id="listing-description" required minLength={10} maxLength={4000} rows={4} value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} className="w-full rounded-xl border border-[#dedfd5] p-3 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label htmlFor="listing-price" className="mb-2 block text-sm font-medium text-[#46564a]">Price (BDT)</label>
            <input id="listing-price" type="number" min="1" step="0.01" required value={form.price || ""} onChange={(event) => setForm({ ...form, price: Number(event.target.value) })} className="h-11 w-full rounded-xl border border-[#dedfd5] px-3 text-sm outline-none focus:border-primary" />
          </div>
          <div>
            <label htmlFor="listing-category" className="mb-2 block text-sm font-medium text-[#46564a]">Category</label>
            <select id="listing-category" required value={form.categoryId} onChange={(event) => setForm({ ...form, categoryId: event.target.value })} className="h-11 w-full rounded-xl border border-[#dedfd5] bg-white px-3 text-sm outline-none focus:border-primary">
              <option value="">Choose category</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="listing-condition" className="mb-2 block text-sm font-medium text-[#46564a]">Condition</label>
            <select id="listing-condition" value={form.condition} onChange={(event) => setForm({ ...form, condition: event.target.value as ListingForm["condition"] })} className="h-11 w-full rounded-xl border border-[#dedfd5] bg-white px-3 text-sm outline-none focus:border-primary">
              <option value="new">New</option>
              <option value="like-new">Like new</option>
              <option value="used">Used</option>
              <option value="refurbished">Refurbished</option>
            </select>
          </div>
          <div>
            <label htmlFor="listing-location" className="mb-2 block text-sm font-medium text-[#46564a]">Location</label>
            <input id="listing-location" required minLength={2} maxLength={120} value={form.location} onChange={(event) => setForm({ ...form, location: event.target.value })} className="h-11 w-full rounded-xl border border-[#dedfd5] px-3 text-sm outline-none focus:border-primary" />
          </div>
          <div className="sm:col-span-2">
            <p className="mb-2 text-sm font-medium text-[#46564a]">Product photos (1-5)</p>
            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl border border-[#e6e3d9] px-4 text-sm font-semibold text-[#526157]">
              <Upload aria-hidden="true" size={15} />
              Upload photos
              <input type="file" accept="image/jpeg,image/png,image/webp" multiple onChange={(event) => void uploadImages(event)} disabled={isSaving} className="sr-only" />
            </label>
            {form.images.length ? (
              <ul className="mt-3 flex flex-wrap gap-2">
                {form.images.map((image, index) => (
                  <li key={image} className="relative">
                    <img src={image} alt={`Listing photo ${index + 1}`} className="size-20 rounded-lg object-cover" />
                    <button type="button" onClick={() => setForm({ ...form, images: form.images.filter((item) => item !== image) })} className="absolute -right-1 -top-1 grid size-6 place-items-center rounded-full bg-white text-[#9a5c48] shadow" aria-label={`Remove photo ${index + 1}`}><X aria-hidden="true" size={13} /></button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-xs text-[#92978f]">Images upload to the public listing image host; identity documents are stored privately in MongoDB.</p>
            )}
          </div>
          <div className="flex justify-end gap-3 border-t border-[#eeece5] pt-5 sm:col-span-2">
            {!createMode ? <button type="button" onClick={resetForm} className="h-10 rounded-xl border border-[#e6e3d9] px-4 text-sm font-semibold text-[#526157]">Cancel</button> : null}
            <button type="submit" disabled={isSaving || form.images.length < 1} className="h-10 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">
              {isSaving ? "Saving..." : editingId ? "Save changes" : "Submit for review"}
            </button>
          </div>
        </form>
      ) : null}

      {isLoading ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-center text-sm text-[#81877f]">Loading listings...</div>
      ) : errorMessage ? (
        <div className="rounded-2xl border border-[#efddd5] bg-[#fffaf7] p-6">
          <p className="text-sm font-semibold text-[#965942]">{errorMessage}</p>
          <button type="button" onClick={() => void loadPage()} className="mt-3 inline-flex items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-4 py-2 text-sm font-semibold text-[#526157]"><RefreshCw aria-hidden="true" size={15} />Try again</button>
        </div>
      ) : listings.length ? (
        <div className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead className="border-b border-[#eeece5] bg-[#fbfaf6] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#92978f]">
                <tr><th className="px-5 py-4">Product</th><th className="px-5 py-4">Price</th><th className="px-5 py-4">Status</th><th className="px-5 py-4 text-right">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {listings.map((listing) => (
                  <tr key={listing.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <img src={listing.images[0]} alt="" className="size-12 rounded-lg object-cover" />
                        <span><span className="block text-sm font-semibold text-[#39483d]">{listing.title}</span><span className="mt-1 block text-xs text-[#92978f]">{new Date(listing.createdAt).toLocaleDateString()}</span></span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-sm font-semibold text-[#39483d]">{taka(listing.price)}</td>
                    <td className="px-5 py-4"><span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusColor(listing.status)}`}>{listing.status}</span></td>
                    <td className="px-5 py-4"><div className="flex justify-end gap-2"><button type="button" onClick={() => editListing(listing)} disabled={listing.status === "sold"} className="grid size-9 place-items-center rounded-lg border border-[#e6e3d9] text-[#68746a] disabled:opacity-40" aria-label={`Edit ${listing.title}`}><Pencil aria-hidden="true" size={15} /></button><button type="button" onClick={() => void deleteListing(listing)} className="grid size-9 place-items-center rounded-lg border border-[#ead8d1] text-[#9a5c48]" aria-label={`Delete ${listing.title}`}><Trash2 aria-hidden="true" size={15} /></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <p className="text-sm font-semibold text-[#526157]">No listings yet</p>
          {!createMode ? <Link href="/dashboard/seller/listings/new" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-primary"><Plus aria-hidden="true" size={15} />Add your first listing</Link> : null}
        </div>
      )}
    </div>
  );
}

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}
