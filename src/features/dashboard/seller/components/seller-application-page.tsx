"use client";

import { useCallback, useEffect, useState, type ChangeEvent } from "react";
import { FileCheck2, FileUp, RefreshCw } from "lucide-react";
import { toast } from "@/components/ui/toast";

type SellerApplication = {
  id: string;
  businessName?: string;
  status: "pending" | "approved" | "rejected";
  hasDocument: boolean;
  createdAt: string;
  reviewedAt?: string;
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
    reader.onerror = () => reject(new Error("Could not read the selected file."));
    reader.onload = () => {
      if (typeof reader.result !== "string") {
        reject(new Error("The selected file could not be read."));
        return;
      }
      const encodedContents = reader.result.split(",")[1];
      if (!encodedContents) {
        reject(new Error("The selected file could not be encoded."));
        return;
      }
      resolve(encodedContents);
    };
    reader.readAsDataURL(file);
  });
}

export default function SellerApplicationPage() {
  const [application, setApplication] = useState<SellerApplication | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isReapplying, setIsReapplying] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const loadApplication = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage("");
    try {
      const response = await fetch(`${apiUrl}/api/v1/sellers/application`, {
        credentials: "include",
      });
      const data = await readApiResponse<SellerApplication | { message?: string }>(
        response,
      );
      if (!response.ok) {
        throw new Error(
          (!("id" in data) ? data.message : undefined) ??
            "Could not load your seller application.",
        );
      }
      if (!("id" in data)) {
        throw new Error("The server returned an invalid seller application.");
      }
      setApplication(data);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Could not load your seller application.",
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void Promise.resolve().then(loadApplication);
  }, [loadApplication]);

  async function uploadDocument(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) {
      toast.add({
        title: "Unsupported document",
        description: "Choose a PDF, JPEG, or PNG file.",
        type: "error",
      });
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.add({
        title: "File is too large",
        description: "The identity document must be 5 MB or smaller.",
        type: "error",
      });
      return;
    }

    setIsUploading(true);
    try {
      const documentBase64 = await readFileAsBase64(file);
      const response = await fetch(
        `${apiUrl}/api/v1/sellers/application/document`,
        {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            documentBase64,
            mimeType: file.type,
            fileName: file.name,
          }),
        },
      );
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not upload the identity document.");
      }
      toast.add({
        title: "Document uploaded",
        description: "Your private identity document was saved for admin review.",
        type: "success",
      });
      await loadApplication();
    } catch (error) {
      toast.add({
        title: "Upload failed",
        description:
          error instanceof Error ? error.message : "Could not upload the document.",
        type: "error",
      });
    } finally {
      setIsUploading(false);
    }
  }

  async function reapply() {
    setIsReapplying(true);
    try {
      const response = await fetch(`${apiUrl}/api/v1/sellers/application/reapply`, {
        method: "POST",
        credentials: "include",
      });
      const data = await readApiResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(data.message ?? "Could not resubmit your application.");
      }
      toast.add({
        title: "Application resubmitted",
        description: "Upload a current identity document before admin review.",
        type: "success",
      });
      await loadApplication();
    } catch (error) {
      toast.add({
        title: "Resubmission failed",
        description:
          error instanceof Error ? error.message : "Could not resubmit your application.",
        type: "error",
      });
    } finally {
      setIsReapplying(false);
    }
  }

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-medium text-primary">Seller account</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-[#23372b] sm:text-3xl">
          Seller application
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Check your application status and securely submit an identity document.
        </p>
      </div>

      {isLoading ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-8 text-sm text-[#81877f]">
          Loading your application...
        </div>
      ) : errorMessage ? (
        <div className="rounded-2xl border border-[#efddd5] bg-[#fffaf7] p-6">
          <p className="text-sm font-semibold text-[#965942]">{errorMessage}</p>
          <button
            type="button"
            onClick={() => void loadApplication()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#e6e3d9] bg-white px-4 py-2 text-sm font-semibold text-[#526157]"
          >
            <RefreshCw aria-hidden="true" size={15} />
            Try again
          </button>
        </div>
      ) : application ? (
        <div className="rounded-2xl border border-[#e8e6dd] bg-white p-6 shadow-[0_3px_14px_rgba(34,54,39,0.035)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-[#2d3d32]">
                {application.businessName || "Seller application"}
              </h3>
              <p className="mt-1 text-xs text-[#8a9188]">
                Submitted {new Date(application.createdAt).toLocaleDateString()}
              </p>
            </div>
            <span className="rounded-full bg-[#fff4df] px-3 py-1.5 text-xs font-semibold capitalize text-[#9b6b18]">
              {application.status}
            </span>
          </div>

          {application.status === "pending" ? (
            <div className="mt-6 rounded-xl border border-[#eeece5] bg-[#fbfaf6] p-5">
              <h4 className="text-sm font-semibold text-[#39483d]">
                Identity document
              </h4>
              <p className="mt-1 text-xs leading-5 text-[#7c847b]">
                Upload a PDF, JPEG, or PNG file up to 5 MB. It is stored privately
                in the server database and is only available to administrators.
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground">
                  <FileUp aria-hidden="true" size={16} />
                  {isUploading ? "Uploading..." : "Choose document"}
                  <input
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    disabled={isUploading}
                    onChange={(event) => void uploadDocument(event)}
                    className="sr-only"
                  />
                </label>
                {application.hasDocument ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#397248]">
                    <FileCheck2 aria-hidden="true" size={15} />
                    Document submitted
                  </span>
                ) : (
                  <span className="text-xs font-medium text-[#9a5c48]">
                    Document required before approval
                  </span>
                )}
              </div>
            </div>
          ) : (
            <div className="mt-6 rounded-xl bg-[#fbfaf6] p-4 text-sm text-[#68746a]">
              <p>
                {application.status === "approved"
                  ? "Your seller account is approved. You can now manage your listings."
                  : "Your application was rejected. You may submit it again with a new identity document."}
              </p>
              {application.status === "rejected" ? (
                <button
                  type="button"
                  onClick={() => void reapply()}
                  disabled={isReapplying}
                  className="mt-4 inline-flex h-10 items-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-60"
                >
                  {isReapplying ? "Resubmitting..." : "Reapply"}
                </button>
              ) : null}
            </div>
          )}
        </div>
      ) : null}
    </section>
  );
}
