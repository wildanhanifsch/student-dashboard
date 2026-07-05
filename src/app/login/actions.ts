"use server";

import { redirect } from "next/navigation";

import { createSession, validateCredentials } from "@/lib/auth";

export type LoginState = {
  error?: string;
};

export async function loginAction(_: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  const session = validateCredentials(email, password);

  if (!session) {
    return {
      error: "Email or password is not in the demo allowlist.",
    };
  }

  await createSession(session);
  redirect("/dashboard");
}
