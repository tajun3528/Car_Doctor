import { data } from "react-router";
import { API_URL } from "./env.server";
import { getSession, logoutToLogin } from "./session.server";

/** An error response from the API, with the message it sent. */
export class ApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

type Options = { method?: "GET" | "POST" | "DELETE"; body?: unknown };

/**
 * Calls the Express API from a loader or action, sending the logged-in
 * user's token. Throws ApiError on failure. If the API says the token is no
 * longer valid, logs the user out and redirects to /login.
 */
export async function apiFetch<T>(request: Request, path: string, options: Options = {}): Promise<T> {
  const session = await getSession(request);
  const token = session.get("token");

  const headers: Record<string, string> = { Accept: "application/json" };
  if (options.body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method: options.method ?? "GET",
      headers,
      body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    });
  } catch {
    throw new ApiError(503, "Can't reach the Car Doctor server. Make sure car-doctor-server is running.");
  }

  if (res.status === 401 && token) throw await logoutToLogin(request);
  if (res.status === 204) return undefined as T;

  const body = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(res.status, body?.message ?? `Request failed (${res.status}).`);
  }
  return body as T;
}

/** For loaders: like apiFetch, but failures become a proper error page. */
export async function apiLoad<T>(request: Request, path: string): Promise<T> {
  try {
    return await apiFetch<T>(request, path);
  } catch (err) {
    if (err instanceof ApiError) throw data(err.message, { status: err.status });
    throw err;
  }
}

/** For loaders on pages that should still render when the API is down. */
export async function apiLoadOrNull<T>(request: Request, path: string): Promise<T | null> {
  try {
    return await apiFetch<T>(request, path);
  } catch (err) {
    if (err instanceof ApiError) return null;
    throw err;
  }
}

/** For actions: turn an API error into { error } for the form to show. */
export function actionError(err: unknown) {
  if (err instanceof ApiError) {
    return data({ error: err.message }, { status: err.status >= 500 ? 500 : 400 });
  }
  throw err;
}

/** Reads a form field as a trimmed string. */
export function field(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}
