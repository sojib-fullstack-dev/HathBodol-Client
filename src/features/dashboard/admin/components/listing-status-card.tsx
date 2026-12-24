import type { ListingStatusItem } from "@/features/dashboard/admin/data/admin-dashboard-data";

type ListingStatusCardProps = {
  overview: {
    total: number;
    items: ListingStatusItem[];
  };
};

const toneStyles: Record<ListingStatusItem["tone"], string> = {
  green: "bg-[#397248]",
  amber: "bg-[#d3a34e]",
  rose: "bg-[#c87768]",
  blue: "bg-[#4c6c8c]",
};

export default function ListingStatusCard({
  overview,
}: ListingStatusCardProps) {
  return (
    <section
      aria-labelledby="listing-status-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)] sm:p-6"
    >
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h2
            id="listing-status-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Listing status overview
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Current moderation and publication status
          </p>
        </div>
        <p className="text-xs text-[#7e867d]">
          Total listings{" "}
          <span className="font-semibold text-[#35483a]">
            {overview.total.toLocaleString()}
          </span>
        </p>
      </div>

      {overview.total > 0 ? (
        <div
          className="mt-5 flex h-3 overflow-hidden rounded-full bg-[#f0efe9]"
          role="img"
          aria-label={overview.items
            .map(
              (item) =>
                `${item.label}: ${Math.round((item.count / overview.total) * 100)}%`,
            )
            .join(", ")}
        >
          {overview.items.map((item) => (
            <span
              key={item.label}
              className={toneStyles[item.tone]}
              style={{ width: `${(item.count / overview.total) * 100}%` }}
            />
          ))}
        </div>
      ) : (
        <p className="mt-5 text-xs text-[#8a9188]">No listings yet.</p>
      )}

      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        {overview.items.map((item) => (
          <div key={item.label} className="flex items-start gap-2.5">
            <span
              aria-hidden="true"
              className={`mt-1.5 size-2.5 shrink-0 rounded-full ${toneStyles[item.tone]}`}
            />
            <div>
              <p className="text-xs font-medium text-[#6e786f]">{item.label}</p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[#2e4033]">
                {item.count.toLocaleString()}
                <span className="ml-1.5 text-[11px] font-normal text-[#969b94]">
                  {overview.total > 0
                    ? `${Math.round((item.count / overview.total) * 100)}%`
                    : "0%"}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
