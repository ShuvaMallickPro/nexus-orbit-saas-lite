"use server";

import { registerSchema, RegisterSchema } from "@/lib/zod-schemas";

export async function authRegisterAction(data: RegisterSchema) {
  try {
    const validationResult = registerSchema.safeParse(data);
    if (!validationResult.success) {
      return {
        status: "error",
        errors: validationResult.error.flatten()
      };
    }

    await new Promise((r) => setTimeout(r, 1000));
    return { status: "success", message: "Demo mode: account created (mock)." };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to register user";
    return { status: "error", message };
  }
}
