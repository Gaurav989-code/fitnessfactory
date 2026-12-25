import { z } from "zod";

// Registration validation
export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters")
      .max(80, "Name cannot exceed 80 characters"),

    email: z
      .string()
      .trim()
      .email("Please enter a valid email address")
      .transform((value) => value.toLowerCase()),

    phone: z
      .string()
      .trim()
      .regex(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number"),

    password: z
      .string()
      .min(8, "Password must contain at least 8 characters")
      .max(128, "Password is too long"),
  })
  .strict();

// Login validation
export const loginSchema = z
  .object({
    loginId: z
      .string()
      .trim()
      .min(1, "Email or mobile number is required")
      .refine(
        (value) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || /^[0-9]{10}$/.test(value),
        "Enter a valid email address or 10-digit mobile number",
      ),

    password: z.string().min(1, "Password is required"),
  })
  .strict();
