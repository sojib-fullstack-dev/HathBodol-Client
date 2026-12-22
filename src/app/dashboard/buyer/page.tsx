import BuyerDashboardPage from "@/features/dashboard/buyer/components/buyer-dashboard-page";
import BuyerDashboardLayout from "@/features/dashboard/buyer/components/buyer-dashboard-layout";

export default function BuyerDashboardRoute() {
  return (
    <BuyerDashboardLayout>
      <BuyerDashboardPage />
    </BuyerDashboardLayout>
  );
}
