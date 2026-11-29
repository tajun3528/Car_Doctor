import type { Route } from "./+types/contact";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import InfoBar from "~/components/home/InfoBar";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Contact | Car Doctor" }];
}

export default function ContactPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Contact" title="Get In Touch" />
        </Container>
      </section>
      <InfoBar />
    </>
  );
}
