import { Link, useLoaderData } from "react-router";
import type { Route } from "./+types/order-review";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import { apiLoad } from "~/lib/api.server";
import { requireUser } from "~/lib/session.server";
import { formatDate, formatPrice } from "~/lib/format";
import type { Order, OrderStatus } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Order Review | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireUser(request);
  const orders = await apiLoad<Order[]>(request, "/api/orders");
  return { orders };
}

const statusStyles: Record<OrderStatus, string> = {
  Pending: "bg-primary",
  Approved: "bg-green-600",
};

export default function OrderReviewPage() {
  const { orders } = useLoaderData<typeof loader>();

  return (
    <>
      <PageBanner
        title="Order Review"
        crumb="Order Review"
        image="/images/banner-cart.jpg"
        variant="inline"
      />

      <section className="py-16 lg:py-32">
        <Container>
          {orders.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-xl font-semibold text-dark">You haven't placed any orders yet.</p>
              <Link
                to="/cart"
                className="mt-6 inline-flex rounded-md bg-primary px-8 py-3.5 text-lg font-semibold text-white transition hover:bg-primary/90"
              >
                Go to Cart
              </Link>
            </div>
          ) : (
            <ul className="space-y-10">
              {orders.map((order) => (
                <li key={order.id} className="rounded-xl border border-card-border">
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-card-border px-6 py-5">
                    <div>
                      <p className="text-lg font-semibold text-dark">
                        Order #{order.id.slice(-6).toUpperCase()}
                      </p>
                      <p className="mt-1 text-sm text-body">
                        {formatDate(order.createdAt)} · {order.firstName} {order.lastName} · {order.phone}
                      </p>
                    </div>
                    <div className="flex items-center gap-5">
                      <p className="text-xl font-bold text-dark">{formatPrice(order.total)}</p>
                      <span
                        className={`rounded-[10px] px-5 py-2.5 text-base font-semibold text-white ${statusStyles[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>

                  <ul className="divide-y divide-card-border">
                    {order.items.map((item) => (
                      <li key={`${item.itemType}-${item.itemId}`} className="flex items-center gap-5 px-6 py-4">
                        <img src={item.image} alt="" className="size-16 rounded-lg object-cover" />
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-dark">{item.name}</p>
                          <p className="text-sm capitalize text-body">
                            {item.itemType} · Qty {item.quantity}
                          </p>
                        </div>
                        <p className="font-semibold text-dark">{formatPrice(item.price * item.quantity)}</p>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
