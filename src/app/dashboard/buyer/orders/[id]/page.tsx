import BuyerOrderDetailPage from "@/features/dashboard/buyer/components/buyer-order-detail-page";

export default async function BuyerOrderDetailRoute({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <BuyerOrderDetailPage orderId={id} />;
}
