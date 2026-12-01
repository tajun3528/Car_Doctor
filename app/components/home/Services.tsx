import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import Button from "~/components/ui/Button";
import EmptyNotice from "~/components/ui/EmptyNotice";
import ServiceCard from "./ServiceCard";
import { SUBTITLE } from "~/lib/constants";
import { formatPrice } from "~/lib/format";
import type { Service } from "~/lib/types";

/** `services` is null when the API couldn't be reached. */
export default function Services({ services }: { services: Service[] | null }) {
  return (
    <section className="py-20 lg:pt-37.5">
      <Container>
        <SectionHeading eyebrow="Service" title="Our Service Area" subtitle={SUBTITLE} />
        {services && services.length > 0 ? (
          <div className="grid gap-7.5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard
                key={s.id}
                title={s.name}
                price={formatPrice(s.price)}
                image={s.image}
                to={`/services/${s.id}`}
              />
            ))}
          </div>
        ) : (
          <EmptyNotice unavailable={services === null} emptyText="No services yet." />
        )}
        <div className="mt-16 text-center">
          <Button variant="outline" to="/services">
            More Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
