import Link from "next/link";
import PublicInfoPage from "@/components/layout/public-info-page";

export default function AboutPage() {
  return (
    <PublicInfoPage
      eyebrow="About HathBodol"
      title="Good things deserve a second home."
      description="HathBodol is a community marketplace for finding useful pre-loved items and passing along the things you no longer need."
    >
      <section>
        <h2 className="text-lg font-semibold text-foreground">A more thoughtful marketplace</h2>
        <p className="mt-2">
          We want local buying and selling to feel clear, welcoming, and useful. Browse
          approved listings, learn about each item, and connect with a community seller.
        </p>
      </section>
      <section>
        <h2 className="text-lg font-semibold text-foreground">Built around trust</h2>
        <p className="mt-2">
          Seller applications and product listings are reviewed before approval. Buyer
          reviews are tied to completed orders so that marketplace feedback has context.
        </p>
      </section>
      <Link
        href="/browse"
        className="inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground"
      >
        Explore listings
      </Link>
    </PublicInfoPage>
  );
}
