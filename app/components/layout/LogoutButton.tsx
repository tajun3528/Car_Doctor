import { Form } from "react-router";

export default function LogoutButton({ className = "" }: { className?: string }) {
  return (
    <Form method="post" action="/logout">
      <button type="submit" className={className}>
        Logout
      </button>
    </Form>
  );
}
