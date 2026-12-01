import { Link } from "react-router";
import Container from "~/components/ui/Container";

type Props = {
  title: string;
  crumb: string;
  image: string;
  /** "tab": orange tab at the bottom (default). "inline": orange text under the title. */
  variant?: "tab" | "inline";
};

export default function PageBanner({ title, crumb, image, variant = "tab" }: Props) {
  return (
    <section>
      <Container>
        <div className="relative flex h-75 items-center overflow-hidden rounded-xl md:h-93.75">
          <img src={image} alt="" className="absolute inset-0 size-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-r from-black/85 via-black/50 to-black/20" />

          <div className="relative z-10 px-6 sm:px-12 lg:pl-32.25">
            <h1 className="text-4xl font-bold text-white md:text-5xl lg:text-[56px]">
              {title}
            </h1>
            {variant === "inline" && (
              <p className="mt-3 text-base font-medium text-primary md:text-lg">
                <Link to="/" className="hover:underline">Home</Link> - {crumb}
              </p>
            )}
          </div>

          {variant === "tab" && (
            <div className="absolute bottom-0 left-1/2 z-10 -translate-x-1/2 bg-primary px-14 pb-3 pt-4 text-lg font-medium text-white [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)] md:px-14 md:text-2xl">
              <Link to="/" className="hover:underline">Home</Link>/{crumb}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
