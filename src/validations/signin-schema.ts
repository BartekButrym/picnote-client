import { z } from "zod";

export const signinSchema = z.object({
  email: z.email("Invalid email address"),
  password: z
    .string()
    .min(12, "Password must be at least 12 characters")
    .max(128, "Password cannot be longer than 128 characters"),
});

export const signinDefaultValues = {
  email: "",
  password: "",
};
