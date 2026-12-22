import { Armchair, ArrowRight, House, ShoppingBag } from "lucide-react";
import { buyerRecentWishlist } from "@/features/dashboard/buyer/data/buyer-activity-data";

const wishlistIcons = {
  home: House,
  chair: Armchair,
  bag: ShoppingBag,
};

const wishlistToneStyles = {
  peach: "bg-[#f8ece5] text-[#b56d4c]",
  sand: "bg-[#f2eddf] text-[#927845]",
  green: "bg-[#eaf0e7] text-[#397248]",
};

export default function BuyerRecentWishlistCard() {
  return (
    <section
      aria-labelledby="buyer-recent-wishlist-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#eeece5] px-5 py-4 sm:px-6">
        <div>
          <h2
            id="buyer-recent-wishlist-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Recent wishlist items
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Finds you&apos;ve saved for later
          </p>
        </div>
        <span className="rounded-lg bg-[#f5f5ef] px-2.5 py-1.5 text-[11px] font-medium text-[#69756a]">
          7 saved
        </span>
      </div>

      <ul className="divide-y divide-[#f0eee8] px-5 sm:px-6">
        {buyerRecentWishlist.map((item) => {
          const Icon = wishlistIcons[item.icon];

          return (
            <li key={item.name} className="flex items-center gap-3 py-4">
              <span
                className={`grid size-11 shrink-0 place-items-center rounded-xl ${wishlistToneStyles[item.tone]}`}
              >
                <Icon aria-hidden="true" size={19} strokeWidth={1.8} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-semibold text-[#34483a]">
                  {item.name}
                </span>
                <span className="mt-1 block truncate text-[11px] text-[#92978f]">
                  {item.seller}
                </span>
              </span>
              <span className="shrink-0 text-xs font-semibold text-[#34483a]">
                {item.price}
              </span>
            </li>
          );
        })}
      </ul>

      <div className="border-t border-[#eeece5] px-5 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
          Wishlist page coming soon
          <ArrowRight aria-hidden="true" size={14} />
        </span>
      </div>
    </section>
  );
}
