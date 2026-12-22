import SellerDashboardPage from "@/features/dashboard/seller/components/seller-dashboard-page";
import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";

export default function SellerDashboardRoute() {
  return (
    <SellerDashboardLayout>
      <SellerDashboardPage />
    </SellerDashboardLayout>
  );
}
