import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import SliderArrow from "~/components/ui/SliderArrow";
import TeamCard from "./TeamCard";
import { SUBTITLE } from "~/lib/constants";

const team = [
  { name: "Car Engine Plug", role: "Engine Expert", image: "/images/team-1.jpg" },
  { name: "Car Engine Plug", role: "Engine Expert", image: "/images/team-2.jpg" },
  { name: "Car Engine Plug", role: "Engine Expert", image: "/images/team-3.jpg" },
  { name: "Car Engine Plug", role: "Engine Expert", image: "/images/team-1.jpg" },
];

export default function Team() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  return (
    <section className="py-20 lg:py-[130px]">
      <Container>
        <SectionHeading eyebrow="Team" title="Meet Our Team" subtitle={SUBTITLE} />
        <div className="relative">
          <Swiper
            onSwiper={setSwiper}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{ 768: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
          >
            {team.map((m, i) => (
              <SwiperSlide key={i}>
                <TeamCard {...m} />
              </SwiperSlide>
            ))}
          </Swiper>

          <SliderArrow
            direction="prev"
            onClick={() => swiper?.slidePrev()}
            className="absolute left-2 top-1/2 z-10 hidden -translate-y-1/2 md:flex lg:-left-[37px]"
          />
          <SliderArrow
            direction="next"
            onClick={() => swiper?.slideNext()}
            className="absolute right-2 top-1/2 z-10 hidden -translate-y-1/2 md:flex lg:-right-[37px]"
          />
        </div>
      </Container>
    </section>
  );
}
