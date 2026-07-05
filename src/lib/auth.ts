import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { DEMO_USERS } from "@/lib/mock-data";
import { SessionUser } from "@/lib/types";

export const SESSION_COOKIE = "sp_session";

export async function createSession(user: SessionUser) {
  const store = await cookies();
  store.set(SESSION_COOKIE, Buffer.from(JSON.stringify(user)).toString("base64"), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}

export async function clearSession() {
  const store = await cookies();
  store.delete(SESSION_COOKIE);
}

export async function getSession() {
  const store = await cookies();
  const raw = store.get(SESSION_COOKIE)?.value;

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(Buffer.from(raw, "base64").toString("utf8")) as SessionUser;
  } catch {
    return null;
  }
}

export async function requireSession() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  return session;
}

export function validateCredentials(email: string, password: string) {
  const user = DEMO_USERS.find(
    (candidate) => candidate.email.toLowerCase() === email.toLowerCase() && candidate.password === password,
  );

  if (!user) {
    return null;
  }

  return {
    email: user.email,
    role: user.role,
    studentId: user.studentId,
  } satisfies SessionUser;
}
