import { useLoaderData } from "react-router";
import type { Route } from "./+types/home";
import Hero from "~/components/home/Hero";
import About from "~/components/home/About";
import Services from "~/components/home/Services";
import InfoBar from "~/components/home/InfoBar";
import Products from "~/components/home/Products";
import Team from "~/components/home/Team";
import WhyChooseUs from "~/components/home/WhyChooseUs";
import Testimonials from "~/components/home/Testimonials";
import { apiLoadOrNull } from "~/lib/api.server";
import type { Product, Service } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Car Doctor" },
    { name: "description", content: "Affordable price for car servicing." },
  ];
}

// The home page still renders if the API is down; those sections show a notice instead.
export async function loader({ request }: Route.LoaderArgs) {
  const [services, products] = await Promise.all([
    apiLoadOrNull<Service[]>(request, "/api/services?limit=3"),
    apiLoadOrNull<Product[]>(request, "/api/products"),
  ]);
  return { services, products };
}

export default function Home() {
  const { services, products } = useLoaderData<typeof loader>();

  return (
    <>
      <Hero />
      <About />
      <Services services={services} />
      <InfoBar />
      <Products products={products} />
      <Team />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
