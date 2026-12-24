"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { Store } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { buyerApi } from "@/features/dashboard/buyer/lib/buyer-api";

type SellerApplication = {
  id: string;
  businessName: string;
  businessDescription: string;
  status: "pending" | "approved" | "rejected";
  hasDocument: boolean;
  createdAt: string;
  reviewedAt: string | null;
};

export default function BuyerBecomeSellerPage() {
  const [application, setApplication] = useState<SellerApplication | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadApplication = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      setApplication(
        await buyerApi<SellerApplication | null>("/become-seller"),
      );
    } catch (reason) {
      setError(
        reason instanceof Error
          ? reason.message
          : "Could not load seller application.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadApplication);
  }, [loadApplication]);

  async function submitApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    const form = new FormData(event.currentTarget);
    try {
      await buyerApi("/become-seller", {
        method: "POST",
        body: JSON.stringify({
          businessName: String(form.get("businessName") ?? ""),
          businessDescription: String(form.get("businessDescription") ?? ""),
          phone: String(form.get("phone") ?? ""),
          address: String(form.get("address") ?? ""),
        }),
      });
      setSuccess("Application submitted. Upload your identity document to continue review.");
      toast.add({
        title: "Application submitted",
        description:
          "Upload your identity document to continue the review process.",
        type: "success",
      });
      await loadApplication();
    } catch (reason) {
      const message =
        reason instanceof Error
          ? reason.message
          : "Could not submit application.";
      setError(message);
      toast.add({
        title: "Could not submit application",
        description: message,
        type: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  const canSubmit = !application || application.status === "rejected";

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <header>
        <p className="text-sm font-medium text-primary">Grow with HathBodol</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
          Become a seller
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Tell us about your shop. An admin will review your application.
        </p>
      </header>

      {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      {success && <p role="status" className="rounded-xl bg-green-50 p-3 text-sm text-green-800">{success}</p>}

      {loading ? (
        <p className="rounded-2xl border bg-white p-8 text-center text-sm">Loading application...</p>
      ) : application ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-6">
          <div className="flex items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#eaf0e7] text-primary">
              <Store aria-hidden="true" size={20} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="font-semibold text-[#34483a]">{application.businessName}</h2>
              <p className="mt-1 text-sm capitalize text-[#737b72]">
                Application {application.status}
              </p>
              <p className="mt-2 text-xs text-[#92978f]">
                Submitted {new Intl.DateTimeFormat("en-BD", { dateStyle: "medium" }).format(new Date(application.createdAt))}
              </p>
            </div>
          </div>
          {application.status === "pending" && (
            <div className="mt-5 rounded-xl bg-[#fbfaf6] p-4">
              <p className="text-sm text-[#526157]">
                {application.hasDocument
                  ? "Your identity document is on file and your application is awaiting review."
                  : "Upload a PDF, JPEG, or PNG identity document before admin review."}
              </p>
              <Link
                href="/dashboard/seller/application"
                className="mt-3 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              >
                {application.hasDocument ? "View application" : "Upload identity document"}
              </Link>
            </div>
          )}
          {application.status === "approved" && (
            <Link
              href="/dashboard/seller"
              className="mt-5 inline-flex rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
            >
              Open seller dashboard
            </Link>
          )}
        </div>
      ) : null}

      {!loading && canSubmit && (
        <form
          onSubmit={submitApplication}
          className="space-y-4 rounded-2xl border border-[#e8e6dd] bg-white p-6"
        >
          <h2 className="font-semibold text-[#34483a]">
            {application ? "Submit a new application" : "Shop information"}
          </h2>
          <label className="block text-sm font-medium text-[#526157]">
            Business name
            <input
              name="businessName"
              required
              minLength={2}
              maxLength={120}
              defaultValue={application?.businessName}
              className="mt-2 h-11 w-full rounded-xl border border-[#e6e3d9] px-3"
            />
          </label>
          <label className="block text-sm font-medium text-[#526157]">
            Business description
            <textarea
              name="businessDescription"
              maxLength={2000}
              rows={4}
              defaultValue={application?.businessDescription}
              className="mt-2 w-full rounded-xl border border-[#e6e3d9] p-3"
            />
          </label>
          <label className="block text-sm font-medium text-[#526157]">
            Phone number
            <input
              name="phone"
              required
              minLength={5}
              maxLength={30}
              className="mt-2 h-11 w-full rounded-xl border border-[#e6e3d9] px-3"
            />
          </label>
          <label className="block text-sm font-medium text-[#526157]">
            Business address
            <textarea
              name="address"
              required
              minLength={5}
              maxLength={250}
              rows={2}
              className="mt-2 w-full rounded-xl border border-[#e6e3d9] p-3"
            />
          </label>
          <button
            disabled={saving}
            className="rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-60"
          >
            {saving ? "Submitting..." : "Submit application"}
          </button>
        </form>
      )}
    </section>
  );
}
