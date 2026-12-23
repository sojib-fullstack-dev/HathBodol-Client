import type { ReactNode } from "react";
import BuyerDashboardLayout from "@/features/dashboard/buyer/components/buyer-dashboard-layout";

export default function BuyerLayout({ children }: { children: ReactNode }) {
  return <BuyerDashboardLayout>{children}</BuyerDashboardLayout>;
}
