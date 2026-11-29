import type { Route } from "./+types/appointment";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Appointment | Car Doctor" }];
}

export default function AppointmentPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Appointment" title="Book A Service" />
        </Container>
      </section>
    </>
  );
}
