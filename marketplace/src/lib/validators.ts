import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().toLowerCase(),
  password: z.string().min(6).max(100),
  role: z.enum(["BUYER", "FARMER"]).default("BUYER"),
  businessName: z.string().optional(),
}).superRefine((val, ctx) => {
  if (val.role === "FARMER") {
    const name = (val.businessName ?? "").trim();
    if (name.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Business name is required for farmers",
        path: ["businessName"],
      });
    }
  }
});

export const loginSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(6).max(100),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
