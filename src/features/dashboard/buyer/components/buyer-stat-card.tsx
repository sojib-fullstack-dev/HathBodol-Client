import type { LucideIcon } from "lucide-react";
import type { BuyerStat } from "@/features/dashboard/buyer/data/buyer-overview-data";

type BuyerStatCardProps = Omit<BuyerStat, "icon"> & {
  icon: LucideIcon;
};

export default function BuyerStatCard({
  label,
  value,
  change,
  description,
  icon: Icon,
}: BuyerStatCardProps) {
  const isPositiveChange = change.startsWith("+");

  return (
    <article className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)]">
      <div className="flex items-start justify-between gap-3">
        <div className="grid size-11 place-items-center rounded-xl bg-[#eaf0e7] text-primary">
          <Icon aria-hidden="true" size={20} strokeWidth={1.9} />
        </div>
        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            isPositiveChange
              ? "bg-[#edf5eb] text-[#397248]"
              : "bg-[#f5f4ee] text-[#737b72]"
          }`}
        >
          {change}
        </span>
      </div>
      <p className="mt-5 text-sm font-medium text-[#737b72]">{label}</p>
      <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
        <p className="text-[1.7rem] font-semibold leading-tight tracking-[-0.04em] text-[#25372b]">
          {value}
        </p>
        <span className="text-[11px] text-[#92978f]">{description}</span>
      </div>
    </article>
  );
}
