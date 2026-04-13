"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  LayoutDashboard,
  Users,
  UserPlus,
  Building2,
  TrendingUp,
  Megaphone,
  CheckSquare,
  Calendar,
  Dumbbell,
  LogOut,
  Settings,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

const nav = [
  { label: "Dashboard",        href: "/dashboard",            icon: LayoutDashboard },
  { label: "Members",          href: "/dashboard/members",    icon: Users },
  { label: "Prospects",        href: "/dashboard/prospects",  icon: UserPlus },
  { label: "Corporate Clients",href: "/dashboard/clients",    icon: Building2 },
  { label: "Membership Deals", href: "/dashboard/deals",      icon: TrendingUp },
  { label: "Promotions",       href: "/dashboard/promotions", icon: Megaphone },
  { label: "Tasks",            href: "/dashboard/tasks",      icon: CheckSquare },
  { label: "Classes",          href: "/dashboard/classes",    icon: Calendar },
  { label: "Trainers",         href: "/dashboard/trainers",   icon: Dumbbell },
];

interface DashboardShellProps {
  user: { name: string; email: string };
  children: React.ReactNode;
}

export default function DashboardShell({ user, children }: DashboardShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    router.push("/");
  }

  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  return (
    <div className="flex h-screen bg-app-bg overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/40 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-30 flex flex-col bg-sidebar-bg transition-transform duration-200`}
        style={{
          width: "var(--sidebar-width)",
          transform: sidebarOpen ? "translateX(0)" : undefined,
        }}
      >
        {/* Logo */}
        <div
          className="flex items-center gap-2.5 px-5 border-b border-sidebar-border-col flex-shrink-0"
          style={{ height: "var(--topbar-height)" }}
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand flex-shrink-0">
            <Dumbbell className="h-4 w-4 text-white" />
          </div>
          <span className="text-sidebar-text-bright font-bold text-lg tracking-tight">RepTrack</span>
          <button
            className="ml-auto md:hidden text-sidebar-text hover:text-sidebar-text-bright"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {nav.map(({ label, href, icon: Icon }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-brand text-white"
                    : "text-sidebar-text hover:bg-sidebar-nav-hover hover:text-sidebar-text-bright"
                }`}
              >
                <Icon className="h-4 w-4 flex-shrink-0" />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* Profile menu */}
        <div className="border-t border-sidebar-border-col p-3 relative">
          {/* Popup — floats above the trigger */}
          {profileOpen && (
            <>
              {/* Backdrop to close on outside click */}
              <div
                className="fixed inset-0 z-10"
                onClick={() => setProfileOpen(false)}
              />
              <div className="absolute bottom-full left-3 right-3 mb-2 z-20 rounded-xl bg-zinc-800 border border-sidebar-border-col shadow-xl overflow-hidden">
                <button
                  onClick={() => { setProfileOpen(false); router.push("/dashboard/settings"); }}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-sidebar-text hover:bg-sidebar-nav-hover hover:text-sidebar-text-bright transition-colors"
                >
                  <Settings className="h-4 w-4 flex-shrink-0" />
                  Settings
                </button>
                <div className="h-px bg-sidebar-border-col mx-2" />
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 px-4 py-3 text-sm font-medium text-danger hover:bg-sidebar-nav-hover transition-colors"
                >
                  <LogOut className="h-4 w-4 flex-shrink-0" />
                  Sign out
                </button>
              </div>
            </>
          )}

          {/* Profile trigger */}
          <button
            onClick={() => setProfileOpen((o) => !o)}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm hover:bg-sidebar-nav-hover transition-colors"
          >
            <Avatar className="h-7 w-7 flex-shrink-0">
              <AvatarFallback className="bg-brand text-white text-xs font-bold">
                {initials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0 text-left">
              <p className="text-xs font-medium text-sidebar-text-bright truncate">{user.name}</p>
              <p className="text-xs text-sidebar-text-sub truncate">{user.email}</p>
            </div>
            <ChevronDown
              className={`h-4 w-4 flex-shrink-0 text-sidebar-text transition-transform duration-200 ${
                profileOpen ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header
          className="flex items-center gap-4 border-b border-topbar-border bg-topbar-bg px-6 flex-shrink-0"
          style={{ height: "var(--topbar-height)" }}
        >
          <button
            className="md:hidden text-muted-foreground hover:text-foreground"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex-1" />
          <span className="text-sm text-muted-foreground">
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
            })}
          </span>
        </header>

        {/* Page content */}
        <main
          className="flex-1 overflow-y-auto"
          style={{ padding: "var(--page-padding)" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
