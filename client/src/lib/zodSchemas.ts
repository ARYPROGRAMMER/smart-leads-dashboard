import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["admin", "sales"]).default("sales"),
});

export const leadSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  status: z.enum(["new", "contacted", "qualified", "lost"]),
  source: z.enum(["website", "instagram", "referral"]),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
