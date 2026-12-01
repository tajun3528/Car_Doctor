import { useState } from "react";
import { Link } from "react-router";
import { Trash2, Undo2, X } from "lucide-react";
import type { Route } from "./+types/cart";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Cart Details | Car Doctor" }];
}

type CartItem = {
  id: number;
  name: string;
  image: string;
  color: string;
  size: string;
  price: number;
  date: string;
  status: "Pending" | "Approved";
};

// Sample data until a real cart / backend exists.
const initialItems: CartItem[] = [
  { id: 1, name: "Martha Knit Top", image: "/images/service-1.jpg", color: "Green", size: "S", price: 25, date: "22-10-2022", status: "Pending" },
  { id: 2, name: "Martha Knit Top", image: "/images/service-2.jpg", color: "Green", size: "S", price: 25, date: "22-10-2022", status: "Pending" },
  { id: 3, name: "Martha Knit Top", image: "/images/service-3.jpg", color: "Green", size: "S", price: 25, date: "22-10-2022", status: "Pending" },
];

const statusStyles: Record<CartItem["status"], string> = {
  Pending: "bg-primary",
  Approved: "bg-green-600",
};

export default function CartPage() {
  const [items, setItems] = useState(initialItems);

  const removeItem = (id: number) =>
    setItems((list) => list.filter((item) => item.id !== id));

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
          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="text-xl font-semibold text-dark">Your cart is empty.</p>
              <Link
                to="/products"
                className="mt-6 inline-flex rounded-md bg-primary px-8 py-3.5 text-lg font-semibold text-white transition hover:bg-primary/90"
              >
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="space-y-8 md:space-y-6">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="grid grid-cols-[auto_auto_1fr] items-center gap-x-5 gap-y-4 md:grid-cols-[auto_auto_1fr_1fr_1fr_auto] md:gap-x-8"
                >
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="flex size-10 items-center justify-center rounded-full bg-dark/80 text-white transition hover:bg-primary"
                  >
                    <X size={18} />
                  </button>

                  <img
                    src={item.image}
                    alt={item.name}
                    className="size-24 rounded-[10px] object-cover md:size-37.5"
                  />

                  <div>
                    <h3 className="text-lg font-semibold text-dark md:text-xl">{item.name}</h3>
                    <p className="mt-2 text-sm text-body/70">Color : {item.color}</p>
                    <p className="mt-1 text-sm text-body/70">Size: {item.size}</p>
                  </div>

                  {/* On mobile these sit in a row under the item details */}
                  <div className="col-span-3 flex items-center justify-between gap-4 md:contents">
                    <p className="text-lg font-semibold text-dark md:text-xl">
                      ${item.price.toFixed(2)}
                    </p>
                    <p className="text-lg font-medium text-dark md:text-center md:text-xl">
                      {item.date}
                    </p>
                    <span
                      className={`rounded-[10px] px-5 py-3 text-base font-semibold text-white md:text-lg ${statusStyles[item.status]}`}
                    >
                      {item.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/products"
              className="flex items-center gap-3 text-lg text-dark/80 transition hover:text-primary"
            >
              <Undo2 size={20} />
              Continue Shopping
            </Link>
            {items.length > 0 && (
              <button
                type="button"
                onClick={() => setItems([])}
                className="flex items-center gap-3 text-lg text-dark/80 transition hover:text-primary"
              >
                <Trash2 size={20} />
                Clear Shopping Cart
              </button>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
