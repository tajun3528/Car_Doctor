import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";
import Container from "~/components/ui/Container";

const links = [
  { label: "Order", to: "/checkout" },
  { label: "Order Review", to: "/order-review" },
  { label: "Manage Inventory", to: "/add-service" },
  { label: "Login", to: "/login" },
];

export default function NotFound() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before hydration, when onError isn't attached yet.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgFailed(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <header>
        <Container className="flex items-center justify-between py-8">
          <Link to="/" className="shrink-0">
            <img src="/images/logo.png" alt="Car Doctor" className="h-17.5 w-auto" />
          </Link>

          <nav className="hidden items-center gap-11 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className="text-base font-medium text-dark/80 transition-colors hover:text-primary"
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <button
            aria-label="Toggle menu"
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </Container>

        {menuOpen && (
          <nav className="border-t border-card-border md:hidden">
            <Container className="flex flex-col gap-4 py-5">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  onClick={() => setMenuOpen(false)}
                  className="text-lg font-medium text-dark/80"
                >
                  {l.label}
                </NavLink>
              ))}
            </Container>
          </nav>
        )}
      </header>

      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-20 pt-10 text-center">
        <h1 className="sr-only">Page not found</h1>

        {imgFailed ? (
          <p
            aria-hidden="true"
            className="text-[140px] font-extrabold leading-none text-primary sm:text-[220px]"
          >
            404
          </p>
        ) : (
          <img
            ref={imgRef}
            src="/images/404.png"
            alt="404 — page not found"
            onError={() => setImgFailed(true)}
            className="w-full max-w-162.5"
          />
        )}

        <p className="mt-8 text-lg text-body">
          Sorry, the page you're looking for doesn't exist.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-md bg-primary px-8 py-3.5 text-lg font-semibold text-white transition hover:bg-primary/90"
        >
          Back to Home
        </Link>
      </main>
    </div>
  );
}
