import { ArrowRight, Clock3 } from "lucide-react";
import { recentSellerApplications } from "@/features/dashboard/admin/data/admin-dashboard-data";

export default function RecentSellerApplicationsCard() {
  return (
    <section
      aria-labelledby="seller-applications-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#eeece5] px-5 py-4">
        <div>
          <h2
            id="seller-applications-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Seller applications
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Applications waiting for review
          </p>
        </div>
        <span className="grid size-9 place-items-center rounded-xl bg-[#fff4df] text-[#a27324]">
          <Clock3 aria-hidden="true" size={17} />
        </span>
      </div>

      <ul className="divide-y divide-[#f0eee8] px-5">
        {recentSellerApplications.map((application) => (
          <li
            key={application.name}
            className="flex items-center gap-3 py-4"
          >
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#edf0e8] text-[11px] font-semibold text-[#526c55]">
              {application.initials}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-semibold text-[#39483d]">
                {application.name}
              </span>
              <span className="mt-1 block truncate text-[11px] text-[#858c83]">
                {application.business}
              </span>
              <span className="mt-1.5 block text-[10px] text-[#a0a49d]">
                Submitted {application.submitted}
              </span>
            </span>
            <span className="shrink-0 rounded-full bg-[#fff4df] px-2 py-1 text-[9px] font-semibold text-[#9b6b18]">
              Pending
            </span>
          </li>
        ))}
      </ul>

      <div className="border-t border-[#eeece5] px-5 py-3.5">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
          Application review coming soon
          <ArrowRight aria-hidden="true" size={14} />
        </span>
      </div>
    </section>
  );
}
