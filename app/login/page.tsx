import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { loginAction } from "@/app/actions";
import { Dumbbell } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  if (session) redirect("/dashboard");

  const { error } = await searchParams;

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
          <p className="mt-2 text-muted-foreground text-sm">Sign in to your gym CRM</p>
        </div>

        {/* Card */}
        <div className="bg-surface rounded-2xl border border-border shadow-sm p-8">
          <h1 className="text-xl font-semibold mb-6">Welcome back</h1>

          {error && (
            <div className="mb-4 rounded-lg bg-danger-bg border border-danger/20 px-4 py-3 text-sm text-danger">
              Invalid email or password. Try again.
            </div>
          )}

          <form action={loginAction} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Email
              </label>
              <input
                name="email"
                type="email"
                required
                defaultValue="admin@gym.com"
                className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm bg-surface outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                placeholder="you@yourgym.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Password
              </label>
              <input
                name="password"
                type="password"
                required
                defaultValue="password"
                className="w-full rounded-lg border border-border px-3.5 py-2.5 text-sm bg-surface outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition"
                placeholder="••••••••"
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-brand hover:bg-brand-hover text-white h-11"
            >
              Sign in
            </Button>
          </form>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Demo: any email + any password will sign you in
          </p>
        </div>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-brand font-medium hover:underline">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
