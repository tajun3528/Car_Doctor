import { useRouteLoaderData } from "react-router";
import type { loader as rootLoader } from "~/root";

/** The logged-in user from the root loader, or null. */
export function useUser() {
  const data = useRouteLoaderData<typeof rootLoader>("root");
  return data?.user ?? null;
}
