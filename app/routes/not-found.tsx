import { data } from "react-router";
import type { Route } from "./+types/not-found";
import NotFound from "~/components/NotFound";

// Send a real 404 status for unknown URLs instead of 200.
export function loader() {
  return data(null, { status: 404 });
}

export function meta({}: Route.MetaArgs) {
  return [{ title: "Page Not Found | Car Doctor" }];
}

export default function NotFoundPage() {
  return <NotFound />;
}
