import { Form, Link, useActionData, useLoaderData, useNavigation } from "react-router";
import { ArrowRight, Trash2, Undo2, X } from "lucide-react";
import type { Route } from "./+types/cart";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import { actionError, apiFetch, apiLoad, field } from "~/lib/api.server";
import { requireUser } from "~/lib/session.server";
import { formatDate, formatPrice } from "~/lib/format";
import type { CartItem } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Cart Details | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireUser(request);
  const items = await apiLoad<CartItem[]>(request, "/api/cart");
  return { items };
}

// Handles add (from product cards and service pages), remove and clear.
export async function action({ request }: Route.ActionArgs) {
  await requireUser(request);
  const form = await request.formData();
  const intent = field(form, "intent");
  try {
    if (intent === "add") {
      await apiFetch(request, "/api/cart", {
        method: "POST",
        body: { itemType: field(form, "itemType"), itemId: field(form, "itemId") },
      });
    } else if (intent === "remove") {
      await apiFetch(request, `/api/cart/${encodeURIComponent(field(form, "id"))}`, { method: "DELETE" });
    } else if (intent === "clear") {
      await apiFetch(request, "/api/cart", { method: "DELETE" });
    } else {
      return { ok: false, error: "Unknown action." };
    }
    return { ok: true };
  } catch (err) {
    return actionError(err);
  }
}

export default function CartPage() {
  const { items } = useLoaderData<typeof loader>();
  const result = useActionData<typeof action>();
  const navigation = useNavigation();
  const busy = navigation.state !== "idle";
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <>
      <PageBanner
        title="Cart Details"
        crumb="Product Details"
        image="/images/banner-cart.jpg"
        variant="inline"
      />

      <section className="py-16 lg:py-32">
        <Container>
          {result?.error && (
            <p role="alert" className="mb-8 rounded-[10px] bg-primary/10 px-5 py-3 text-base font-medium text-primary">
              {result.error}
            </p>
          )}

          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-xl font-semibold text-dark">Your cart is empty.</p>
              <Link
                to="/"
                className="mt-6 inline-flex rounded-md bg-primary px-8 py-3.5 text-lg font-semibold text-white transition hover:bg-primary/90"
              >
                Browse Services &amp; Products
              </Link>
            </div>
          ) : (
            <ul className={`space-y-8 transition-opacity md:space-y-6 ${busy ? "opacity-60" : ""}`}>
              {items.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-[auto_auto_1fr] items-center gap-x-5 gap-y-4 md:grid-cols-[auto_auto_1fr_1fr_1fr_auto] md:gap-x-8"
                >
                  <Form method="post">
                    <input type="hidden" name="intent" value="remove" />
                    <input type="hidden" name="id" value={item.id} />
                    <button
                      type="submit"
                      aria-label={`Remove ${item.name}`}
                      className="flex size-10 items-center justify-center rounded-full bg-dark/80 text-white transition hover:bg-primary"
                    >
                      <X size={18} />
                    </button>
                  </Form>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-24 rounded-[10px] object-cover md:size-37.5"
                  />

                  <div>
                    <h3 className="text-lg font-semibold text-dark md:text-xl">{item.name}</h3>
                    <p className="mt-2 text-sm capitalize text-body/70">Type : {item.itemType}</p>
                    <p className="mt-1 text-sm text-body/70">Quantity: {item.quantity}</p>
                  </div>

                  {/* On mobile these sit in a row under the item details */}
                  <div className="col-span-3 flex items-center justify-between gap-4 md:contents">
                    <p className="text-lg font-semibold text-dark md:text-xl">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                    <p className="text-lg font-medium text-dark md:text-center md:text-xl">
                      {formatDate(item.createdAt)}
                    </p>
                    <span className="rounded-[10px] bg-primary px-5 py-3 text-base font-semibold text-white md:text-lg">
                      Pending
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {items.length > 0 && (
            <div className="mt-12 flex flex-wrap items-center justify-end gap-6 border-t border-card-border pt-8">
              <p className="text-2xl font-bold text-dark">Total: {formatPrice(total)}</p>
              <Link
                to="/checkout"
                className="inline-flex items-center gap-2 rounded-md bg-primary px-8 py-3.5 text-lg font-semibold text-white transition hover:bg-primary/90"
              >
                Proceed to Checkout
                <ArrowRight size={20} />
              </Link>
            </div>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/"
              className="flex items-center gap-3 text-lg text-dark/80 transition hover:text-primary"
            >
              <Undo2 size={20} />
              Continue Shopping
            </Link>
            {items.length > 0 && (
              <Form method="post">
                <input type="hidden" name="intent" value="clear" />
                <button
                  type="submit"
                  className="flex items-center gap-3 text-lg text-dark/80 transition hover:text-primary"
                >
                  <Trash2 size={20} />
                  Clear Shopping Cart
                </button>
              </Form>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
