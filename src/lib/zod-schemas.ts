import { z } from "zod";

export const generalSettingsSchema = z.object({
  name: z
    .string({ error: "Name is required" })
    .min(2, { error: "Name must be at least 2 characters long" })
    .max(50, { error: "Name cannot exceed 50 characters" }),
  email: z.email({ error: "Invalid email address" }),
  image: z.string().optional()
});

export type GeneralSettingsSchema = z.infer<typeof generalSettingsSchema>;

export const loginSchema = z.object({
  email: z.email({ error: "Invalid email address" }),
  password: z.string().min(6, { error: "Password must be at least 6 characters long" })
});

export type LoginSchema = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    email: z.email({ error: "Invalid email address" }),
    name: z.string().min(2, { error: "Name must be at least 2 characters long" }),
    password: z
      .string()
      .min(8, { error: "Password must be at least 8 characters long" })
      .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter" })
      .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter" })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, { error: "Password must contain at least one special character" }),
    confirmPassword: z
      .string()
      .min(8, { error: "Password must be at least 8 characters long" })
      .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter" })
      .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter" })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, { error: "Password must contain at least one special character" })
  })
  .refine((data) => data.password === data.confirmPassword, {
    error: "Password and confirm password do not match",
    path: ["confirmPassword"]
  });

export type RegisterSchema = z.infer<typeof registerSchema>;

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string({ error: "Current password is required" })
      .min(1, { error: "Current password is required" }),
    newPassword: z
      .string()
      .min(8, { error: "Password must be at least 8 characters long" })
      .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter" })
      .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter" })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, { error: "Password must contain at least one special character" }),
    confirmPassword: z.string().min(1, { error: "Please confirm your new password" })
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "New password and confirm password do not match",
    path: ["confirmPassword"]
  });

export type ChangePasswordSchema = z.infer<typeof changePasswordSchema>;

export const resetPasswordSchema = z
  .object({
    token: z
      .string({ error: "Reset token is required" })
      .trim()
      .min(1, { error: "Reset token is required" }),
    newPassword: z
      .string()
      .min(8, { error: "Password must be at least 8 characters long" })
      .regex(/[A-Z]/, { error: "Password must contain at least one uppercase letter" })
      .regex(/[a-z]/, { error: "Password must contain at least one lowercase letter" })
      .regex(/[0-9]/, { error: "Password must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, { error: "Password must contain at least one special character" }),
    confirmPassword: z.string().min(1, { error: "Please confirm your new password" })
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    error: "New password and confirm password do not match",
    path: ["confirmPassword"]
  });

export type ResetPasswordSchema = z.infer<typeof resetPasswordSchema>;

export const forgotPasswordSchema = z.object({
  email: z.email({ error: "Invalid email address" })
});

export type ForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;
