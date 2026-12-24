import { z } from "zod";

export const SigninSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "A valid email address is required" })
    .max(255, { message: "Email cannot exceed 255 characters" }),
  password: z
    .string()
    .min(1, { message: "Password is required" })
    .max(72, { message: "Password cannot exceed 72 characters" }),
});

/** The roles the sign-up form offers. "Admin" is never one: it would let anyone make themselves an admin. */
const SIGNUP_ROLES = ["architect", "builder", "designer", "engineer", "homeowner"] as const;

export const SignupSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email({ message: "A valid email address is required" })
    .max(255, { message: "Email cannot exceed 255 characters" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(72, { message: "Password cannot exceed 72 characters" }),
  full_name: z
    .string()
    .trim()
    .max(100, { message: "Full name cannot exceed 100 characters" })
    .optional()
    .nullable(),
  company: z
    .string()
    .trim()
    .max(100, { message: "Company cannot exceed 100 characters" })
    .optional()
    .nullable(),
  role: z
    .enum(SIGNUP_ROLES, { message: "Choose a role from the list" })
    .optional()
    .nullable(),
});

export const ContactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().toLowerCase().email("Valid email required").max(255),
  phone: z.string().trim().max(30).optional().nullable(),
  company: z.string().trim().max(100).optional().nullable(),
  service: z.string().trim().max(100).optional().nullable(),
  message: z.string().trim().min(5, "Message must be at least 5 characters").max(3000),
});
