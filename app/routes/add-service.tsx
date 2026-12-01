import { useActionData } from "react-router";
import type { Route } from "./+types/add-service";
import Container from "~/components/ui/Container";
import PageBanner from "~/components/ui/PageBanner";
import FormCard, { formInputClass } from "~/components/ui/FormCard";
import { actionError, apiFetch, field } from "~/lib/api.server";
import { requireUser } from "~/lib/session.server";
import type { Service } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Add New Service | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  await requireUser(request);
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  await requireUser(request);
  const form = await request.formData();
  try {
    const service = await apiFetch<Service>(request, "/api/services", {
      method: "POST",
      body: {
        name: field(form, "name"),
        price: field(form, "price"),
        type: field(form, "type"),
        image: field(form, "image"),
        description: field(form, "description"),
      },
    });
    return { ok: true, message: `"${service.name}" was added.` };
  } catch (err) {
    return actionError(err);
  }
}

export default function AddServicePage() {
  const result = useActionData<typeof action>();

  return (
    <>
      <PageBanner
        title="Add New Service"
        crumb="Service"
        image="/images/banner-services.jpg"
      />

      <section className="py-16 lg:py-32">
        <Container>
          <FormCard submitLabel="Submit" result={result}>
            <input
              type="text"
              name="name"
              placeholder="Service Name"
              required
              className={formInputClass}
            />
            <input
              type="number"
              name="price"
              min="0"
              step="0.01"
              placeholder="Service Price"
              required
              className={formInputClass}
            />
            <input
              type="text"
              name="image"
              placeholder="Image URL (optional)"
              pattern="(/|https?://).*"
              title="Start with http://, https:// or / (for example /images/service-1.jpg)"
              className={formInputClass}
            />
            <input
              type="text"
              name="type"
              placeholder="Service Type"
              required
              className={formInputClass}
            />
            <textarea
              name="description"
              placeholder="Product Description"
              rows={8}
              className={`${formInputClass} resize-none md:col-span-2`}
            />
          </FormCard>
        </Container>
      </section>
    </>
  );
}
