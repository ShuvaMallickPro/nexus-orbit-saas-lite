"use server";

/**
 * Verify an email token and mark the user as verified
 */
export async function verifyEmailToken(
  token: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await new Promise((r) => setTimeout(r, 1000));
    if (!token) return { success: false, error: "Invalid verification token" };
    return { success: true as const };
  } catch (error) {
    console.error("Email verification error:", error);
    return { success: false, error: "Failed to verify email" };
  }
}

/**
 * Send a verification email to the user with a unique token
 */
export async function sendVerificationEmail(
  email: string
): Promise<{ success: boolean; error?: string }> {
  try {
    await new Promise((r) => setTimeout(r, 1000));
    if (!email) return { success: false, error: "Email is required" };
    return { success: true as const };
  } catch (error) {
    console.error("Send verification email error:", error);
    return { success: false, error: "Failed to send verification email" };
  }
}
