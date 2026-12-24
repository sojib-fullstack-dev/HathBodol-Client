import Link from "next/link";
import PublicInfoPage from "@/components/layout/public-info-page";

export default function UnauthorizedPage() {
  return (
    <PublicInfoPage
      eyebrow="Access restricted"
      title="This page is not available to your account."
      description="Sign in with an account that has the required role, or return to the public marketplace."
    >
      <div className="flex flex-wrap gap-3">
        <Link
          href="/sign-in"
          className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
        >
          Sign in
        </Link>
        <Link
          href="/"
          className="inline-flex rounded-full border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground"
        >
          Back home
        </Link>
      </div>
    </PublicInfoPage>
  );
}
