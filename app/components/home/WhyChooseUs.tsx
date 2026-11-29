import { useState } from "react";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import { SUBTITLE } from "~/lib/constants";

const features = [
  { label: "Expert Team", icon: "/images/features/expert-team.svg" },
  { label: "Timely Delivery", icon: "/images/features/timely-delivery.svg" },
  { label: "24/7 Support", icon: "/images/features/support.svg" },
  { label: "Best Equipment", icon: "/images/features/equipment.svg" },
  { label: "100% Gurranty", icon: "/images/features/guarantee.svg" },
  { label: "Timely Delivery", icon: "/images/features/delivery-box.svg" },
];

export default function WhyChooseUs() {
  const [active, setActive] = useState(1);

  return (
    <section className="py-20 lg:py-[100px]">
      <Container>
        <SectionHeading eyebrow="Core Features" title="Why Choose Us" subtitle={SUBTITLE} />
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {features.map((f, i) => {
            const isActive = i === active;
            return (
              <button
                key={i}
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className={`flex h-[195px] flex-col items-center justify-center gap-5 rounded-xl border px-3 text-xl font-semibold transition-colors ${
                  isActive
                    ? "border-primary bg-primary text-white"
                    : "border-card-border bg-white text-dark/80"
                }`}
              >
                <img
                  src={f.icon}
                  alt=""
                  className={`h-[70px] w-auto ${isActive ? "brightness-0 invert" : ""}`}
                />
                {f.label}
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
