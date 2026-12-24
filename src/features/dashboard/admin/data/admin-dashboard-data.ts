export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "refunded";

export type ListingStatusItem = {
  label: string;
  count: number;
  tone: "green" | "amber" | "rose" | "blue";
};

export type AdminDashboardData = {
  stats: {
    totalUsers: number;
    totalSellers: number;
    totalListings: number;
    totalOrders: number;
  };
  listingStatuses: {
    total: number;
    items: ListingStatusItem[];
  };
  recentOrders: {
    id: string;
    buyer: string;
    item: string;
    date: string;
    total: number;
    status: OrderStatus;
  }[];
  analytics: {
    monthlyActivity: {
      month: string;
      orders: number;
      approvedApplications: number;
      rejectedApplications: number;
    }[];
    popularCategories: {
      category: string;
      listingCount: number;
      views: number;
    }[];
    sellerApplications: {
      pending: number;
      approved: number;
      rejected: number;
    };
  };
};
