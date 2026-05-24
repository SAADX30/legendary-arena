import * as z from "zod";

export const SignupSchema = z.object({
  username: z
    .string()
    .min(3, { error: "Username must be at least 3 characters" })
    .max(20, { error: "Username must be at most 20 characters" })
    .regex(/^[a-zA-Z0-9_]+$/, { error: "Letters, numbers, and underscores only" })
    .trim(),
  email: z.email({ error: "Enter a valid email" }).trim(),
  password: z
    .string()
    .min(8, { error: "At least 8 characters" })
    .regex(/[a-zA-Z]/, { error: "Must contain a letter" })
    .regex(/[0-9]/, { error: "Must contain a number" }),
});

export const LoginSchema = z.object({
  identifier: z.string().min(1, { error: "Enter your email or username" }).trim(),
  password: z.string().min(1, { error: "Enter your password" }),
});

export type SignupFormState = {
  errors?: {
    username?: string[];
    email?: string[];
    password?: string[];
  };
  message?: string;
} | undefined;

export type LoginFormState = {
  errors?: {
    identifier?: string[];
    password?: string[];
  };
  message?: string;
} | undefined;
