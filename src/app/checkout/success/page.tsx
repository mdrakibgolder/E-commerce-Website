import Link from "next/link";

export default function CheckoutSuccessPage() {
  return (
    <div className="container py-10">
      <section className="card mx-auto max-w-xl p-6 text-center">
        <h1 className="text-3xl font-black tracking-tight">Payment successful</h1>
        <p className="mt-2 text-sm text-gray-700">
          Thanks for your purchase. Your order has been recorded and is now available in your order history.
        </p>
        <div className="mt-5 flex justify-center gap-3">
          <Link className="btn btn-primary" href="/orders">
            View orders
          </Link>
          <Link className="btn btn-muted" href="/">
            Continue shopping
          </Link>
        </div>
      </section>
    </div>
  );
}
