"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function RegisterForm() {
  console.log("RegisterForm rendered");
  debugger;
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [errors, setErrors] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");

  useEffect(() => {
    console.log("RegisterForm mounted on client");
    debugger; // This will work in browser DevTools
  }, []);

  function handleSubmit() {
    console.log("handleSubmit called", { email, password, passwordConfirmation });
    startTransition(async () => {
      console.log("inside transition");
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: { email, password, password_confirmation: passwordConfirmation } }),
      });

      const data = await res.json().catch(() => ({}));
      console.log("register response", res.status, res.ok, data);

      if (res.ok) {
        router.push("/login?registered=1");
        return;
      }

      setErrors(
        Array.isArray(data?.errors) && data.errors.length > 0
          ? data.errors
          : ["Registration failed. Please try again."]
      );
    });
  }

  return (
    <form className="space-y-4">
      {errors.length > 0 && (
        <div className="rounded-lg bg-danger-bg border border-danger/20 px-4 py-3 text-sm text-danger">
          <ul className={errors.length > 1 ? "list-disc list-inside space-y-0.5" : ""}>
            {errors.map((e) => (
              <li key={e}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Email</label>
        <input
          name="email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm bg-surface outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
          placeholder="you@yourgym.com"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Password</label>
        <input
          name="password"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm bg-surface outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
          placeholder="••••••••"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">Confirm Password</label>
        <input
          name="password_confirmation"
          type="password"
          required
          value={passwordConfirmation}
          onChange={(e) => setPasswordConfirmation(e.target.value)}
          className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm bg-surface outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
          placeholder="••••••••"
        />
      </div>
      <Button
        type="button"
        onClick={handleSubmit}
        className="w-full bg-brand hover:bg-brand-hover text-white h-11"
      >
        {isPending ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
