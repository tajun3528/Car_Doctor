import { useEffect, useRef, type ReactNode } from "react";
import { Form, useNavigation } from "react-router";
import type { FormResult } from "~/lib/types";

export const formInputClass =
  "w-full rounded-[10px] bg-white px-6 py-4 text-base text-dark outline-none ring-1 ring-transparent transition placeholder:text-[#A2A2A2] focus:ring-primary";

type Props = {
  children: ReactNode;
  submitLabel: string;
  /** What the route's action returned: shows the error or success message. */
  result?: FormResult;
};

/** Grey card with a two-column grid of fields and a full-width submit button. Posts to the current route's action. */
export default function FormCard({ children, submitLabel, result }: Props) {
  const formRef = useRef<HTMLFormElement>(null);
  const navigation = useNavigation();
  const submitting = navigation.state === "submitting";

  // Clear the fields after a successful submit.
  useEffect(() => {
    if (result?.ok) formRef.current?.reset();
  }, [result]);

  return (
    <Form
      ref={formRef}
      method="post"
      className="rounded-[10px] bg-soft px-6 py-12 sm:px-12 lg:px-30 lg:py-30"
    >
      <div className="grid gap-6 md:grid-cols-2">{children}</div>

      {result?.error && (
        <p role="alert" className="mt-6 rounded-[10px] bg-primary/10 px-5 py-3 text-base font-medium text-primary">
          {result.error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 w-full rounded-[10px] bg-primary py-5 text-xl font-semibold text-white transition hover:bg-primary/90 disabled:opacity-70"
      >
        {submitting ? "Please wait..." : submitLabel}
      </button>

      {result?.ok && result.message && (
        <p role="status" className="mt-4 text-center text-base font-medium text-green-600">
          {result.message}
        </p>
      )}
    </Form>
  );
}
