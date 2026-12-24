import Link from "next/link";
import PublicInfoPage from "@/components/layout/public-info-page";

export default function ContactPage() {
  return (
    <PublicInfoPage
      eyebrow="Contact"
      title="We are here to help."
      description="For the quickest help, use the information already available in your HathBodol account and dashboard."
    >
      <section>
        <h2 className="text-lg font-semibold text-foreground">Account and seller questions</h2>
        <p className="mt-2">
          Check your profile, order details, or seller application status from the
          relevant dashboard. Include the order or application reference when contacting
          the project team through the official project channel.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-foreground">Marketplace feedback</h2>
        <p className="mt-2">
          If you encounter a listing or account issue, share its link and a short
          description through the project contact channel. Do not include passwords,
          payment credentials, or identity documents in a message.
        </p>
      </section>
      <Link
        href="/dashboard/profile"
        className="inline-flex rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground"
      >
        Open profile
      </Link>
    </PublicInfoPage>
  );
}
