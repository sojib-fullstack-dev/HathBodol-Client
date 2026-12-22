export type SellerOrderStatus = "Completed" | "Processing" | "In transit";

export const sellerRecentOrders: {
  id: string;
  buyer: string;
  item: string;
  date: string;
  total: string;
  status: SellerOrderStatus;
}[] = [
  {
    id: "HB-2051",
    buyer: "Ayesha Rahman",
    item: "Handwoven jute tote",
    date: "Dec 21, 2026",
    total: "৳ 1,250",
    status: "Processing",
  },
  {
    id: "HB-2048",
    buyer: "Tanvir Ahmed",
    item: "Vintage wooden chair",
    date: "Dec 20, 2026",
    total: "৳ 8,500",
    status: "Completed",
  },
  {
    id: "HB-2042",
    buyer: "Nabila Karim",
    item: "Handmade clay vase",
    date: "Dec 18, 2026",
    total: "৳ 1,800",
    status: "In transit",
  },
];

export const sellerRecentListings = [
  {
    name: "Handwoven jute tote",
    category: "Home & lifestyle",
    price: "৳ 1,250",
    status: "Active",
    icon: "bag",
    tone: "green",
  },
  {
    name: "Vintage wooden chair",
    category: "Furniture",
    price: "৳ 8,500",
    status: "Active",
    icon: "chair",
    tone: "sand",
  },
  {
    name: "Handmade clay vase",
    category: "Home decor",
    price: "৳ 1,800",
    status: "Pending review",
    icon: "vase",
    tone: "peach",
  },
] as const;
