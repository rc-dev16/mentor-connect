import {
  Bell,
  BookOpen,
  Calendar,
  FileSpreadsheet,
  GraduationCap,
  MessageSquare,
  UserCheck,
  Users,
} from "lucide-react";

const MENTOR_CAPABILITIES = [
  {
    icon: Users,
    title: "Mentee Roster & Profiles",
    detail:
      "Search assigned students by registration number or department and inspect verified personal records.",
  },
  {
    icon: Calendar,
    title: "Meetings & Attendance",
    detail:
      "Schedule 1:1 or group sessions, mark student attendance, and record structured meeting outcomes.",
  },
  {
    icon: MessageSquare,
    title: "Session Request Queue",
    detail:
      "Review incoming meeting requests from mentees with agenda context and approve or reschedule quickly.",
  },
  {
    icon: FileSpreadsheet,
    title: "Reports & CSV Exports",
    detail:
      "Generate mentorship meeting reports and download complete mentee personal information sheets.",
  },
];

const MENTEE_CAPABILITIES = [
  {
    icon: GraduationCap,
    title: "Assigned Faculty Mentor",
    detail:
      "See your mentor's department, office cabin number, contact information, and consultation hours.",
  },
  {
    icon: Calendar,
    title: "Request 1:1 Sessions",
    detail:
      "Submit session requests directly to your mentor with preferred timing and discussion topics.",
  },
  {
    icon: UserCheck,
    title: "Personal & Academic Info",
    detail:
      "Maintain accurate academic, guardian, and contact details accessible to your assigned mentor.",
  },
  {
    icon: BookOpen,
    title: "Resources & Notifications",
    detail:
      "Download circulars, study plans, and guidelines uploaded by mentors alongside real-time meeting alerts.",
  },
];

export function DualPortalSection() {
  return (
    <section id="portals" className="border-b border-border bg-card py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-primary">
            Two Portals, One Record
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Built around how faculty and students actually coordinate
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Signing in routes you automatically to your assigned workspace—no manual
            workspace switching or duplicate spreadsheets.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* Faculty Mentor Card */}
          <div className="rounded-xl border border-border border-t-4 border-t-primary bg-background p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-primary">
                  /mentor/dashboard
                </span>
                <h3 className="mt-1 text-xl font-bold text-foreground">
                  Faculty Mentor Portal
                </h3>
              </div>
              <span className="rounded-md bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                Faculty
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {MENTOR_CAPABILITIES.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card text-primary">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Student Mentee Card */}
          <div className="rounded-xl border border-border border-t-4 border-t-foreground bg-background p-6 sm:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="font-mono-tabular text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  /dashboard
                </span>
                <h3 className="mt-1 text-xl font-bold text-foreground">
                  Student Mentee Portal
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-1 text-xs font-semibold text-foreground">
                <Bell className="h-3 w-3 text-primary" />
                Student
              </span>
            </div>

            <div className="mt-6 space-y-5">
              {MENTEE_CAPABILITIES.map((item) => (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-card text-foreground">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
