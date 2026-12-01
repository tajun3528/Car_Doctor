import type { Route } from "./+types/services";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import ServiceOverview from "~/components/services/ServiceOverview";
import ProcessSteps from "~/components/services/ProcessSteps";
import ServiceSidebar from "~/components/services/ServiceSidebar";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Service Details | Car Doctor" }];
}

export default function ServicesPage() {
  return (
    <>
      <PageBanner
        title="Service Details"
        crumb="Service Details"
        image="/images/banner-services.jpg"
      />
      <section className="py-16 lg:py-25">
        <Container className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
          <div className="min-w-0 space-y-12">
            <ServiceOverview />
            <ProcessSteps />
          </div>
          <ServiceSidebar />
        </Container>
      </section>
    </>
  );
}
