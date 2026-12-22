import SellerApplicationPage from "@/features/dashboard/seller/components/seller-application-page";
import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";

export default function SellerApplicationRoute() {
  return (
    <SellerDashboardLayout>
      <SellerApplicationPage />
    </SellerDashboardLayout>
  );
}
