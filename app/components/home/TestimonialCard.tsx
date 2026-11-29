import { FaQuoteRight, FaStar } from "react-icons/fa";

type Props = { name: string; role: string; avatar: string; text: string };

export default function TestimonialCard({ name, role, avatar, text }: Props) {
  return (
    <article className="rounded-xl border border-card-border bg-white p-8 lg:p-[60px]">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <img src={avatar} alt={name} className="size-[75px] rounded-full object-cover" />
          <div>
            <h3 className="text-3xl font-bold text-dark/80">{name}</h3>
            <p className="mt-2 text-2xl font-medium text-body">{role}</p>
          </div>
        </div>
        <FaQuoteRight size={72} className="text-primary/20" />
      </div>
      <p className="mt-8 text-lg leading-8 text-body">{text}</p>
      <div className="mt-6 flex gap-1 text-star">
        {Array.from({ length: 5 }).map((_, i) => (
          <FaStar key={i} size={24} />
        ))}
      </div>
    </article>
  );
}
