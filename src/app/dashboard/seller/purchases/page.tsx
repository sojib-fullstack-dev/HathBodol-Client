import BuyerOrdersPage from "@/features/dashboard/buyer/components/buyer-orders-page";
import SellerDashboardLayout from "@/features/dashboard/seller/components/seller-dashboard-layout";

export default function SellerPurchasesRoute() {
  return (
    <SellerDashboardLayout>
      <BuyerOrdersPage />
    </SellerDashboardLayout>
  );
}

