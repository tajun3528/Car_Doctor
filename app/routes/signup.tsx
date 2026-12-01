import { redirect, useActionData, useSearchParams } from "react-router";
import type { Route } from "./+types/signup";
import AuthPage, { AuthField } from "~/components/auth/AuthPage";
import { actionError, apiFetch, field } from "~/lib/api.server";
import { createUserSession, getSessionUser, safeRedirect } from "~/lib/session.server";
import type { AuthResponse } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Sign Up | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  if (await getSessionUser(request)) throw redirect("/");
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  try {
    const res = await apiFetch<AuthResponse>(request, "/api/auth/register", {
      method: "POST",
      body: {
        name: field(form, "name"),
        email: field(form, "email"),
        password: field(form, "password"),
      },
    });
    return createUserSession(request, res.token, res.user, safeRedirect(form.get("redirectTo")));
  } catch (err) {
    return actionError(err);
  }
}

export default function SignupPage() {
  const actionData = useActionData<typeof action>();
  const [params] = useSearchParams();

  return (
    <AuthPage
      title="Sign Up"
      action="Sign Up"
      error={actionData?.error}
      redirectTo={params.get("redirectTo") ?? "/"}
      footer={{ text: "Already have an account?", linkLabel: "Login", to: "/login" }}
    >
      <AuthField
        id="name"
        name="name"
        label="Name"
        type="text"
        autoComplete="name"
        placeholder="Your name"
        required
      />
      <AuthField
        id="email"
        name="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="Your email"
        required
      />
      <AuthField
        id="password"
        name="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        placeholder="Your password"
        minLength={6}
        required
      />
    </AuthPage>
  );
}
