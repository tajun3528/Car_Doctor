import { redirect, useActionData, useSearchParams } from "react-router";
import type { Route } from "./+types/login";
import AuthPage, { AuthField } from "~/components/auth/AuthPage";
import { actionError, apiFetch, field } from "~/lib/api.server";
import { createUserSession, getSessionUser, safeRedirect } from "~/lib/session.server";
import type { AuthResponse } from "~/lib/types";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login | Car Doctor" }];
}

export async function loader({ request }: Route.LoaderArgs) {
  // Already logged in: nothing to do here.
  if (await getSessionUser(request)) throw redirect("/");
  return null;
}

export async function action({ request }: Route.ActionArgs) {
  const form = await request.formData();
  try {
    const res = await apiFetch<AuthResponse>(request, "/api/auth/login", {
      method: "POST",
      body: { email: field(form, "email"), password: field(form, "password") },
    });
    return createUserSession(request, res.token, res.user, safeRedirect(form.get("redirectTo")));
  } catch (err) {
    return actionError(err);
  }
}

export default function LoginPage() {
  const actionData = useActionData<typeof action>();
  const [params] = useSearchParams();

  return (
    <AuthPage
      title="Login"
      action="Sign In"
      error={actionData?.error}
      redirectTo={params.get("redirectTo") ?? "/"}
      footer={{ text: "Don't have an account?", linkLabel: "Sign Up", to: "/signup" }}
    >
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
        autoComplete="current-password"
        placeholder="Your password"
        required
      />
    </AuthPage>
  );
}
