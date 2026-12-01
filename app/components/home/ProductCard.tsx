import { useFetcher } from "react-router";
import { Check, LoaderCircle, ShoppingBag } from "lucide-react";
import { FaStar } from "react-icons/fa";

type Props = { id: string; name: string; price: string; image: string };

export default function ProductCard({ id, name, price, image }: Props) {
  // A fetcher adds to the cart without leaving the page.
  const fetcher = useFetcher<{ ok?: boolean; error?: string }>();
  const busy = fetcher.state !== "idle";
  const added = fetcher.state === "idle" && fetcher.data?.ok;

  return (
    <article className="group rounded-xl border border-card-border bg-white p-[30px] text-center transition hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
      <div className="relative flex h-[270px] items-center justify-center rounded-lg bg-soft">
        <img src={image} alt={name} className="max-h-[200px] max-w-[70%] rounded-md object-contain" />
        <fetcher.Form method="post" action="/cart">
          <input type="hidden" name="intent" value="add" />
          <input type="hidden" name="itemType" value="product" />
          <input type="hidden" name="itemId" value={id} />
          <button
            type="submit"
            disabled={busy}
            aria-label={added ? `${name} added to cart` : `Add ${name} to cart`}
            title={added ? "Added to cart" : "Add to cart"}
            className={`absolute right-4 top-4 flex size-[66px] items-center justify-center rounded-lg bg-white text-primary transition group-hover:opacity-100 focus-visible:opacity-100 ${
              busy || added ? "opacity-100" : "opacity-0"
            }`}
          >
            {busy ? (
              <LoaderCircle size={26} className="animate-spin" />
            ) : added ? (
              <Check size={26} />
            ) : (
              <ShoppingBag size={26} />
            )}
          </button>
        </fetcher.Form>
      </div>
      <div className="mt-6 flex justify-center gap-1 text-star">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} size={22} />
        ))}
      </div>
      <h3 className="mt-3 text-3xl font-bold text-dark/80">{name}</h3>
      <p className="mt-4 text-2xl font-semibold text-primary">{price}</p>
      {fetcher.data?.error && (
        <p role="alert" className="mt-2 text-sm text-primary">{fetcher.data.error}</p>
      )}
    </article>
  );
}
