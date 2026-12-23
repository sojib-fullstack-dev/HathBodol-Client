import { Heart } from "lucide-react";

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function BuyerRecentWishlistCard({
  count,
  items,
}: {
  count: number;
  items: {
    id: string;
    name: string;
    seller: string;
    price: number;
  }[];
}) {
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
          {count} saved
        </span>
      </div>

      <ul className="divide-y divide-[#f0eee8] px-5 sm:px-6">
        {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-4">
              <span
                className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#f8ece5] text-[#b56d4c]"
              >
                <Heart aria-hidden="true" size={19} strokeWidth={1.8} />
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
                {taka(item.price)}
              </span>
            </li>
          ))}
        {items.length === 0 && (
          <li className="py-10 text-center text-sm text-[#81877f]">
            Your wishlist is empty.
          </li>
        )}
      </ul>

      <div className="border-t border-[#eeece5] px-5 py-3.5 sm:px-6">
        <p className="text-xs text-[#81877f]">Items saved for later</p>
      </div>
    </section>
  );
}
