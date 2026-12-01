import type { FormEvent, InputHTMLAttributes, ReactNode } from "react";
import { Link } from "react-router";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import Container from "~/components/ui/Container";
import ShopNavbar, { shopLinksWithLogin } from "~/components/layout/ShopNavbar";
import { useImageFailed } from "~/lib/useImageFailed";

const socials = [
  { label: "Facebook", icon: <FaFacebookF size={18} className="text-[#3B5998]" /> },
  { label: "LinkedIn", icon: <FaLinkedinIn size={18} className="text-[#0A66C2]" /> },
  { label: "Google", icon: <FcGoogle size={20} /> },
];

type FieldProps = InputHTMLAttributes<HTMLInputElement> & { id: string; label: string };

export function AuthField({ id, label, ...input }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-3 block text-lg font-semibold text-dark/80">
        {label}
      </label>
      <input
        id={id}
        {...input}
        className="w-full rounded-[10px] border border-card-border bg-white px-5 py-4 text-base text-dark outline-none transition placeholder:text-[#A2A2A2] focus:border-primary"
      />
    </div>
  );
}

type Props = {
  title: string;
  /** Text on the submit button, also used in "Or {action} with". */
  action: string;
  children: ReactNode;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  successMessage?: string;
  showSuccess?: boolean;
  footer: { text: string; linkLabel: string; to: string };
};

export default function AuthPage({
  title,
  action,
  children,
  onSubmit,
  successMessage,
  showSuccess,
  footer,
}: Props) {
  const illustration = useImageFailed();

  return (
    <div className="min-h-screen bg-white">
      <ShopNavbar links={shopLinksWithLogin} showIcons={false} />

      <main>
        <Container className="grid items-center gap-12 pb-20 pt-4 lg:grid-cols-2 lg:gap-16">
          {/* Illustration (hidden on small screens, or if the image is missing) */}
          <div className="hidden justify-center lg:flex">
            {!illustration.failed && (
              <img
                ref={illustration.ref}
                src="/images/login.svg"
                alt=""
                onError={illustration.onError}
                className="w-full max-w-115"
              />
            )}
          </div>

          <div className="mx-auto w-full max-w-125 rounded-[10px] border border-card-border px-6 py-12 sm:px-15 sm:py-15">
            <h1 className="text-center text-4xl font-semibold text-dark/80">{title}</h1>

            <form onSubmit={onSubmit} className="mt-10 space-y-6">
              {children}

              <button
                type="submit"
                className="w-full rounded-[10px] bg-primary py-4 text-lg font-semibold text-white transition hover:bg-primary/90"
              >
                {action}
              </button>

              {showSuccess && successMessage && (
                <p className="text-center text-base font-medium text-green-600">
                  {successMessage}
                </p>
              )}
            </form>

            <p className="mt-8 text-center text-lg font-medium text-dark/80">
              Or {action} with
            </p>
            <div className="mt-6 flex justify-center gap-4">
              {socials.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  aria-label={`${action} with ${s.label}`}
                  className="flex size-14 items-center justify-center rounded-full bg-soft transition hover:bg-card-border"
                >
                  {s.icon}
                </button>
              ))}
            </div>

            <p className="mt-12 text-center text-lg text-body">
              {footer.text}{" "}
              <Link to={footer.to} className="font-semibold text-primary hover:underline">
                {footer.linkLabel}
              </Link>
            </p>
          </div>
        </Container>
      </main>
    </div>
  );
}
