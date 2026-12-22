import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";
import SellerOrdersPage from "@/features/dashboard/seller/components/seller-orders-page";

export default function SellerOrdersRoute() {
  return (
    <SellerDashboardLayout>
      <SellerOrdersPage />
    </SellerDashboardLayout>
  );
}
