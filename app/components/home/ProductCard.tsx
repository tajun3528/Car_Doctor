import { ShoppingBag } from "lucide-react";
import { FaStar } from "react-icons/fa";

type Props = { name: string; price: string; image: string };

export default function ProductCard({ name, price, image }: Props) {
  return (
    <article className="group rounded-xl border border-card-border bg-white p-[30px] text-center transition hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
      <div className="relative flex h-[270px] items-center justify-center rounded-lg bg-soft">
        <img src={image} alt={name} className="max-h-[200px] max-w-[70%] rounded-md object-contain" />
        <button
          aria-label={`Add ${name} to cart`}
          className="absolute right-4 top-4 flex size-[66px] items-center justify-center rounded-lg bg-white text-primary opacity-0 transition group-hover:opacity-100"
        >
          <ShoppingBag size={26} />
        </button>
      </div>
      <div className="mt-6 flex justify-center gap-1 text-star">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} size={22} />
        ))}
      </div>
      <h3 className="mt-3 text-3xl font-bold text-dark/80">{name}</h3>
      <p className="mt-4 text-2xl font-semibold text-primary">{price}</p>
    </article>
  );
}
