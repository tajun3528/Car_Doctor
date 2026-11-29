import type { Route } from "./+types/about";
import About from "~/components/home/About";
import Team from "~/components/home/Team";
import WhyChooseUs from "~/components/home/WhyChooseUs";

export function meta({}: Route.MetaArgs) {
  return [{ title: "About | Car Doctor" }];
}

export default function AboutPage() {
  return (
    <>
      <About />
      <WhyChooseUs />
      <Team />
    </>
  );
}
