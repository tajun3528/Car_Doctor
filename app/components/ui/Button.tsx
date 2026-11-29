import type { ReactNode } from "react";
import { Link } from "react-router";

type Variant = "solid" | "outline" | "outlineWhite";

const styles: Record<Variant, string> = {
  solid: "bg-primary text-white border border-primary hover:bg-primary/90",
  outline:
    "bg-transparent text-primary border border-primary hover:bg-primary hover:text-white",
  outlineWhite:
    "bg-transparent text-white border border-white/70 hover:bg-white hover:text-dark",
};

type Props = {
  children: ReactNode;
  variant?: Variant;
  to?: string;
  className?: string;
  onClick?: () => void;
};

export default function Button({
  children,
  variant = "solid",
  to,
  className = "",
  onClick,
}: Props) {
  const cls = `inline-flex items-center justify-center rounded-md px-6 py-3.5 text-lg font-semibold transition-colors ${styles[variant]} ${className}`;
  if (to) {
    return (
      <Link to={to} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  );
}
