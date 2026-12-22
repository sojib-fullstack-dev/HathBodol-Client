import { ArrowRight, Armchair, House, ShoppingBag } from "lucide-react";
import { sellerRecentListings } from "@/features/dashboard/seller/data/seller-activity-data";

const listingIcons = {
  bag: ShoppingBag,
  chair: Armchair,
  vase: House,
};

const listingToneStyles = {
  green: "bg-[#eaf0e7] text-[#397248]",
  sand: "bg-[#f2eddf] text-[#927845]",
  peach: "bg-[#f8ece5] text-[#b56d4c]",
};

export default function SellerRecentListingsCard() {
  return (
    <section
      aria-labelledby="seller-recent-listings-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#eeece5] px-5 py-4 sm:px-6">
        <div>
          <h2
            id="seller-recent-listings-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Recent listings
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Your latest items on HathBodol
          </p>
        </div>
        <span className="rounded-lg bg-[#f5f5ef] px-2.5 py-1.5 text-[11px] font-medium text-[#69756a]">
          24 total
        </span>
      </div>

      <ul className="divide-y divide-[#f0eee8] px-5 sm:px-6">
        {sellerRecentListings.map((listing) => {
          const Icon = listingIcons[listing.icon];

          return (
            <li
              key={listing.name}
              className="flex items-center gap-3 py-4"
            >
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-xl ${listingToneStyles[listing.tone]}`}
              >
                <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-[#34483a]">
                  {listing.name}
                </span>
                <span className="mt-1 block truncate text-[11px] text-[#92978f]">
                  {listing.category} · {listing.price}
                </span>
              </span>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  listing.status === "Active"
                    ? "bg-[#edf5eb] text-[#397248]"
                    : "bg-[#fff4df] text-[#9b6b18]"
                }`}
              >
                {listing.status}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-[#eeece5] px-5 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
          Listings page coming soon
          <ArrowRight aria-hidden="true" size={14} />
        </span>
      </div>
    </section>
  );
}
