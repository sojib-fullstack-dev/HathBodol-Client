export type SellerStat = {
  label: string;
  value: string;
  change: string;
  description: string;
  icon: "listings" | "active" | "pending" | "sales";
};

export const sellerProfile = {
  name: "Sojib Hasan",
  role: "Seller",
  initials: "SH",
};

export const sellerStats: SellerStat[] = [
  {
    label: "Total listings",
    value: "24",
    change: "+3",
    description: "this month",
    icon: "listings",
  },
  {
    label: "Active listings",
    value: "18",
    change: "+2",
    description: "this month",
    icon: "active",
  },
  {
    label: "Pending listings",
    value: "3",
    change: "In review",
    description: "usually within 24 hours",
    icon: "pending",
  },
  {
    label: "Total sales",
    value: "৳ 1,24,500",
    change: "+18.6%",
    description: "from last month",
    icon: "sales",
  },
];

export const monthlySales = [
  { month: "Jul", amount: 28000 },
  { month: "Aug", amount: 36000 },
  { month: "Sep", amount: 32000 },
  { month: "Oct", amount: 51000 },
  { month: "Nov", amount: 46000 },
  { month: "Dec", amount: 68000 },
];
