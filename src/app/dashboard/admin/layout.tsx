import type { ReactNode } from "react";
import AdminDashboardLayout from "@/features/dashboard/admin/components/admin-dashboard-layout";

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <AdminDashboardLayout>{children}</AdminDashboardLayout>;
}
