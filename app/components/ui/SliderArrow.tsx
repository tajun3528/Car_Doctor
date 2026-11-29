import { ArrowLeft, ArrowRight } from "lucide-react";

type Props = {
  direction: "prev" | "next";
  onClick: () => void;
  tone?: "default" | "glass";
  className?: string;
};

export default function SliderArrow({
  direction,
  onClick,
  tone = "default",
  className = "",
}: Props) {
  const isNext = direction === "next";
  const color = isNext
    ? "bg-primary text-white"
    : tone === "glass"
      ? "bg-white/20 text-white backdrop-blur"
      : "bg-[#f2f2f2] text-dark";

  return (
    <button
      type="button"
      aria-label={isNext ? "Next slide" : "Previous slide"}
      onClick={onClick}
      className={`flex size-[75px] items-center justify-center rounded-full transition hover:scale-105 ${color} ${className}`}
    >
      {isNext ? <ArrowRight size={24} /> : <ArrowLeft size={24} />}
    </button>
  );
}
