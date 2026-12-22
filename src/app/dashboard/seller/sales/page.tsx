import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";
import SellerOrdersPage from "@/features/dashboard/seller/components/seller-orders-page";

export default function SellerSalesRoute() {
  return (
    <SellerDashboardLayout>
      <SellerOrdersPage salesOnly />
    </SellerDashboardLayout>
  );
}
