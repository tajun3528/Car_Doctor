import { useLoaderData } from "react-router";
import type { Route } from "./+types/products";
import Products from "~/components/home/Products";
import { apiLoadOrNull } from "~/lib/api.server";
import type { Product } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Products | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  return { products: await apiLoadOrNull<Product[]>(request, "/api/products") };
}

export default function ProductsPage() {
  const { products } = useLoaderData<typeof loader>();
  return <Products products={products} />;
}
