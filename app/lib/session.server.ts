import { createCookieSessionStorage, redirect } from "react-router";
import { SESSION_SECRET } from "./env.server";
import type { User } from "./types";

type SessionData = { token: string; user: User };

const storage = createCookieSessionStorage<SessionData>({
  cookie: {
    name: "__session",
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secrets: [SESSION_SECRET],
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // matches the API's 7-day token
  },
});

export function getSession(request: Request) {
  return storage.getSession(request.headers.get("Cookie"));
}

export async function getSessionUser(request: Request): Promise<User | null> {
  const session = await getSession(request);
  return session.get("user") ?? null;
}

function loginUrl(request: Request) {
  const url = new URL(request.url);
  return `/login?redirectTo=${encodeURIComponent(url.pathname + url.search)}`;
}

/** Returns the logged-in user, or redirects to /login and comes back afterwards. */
export async function requireUser(request: Request): Promise<User> {
  const user = await getSessionUser(request);
  if (!user) throw redirect(loginUrl(request));
  return user;
}

/** Only allow redirects to paths on this site. */
export function safeRedirect(to: FormDataEntryValue | string | null | undefined, fallback = "/") {
  if (typeof to !== "string" || !to.startsWith("/") || to.startsWith("//")) return fallback;
  return to;
}

export async function createUserSession(request: Request, token: string, user: User, redirectTo: string) {
  const session = await getSession(request);
  session.set("token", token);
  session.set("user", { id: user.id, name: user.name, email: user.email });
  return redirect(safeRedirect(redirectTo), {
    headers: { "Set-Cookie": await storage.commitSession(session) },
  });
}

export async function logout(request: Request, redirectTo = "/") {
  const session = await getSession(request);
  return redirect(redirectTo, {
    headers: { "Set-Cookie": await storage.destroySession(session) },
  });
}

/** Used when the API rejects our token (e.g. it expired): log out, then go to /login. */
export function logoutToLogin(request: Request) {
  return logout(request, loginUrl(request));
}
