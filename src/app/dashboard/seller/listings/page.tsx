import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";
import SellerListingsPage from "@/features/dashboard/seller/components/seller-listings-page";

export default function SellerListingsRoute() {
  return (
    <SellerDashboardLayout>
      <SellerListingsPage />
    </SellerDashboardLayout>
  );
}
