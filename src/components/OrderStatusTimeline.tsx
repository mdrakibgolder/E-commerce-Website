export function OrderStatusTimeline({
  status,
}: {
  status: "PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED";
}) {
  const statuses: Array<"PENDING" | "PAID" | "SHIPPED" | "DELIVERED" | "CANCELLED"> = [
    "PENDING",
    "PAID",
    "SHIPPED",
    "DELIVERED",
  ];

  if (status === "CANCELLED") {
    return (
      <div className="rounded-lg border border-red-300 bg-red-50 p-4">
        <p className="font-bold text-red-700">This order has been cancelled.</p>
      </div>
    );
  }

  const currentIndex = statuses.indexOf(status);

  return (
    <div className="rounded-lg border border-[#e9ddc9] bg-[#fffdf8] p-6">
      <div className="flex items-center justify-between">
        {statuses.map((s, index) => (
          <div key={s} className="flex flex-col items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${
                index <= currentIndex
                  ? "bg-[#d95f2a] text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {index + 1}
            </div>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em]">{s}</p>
            {index < statuses.length - 1 && (
              <div
                className={`absolute w-12 h-1 mx-auto ${
                  index < currentIndex ? "bg-[#d95f2a]" : "bg-gray-200"
                }`}
                style={{
                  top: "20px",
                  left: `calc(${((index + 1) / statuses.length) * 100}% + 20px)`,
                }}
              />
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-gray-700">
        {status === "PENDING" && "Your order is pending payment confirmation."}
        {status === "PAID" && "Payment received. Your order is being prepared for shipment."}
        {status === "SHIPPED" && "Your order is on the way!"}
        {status === "DELIVERED" && "Order delivered. Thank you for your purchase!"}
      </p>
    </div>
  );
}
