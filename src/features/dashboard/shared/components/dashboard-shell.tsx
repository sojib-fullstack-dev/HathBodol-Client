import type { ReactNode } from "react";

type DashboardShellProps = {
  children: ReactNode;
};

export default function DashboardShell({ children }: DashboardShellProps) {
  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-10 sm:px-6">
      {children}
    </main>
  );
}
