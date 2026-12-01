import { Outlet } from "react-router";
import ShopNavbar from "~/components/layout/ShopNavbar";
import Footer from "~/components/layout/Footer";

export default function ShopLayout() {
  return (
    <>
      <ShopNavbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
