export type BuyerStat = {
  label: string;
  value: string;
  change: string;
  description: string;
  icon: "orders" | "active" | "completed" | "wishlist";
};

export const buyerProfile = {
  name: "Ayesha Rahman",
  role: "Buyer",
  initials: "AR",
};

export const buyerStats: BuyerStat[] = [
  {
    label: "Total orders",
    value: "12",
    change: "+3",
    description: "this month",
    icon: "orders",
  },
  {
    label: "Active orders",
    value: "2",
    change: "In progress",
    description: "on their way to you",
    icon: "active",
  },
  {
    label: "Completed orders",
    value: "10",
    change: "+2",
    description: "this month",
    icon: "completed",
  },
  {
    label: "Wishlist items",
    value: "7",
    change: "+2",
    description: "added this week",
    icon: "wishlist",
  },
];
