import { data, useLoaderData } from "react-router";
import type { Route } from "./+types/services";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import EmptyNotice from "~/components/ui/EmptyNotice";
import ServiceOverview from "~/components/services/ServiceOverview";
import ProcessSteps from "~/components/services/ProcessSteps";
import ServiceSidebar from "~/components/services/ServiceSidebar";
import { apiLoad } from "~/lib/api.server";
import type { Service } from "~/lib/types";

export function meta({ loaderData }: Route.MetaArgs) {
  const name = loaderData?.service?.name;
  return [{ title: `${name ?? "Service Details"} | Car Doctor` }];
}

// /services shows the first service; /services/:id shows that one.
export async function loader({ request, params }: Route.LoaderArgs) {
  const services = await apiLoad<Service[]>(request, "/api/services");
  const service = params.id ? services.find((s) => s.id === params.id) : services[0];
  if (params.id && !service) throw data("Service not found.", { status: 404 });
  return { services, service: service ?? null };
}

export default function ServicesPage() {
  const { services, service } = useLoaderData<typeof loader>();

  return (
    <>
      <PageBanner
        title="Service Details"
        crumb="Service Details"
        image="/images/banner-services.jpg"
      />
      <section className="py-16 lg:py-25">
        <Container>
          {service ? (
            <div className="grid items-start gap-10 lg:grid-cols-[2fr_1fr]">
              <div className="min-w-0 space-y-12">
                <ServiceOverview service={service} />
                <ProcessSteps />
              </div>
              <ServiceSidebar services={services} current={service} />
            </div>
          ) : (
            <EmptyNotice unavailable={false} emptyText="No services yet." />
          )}
        </Container>
      </section>
    </>
  );
}
