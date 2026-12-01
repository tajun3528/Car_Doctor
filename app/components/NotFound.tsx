import { Link } from "react-router";
import ShopNavbar, { shopLinksWithLogin } from "~/components/layout/ShopNavbar";
import { useImageFailed } from "~/lib/useImageFailed";

export default function NotFound() {
  const img = useImageFailed();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ShopNavbar links={shopLinksWithLogin} showIcons={false} />

      <main className="flex flex-1 flex-col items-center justify-center px-4 pb-20 pt-10 text-center">
        <h1 className="sr-only">Page not found</h1>

        {img.failed ? (
          <p
            aria-hidden="true"
            className="text-[140px] font-extrabold leading-none text-primary sm:text-[220px]"
          >
            404
          </p>
        ) : (
          <img
            ref={img.ref}
            src="/images/404.png"
            alt="404 — page not found"
            onError={img.onError}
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
