"use server";

import { getCurrentUser } from "@/lib/auth";

/** ========================================================================
 * Upload a new file with authentication
 * =========================================================================
 */
export async function uploadFileToStorage(file: File) {
  try {
    // Get the current user
    const currentUser = await getCurrentUser();

    // If the user is not authenticated, return an error
    if (!currentUser) {
      return {
        status: "error",
        message: "Unauthorized Access!"
      };
    }

    // If the file is not provided, return an error
    if (!file) {
      return {
        status: "error",
        message: "File is required!"
      };
    }

    await new Promise((r) => setTimeout(r, 1000));

    const fileExt = file.name.split(".").pop()?.toLowerCase();
    const url = fileExt ? `/avatar.png?ext=${encodeURIComponent(fileExt)}` : "/avatar.png";
    return { status: "success", url };
  } catch (error) {
    // If the file upload fails, return an error
    const message = error instanceof Error ? error.message : "Failed to upload file";
    return { status: "error", message };
  }
}

/** ========================================================================
 * Remove a file with authentication
 * =========================================================================
 */
export async function removeFileFromStorage(url: string) {
  try {
    // Get the current user
    const currentUser = await getCurrentUser();

    // If the user is not authenticated, return an error
    if (!currentUser) {
      return {
        status: "error",
        message: "Unauthorized Access!"
      };
    }

    // If the URL is not provided, return an error
    if (!url) {
      return {
        status: "error",
        message: "URL is required!"
      };
    }

    await new Promise((r) => setTimeout(r, 1000));
    return { status: "success", deleted: true };
  } catch (error) {
    // If the file removal fails, return an error
    const message = error instanceof Error ? error.message : "Failed to remove file";
    return { status: "error", message };
  }
}
