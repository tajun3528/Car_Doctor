import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("components/layout/MainLayout.tsx", [
    index("routes/home.tsx"),
    route("about", "routes/about.tsx"),
    route("services/:id?", "routes/services.tsx"),
    route("add-service", "routes/add-service.tsx"),
    route("checkout", "routes/checkout.tsx"),
    route("products", "routes/products.tsx"),
    route("blog", "routes/blog.tsx"),
    route("contact", "routes/contact.tsx"),
    route("appointment", "routes/appointment.tsx"),
  ]),
  layout("components/layout/ShopLayout.tsx", [
    route("cart", "routes/cart.tsx"),
    route("order-review", "routes/order-review.tsx"),
  ]),
  route("login", "routes/login.tsx"),
  route("signup", "routes/signup.tsx"),
  route("logout", "routes/logout.tsx"),
  route("*", "routes/not-found.tsx"),
] satisfies RouteConfig;
