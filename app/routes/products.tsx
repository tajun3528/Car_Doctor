import type { Route } from "./+types/products";
import Products from "~/components/home/Products";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Products | Car Doctor" }];
}

export default function ProductsPage() {
  return (
    <>
      <Products />
    </>
  );
}
