import { monthlySales } from "@/features/dashboard/seller/data/seller-overview-data";

const chartWidth = 640;
const chartHeight = 220;
const chartPadding = { top: 18, right: 12, bottom: 30, left: 12 };
const maxSales = 80000;

function getPoint(index: number, amount: number) {
  const usableWidth = chartWidth - chartPadding.left - chartPadding.right;
  const usableHeight = chartHeight - chartPadding.top - chartPadding.bottom;

  return {
    x: chartPadding.left + (index / (monthlySales.length - 1)) * usableWidth,
    y: chartPadding.top + (1 - amount / maxSales) * usableHeight,
  };
}

const chartPoints = monthlySales.map((sale, index) =>
  getPoint(index, sale.amount),
);
const chartLine = chartPoints
  .map(({ x, y }, index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
  .join(" ");
const chartArea = `${chartLine} L ${chartPoints[chartPoints.length - 1].x} ${chartHeight - chartPadding.bottom} L ${chartPoints[0].x} ${chartHeight - chartPadding.bottom} Z`;

export default function SellerSalesOverviewCard() {
  return (
    <section
      aria-labelledby="seller-sales-overview-heading"
      className="rounded-2xl border border-[#e8e6dd] bg-white p-5 shadow-[0_3px_14px_rgba(34,54,39,0.035)] sm:p-6"
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div>
          <h2
            id="seller-sales-overview-heading"
            className="text-sm font-semibold text-[#2d3d32]"
          >
            Sales overview
          </h2>
          <p className="mt-1 text-xs text-[#8a9188]">
            Your sales performance over the last 6 months
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-lg border border-[#e6e3d9] bg-[#fffefa] px-3 py-2 text-xs font-medium text-[#526157]">
          Last 6 months
        </span>
      </div>

      <div className="mt-4 flex items-baseline gap-2">
        <p className="text-2xl font-semibold tracking-tight text-[#25372b]">
          ৳ 2,61,000
        </p>
        <span className="text-xs font-semibold text-[#397248]">+12.8%</span>
        <span className="text-[11px] text-[#92978f]">vs previous period</span>
      </div>

      <div className="mt-5 w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="h-[190px] w-full overflow-visible sm:h-[220px]"
          role="img"
          aria-label="Sales trend rising from 28 thousand taka in July to 68 thousand taka in December"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="seller-sales-fill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#1d4b37" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#1d4b37" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((line) => {
            const y =
              chartPadding.top +
              (line / 3) * (chartHeight - chartPadding.top - chartPadding.bottom);

            return (
              <line
                key={line}
                x1={chartPadding.left}
                x2={chartWidth - chartPadding.right}
                y1={y}
                y2={y}
                stroke="#eeece5"
                strokeDasharray="4 6"
              />
            );
          })}
          <path d={chartArea} fill="url(#seller-sales-fill)" />
          <path
            d={chartLine}
            fill="none"
            stroke="#1d4b37"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
          />
          {chartPoints.map((point, index) => (
            <circle
              key={monthlySales[index].month}
              cx={point.x}
              cy={point.y}
              r="4"
              fill="#fffefa"
              stroke="#1d4b37"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {monthlySales.map((sale, index) => {
            const { x } = chartPoints[index];

            return (
              <text
                key={sale.month}
                x={x}
                y={chartHeight - 5}
                textAnchor="middle"
                fill="#92978f"
                fontSize="12"
              >
                {sale.month}
              </text>
            );
          })}
        </svg>
      </div>
      <p className="mt-2 text-[11px] text-[#92978f]">
        Sample sales data for dashboard preview.
      </p>
    </section>
  );
}
