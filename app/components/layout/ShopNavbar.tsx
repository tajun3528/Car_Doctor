import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import Container from "~/components/ui/Container";

type NavItem = { label: string; to: string };

export const shopLinks: NavItem[] = [
  { label: "Order", to: "/checkout" },
  { label: "Order Review", to: "/order-review" },
  { label: "Manage Inventory", to: "/add-service" },
];

/** Shop links plus Login, for pages without the icon set (404, login). */
export const shopLinksWithLogin: NavItem[] = [
  ...shopLinks,
  { label: "Login", to: "/login" },
];

type Props = {
  links?: NavItem[];
  /** Show the account / search / wishlist / cart icons on the right. */
  showIcons?: boolean;
};

const iconCls = "text-dark/80 transition-colors hover:text-primary";

export default function ShopNavbar({ links = shopLinks, showIcons = true }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <header className="bg-white">
      <Container className="flex items-center justify-between gap-6 py-8">
        <Link to="/" className="shrink-0">
          <img src="/images/logo.png" alt="Car Doctor" className="h-17.5 w-auto" />
        </Link>

        <div className="flex items-center gap-10">
          <nav className="hidden items-center gap-11 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `text-base font-medium transition-colors hover:text-primary ${
                    isActive ? "text-primary" : "text-dark/80"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-5">
            {showIcons && (
              <>
                <Link to="/login" aria-label="Account" className={`hidden sm:block ${iconCls}`}>
                  <User size={20} />
                </Link>
                <button type="button" aria-label="Search" className={`hidden sm:block ${iconCls}`}>
                  <Search size={20} />
                </button>
                <button type="button" aria-label="Wishlist" className={`hidden sm:block ${iconCls}`}>
                  <Heart size={20} />
                </button>
                <Link to="/cart" aria-label="Cart" className={iconCls}>
                  <ShoppingBag size={20} />
                </Link>
              </>
            )}
            <button
              type="button"
              aria-label="Toggle menu"
              className="md:hidden"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </Container>

      {open && (
        <nav className="border-t border-card-border md:hidden">
          <Container className="flex flex-col gap-4 py-5">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-dark/80"
              >
                {l.label}
              </NavLink>
            ))}
            {showIcons && (
              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className="text-lg font-medium text-dark/80 sm:hidden"
              >
                Account
              </NavLink>
            )}
          </Container>
        </nav>
      )}
    </header>
  );
}
