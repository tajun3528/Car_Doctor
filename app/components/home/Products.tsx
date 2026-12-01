import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import Button from "~/components/ui/Button";
import ProductCard from "./ProductCard";
import { SUBTITLE } from "~/lib/constants";

const products = [
  { name: "Car Engine Plug", price: "$20.00", image: "/images/product-1.jpg" },
  { name: "Car Air Filter", price: "$20.00", image: "/images/product-2.jpg" },
  { name: "Cools Led Light", price: "$20.00", image: "/images/product-3.jpg" },
  { name: "Cools Led Light", price: "$20.00", image: "/images/product-4.jpg" },
  { name: "Cools Led Light", price: "$20.00", image: "/images/product-5.jpg" },
  { name: "Cools Led Light", price: "$20.00", image: "/images/product-6.jpg" },
];

export default function Products() {
  return (
    <section className="py-20 lg:py-[130px]">
      <Container>
        <SectionHeading
          eyebrow="Popular Products"
          title="Browse Our Products"
          subtitle={SUBTITLE}
        />
        <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Button variant="outline" to="/products">
            More Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
