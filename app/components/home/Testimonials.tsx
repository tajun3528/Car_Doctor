import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import SliderArrow from "~/components/ui/SliderArrow";
import TestimonialCard from "./TestimonialCard";
import { SUBTITLE } from "~/lib/constants";

const text =
  "There Are Many Variations Of Passages Of Lorem Ipsum Available, But The Majority Have Suffered Alteration In Some Form, By Injected Humour, Or Randomised Words Which Don't Look Even Slightly Believable.";

const reviews = [
  { name: "Awlad Hossain", role: "Businessman", avatar: "/images/avatar-1.jpg", text },
  { name: "Awlad Hossain", role: "Businessman", avatar: "/images/avatar-2.jpg", text },
  { name: "Awlad Hossain", role: "Businessman", avatar: "/images/avatar-1.jpg", text },
  { name: "Awlad Hossain", role: "Businessman", avatar: "/images/avatar-2.jpg", text },
];

export default function Testimonials() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  return (
    <section className="py-20 lg:py-[130px]">
      <Container>
        <SectionHeading eyebrow="Testimonial" title="What Customer Says" subtitle={SUBTITLE} />
        <div className="relative">
          <Swiper
            onSwiper={setSwiper}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{ 1024: { slidesPerView: 2 } }}
          >
            {reviews.map((r, i) => (
              <SwiperSlide key={i} className="!h-auto">
                <TestimonialCard {...r} />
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
