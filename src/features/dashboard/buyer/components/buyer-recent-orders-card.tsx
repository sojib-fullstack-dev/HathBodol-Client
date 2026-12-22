import { ArrowRight } from "lucide-react";
import {
  buyerRecentOrders,
  type BuyerOrderStatus,
} from "@/features/dashboard/buyer/data/buyer-activity-data";

const statusStyles: Record<BuyerOrderStatus, string> = {
  Completed: "bg-[#edf5eb] text-[#397248]",
  Processing: "bg-[#fff4df] text-[#9b6b18]",
  "In transit": "bg-[#edf2f7] text-[#4c6c8c]",
};

export default function BuyerRecentOrdersCard() {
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
          {buyerRecentOrders.length} orders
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
            {buyerRecentOrders.map((order) => (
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
                  {order.date}
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-medium text-[#34483a]">
                  {order.total}
                </td>
                <td className="whitespace-nowrap px-5 py-4 sm:px-6">
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="border-t border-[#eeece5] px-5 py-3.5 sm:px-6">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
          My orders page coming soon
          <ArrowRight aria-hidden="true" size={14} />
        </span>
      </div>
    </section>
  );
}
