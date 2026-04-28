"use server";

import {
  forgotPasswordSchema,
  ForgotPasswordSchema,
  resetPasswordSchema,
  ResetPasswordSchema
} from "@/lib/zod-schemas";

/**
 * Send forgot password email
 */
export async function forgotPasswordAction(data: ForgotPasswordSchema) {
  try {
    const validationResult = forgotPasswordSchema.safeParse(data);
    if (!validationResult.success) {
      return {
        status: "error",
        errors: validationResult.error.flatten()
      };
    }

    await new Promise((r) => setTimeout(r, 1000));

    return {
      status: "success",
      message: "Demo mode: password reset email simulated."
    };
  } catch (error) {
    console.error("Forgot password error:", error);
    return {
      status: "error",
      message: "An unexpected error occurred. Please try again."
    };
  }
}

/**
 * Reset password using token
 */
export async function resetPasswordAction(data: ResetPasswordSchema) {
  try {
    const validationResult = resetPasswordSchema.safeParse(data);
    if (!validationResult.success) {
      return {
        status: "error",
        errors: validationResult.error.flatten()
      };
    }

    await new Promise((r) => setTimeout(r, 1000));

    return {
      status: "success",
      message: "Demo mode: password reset successful (mock)."
    };
  } catch (error) {
    console.error("Reset password error:", error);
    return {
      status: "error",
      message: "An unexpected error occurred. Please try again."
    };
  }
}

/**
 * Validate password reset token
 */
export async function validateResetToken(token: string) {
  try {
    await new Promise((r) => setTimeout(r, 250));
    if (!token) return { valid: false, message: "Invalid reset token." };
    return { valid: true as const };
  } catch (error) {
    console.error("Validate reset token error:", error);
    return { valid: false, message: "An error occurred validating the token." };
  }
}
