import { useActionData } from "react-router";
import type { Route } from "./+types/contact";
import Container from "~/components/ui/Container";
import SectionHeading from "~/components/ui/SectionHeading";
import FormCard, { formInputClass } from "~/components/ui/FormCard";
import InfoBar from "~/components/home/InfoBar";
import { actionError, apiFetch, field } from "~/lib/api.server";
import { useUser } from "~/lib/useUser";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Contact | Car Doctor" }];
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  try {
    await apiFetch(request, "/api/messages", {
      method: "POST",
      body: {
        name: field(form, "name"),
        email: field(form, "email"),
        phone: field(form, "phone"),
        subject: field(form, "subject"),
        message: field(form, "message"),
      },
    });
    return { ok: true, message: "Thanks! Your message was sent. We'll get back to you soon." };
  } catch (err) {
    return actionError(err);
  }
}

export default function ContactPage() {
  const result = useActionData<typeof action>();
  const user = useUser();

  return (
    <>
      <section className="py-20">
        <Container>
          <SectionHeading eyebrow="Contact" title="Get In Touch" />
          <FormCard submitLabel="Send Message" result={result}>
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
              type="email"
              name="email"
              placeholder="Your Email"
              autoComplete="email"
              defaultValue={user?.email}
              required
              className={formInputClass}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Your Phone"
              autoComplete="tel"
              className={formInputClass}
            />
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              className={formInputClass}
            />
            <textarea
              name="message"
              placeholder="Your Message"
              rows={8}
              required
              className={`${formInputClass} resize-none md:col-span-2`}
            />
          </FormCard>
        </Container>
      </section>
      <InfoBar />
    </>
  );
}
