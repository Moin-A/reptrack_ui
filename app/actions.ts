"use server";
import api from "@/lib/api";
import { redirect } from "next/navigation";
import { login, logout } from "@/lib/auth";

export async function loginAction(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const result = await login(email, password);
  if (result.success) {
    redirect("/dashboard");
  }
  redirect("/login?error=1");
}

export async function logoutAction() {
  await logout();
  redirect("/");
}
