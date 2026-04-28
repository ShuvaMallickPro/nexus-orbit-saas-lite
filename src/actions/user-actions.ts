"use server";

import { getCurrentUser } from "@/lib/auth";
import { User } from "@/types/user";

export async function getUsers(): Promise<User[]> {
  try {
    await getCurrentUser();

    return [
      {
        id: "u_1",
        name: "Demo Admin",
        email: "admin@example.com",
        image: "/avatar.png",
        emailVerified: new Date(),
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 30)
      },
      {
        id: "u_2",
        name: "Sarah Lee",
        email: "sarah@example.com",
        image: "/avatar.png",
        emailVerified: new Date(),
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 18)
      },
      {
        id: "u_3",
        name: "Rahim Uddin",
        email: "rahim@example.com",
        image: "/avatar.png",
        emailVerified: null,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 10)
      },
      {
        id: "u_4",
        name: "Ava Johnson",
        email: "ava@example.com",
        image: "/avatar.png",
        emailVerified: new Date(),
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4)
      },
      {
        id: "u_5",
        name: "Diego Martinez",
        email: "diego@example.com",
        image: "/avatar.png",
        emailVerified: new Date(),
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1)
      }
    ];
  } catch (error) {
    console.error("Error fetching users:", error);
    throw new Error("Failed to fetch users");
  }
}

export async function deleteUser(userId: string): Promise<{ success: boolean; error?: string }> {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) return { success: false, error: "Unauthorized" };

    if (currentUser.id === userId) {
      return {
        success: false,
        error: "Cannot delete your own account"
      };
    }

    await new Promise((r) => setTimeout(r, 1000));

    // Return a success message.
    return { success: true };
  } catch (error) {
    console.error("Error deleting user:", error);
    return { success: false, error: "Failed to delete user" };
  }
}
