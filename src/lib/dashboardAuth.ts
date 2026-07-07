import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "dash_auth";

// The cookie carries the configured password (httpOnly, so client JS can't read
// it). A request is authenticated when the cookie matches DASHBOARD_PASSWORD.
export async function isAuthed(): Promise<boolean> {
  const password = process.env.DASHBOARD_PASSWORD;
  if (!password) return false;
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === password;
}

export const AUTH_COOKIE = COOKIE_NAME;
