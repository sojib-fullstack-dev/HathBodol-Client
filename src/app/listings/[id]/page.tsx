import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";
import ListingDetailsView from "@/features/listings/components/listing-details-view";

export default async function ListingDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <ListingDetailsView listingId={id} />
      </main>
      <Footer />
    </>
  );
}
