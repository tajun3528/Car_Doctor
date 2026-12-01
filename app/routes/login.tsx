import { useState, type FormEvent } from "react";
import type { Route } from "./+types/login";
import AuthPage, { AuthField } from "~/components/auth/AuthPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Login | Car Doctor" }];
}

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AuthPage
      title="Login"
      action="Sign In"
      onSubmit={handleSubmit}
      showSuccess={submitted}
      successMessage="Signed in successfully."
      footer={{ text: "Don't have an account?", linkLabel: "Sign Up", to: "/signup" }}
    >
      <AuthField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="Your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <AuthField
        id="password"
        label="Password"
        type="password"
        autoComplete="current-password"
        placeholder="Your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
    </AuthPage>
  );
}
