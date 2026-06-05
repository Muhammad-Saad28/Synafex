import { z } from "zod";

const optionalString = (schema: z.ZodString) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const envSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: optionalString(z.string().url()),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString(z.string()),
  SUPABASE_SERVICE_ROLE_KEY: optionalString(z.string()),
  RESEND_API_KEY: optionalString(z.string()),
  CONTACT_ADMIN_EMAIL: optionalString(z.string().email()),
  APP_URL: z.string().url().default("http://localhost:3000"),
  RATE_LIMIT_WINDOW_MS: z.coerce.number().default(60_000),
  RATE_LIMIT_MAX: z.coerce.number().default(5)
});

export const env = envSchema.parse(process.env);
