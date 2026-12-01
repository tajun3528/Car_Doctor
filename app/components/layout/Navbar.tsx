import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, Search, ShoppingBag, User as UserIcon, X } from "lucide-react";
import Container from "~/components/ui/Container";
import Button from "~/components/ui/Button";
import LogoutButton from "~/components/layout/LogoutButton";
import { useUser } from "~/lib/useUser";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const user = useUser();

  return (
    <header className="bg-white">
      <Container className="flex items-center justify-between py-6 lg:py-10">
        <Link to="/" className="shrink-0">
          <img src="/images/logo.svg" alt="Car Doctor" className="h-22.5 w-auto" />
        </Link>

        <nav className="hidden items-center gap-10 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className="text-xl font-semibold text-dark/80 transition-colors hover:text-primary"
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <Link to="/cart" aria-label="Cart" className="text-dark/80 hover:text-primary">
            <ShoppingBag size={24} />
          </Link>
          <button aria-label="Search" className="text-dark/80 hover:text-primary">
            <Search size={24} />
          </button>
          {user ? (
            <LogoutButton className="hidden text-lg font-semibold text-dark/80 transition-colors hover:text-primary sm:block" />
          ) : (
            <Link
              to="/login"
              aria-label="Login"
              title="Login"
              className="hidden text-dark/80 hover:text-primary sm:block"
            >
              <UserIcon size={24} />
            </Link>
          )}
          <Button variant="outline" to="/appointment" className="hidden sm:inline-flex">
            Appointment
          </Button>
          <button
            aria-label="Toggle menu"
            className="lg:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </Container>

      {open && (
        <nav className="border-t border-card-border lg:hidden">
          <Container className="flex flex-col items-start gap-4 py-5">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className="text-lg font-semibold text-dark/80"
              >
                {l.label}
              </NavLink>
            ))}
            {user ? (
              <LogoutButton className="text-lg font-semibold text-dark/80 sm:hidden" />
            ) : (
              <NavLink
                to="/login"
                onClick={() => setOpen(false)}
                className="text-lg font-semibold text-dark/80 sm:hidden"
              >
                Login
              </NavLink>
            )}
            <Button variant="outline" to="/appointment" className="sm:hidden">
              Appointment
            </Button>
          </Container>
        </nav>
      )}
    </header>
  );
}
