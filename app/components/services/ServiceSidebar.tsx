import { Form, Link } from "react-router";
import { ArrowRight, Download, FileText } from "lucide-react";
import Button from "~/components/ui/Button";
import { formatPrice } from "~/lib/format";
import type { Service } from "~/lib/types";

const downloads = [
  { title: "Our Brochure", href: "/files/brochure.pdf" },
  { title: "Company Details", href: "/files/company-details.pdf" },
];

type Props = { services: Service[]; current: Service };

export default function ServiceSidebar({ services, current }: Props) {
  return (
    <aside className="space-y-8">
      {/* Services list */}
      <div className="rounded-xl bg-soft p-8">
        <h3 className="text-3xl font-bold text-dark">Services</h3>
        <ul className="mt-6 space-y-3">
          {services.map((s) => {
            const isActive = s.id === current.id;
            return (
              <li key={s.id}>
                <Link
                  to={`/services/${s.id}`}
                  preventScrollReset
                  aria-current={isActive ? "page" : undefined}
                  className={`flex w-full items-center justify-between rounded-md px-5 py-4 text-left text-lg font-semibold transition-colors ${
                    isActive
                      ? "bg-primary text-white"
                      : "bg-white text-dark/80 hover:text-primary"
                  }`}
                >
                  {s.name}
                  <ArrowRight size={20} />
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Downloads */}
      <div className="rounded-xl bg-dark p-8 text-white">
        <h3 className="text-3xl font-bold">Download</h3>
        <ul className="mt-6 space-y-4">
          {downloads.map((d) => (
            <li
              key={d.title}
              className="flex items-center justify-between rounded-md bg-white/10 px-5 py-4"
            >
              <div className="flex items-center gap-4">
                <FileText size={32} className="text-white" />
                <div>
                  <p className="text-lg font-semibold">{d.title}</p>
                  <p className="text-sm text-white/60">Download</p>
                </div>
              </div>
              <a
                href={d.href}
                aria-label={`Download ${d.title}`}
                className="flex size-12 items-center justify-center rounded-md bg-primary text-white transition hover:bg-primary/90"
              >
                <Download size={22} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      {/* Help card */}
      <div className="rounded-xl bg-dark px-8 pb-0 pt-10 text-center text-white">
        <img src="/images/logo-white.svg" alt="Car Doctor" className="mx-auto h-[90px] w-auto" />
        <p className="mt-6 text-2xl font-bold">Need Help? We Are Here To Help You</p>
        <div className="-mb-12 mt-8 rounded-xl bg-white px-6 py-8 text-dark shadow-lg">
          <p className="text-xl font-bold">
            <span className="text-primary">Car Doctor</span> Special
          </p>
          <p className="mt-2 text-body">
            Save up to <span className="font-semibold text-primary">60% off</span>
          </p>
          <Button to="/contact" className="mt-5">
            Get A Quote
          </Button>
        </div>
        <div className="h-12" />
      </div>

      {/* Price + add to cart (posts to the /cart route, which then shows the cart) */}
      <div>
        <p className="text-3xl font-bold text-dark">Price {formatPrice(current.price)}</p>
        <Form method="post" action="/cart" className="mt-5">
          <input type="hidden" name="intent" value="add" />
          <input type="hidden" name="itemType" value="service" />
          <input type="hidden" name="itemId" value={current.id} />
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-md border border-primary bg-primary px-6 py-3.5 text-lg font-semibold text-white transition-colors hover:bg-primary/90"
          >
            Add to Cart
          </button>
        </Form>
        <Button to="/appointment" variant="outline" className="mt-3 w-full">
          Book an Appointment
        </Button>
      </div>
    </aside>
  );
}
