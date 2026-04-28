import { appConfig } from "@/config";

/** ====================================================
 * Logs an error message to the browser console
 * @param message - The error message to log
 *  =====================================================
 */
export function browserConsoleError(message: string) {
  console.log(
    `%c${message}`,
    "background: #dc2626; color: white; padding: 2px 6px; border-radius: 4px; font-weight: bold;"
  );
}

/** ====================================================
 * Validates email format using a simple regex
 * @param email - Email address to validate
 * @returns {boolean} indicating if email format is valid
 *  =====================================================
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/** ====================================================
 * Formats a date to a string in the format of "Month Day, Year"
 * @param input - Date to format
 * @returns {string} formatted date, or an empty string if the input is not a valid date
 *  =====================================================
 */
export function formatDate(input: string | number): string {
  const date = new Date(input);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric"
  });
}

/** ====================================================
 * Checks if a user is on a trial period
 * @param createdAt - Date the user was created
 * @returns {boolean} indicating if the user is on a trial period
 *  =====================================================
 */
export function isTrialPeriod(createdAt: Date): boolean {
  const now = new Date();
  const trialEndDate = new Date(createdAt.getTime() + appConfig.stripe.trailPeriod);

  return now < trialEndDate;
}

/** ====================================================
 * Converts a string to a URL-friendly slug
 * @param text - Text to convert to slug
 * @returns {string} URL-friendly slug
 *  =====================================================
 */
export function slugGenerate(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}
