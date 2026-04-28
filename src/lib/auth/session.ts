// "use server";

import { isDemoAuthenticated } from "@/actions/demo-auth-actions";
import { MOCK_USER } from "./auth";

/** ==============================================================================================
 * Get the current user from the database
 * @returns {Promise<User | null>} The current user or null if not found
 *  ==============================================================================================
 */

export async function getCurrentUser() {
  try {
    const ok = await isDemoAuthenticated();
    return ok ? MOCK_USER : null;
  } catch {
    return null;
  }
}
