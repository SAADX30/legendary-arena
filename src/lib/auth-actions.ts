"use server";

import { redirect } from "next/navigation";
import { LoginSchema, SignupSchema, type LoginFormState, type SignupFormState } from "./schemas";
import { createUser, verifyUser } from "./users";
import { createSession, destroySession } from "./session";

export async function signupAction(_prev: SignupFormState, formData: FormData): Promise<SignupFormState> {
  const parsed = SignupSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const flat = z_flatten(parsed.error);
    return { errors: flat };
  }
  const result = await createUser(parsed.data);
  if (!result.ok) {
    return { message: result.error };
  }
  await createSession(result.user.id, result.user.username);
  redirect("/arena");
}

export async function loginAction(_prev: LoginFormState, formData: FormData): Promise<LoginFormState> {
  const parsed = LoginSchema.safeParse({
    identifier: formData.get("identifier"),
    password: formData.get("password"),
  });
  if (!parsed.success) {
    const flat = z_flatten_login(parsed.error);
    return { errors: flat };
  }
  const user = await verifyUser(parsed.data.identifier, parsed.data.password);
  if (!user) {
    return { message: "Invalid credentials. Try again, warrior." };
  }
  await createSession(user.id, user.username);
  redirect("/arena");
}

export async function logoutAction() {
  await destroySession();
  redirect("/");
}

type ZodLikeError = {
  issues: Array<{ path: PropertyKey[]; message: string }>;
};

function z_flatten(err: ZodLikeError): NonNullable<SignupFormState>["errors"] {
  const out: NonNullable<SignupFormState>["errors"] = {};
  for (const issue of err.issues) {
    const key = issue.path[0] as "username" | "email" | "password" | undefined;
    if (!key) continue;
    if (!out[key]) out[key] = [];
    out[key]!.push(issue.message);
  }
  return out;
}

function z_flatten_login(err: ZodLikeError): NonNullable<LoginFormState>["errors"] {
  const out: NonNullable<LoginFormState>["errors"] = {};
  for (const issue of err.issues) {
    const key = issue.path[0] as "identifier" | "password" | undefined;
    if (!key) continue;
    if (!out[key]) out[key] = [];
    out[key]!.push(issue.message);
  }
  return out;
}
