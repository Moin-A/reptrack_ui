"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Users,
  UserPlus,
  TrendingUp,
  CheckSquare,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  Dumbbell,
  Calendar,
} from "lucide-react";

const stats = [
  {
    title: "Active Members",
    value: "1,247",
    change: "+12%",
    up: true,
    icon: Users,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    title: "Open Prospects",
    value: "38",
    change: "+5",
    up: true,
    icon: UserPlus,
    color: "text-brand-muted-fg",
    bg: "bg-brand-muted",
  },
  {
    title: "Monthly Revenue",
    value: "$42,800",
    change: "+8.2%",
    up: true,
    icon: TrendingUp,
    color: "text-success",
    bg: "bg-success-bg",
  },
  {
    title: "Tasks Due Today",
    value: "12",
    change: "3 overdue",
    up: false,
    icon: CheckSquare,
    color: "text-danger",
    bg: "bg-danger-bg",
  },
];

const recentActivity = [
  {
    text: "Sarah K. upgraded to Premium Plan",
    time: "2 min ago",
    badge: "Member",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    text: "New prospect James L. booked a trial session",
    time: "18 min ago",
    badge: "Prospect",
    badgeColor: "bg-brand-muted text-brand-muted-fg",
  },
  {
    text: 'Membership deal "Corporate FlexFit Q2" moved to Proposal',
    time: "1 hr ago",
    badge: "Deal",
    badgeColor: "bg-purple-100 text-purple-700",
  },
  {
    text: "Follow-up call with Marcus T. completed",
    time: "2 hr ago",
    badge: "Task",
    badgeColor: "bg-success-bg text-success",
  },
  {
    text: 'Campaign "Summer Shred Promo" launched — 120 prospects targeted',
    time: "3 hr ago",
    badge: "Campaign",
    badgeColor: "bg-pink-100 text-pink-700",
  },
  {
    text: "Priya N. membership expired — renewal follow-up assigned",
    time: "5 hr ago",
    badge: "Member",
    badgeColor: "bg-blue-100 text-blue-700",
  },
];

const tasks = [
  { text: "Call James L. re: trial conversion",       priority: "High",   done: false },
  { text: "Send invoice to FlexFit Corp",              priority: "High",   done: false },
  { text: "Confirm HIIT class schedule for May",       priority: "Medium", done: false },
  { text: "Update trainer profiles — Leon, Priya",    priority: "Low",    done: true  },
];

const pipeline = [
  { stage: "Prospecting",    count: 14, color: "bg-muted" },
  { stage: "Trial Booked",   count: 8,  color: "bg-brand-muted" },
  { stage: "Proposal Sent",  count: 5,  color: "bg-brand/50" },
  { stage: "Negotiation",    count: 3,  color: "bg-brand/80" },
  { stage: "Won",            count: 22, color: "bg-success" },
];

export default function DashboardHome() {
  return (
    <div className="space-y-6" style={{ maxWidth: "var(--page-max-w)" }}>
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Here&apos;s what&apos;s happening at your gym today.
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.title} className="border shadow-none bg-surface">
            <CardContent style={{ padding: "var(--card-padding)" }}>
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm text-muted-foreground font-medium">{s.title}</p>
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${s.bg}`}>
                  <s.icon className={`h-4 w-4 ${s.color}`} />
                </div>
              </div>
              <p className="text-3xl font-bold text-foreground">{s.value}</p>
              <div className="flex items-center gap-1 mt-1">
                {s.up ? (
                  <ArrowUpRight className="h-3.5 w-3.5 text-success" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 text-danger" />
                )}
                <p className={`text-xs font-medium ${s.up ? "text-success" : "text-danger"}`}>
                  {s.change}
                </p>
                <p className="text-xs text-muted-foreground">vs last month</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity feed */}
        <Card className="lg:col-span-2 border shadow-none bg-surface">
          <CardHeader className="pb-3 pt-5 px-5">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Activity className="h-4 w-4 text-brand" />
              Recent Activity
            </CardTitle>
          </CardHeader>
          <CardContent className="px-5 pb-5">
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 h-2 w-2 rounded-full bg-brand flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-foreground leading-snug">{item.text}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
                  </div>
                  <Badge className={`text-xs flex-shrink-0 border-0 font-medium ${item.badgeColor}`}>
                    {item.badge}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Right column */}
        <div className="space-y-6">
          {/* Tasks */}
          <Card className="border shadow-none bg-surface">
            <CardHeader className="pb-3 pt-5 px-5">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <CheckSquare className="h-4 w-4 text-brand" />
                Tasks Due Today
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="space-y-3">
                {tasks.map((t, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      defaultChecked={t.done}
                      className="mt-0.5 h-4 w-4 rounded border-border accent-[var(--brand)]"
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${t.done ? "line-through text-muted-foreground" : "text-foreground"}`}>
                        {t.text}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-medium flex-shrink-0 ${
                        t.priority === "High"   ? "text-danger"
                        : t.priority === "Medium" ? "text-brand-muted-fg"
                        : "text-muted-foreground"
                      }`}
                    >
                      {t.priority}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Pipeline */}
          <Card className="border shadow-none bg-surface">
            <CardHeader className="pb-3 pt-5 px-5">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-brand" />
                Membership Pipeline
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="space-y-2.5">
                {pipeline.map((p) => {
                  const max = Math.max(...pipeline.map((x) => x.count));
                  return (
                    <div key={p.stage}>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">{p.stage}</span>
                        <span className="font-medium text-foreground">{p.count}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className={`h-full rounded-full ${p.color}`}
                          style={{ width: `${(p.count / max) * 100}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Classes today */}
          <Card className="border shadow-none bg-surface">
            <CardHeader className="pb-3 pt-5 px-5">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand" />
                Classes Today
              </CardTitle>
            </CardHeader>
            <CardContent className="px-5 pb-5">
              <div className="space-y-3">
                {[
                  { name: "HIIT Blast",               time: "7:00 AM",  trainer: "Leon K.",   spots: "12/15" },
                  { name: "Yoga Flow",                 time: "9:30 AM",  trainer: "Priya N.",  spots: "8/10"  },
                  { name: "Strength & Conditioning",   time: "6:00 PM",  trainer: "Marcus T.", spots: "5/12"  },
                ].map((c) => (
                  <div key={c.name} className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-muted flex-shrink-0">
                      <Dumbbell className="h-4 w-4 text-brand" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground">{c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.time} · {c.trainer}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{c.spots}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
