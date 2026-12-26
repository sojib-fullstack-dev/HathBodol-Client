import Link from "next/link";
import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

type PaymentStatus = "success" | "fail" | "cancel" | "pending";

const paymentMessages: Record<
  PaymentStatus,
  { title: string; description: string }
> = {
  success: {
    title: "Payment confirmed",
    description:
      "SSLCommerz verified your payment and your order has been confirmed.",
  },
  fail: {
    title: "Payment not completed",
    description:
      "Your payment was not completed. If you were charged, contact support before trying again.",
  },
  cancel: {
    title: "Payment cancelled",
    description:
      "The payment was cancelled and the temporary listing reservation will be released.",
  },
  pending: {
    title: "Payment verification pending",
    description:
      "We could not confirm the payment yet. Please check your orders before trying to pay again.",
  },
};

export default async function PaymentResultPage({
  params,
  searchParams,
}: {
  params: Promise<{ status: string }>;
  searchParams: Promise<{ orderId?: string; reason?: string }>;
}) {
  const [{ status: rawStatus }, query] = await Promise.all([
    params,
    searchParams,
  ]);
  const status: PaymentStatus =
    rawStatus === "success" ||
    rawStatus === "cancel" ||
    rawStatus === "pending"
      ? rawStatus
      : "fail";
  const result = paymentMessages[status];
  const isSuccess = status === "success";
  const isPending = status === "pending";
  const needsRefund = query.reason === "refund-required";

  return (
    <>
      <Navbar />
      <main className="min-h-[60vh] bg-background px-5 py-16 sm:px-6 sm:py-24">
        <section className="mx-auto max-w-xl rounded-3xl border border-border bg-white p-7 text-center shadow-sm sm:p-10">
          <span
            className={`mx-auto grid size-16 place-items-center rounded-3xl ${
              isSuccess
                ? "bg-[#edf5eb] text-[#397248]"
                : isPending
                  ? "bg-[#fff4df] text-[#9b6b18]"
                  : "bg-[#f8ece5] text-[#9a5c48]"
            }`}
          >
            {isSuccess ? (
              <CheckCircle2 aria-hidden="true" size={30} />
            ) : isPending ? (
              <Clock3 aria-hidden="true" size={30} />
            ) : (
              <XCircle aria-hidden="true" size={30} />
            )}
          </span>
          <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {result.title}
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {result.description}
          </p>

          {needsRefund ? (
            <p role="alert" className="mt-5 rounded-2xl border border-[#ead4cb] bg-[#fbf1ed] p-4 text-left text-sm leading-6 text-[#8a3c2b]">
              The payment was verified after the listing reservation expired.
              The order was not confirmed and the payment has been flagged for a
              refund. Please contact support with your transaction details.
            </p>
          ) : null}

          {query.orderId ? (
            <p className="mt-5 break-all rounded-xl bg-[#f8f7f2] px-4 py-3 text-xs text-muted-foreground">
              Order reference: {query.orderId}
            </p>
          ) : null}

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            {query.orderId ? (
              <Link
                href={`/dashboard/buyer/orders/${encodeURIComponent(query.orderId)}`}
                className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
              >
                View order
              </Link>
            ) : null}
            <Link
              href="/dashboard/buyer/orders"
              className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground"
            >
              My orders
            </Link>
            <Link
              href="/browse"
              className="rounded-full border border-border px-5 py-3 text-sm font-semibold text-foreground"
            >
              Browse listings
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
