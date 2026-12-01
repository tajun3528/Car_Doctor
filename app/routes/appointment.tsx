import { useActionData, useLoaderData } from "react-router";
import type { Route } from "./+types/appointment";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import FormCard, { formInputClass } from "~/components/ui/FormCard";
import { actionError, apiFetch, apiLoadOrNull, field } from "~/lib/api.server";
import { useUser } from "~/lib/useUser";
import type { Service } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Appointment | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  const services = (await apiLoadOrNull<Service[]>(request, "/api/services")) ?? [];
  return { services };
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  try {
    await apiFetch(request, "/api/appointments", {
      method: "POST",
      body: {
        name: field(form, "name"),
        phone: field(form, "phone"),
        email: field(form, "email"),
        date: field(form, "date"),
        service: field(form, "service"),
        message: field(form, "message"),
      },
    });
    return { ok: true, message: "Your appointment is booked. We'll call you to confirm." };
  } catch (err) {
    return actionError(err);
  }
}

export default function AppointmentPage() {
  const { services } = useLoaderData<typeof loader>();
  const result = useActionData<typeof action>();
  const user = useUser();
  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="py-20">
      <Container>
        <SectionHeading eyebrow="Appointment" title="Book A Service" />
        <FormCard submitLabel="Book Appointment" result={result}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            autoComplete="name"
            defaultValue={user?.name}
            required
            className={formInputClass}
          />
          <input
            type="tel"
            name="phone"
            placeholder="Your Phone"
            autoComplete="tel"
            required
            className={formInputClass}
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            autoComplete="email"
            defaultValue={user?.email}
            required
            className={formInputClass}
          />
          <input
            type="date"
            name="date"
            min={today}
            aria-label="Appointment date"
            required
            className={formInputClass}
          />
          <select
            name="service"
            required
            defaultValue=""
            aria-label="Service"
            className={`${formInputClass} invalid:text-[#A2A2A2] md:col-span-2 [&>option]:text-dark`}
          >
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s.id} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Other">Other / not sure</option>
          </select>
          <textarea
            name="message"
            placeholder="Tell us about your car (optional)"
            rows={6}
            className={`${formInputClass} resize-none md:col-span-2`}
          />
        </FormCard>
      </Container>
    </section>
  );
}
