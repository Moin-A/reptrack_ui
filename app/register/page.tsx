'use client'
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { Dumbbell } from "lucide-react";
import Link from "next/link";
import RegisterForm from "./register-form";
import { useEffect } from "react";

export default  function RegisterPage() {
debugger;
console.log("skmskmkxm")
  useEffect(() => {
    console.log("RegisterPage mounted on client");
    debugger; // This will work in browser DevTools
  }, []);
  
  return (
    <div className="min-h-screen bg-app-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand">
              <Dumbbell className="h-5 w-5 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">RepTrack</span>
          </Link>
          <p className="mt-2 text-muted-foreground text-sm">Create your gym CRM account</p>
        </div>

        {/* Card */}
        <div className="bg-surface rounded-2xl border border-border shadow-sm p-8">
          <h1 className="text-xl font-semibold mb-6">Create an account</h1>
          <RegisterForm />
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/login" className="text-brand font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
