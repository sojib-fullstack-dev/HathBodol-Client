export type BuyerStat = {
  label: string;
  value: string;
  change: string;
  description: string;
  icon: "orders" | "spent" | "active" | "wishlist";
};

export type BuyerOrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type BuyerDashboardOrder = {
  id: string;
  seller: string;
  item: string;
  date: string;
  amount: number;
  status: BuyerOrderStatus;
  paymentStatus: "unpaid" | "paid" | "failed" | "refunded";
};

export type BuyerDashboardData = {
  totalOrders: number;
  activeOrders: number;
  completedOrders: number;
  amountSpent: number;
  wishlistCount: number;
  recentOrders: BuyerDashboardOrder[];
  recentWishlist: {
    id: string;
    name: string;
    seller: string;
    price: number;
    image: string | null;
  }[];
  recentReviews: {
    id: string;
    item: string;
    rating: number;
    comment: string;
    createdAt: string;
  }[];
};

export type BuyerOrderDetail = Omit<BuyerDashboardOrder, "date"> & {
  createdAt: string;
  updatedAt: string;
  listing: {
    id: string;
    title: string;
    description: string;
    image: string | null;
  } | null;
  review: {
    rating: number;
    comment: string;
    createdAt: string;
  } | null;
};

export type BuyerReview = {
  id: string;
  orderId: string;
  listing: string;
  seller: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type BuyerWishlistItem = {
  id: string;
  title: string;
  price: number;
  condition: string;
  location: string;
  image: string | null;
  seller: string;
};
