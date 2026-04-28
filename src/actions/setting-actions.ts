"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import * as z from "zod";
import {
  ChangePasswordSchema,
  changePasswordSchema,
  GeneralSettingsSchema,
  generalSettingsSchema
} from "@/lib/zod-schemas";

export async function updateUserProfile(data: GeneralSettingsSchema) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      throw new Error("Unauthorized Access!");
    }

    const validationResult = generalSettingsSchema.safeParse(data);
    if (!validationResult.success) {
      return {
        status: "error",
        errors: z.flattenError(validationResult.error)
      };
    }

    await new Promise((r) => setTimeout(r, 1000));

    revalidatePath("dashboard/profile");
    return { status: "success" };
  } catch (error) {
    console.error("Error updating user profile:", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error"
    };
  }
}

export async function changeUserPassword(data: ChangePasswordSchema) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      throw new Error("Unauthorized Access!");
    }

    const validationResult = changePasswordSchema.safeParse(data);
    if (!validationResult.success) {
      return {
        status: "error",
        errors: validationResult.error.flatten()
      };
    }
    await new Promise((r) => setTimeout(r, 1000));

    revalidatePath("dashboard/password");
    return { status: "success", message: "Password updated successfully" };
  } catch (error) {
    console.error("Error changing password:", error);
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Unknown error"
    };
  }
}
