export type BuyerOrderStatus = "Completed" | "Processing" | "In transit";

export const buyerRecentOrders: {
  id: string;
  seller: string;
  item: string;
  date: string;
  total: string;
  status: BuyerOrderStatus;
}[] = [
  {
    id: "HB-2051",
    seller: "Nusrat's Home Finds",
    item: "Vintage brass table lamp",
    date: "Dec 21, 2026",
    total: "৳ 3,200",
    status: "Processing",
  },
  {
    id: "HB-2048",
    seller: "Thread & Timber",
    item: "Handwoven cotton shawl",
    date: "Dec 19, 2026",
    total: "৳ 2,450",
    status: "In transit",
  },
  {
    id: "HB-2036",
    seller: "Second Life Books",
    item: "Classic storybook set",
    date: "Dec 15, 2026",
    total: "৳ 1,100",
    status: "Completed",
  },
];

export const buyerRecentWishlist = [
  {
    name: "Handmade clay vase",
    seller: "Nusrat's Home Finds",
    price: "৳ 1,800",
    icon: "home",
    tone: "peach",
  },
  {
    name: "Vintage wooden chair",
    seller: "Second Life Studio",
    price: "৳ 8,500",
    icon: "chair",
    tone: "sand",
  },
  {
    name: "Handwoven jute tote",
    seller: "Thread & Timber",
    price: "৳ 1,250",
    icon: "bag",
    tone: "green",
  },
] as const;
