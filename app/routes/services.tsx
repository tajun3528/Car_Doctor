import type { Route } from "./+types/services";
import Services from "~/components/home/Services";
import InfoBar from "~/components/home/InfoBar";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Services | Car Doctor" }];
}

export default function ServicesPage() {
  return (
    <>
      <Services />
      <InfoBar />
    </>
  );
}
