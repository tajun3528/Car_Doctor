import { useState, type FormEvent } from "react";
import type { Route } from "./+types/signup";
import AuthPage, { AuthField } from "~/components/auth/AuthPage";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Sign Up | Car Doctor" }];
}

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AuthPage
      title="Sign Up"
      action="Sign Up"
      onSubmit={handleSubmit}
      showSuccess={submitted}
      successMessage="Account created successfully."
      footer={{ text: "Already have an account?", linkLabel: "Login", to: "/login" }}
    >
      <AuthField
        id="name"
        label="Name"
        type="text"
        autoComplete="name"
        placeholder="Your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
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
        autoComplete="new-password"
        placeholder="Your password"
        minLength={6}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
    </AuthPage>
  );
}
