import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";
import SellerListingsPage from "@/features/dashboard/seller/components/seller-listings-page";

export default async function EditSellerListingRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <SellerDashboardLayout>
      <SellerListingsPage editListingId={id} />
    </SellerDashboardLayout>
  );
}

