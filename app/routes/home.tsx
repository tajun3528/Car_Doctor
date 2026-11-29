import type { Route } from "./+types/home";
import Hero from "~/components/home/Hero";
import About from "~/components/home/About";
import Services from "~/components/home/Services";
import InfoBar from "~/components/home/InfoBar";
import Products from "~/components/home/Products";
import Team from "~/components/home/Team";
import WhyChooseUs from "~/components/home/WhyChooseUs";
import Testimonials from "~/components/home/Testimonials";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Car Doctor" },
    { name: "description", content: "Affordable price for car servicing." },
  ];
}

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Services />
      <InfoBar />
      <Products />
      <Team />
      <WhyChooseUs />
      <Testimonials />
    </>
  );
}
