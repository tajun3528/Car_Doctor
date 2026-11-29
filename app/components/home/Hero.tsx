import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import Container from "~/components/ui/Container";
import Button from "~/components/ui/Button";
import SliderArrow from "~/components/ui/SliderArrow";

const slides = [
  {
    title: "Affordable Price For Car Servicing",
    text: "There Are Many Variations Of Passages Of  Available, But The Majority Have Suffered Alteration In Some Form",
    image: "/images/hero-1.jpg",
  },
  {
    title: "Affordable Price For Car Servicing",
    text: "There Are Many Variations Of Passages Of  Available, But The Majority Have Suffered Alteration In Some Form",
    image: "/images/hero-1.jpg",
  },
  {
    title: "Affordable Price For Car Servicing",
    text: "There Are Many Variations Of Passages Of  Available, But The Majority Have Suffered Alteration In Some Form",
    image: "/images/hero-1.jpg",
  },
];

export default function Hero() {
  const [swiper, setSwiper] = useState<SwiperType | null>(null);

  return (
    <section>
      <Container>
        <div className="relative overflow-hidden rounded-xl">
          <Swiper
            modules={[Autoplay]}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            loop
            onSwiper={setSwiper}
          >
            {slides.map((s, i) => (
              <SwiperSlide key={i}>
                <div className="relative flex min-h-[520px] items-center md:min-h-[750px]">
                  <img
                    src={s.image}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
                  <div className="relative z-10 px-6 sm:px-12 lg:px-[125px]">
                    <h1 className="max-w-[520px] text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-7xl lg:leading-[1.3]">
                      {s.title}
                    </h1>
                    <p className="mt-8 max-w-[620px] text-lg leading-8 text-white">
                      {s.text}
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                      <Button to="/services">Discover More</Button>
                      <Button variant="outlineWhite" to="/projects">
                        Latest Project
                      </Button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="absolute bottom-6 right-6 z-10 flex gap-[26px] lg:right-[62px]">
            <SliderArrow
              direction="prev"
              tone="glass"
              onClick={() => swiper?.slidePrev()}
            />
            <SliderArrow direction="next" onClick={() => swiper?.slideNext()} />
          </div>
        </div>
      </Container>
    </section>
  );
}
