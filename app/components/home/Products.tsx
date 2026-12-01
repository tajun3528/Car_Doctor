import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import Button from "~/components/ui/Button";
import EmptyNotice from "~/components/ui/EmptyNotice";
import ProductCard from "./ProductCard";
import { SUBTITLE } from "~/lib/constants";
import { formatPrice } from "~/lib/format";
import type { Product } from "~/lib/types";

/** `products` is null when the API couldn't be reached. */
export default function Products({ products }: { products: Product[] | null }) {
  return (
    <section className="py-20 lg:py-[130px]">
      <Container>
        <SectionHeading
          eyebrow="Popular Products"
          title="Browse Our Products"
          subtitle={SUBTITLE}
        />
        {products && products.length > 0 ? (
          <div className="grid gap-[30px] md:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <ProductCard key={p.id} id={p.id} name={p.name} price={formatPrice(p.price)} image={p.image} />
            ))}
          </div>
        ) : (
          <EmptyNotice unavailable={products === null} emptyText="No products yet." />
        )}
        <div className="mt-16 text-center">
          <Button variant="outline" to="/products">
            More Products
          </Button>
        </div>
      </Container>
    </section>
  );
}
