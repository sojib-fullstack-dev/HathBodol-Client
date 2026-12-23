import type { BuyerDashboardOrder } from "@/features/dashboard/buyer/data/buyer-overview-data";

const statusStyles: Record<BuyerDashboardOrder["status"], string> = {
  pending: "bg-[#fff4df] text-[#9b6b18]",
  confirmed: "bg-[#edf2f7] text-[#4c6c8c]",
  shipped: "bg-[#edf2f7] text-[#4c6c8c]",
  delivered: "bg-[#edf5eb] text-[#397248]",
  cancelled: "bg-[#f7ebe7] text-[#9a5c48]",
  refunded: "bg-[#f5f4ee] text-[#737b72]",
};

const statusLabels: Record<BuyerDashboardOrder["status"], string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  shipped: "In transit",
  delivered: "Delivered",
  cancelled: "Cancelled",
  refunded: "Refunded",
};

function taka(value: number) {
  return `৳ ${new Intl.NumberFormat("en-BD", { maximumFractionDigits: 0 }).format(value)}`;
}

export default function BuyerRecentOrdersCard({
  orders,
}: {
  orders: BuyerDashboardOrder[];
}) {
  return (
    <section
      aria-labelledby="buyer-recent-orders-heading"
      className="overflow-hidden rounded-2xl border border-[#e8e6dd] bg-white shadow-[0_3px_14px_rgba(34,54,39,0.035)]"
    >
      <div className="flex items-center justify-between gap-3 border-b border-[#eeece5] px-5 py-4 sm:px-6">
        <div>
          <h2
            id="buyer-recent-orders-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Recent orders
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            A quick look at your latest purchases
          </p>
        </div>
        <span className="rounded-lg bg-[#f5f5ef] px-2.5 py-1.5 text-[11px] font-medium text-[#69756a]">
          Latest {orders.length}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-xs">
          <thead className="bg-[#fbfaf6] text-[10px] uppercase tracking-[0.08em] text-[#92978f]">
            <tr>
              <th className="px-5 py-3 font-semibold sm:px-6">Order</th>
              <th className="px-4 py-3 font-semibold">Seller / item</th>
              <th className="px-4 py-3 font-semibold">Date</th>
              <th className="px-4 py-3 font-semibold">Total</th>
              <th className="px-5 py-3 font-semibold sm:px-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0eee8]">
            {orders.map((order) => (
              <tr key={order.id} className="text-[#48554b]">
                <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#34483a] sm:px-6">
                  {order.id}
                </td>
                <td className="px-4 py-4">
                  <span className="block whitespace-nowrap font-medium text-[#3d4a40]">
                    {order.seller}
                  </span>
                  <span className="mt-1 block whitespace-nowrap text-[11px] text-[#92978f]">
                    {order.item}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-[#7c847b]">
                  {new Intl.DateTimeFormat("en-BD", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  }).format(new Date(order.date))}
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-medium text-[#34483a]">
                  {taka(order.amount)}
                </td>
                <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[order.status]}`}
                  >
                    {statusLabels[order.status]}
                  </span>
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-10 text-center text-sm text-[#81877f]">
                  You haven&apos;t placed any orders yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[#eeece5] px-5 py-3.5 sm:px-6">
        <p className="text-xs text-[#81877f]">Your five most recent purchases</p>
      </div>
    </section>
  );
}
