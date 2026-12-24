import type { AdminDashboardData } from "@/features/dashboard/admin/data/admin-dashboard-data";

export default function AdminAnalyticsCard({
  analytics,
}: {
  analytics: AdminDashboardData["analytics"];
}) {
  const maxOrders = Math.max(
    1,
    ...analytics.monthlyActivity.map((month) => month.orders),
  );

  return (
    <section className="grid gap-5 xl:grid-cols-2">
      <article className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)] sm:p-6">
        <div>
          <h2 className="text-sm font-semibold text-[#2d3d32]">
            Monthly marketplace activity
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Orders and seller application decisions over the last six months
          </p>
        </div>
        <div
          className="mt-6 grid h-48 grid-cols-6 items-end gap-3"
          role="img"
          aria-label={analytics.monthlyActivity
            .map(
              (month) =>
                `${month.month}: ${month.orders} orders, ${month.approvedApplications} approved applications, ${month.rejectedApplications} rejected applications`,
            )
            .join(". ")}
        >
          {analytics.monthlyActivity.map((month) => (
            <div key={month.month} className="flex h-full flex-col items-center justify-end gap-2">
              <div className="flex h-36 w-full items-end justify-center gap-1 rounded-t-lg bg-[#f7f6f0] px-1">
                <span
                  title={`${month.orders} orders`}
                  className="w-1/3 rounded-t bg-[#1d4b37]"
                  style={{ height: `${Math.max(3, (month.orders / maxOrders) * 100)}%` }}
                />
                <span
                  title={`${month.approvedApplications} approved seller applications`}
                  className="w-1/3 rounded-t bg-[#d3a34e]"
                  style={{
                    height: `${Math.max(3, (month.approvedApplications / Math.max(1, ...analytics.monthlyActivity.map((item) => item.approvedApplications))) * 100)}%`,
                  }}
                />
                <span
                  title={`${month.rejectedApplications} rejected seller applications`}
                  className="w-1/3 rounded-t bg-[#c87768]"
                  style={{
                    height: `${Math.max(3, (month.rejectedApplications / Math.max(1, ...analytics.monthlyActivity.map((item) => item.rejectedApplications))) * 100)}%`,
                  }}
                />
              </div>
              <span className="text-[10px] text-[#858c83]">{month.month}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[10px] text-[#68746a]">
          <span><i className="mr-1.5 inline-block size-2 rounded-full bg-[#1d4b37]" />Orders</span>
          <span><i className="mr-1.5 inline-block size-2 rounded-full bg-[#d3a34e]" />Approved applications</span>
          <span><i className="mr-1.5 inline-block size-2 rounded-full bg-[#c87768]" />Rejected applications</span>
        </div>
      </article>

      <article className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)] sm:p-6">
        <div>
          <h2 className="text-sm font-semibold text-[#2d3d32]">
            Category interest
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Approved listings ranked by recorded views
          </p>
        </div>
        {analytics.popularCategories.length ? (
          <ul className="mt-5 divide-y divide-[#f0eee8]">
            {analytics.popularCategories.map((category, index) => (
              <li
                key={category.category}
                className="flex items-center justify-between gap-4 py-3"
              >
                <span className="flex min-w-0 items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[#edf0e8] text-xs font-semibold text-primary">
                    {index + 1}
                  </span>
                  <span className="truncate text-sm font-medium text-[#39483d]">
                    {category.category}
                  </span>
                </span>
                <span className="shrink-0 text-right text-xs text-[#858c83]">
                  {category.listingCount} listings · {category.views.toLocaleString()} views
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 text-sm text-[#858c83]">
            Category insights will appear when approved listings are available.
          </p>
        )}
        <div className="mt-5 grid grid-cols-3 gap-2 border-t border-[#eeece5] pt-4 text-center">
          {(
            [
              ["Pending", analytics.sellerApplications.pending],
              ["Approved", analytics.sellerApplications.approved],
              ["Rejected", analytics.sellerApplications.rejected],
            ] as const
          ).map(([label, count]) => (
            <div key={label}>
              <p className="text-lg font-semibold text-[#2e4033]">{count.toLocaleString()}</p>
              <p className="text-[10px] text-[#858c83]">{label} sellers</p>
            </div>
          ))}
        </div>
      </article>
    </section>
  );
}
