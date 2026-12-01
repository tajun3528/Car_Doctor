import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import ShopNavbar, { shopLinks } from "~/components/layout/ShopNavbar";

const links = [...shopLinks, { label: "Login", to: "/login" }];

export default function NotFound() {
  const [imgFailed, setImgFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // The image can fail before hydration, when onError isn't attached yet.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setImgFailed(true);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <ShopNavbar links={links} showIcons={false} />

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
