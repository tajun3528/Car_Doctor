import { Link, redirect, useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/checkout";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import FormCard, { formInputClass } from "~/components/ui/FormCard";
import { actionError, apiFetch, apiLoad, field } from "~/lib/api.server";
import { requireUser } from "~/lib/session.server";
import { formatPrice } from "~/lib/format";
import type { CartItem } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Check Out | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const user = await requireUser(request);
  const cart = await apiLoad<CartItem[]>(request, "/api/cart");
  return { user, cart };
}

export async function action({ request }: Route.ActionArgs) {
  await requireUser(request);
  const form = await request.formData();
  try {
    await apiFetch(request, "/api/orders", {
      method: "POST",
      body: {
        firstName: field(form, "firstName"),
        lastName: field(form, "lastName"),
        phone: field(form, "phone"),
        email: field(form, "email"),
        message: field(form, "message"),
      },
    });
  } catch (err) {
    return actionError(err);
  }
  return redirect("/order-review");
}

export default function CheckoutPage() {
  const { user, cart } = useLoaderData<typeof loader>();
  const result = useActionData<typeof action>();
  const count = cart.reduce((n, item) => n + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const [firstName, ...rest] = user.name.split(" ");

  return (
    <>
      <PageBanner
        title="Check Out"
        crumb="Checkout"
        image="/images/banner-services.jpg"
      />

      <section className="py-16 lg:py-32">
        <Container>
          {cart.length === 0 ? (
            <div className="rounded-[10px] bg-soft px-6 py-16 text-center">
              <p className="text-xl font-semibold text-dark">Your cart is empty.</p>
              <p className="mt-2 text-body">Add a service or product before checking out.</p>
              <Link
                to="/"
                className="mt-6 inline-flex rounded-md bg-primary px-8 py-3.5 text-lg font-semibold text-white transition hover:bg-primary/90"
              >
                Browse Services
              </Link>
            </div>
          ) : (
            <>
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-[10px] border border-card-border px-6 py-5">
                <p className="text-lg text-dark/80">
                  {count} {count === 1 ? "item" : "items"} in your cart
                  <Link to="/cart" className="ml-3 font-semibold text-primary hover:underline">
                    Edit cart
                  </Link>
                </p>
                <p className="text-xl font-bold text-dark">Total: {formatPrice(total)}</p>
              </div>

              <FormCard submitLabel="Order Confirm" result={result}>
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  autoComplete="given-name"
                  defaultValue={firstName}
                  required
                  className={formInputClass}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  autoComplete="family-name"
                  defaultValue={rest.join(" ")}
                  required
                  className={formInputClass}
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Your Phone"
                  autoComplete="tel"
                  required
                  className={formInputClass}
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  autoComplete="email"
                  defaultValue={user.email}
                  required
                  className={formInputClass}
                />
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={8}
                  className={`${formInputClass} resize-none md:col-span-2`}
                />
              </FormCard>
            </>
          )}
        </Container>
      </section>
    </>
  );
}
