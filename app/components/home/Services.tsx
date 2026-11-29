import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import Button from "~/components/ui/Button";
import ServiceCard from "./ServiceCard";
import { SUBTITLE } from "~/lib/constants";

const services = [
  { title: "Electrical System", price: "$20.00", image: "/images/service-1.jpg" },
  { title: "Engine Diagnostics", price: "$20.00", image: "/images/service-2.jpg" },
  { title: "Auto Car Repair", price: "$20.00", image: "/images/service-3.jpg" },
];

export default function Services() {
  return (
    <section className="py-20 lg:pt-[150px]">
      <Container>
        <SectionHeading eyebrow="Service" title="Our Service Area" subtitle={SUBTITLE} />
        <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button variant="outline" to="/services">
            More Services
          </Button>
        </div>
      </Container>
    </section>
  );
}
