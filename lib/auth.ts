"use server";
import {ReptrackAPI} from "@/services/api"
import { cookies } from "next/headers";

export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get("reptrack_session");
  if (!session) return null;
  try {
    return JSON.parse(session.value);
  } catch {
    return null;
  }
}

export async function login(email: string, password: string) {
  // Mock auth — replace with real auth later
  const apiClient = new ReptrackAPI();
  const response = await apiClient.request("/users/sign_in", {
    method: "POST",
    body: JSON.stringify({ user: { email, password } }),
    headers: {
      "Content-Type": "application/json",
    },
  });
  if (response.ok) {
    const cookieStore = await cookies();
    cookieStore.set("reptrack_session", JSON.stringify({ email, name: "Gym Admin" }), {
      httpOnly: true,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return { success: true };
  }
  return { success: false, error: "Invalid credentials" };
}

export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete("reptrack_session");
}
