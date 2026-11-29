import type { Route } from "./+types/blog";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Blog | Car Doctor" }];
}

export default function BlogPage() {
  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Blog" title="Latest News" />
        </Container>
      </section>
    </>
  );
}
