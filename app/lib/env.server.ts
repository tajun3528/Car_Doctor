// Server-only settings. Values come from car-doctor/.env (see .env.example).
try {
  process.loadEnvFile();
} catch {
  // No .env file: fall back to the defaults below.
}

/** Base URL of the Express API (car-doctor-server). */
export const API_URL = (process.env.API_URL ?? "http://localhost:5000").replace(/\/+$/, "");

const secret = process.env.SESSION_SECRET;
if (!secret && process.env.NODE_ENV === "production") {
  throw new Error("SESSION_SECRET must be set in production.");
}
/** Signs the login session cookie. */
export const SESSION_SECRET = secret ?? "dev-only-car-doctor-session-secret";
