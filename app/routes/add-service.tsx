import { useState, type ChangeEvent, type FormEvent } from "react";
import type { Route } from "./+types/add-service";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import FormCard, { formInputClass } from "~/components/ui/FormCard";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Add New Service | Car Doctor" }];
}

const initialForm = {
  name: "",
  price: "",
  text: "",
  type: "",
  description: "",
};

export default function AddServicePage() {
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
        title="Add New Service"
        crumb="Service"
        image="/images/banner-services.jpg"
      />

      <section className="py-16 lg:py-32">
        <Container>
          <FormCard
            onSubmit={handleSubmit}
            submitLabel="Submit"
            showSuccess={submitted}
            successMessage="Service added successfully."
          >
            <input
              type="text"
              placeholder="Service Name"
              value={form.name}
              onChange={update("name")}
              required
              className={formInputClass}
            />
            <input
              type="number"
              min="0"
              step="0.01"
              placeholder="Service Price"
              value={form.price}
              onChange={update("price")}
              required
              className={formInputClass}
            />
            <input
              type="text"
              placeholder="Text here"
              value={form.text}
              onChange={update("text")}
              className={formInputClass}
            />
            <input
              type="text"
              placeholder="Service Type"
              value={form.type}
              onChange={update("type")}
              required
              className={formInputClass}
            />
            <textarea
              placeholder="Product Description"
              rows={8}
              value={form.description}
              onChange={update("description")}
              className={`${formInputClass} resize-none md:col-span-2`}
            />
          </FormCard>
        </Container>
      </section>
    </>
  );
}
