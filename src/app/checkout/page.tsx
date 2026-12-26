import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import CheckoutPage from "@/features/payments/components/checkout-page";

export default async function CheckoutRoute({
  searchParams,
}: {
  searchParams: Promise<{ listingId?: string }>;
}) {
  const { listingId } = await searchParams;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <CheckoutPage listingId={listingId ?? ""} />
      </main>
      <Footer />
    </>
  );
}
