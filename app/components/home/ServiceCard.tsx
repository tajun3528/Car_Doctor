import { Link } from "react-router";
import { ArrowRight } from "lucide-react";

type Props = { title: string; price: string; image: string; to?: string };

export default function ServiceCard({ title, price, image, to = "#" }: Props) {
  return (
    <article className="rounded-xl border border-card-border bg-white p-[30px]">
      <img src={image} alt={title} className="h-[260px] w-full rounded-lg object-cover" />
      <h3 className="mt-6 text-3xl font-bold text-dark/80">{title}</h3>
      <div className="mt-6 flex items-center justify-between text-primary">
        <p className="text-2xl font-semibold">Price : {price}</p>
        <Link to={to} aria-label={`View ${title}`}>
          <ArrowRight size={26} />
        </Link>
      </div>
    </article>
  );
}
