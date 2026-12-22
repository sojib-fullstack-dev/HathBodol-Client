"use client";

import { useCallback, useEffect, useState } from "react";
import { Check, Eye, RefreshCw, Store, X } from "lucide-react";
import { toast } from "@/components/ui/toast";

type SellerStatus = "pending" | "approved" | "rejected";

type SellerApplication = {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: "admin" | "user" | "seller";
  sellerStatus: SellerStatus;
  businessName?: string;
  businessDescription?: string;
  hasDocument: boolean;
  phone?: string;
  address?: string;
  createdAt?: string;
  updatedAt?: string;
};

const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(
      `Server returned a non-JSON response (HTTP ${response.status}). Check the API route and restart the server.`,
    );
  }
  return response.json() as Promise<T>;
}

function statusClasses(status: SellerStatus) {
  if (status === "approved") {
    return "bg-[#edf5e8] text-[#4e7049]";
  }
  if (status === "rejected") {
    return "bg-[#f7ebe7] text-[#9a5c48]";
  }
  return "bg-[#fff4df] text-[#9b6b18]";
}

export default function SellerApplicationsPage() {
  const [applications, setApplications] = useState<SellerApplication[]>([]);
  const [selectedStatus, setSelectedStatus] = useState<"all" | SellerStatus>("all");
  const [selectedApplication, setSelectedApplication] =
    useState<SellerApplication | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  const loadApplications = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const query = selectedStatus === "all" ? "" : `?status=${selectedStatus}`;
      const response = await fetch(
        `${apiUrl}/api/v1/admin/seller-applications${query}`,
        { credentials: "include" },
      );
      const data = await readApiResponse<
        SellerApplication[] | { message?: string }
      >(response);
      if (!response.ok) {
        throw new Error(
          (!Array.isArray(data) ? data.message : undefined) ??
            "Could not load seller applications.",
        );
      }
      setApplications(Array.isArray(data) ? data : []);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not load seller applications.",
      );
    } finally {
      setIsLoading(false);
    }
  }, [selectedStatus]);

  useEffect(() => {
    void Promise.resolve().then(loadApplications);
  }, [loadApplications]);

  async function updateApplication(
    application: SellerApplication,
    status: "approved" | "rejected",
  ) {
    if (status === "approved" && !application.hasDocument) {
      toast.add({
        title: "Identity document required",
        description: "The applicant must upload an identity document before approval.",
        type: "error",
      });
      return;
    }
    const action = status === "approved" ? "approve" : "reject";
    if (!window.confirm(`Are you sure you want to ${action} ${application.name}?`)) {
      return;
    }

    setIsUpdating(true);
    try {
      const response = await fetch(
        `${apiUrl}/api/v1/admin/seller-applications/${application.id}/status`,
        {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? `Could not ${action} the application.`);
      }
      setSelectedApplication(null);
      toast.add({
        title: status === "approved" ? "Application approved" : "Application rejected",
        description: `${application.name}'s seller application was ${status}.`,
        type: "success",
      });
      await loadApplications();
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error ? error.message : "Could not update the application.",
        type: "error",
      });
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-primary">Admin management</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
            Seller Applications
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Review seller requests and manage their approval status.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void loadApplications()}
          disabled={isLoading}
          className="inline-flex h-10 w-fit items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-3.5 text-sm font-semibold text-[#526157] shadow-sm disabled:opacity-60"
        >
          <RefreshCw aria-hidden="true" size={16} className={isLoading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(["all", "pending", "approved", "rejected"] as const).map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setSelectedStatus(status)}
            className={`rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
              selectedStatus === status
                ? "bg-primary text-primary-foreground"
                : "border border-[#e6e3d9] bg-white text-[#68746a]"
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center text-sm text-[#81877f]">
          Loading seller applications...
        </div>
      ) : errorMessage ? (
        <div className="rounded-2xl border border-[#efddd5] bg-[#fffaf7] p-6 text-center">
          <p className="text-sm font-semibold text-[#965942]">{errorMessage}</p>
          <button
            type="button"
            onClick={() => void loadApplications()}
            className="mt-3 rounded-xl border border-[#e6e3d9] bg-white px-4 py-2 text-sm font-semibold text-[#526157]"
          >
            Try again
          </button>
        </div>
      ) : applications.length === 0 ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-10 text-center">
          <Store aria-hidden="true" size={26} className="mx-auto text-[#a2a99f]" />
          <p className="mt-3 text-sm font-semibold text-[#526157]">
            No {selectedStatus === "all" ? "" : selectedStatus} seller applications
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left">
              <thead className="border-b border-[#eeece5] bg-[#fbfaf6] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#92978f]">
                <tr>
                  <th className="px-5 py-4">Applicant</th>
                  <th className="px-5 py-4">Business</th>
                  <th className="px-5 py-4">Identity document</th>
                  <th className="px-5 py-4">Submitted</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f0eee8]">
                {applications.map((application) => (
                  <tr key={application.id}>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        {application.image ? (
                          <img
                            src={application.image}
                            alt=""
                            className="size-10 rounded-full object-cover"
                          />
                        ) : (
                          <span className="grid size-10 place-items-center rounded-full bg-[#edf0e8] text-[11px] font-semibold text-[#526c55]">
                            {application.name
                              .split(/\s+/)
                              .slice(0, 2)
                              .map((part) => part.charAt(0).toUpperCase())
                              .join("") || "S"}
                          </span>
                        )}
                        <div>
                          <p className="text-sm font-semibold text-[#39483d]">{application.name}</p>
                          <p className="mt-0.5 text-xs text-[#858c83]">{application.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#68746a]">
                      {application.businessName || "Not provided"}
                    </td>
                    <td className="px-5 py-4 text-xs">
                      <span className={application.hasDocument ? "text-[#397248]" : "text-[#9a5c48]"}>
                        {application.hasDocument ? "Uploaded" : "Not uploaded"}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-[#68746a]">
                      {application.createdAt
                        ? new Date(application.createdAt).toLocaleDateString()
                        : "Unknown"}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusClasses(application.sellerStatus)}`}
                      >
                        {application.sellerStatus}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedApplication(application)}
                          className="grid size-9 place-items-center rounded-lg border border-[#e6e3d9] text-[#68746a] transition hover:bg-[#f7f6f0]"
                          aria-label={`View ${application.name}`}
                        >
                          <Eye aria-hidden="true" size={16} />
                        </button>
                        {application.sellerStatus === "pending" ? (
                          <>
                            <button
                              type="button"
                              onClick={() => void updateApplication(application, "approved")}
                              disabled={isUpdating || !application.hasDocument}
                              className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
                              aria-label={`Approve ${application.name}`}
                            >
                              <Check aria-hidden="true" size={16} />
                            </button>
                            <button
                              type="button"
                              onClick={() => void updateApplication(application, "rejected")}
                              disabled={isUpdating}
                              className="grid size-9 place-items-center rounded-lg border border-[#e8cfc4] text-[#9a5c48] disabled:opacity-60"
                              aria-label={`Reject ${application.name}`}
                            >
                              <X aria-hidden="true" size={16} />
                            </button>
                          </>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {selectedApplication ? (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-[#12251b]/45 p-4">
          <button
            type="button"
            className="absolute inset-0"
            onClick={() => setSelectedApplication(null)}
            aria-label="Close application details"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="application-details-title"
            className="relative z-10 w-full max-w-lg rounded-2xl border border-[#e8e6dd] bg-[#fffefa] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#92978f]">
                  Application details
                </p>
                <h3
                  id="application-details-title"
                  className="mt-1 text-xl font-semibold text-[#23372b]"
                >
                  {selectedApplication.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplication(null)}
                className="grid size-9 place-items-center rounded-lg text-[#68746a] hover:bg-[#f1f0e9]"
                aria-label="Close"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>

            <dl className="mt-6 grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#92978f]">Email</dt>
                <dd className="mt-1 break-all font-medium text-[#39483d]">{selectedApplication.email}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#92978f]">Status</dt>
                <dd className="mt-1">
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${statusClasses(selectedApplication.sellerStatus)}`}>
                    {selectedApplication.sellerStatus}
                  </span>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#92978f]">Business name</dt>
                <dd className="mt-1 font-medium text-[#39483d]">
                  {selectedApplication.businessName || "Not provided"}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#92978f]">Phone</dt>
                <dd className="mt-1 font-medium text-[#39483d]">
                  {selectedApplication.phone || "Not provided"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#92978f]">Business description</dt>
                <dd className="mt-1 leading-6 text-[#39483d]">
                  {selectedApplication.businessDescription || "Not provided"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#92978f]">Address</dt>
                <dd className="mt-1 text-[#39483d]">
                  {selectedApplication.address || "Not provided"}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs text-[#92978f]">Identity document</dt>
                <dd className="mt-1">
                  {selectedApplication.hasDocument ? (
                    <a
                      href={`${apiUrl}/api/v1/admin/seller-applications/${selectedApplication.id}/document`}
                      className="font-semibold text-primary underline underline-offset-2"
                    >
                      Download private document
                    </a>
                  ) : (
                    <span className="text-[#9a5c48]">Not uploaded</span>
                  )}
                </dd>
              </div>
            </dl>

            {selectedApplication.sellerStatus === "pending" ? (
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => void updateApplication(selectedApplication, "rejected")}
                  disabled={isUpdating}
                  className="h-10 rounded-xl border border-[#e8cfc4] px-4 text-sm font-semibold text-[#9a5c48] disabled:opacity-60"
                >
                  Reject
                </button>
                <button
                  type="button"
                  onClick={() => void updateApplication(selectedApplication, "approved")}
                  disabled={isUpdating || !selectedApplication.hasDocument}
                  className="h-10 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Approve
                </button>
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
