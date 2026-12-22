"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock3 } from "lucide-react";

type SellerApplicationSummary = {
  id: string;
  name: string;
  businessName?: string;
  sellerStatus: "pending" | "approved" | "rejected";
  createdAt?: string;
};

async function readApiResponse<T>(response: Response): Promise<T> {
  if (!response.headers.get("content-type")?.includes("application/json")) {
    throw new Error(`Server returned non-JSON data (HTTP ${response.status}).`);
  }
  return response.json() as Promise<T>;
}

export default function RecentSellerApplicationsCard() {
  const [applications, setApplications] = useState<SellerApplicationSummary[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const loadApplications = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"}/api/v1/admin/seller-applications?status=pending`,
          { credentials: "include" },
        );
        const data = await readApiResponse<SellerApplicationSummary[]>(response);
        if (!response.ok) {
          throw new Error("Could not load pending seller applications.");
        }
        setApplications(data.slice(0, 3));
      } catch (error) {
        setErrorMessage(
          error instanceof Error ? error.message : "Could not load applications.",
        );
      } finally {
        setIsLoading(false);
      }
    };
    void loadApplications();
  }, []);

  return (
    <section
      aria-labelledby="seller-applications-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#eeece5] px-5 py-4">
        <div>
          <h2
            id="seller-applications-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Seller applications
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Applications waiting for review
          </p>
        </div>
        <span className="grid size-9 place-items-center rounded-xl bg-[#fff4df] text-[#a27324]">
          <Clock3 aria-hidden="true" size={17} />
        </span>
      </div>

      <ul className="divide-y divide-[#f0eee8] px-5">
        {isLoading ? (
          <li className="py-5 text-xs text-[#858c83]">Loading applications...</li>
        ) : errorMessage ? (
          <li className="py-5 text-xs text-[#965942]">{errorMessage}</li>
        ) : applications.length === 0 ? (
          <li className="py-5 text-xs text-[#858c83]">No pending applications.</li>
        ) : applications.map((application) => (
          <li
            key={application.id}
            className="flex items-center gap-3 py-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#edf0e8] text-[11px] font-semibold text-[#526c55]">
              {application.name
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part.charAt(0).toUpperCase())
                .join("") || "S"}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-[#39483d]">
                {application.name}
              </span>
              <span className="mt-1 block truncate text-[11px] text-[#858c83]">
                {application.businessName || "Seller application"}
              </span>
              <span className="mt-1.5 block text-[10px] text-[#a0a49d]">
                Submitted {application.createdAt ? new Date(application.createdAt).toLocaleDateString() : "Recently"}
              </span>
            </span>
            <span className="shrink-0 rounded-full bg-[#fff4df] px-2 py-1 text-[9px] font-semibold text-[#9b6b18]">
              Pending
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-[#eeece5] px-5 py-3.5">
        <Link
          href="/dashboard/admin/seller-applications"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
        >
          Review applications
          <ArrowRight aria-hidden="true" size={14} />
        </Link>
      </div>
    </section>
  );
}
