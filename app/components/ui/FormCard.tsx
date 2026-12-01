import type { FormEvent, ReactNode } from "react";

export const formInputClass =
  "w-full rounded-[10px] bg-white px-6 py-4 text-base text-dark outline-none ring-1 ring-transparent transition placeholder:text-[#A2A2A2] focus:ring-primary";

type Props = {
  children: ReactNode;
  submitLabel: string;
  successMessage?: string;
  showSuccess?: boolean;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
};

export default function FormCard({
  children,
  submitLabel,
  successMessage,
  showSuccess,
  onSubmit,
}: Props) {
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-[10px] bg-soft px-6 py-12 sm:px-12 lg:px-30 lg:py-30"
    >
      <div className="grid gap-6 md:grid-cols-2">{children}</div>

      <button
        type="submit"
        className="mt-6 w-full rounded-[10px] bg-primary py-5 text-xl font-semibold text-white transition hover:bg-primary/90"
      >
        {submitLabel}
      </button>

      {showSuccess && successMessage && (
        <p className="mt-4 text-center text-base font-medium text-green-600">
          {successMessage}
        </p>
      )}
    </form>
  );
}
