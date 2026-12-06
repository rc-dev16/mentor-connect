import { useState } from "react";
import {
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Home,
  Mail,
  MapPin,
  MessageSquare,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

type PreviewRole = "mentor" | "mentee";

const MENTOR_NAV = [
  { label: "Dashboard", icon: Home, active: true },
  { label: "My Mentees", icon: Users, active: false },
  { label: "Meetings", icon: Calendar, active: false },
  { label: "Requests", icon: MessageSquare, active: false },
  { label: "Reports", icon: FileText, active: false },
];

const MENTEE_NAV = [
  { label: "Dashboard", icon: Home, active: true },
  { label: "Meetings", icon: Calendar, active: false },
  { label: "Mentorship", icon: Users, active: false },
  { label: "Resources", icon: BookOpen, active: false },
];

export function PortalPreviewCard() {
  const [activeRole, setActiveRole] = useState<PreviewRole>("mentor");
  const navItems = activeRole === "mentor" ? MENTOR_NAV : MENTEE_NAV;

  return (
    <div className="rounded-xl border border-border bg-card shadow-[0_20px_50px_-24px_rgba(30,25,22,0.22)]">
      {/* Top Bar of Preview Frame */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="font-mono-tabular text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Interface Preview
          </span>
        </div>

        <div
          className="inline-flex rounded-md border border-border bg-card p-0.5"
          role="tablist"
          aria-label="Preview portal perspective"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeRole === "mentor"}
            onClick={() => setActiveRole("mentor")}
            className={cn(
              "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
              activeRole === "mentor"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Mentor View
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeRole === "mentee"}
            onClick={() => setActiveRole("mentee")}
            className={cn(
              "rounded px-2.5 py-1 text-xs font-semibold transition-colors",
              activeRole === "mentee"
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            Mentee View
          </button>
        </div>
      </div>

      {/* App Shell Miniaturized Frame */}
      <div className="grid min-h-[360px] grid-cols-1 sm:grid-cols-[148px_1fr]">
        {/* Authentic Orange Sidebar */}
        <aside className="hidden flex-col justify-between bg-sidebar p-3 text-sidebar-foreground sm:flex sm:rounded-bl-xl">
          <div className="space-y-4">
            <div className="border-b border-white/15 pb-2.5">
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-white">
                Mentor-Connect
              </p>
              <p className="text-[10px] text-white/75">
                {activeRole === "mentor" ? "Faculty Portal" : "Student Portal"}
              </p>
            </div>

            <div className="space-y-1">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs",
                    item.active
                      ? "bg-sidebar-primary font-semibold text-sidebar-primary-foreground"
                      : "text-white/90"
                  )}
                >
                  <item.icon className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md bg-sidebar-accent/70 px-2.5 py-2 text-[10px] text-white/90">
            <p className="font-semibold">
              {activeRole === "mentor" ? "Dr. R. Sharma" : "Aarav Mehta"}
            </p>
            <p className="font-mono-tabular text-white/75">
              {activeRole === "mentor" ? "FAC_CSE_04" : "23FE10CSE041"}
            </p>
          </div>
        </aside>

        {/* Main Workspace Content */}
        <div className="flex flex-col justify-between bg-background p-4 sm:rounded-br-xl sm:p-5">
          {activeRole === "mentor" ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Mentor Dashboard</h3>
                  <p className="text-xs text-muted-foreground">
                    Semester mentorship overview
                  </p>
                </div>
                <span className="rounded bg-primary/10 px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-primary">
                  CSE Dept
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {[
                  { label: "Mentees", value: "18" },
                  { label: "Upcoming", value: "4" },
                  { label: "Requests", value: "2" },
                  { label: "Completed", value: "26" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-border bg-card px-3 py-2"
                  >
                    <p className="text-[11px] text-muted-foreground">{stat.label}</p>
                    <p className="font-mono-tabular mt-0.5 text-lg font-bold text-foreground">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5">
                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        Mid-Term Academic Review
                      </p>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                        <Clock className="h-3 w-3 text-primary" />
                        <span>Thu, 11:00 AM · Cabin AB2-304</span>
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Attendance Ready
                    </span>
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-3">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-xs font-semibold text-foreground">
                        Session Request · Aarav Mehta
                      </p>
                      <p className="mt-0.5 text-[11px] text-muted-foreground">
                        Topic: Minor project guidance & attendance review
                      </p>
                    </div>
                    <div className="flex shrink-0 gap-1.5">
                      <span className="rounded bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground">
                        Accept
                      </span>
                      <span className="rounded border border-border bg-background px-2 py-1 text-[10px] font-medium text-muted-foreground">
                        Decline
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="text-sm font-bold text-foreground">Mentee Dashboard</h3>
                  <p className="text-xs text-muted-foreground">
                    Assigned faculty mentor & meetings
                  </p>
                </div>
                <span className="rounded bg-primary/10 px-2 py-0.5 font-mono-tabular text-[11px] font-semibold text-primary">
                  Active
                </span>
              </div>

              {/* Assigned Mentor Card */}
              <div className="rounded-lg border border-border bg-card p-3.5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                      Assigned Mentor
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-foreground">
                      Dr. R. Sharma
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Department of Computer Science
                    </p>
                  </div>
                  <span className="rounded border border-border bg-background px-2 py-1 text-[10px] font-medium text-foreground">
                    Request Session
                  </span>
                </div>
                <div className="mt-3 grid grid-cols-1 gap-1.5 border-t border-border pt-2.5 text-[11px] text-muted-foreground sm:grid-cols-2">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3 w-3 text-primary" />
                    Cabin AB2-304
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Mail className="h-3 w-3 text-primary" />
                    r.sharma@jaipur.manipal.edu
                  </span>
                </div>
              </div>

              {/* Upcoming & Resources */}
              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-[11px] font-semibold text-muted-foreground">
                    Next Meeting
                  </p>
                  <p className="mt-1 text-xs font-semibold text-foreground">
                    Mid-Term Academic Review
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Thu, 11:00 AM · Scheduled
                  </p>
                </div>
                <div className="rounded-lg border border-border bg-card p-3">
                  <p className="text-[11px] font-semibold text-muted-foreground">
                    Shared Resource
                  </p>
                  <p className="mt-1 text-xs font-semibold text-foreground">
                    Academic_Plan_Sem6.pdf
                  </p>
                  <p className="mt-1 text-[11px] text-primary">
                    Available for download
                  </p>
                </div>
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center justify-between border-t border-border pt-2.5 text-[11px] text-muted-foreground">
            <span>Role-scoped access via university email</span>
            <span className="font-mono-tabular">v2.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
