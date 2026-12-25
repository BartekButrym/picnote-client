import { z } from "zod";

export const signupSchema = z
  .object({
    email: z.email("Invalid email address"),
    password: z
      .string()
      .trim()
      .min(12, "Password must have at least 12 characters")
      .max(128, "Password cannot be longer than 128 characters"),
    confirmPassword: z
      .string()
      .trim()
      .min(12, "Confirm password must have at least 12 characters")
      .max(128, "Confirm password cannot be longer than 128 characters"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

export const signupDefaultValues = {
  email: "",
  password: "",
  confirmPassword: "",
};
