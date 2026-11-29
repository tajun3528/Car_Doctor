import Container from "~/components/ui/Container";
import Button from "~/components/ui/Button";

export default function About() {
  return (
    <section className="py-20 lg:py-[130px]">
      <Container className="grid items-center gap-16 lg:grid-cols-2">
        <div className="relative pb-24 lg:pb-0">
          <img
            src="/images/about-1.jpg"
            alt="Smiling mechanic"
            className="h-[420px] w-[75%] rounded-xl object-cover lg:h-[590px]"
          />
          <img
            src="/images/about-2.jpg"
            alt="Car parts"
            className="absolute bottom-0 right-0 h-[260px] w-[55%] rounded-lg border-[12px] border-white object-cover sm:h-[330px] lg:-bottom-28 lg:right-auto lg:left-[240px] lg:h-[400px] lg:w-[385px]"
          />
        </div>

        <div>
          <p className="text-xl font-semibold text-primary">About Us</p>
          <h2 className="mt-4 max-w-[480px] text-4xl font-bold leading-tight text-dark md:text-6xl md:leading-[1.2]">
            We are qualified &amp; of experience in this field
          </h2>
          <p className="mt-8 max-w-[610px] text-lg leading-8 text-body">
            There Are Many Variations Of Passages Of Lorem Ipsum Available, But
            The Majority Have Suffered Alteration In Some Form, By Injected
            Humour, Or Randomised Words Which Don't Look Even Slightly
            Believable.
          </p>
          <p className="mt-5 max-w-[610px] text-lg leading-8 text-body">
            The Majority Have Suffered Alteration In Some Form, By Injected
            Humour, Or Randomised Words Which Don't Look Even Slightly
            Believable.
          </p>
          <Button to="/about" className="mt-8">
            Get More Info
          </Button>
        </div>
      </Container>
    </section>
  );
}
