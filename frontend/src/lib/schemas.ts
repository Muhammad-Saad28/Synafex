import { z } from "zod";

export const contactRequestSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("A valid email is required"),
  company: z.string().min(2, "Company is required"),
  phone: z.string().min(7).optional().or(z.literal("")),
  topic: z.enum(["sales", "demo", "support", "partnership"]),
  message: z.string().min(20, "Message must be at least 20 characters")
});

export const authFormSchema = z.object({
  fullName: z.string().optional(),
  email: z.string().email("A valid email is required"),
  password: z.string().min(8, "Password must be at least 8 characters").optional().or(z.literal(""))
});

export type ContactRequest = z.infer<typeof contactRequestSchema>;
export type AuthForm = z.infer<typeof authFormSchema>;
