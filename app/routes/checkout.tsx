import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Route } from "./+types/checkout";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import FormCard, { formInputClass } from "~/components/ui/FormCard";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Check Out | Car Doctor" }];
}

const initialForm = {
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  message: "",
};

export default function CheckoutPage() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const update =
    (key: keyof typeof initialForm) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  return (
    <>
      <PageBanner
        title="Check Out"
        crumb="Checkout"
        image="/images/banner-services.jpg"
      />

      <section className="py-16 lg:py-32">
        <Container>
          <FormCard
            onSubmit={handleSubmit}
            submitLabel="Order Confirm"
            showSuccess={submitted}
            successMessage="Your order has been confirmed."
          >
            <input
              type="text"
              placeholder="First Name"
              autoComplete="given-name"
              value={form.firstName}
              onChange={update("firstName")}
              required
              className={formInputClass}
            />
            <input
              type="text"
              placeholder="Last Name"
              autoComplete="family-name"
              value={form.lastName}
              onChange={update("lastName")}
              required
              className={formInputClass}
            />
            <input
              type="tel"
              placeholder="Your Phone"
              autoComplete="tel"
              value={form.phone}
              onChange={update("phone")}
              required
              className={formInputClass}
            />
            <input
              type="email"
              placeholder="Your Email"
              autoComplete="email"
              value={form.email}
              onChange={update("email")}
              required
              className={formInputClass}
            />
            <textarea
              placeholder="Your Message"
              rows={8}
              value={form.message}
              onChange={update("message")}
              className={`${formInputClass} resize-none md:col-span-2`}
            />
          </FormCard>
        </Container>
      </section>
    </>
  );
}
