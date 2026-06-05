import { z } from "zod";

export const channels = ["whatsapp", "messenger", "instagram"] as const;
export const roles = ["owner", "admin", "manager", "agent", "viewer"] as const;

export const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email().optional().or(z.literal("")),
  phone: z.string().min(7),
  channel: z.enum(channels),
  tags: z.array(z.string()).default([]),
  ownerId: z.string().uuid().optional(),
  workspaceId: z.string().uuid()
});

export const leadSchema = z.object({
  title: z.string().min(2),
  contactId: z.string().uuid(),
  stageId: z.string().uuid(),
  value: z.number().nonnegative(),
  probability: z.number().min(0).max(100),
  assignedTo: z.string().uuid().optional(),
  workspaceId: z.string().uuid()
});

export const contactRequestSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("A valid email is required"),
  company: z.string().min(2, "Company is required"),
  phone: z.string().min(7).optional().or(z.literal("")),
  topic: z.enum(["sales", "demo", "support", "partnership"]),
  message: z.string().min(20, "Message must be at least 20 characters")
});

export const authEmailSchema = z.object({
  email: z.string().email()
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().optional(),
  sort: z.string().optional(),
  direction: z.enum(["asc", "desc"]).default("desc")
});

export type Channel = (typeof channels)[number];
export type Role = (typeof roles)[number];
export type ContactRequest = z.infer<typeof contactRequestSchema>;
