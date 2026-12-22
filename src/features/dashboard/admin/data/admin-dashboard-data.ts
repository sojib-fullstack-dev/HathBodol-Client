export type OrderStatus = "Completed" | "Processing" | "In transit";

export type ListingStatusItem = {
  label: string;
  count: number;
  tone: "green" | "amber" | "rose";
};

export const adminProfile = {
  name: "Admin User",
  role: "Administrator",
  initials: "AU",
};

export const notificationCount = 3;

export const overviewStats = [
  {
    label: "Total Users",
    value: "12,480",
    change: "+8.2%",
    description: "from last month",
    icon: "users",
  },
  {
    label: "Total Sellers",
    value: "864",
    change: "+5.4%",
    description: "from last month",
    icon: "sellers",
  },
  {
    label: "Total Listings",
    value: "1,284",
    change: "+12.6%",
    description: "from last month",
    icon: "listings",
  },
  {
    label: "Total Orders",
    value: "4,672",
    change: "+9.1%",
    description: "from last month",
    icon: "orders",
  },
] as const;

export const recentOrders: {
  id: string;
  buyer: string;
  item: string;
  date: string;
  total: string;
  status: OrderStatus;
}[] = [
  {
    id: "HB-2048",
    buyer: "Ayesha Rahman",
    item: "Vintage wooden chair",
    date: "Dec 20, 2026",
    total: "৳ 8,500",
    status: "Completed",
  },
  {
    id: "HB-2047",
    buyer: "Tanvir Ahmed",
    item: "Canon mirrorless camera",
    date: "Dec 20, 2026",
    total: "৳ 42,000",
    status: "Processing",
  },
  {
    id: "HB-2046",
    buyer: "Nabila Karim",
    item: "Handmade jute tote",
    date: "Dec 19, 2026",
    total: "৳ 1,250",
    status: "In transit",
  },
  {
    id: "HB-2045",
    buyer: "Rafi Hasan",
    item: "Pre-loved storybook set",
    date: "Dec 19, 2026",
    total: "৳ 2,100",
    status: "Completed",
  },
];

export const recentSellerApplications = [
  {
    name: "Nusrat Jahan",
    business: "Nusrat's Home Finds",
    submitted: "Dec 20, 2026",
    initials: "NJ",
  },
  {
    name: "Mahmud Hasan",
    business: "Second Life Electronics",
    submitted: "Dec 19, 2026",
    initials: "MH",
  },
  {
    name: "Sadia Akter",
    business: "Thread & Timber",
    submitted: "Dec 18, 2026",
    initials: "SA",
  },
];

export const listingStatusOverview: {
  total: number;
  items: ListingStatusItem[];
} = {
  total: 1284,
  items: [
    { label: "Active", count: 892, tone: "green" },
    { label: "Pending review", count: 276, tone: "amber" },
    { label: "Rejected", count: 116, tone: "rose" },
  ],
};
