import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type WorkflowAndFooterProps = {
  isSignedIn: boolean;
};

const STEPS = [
  {
    step: "01",
    title: "Provisioned university roster",
    description:
      "Faculty mentors and student mentees are pre-mapped in the department directory so relationships appear immediately upon login.",
  },
  {
    step: "02",
    title: "Email OTP or password sign-in",
    description:
      "First-time users sign in securely with a one-time email verification code, then can set a password anytime in Settings.",
  },
  {
    step: "03",
    title: "Continuous mentorship archive",
    description:
      "Every approved session, attendance check, shared PDF, and completion report stays searchable for academic review.",
  },
];

export function WorkflowSection({ isSignedIn }: WorkflowAndFooterProps) {
  return (
    <>
      <section id="workflow" className="border-b border-border bg-background py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono-tabular text-xs font-semibold uppercase tracking-widest text-primary">
              Workflow &amp; Access
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              From provisioned email to active mentorship in three steps
            </h2>
          </div>

          <div className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {STEPS.map((item) => (
              <div key={item.step} className="bg-card p-6 sm:p-7">
                <span className="font-mono-tabular inline-block rounded bg-primary/10 px-2 py-0.5 text-xs font-semibold text-primary">
                  {item.step}
                </span>
                <h3 className="mt-4 text-base font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Focused Closing Access Strip */}
      <section id="access" className="bg-card py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-primary/25 bg-[hsl(20_60%_97%)] p-6 sm:flex-row sm:items-center sm:p-9">
            <div className="flex items-start gap-4">
              <img
                src="/mm.png"
                alt="Mentor-Connect emblem"
                className="hidden h-14 w-14 shrink-0 rounded-xl object-cover shadow-sm sm:block"
              />
              <div>
                <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                  Ready to open your mentorship workspace?
                </h2>
                <p className="mt-1.5 max-w-xl text-sm text-muted-foreground">
                  Use your registered university email address to sign in via Email
                  Code (OTP) or password.
                </p>
              </div>
            </div>

            <Button asChild size="lg" className="h-11 shrink-0 gap-2 px-6 font-semibold shadow-sm">
              <Link to="/login">
                {isSignedIn ? "Open Dashboard" : "Sign In Now"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Institutional Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-muted-foreground sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="font-bold uppercase tracking-wider text-foreground">
              Mentor-Connect
            </span>
            <span aria-hidden>·</span>
            <span>Manipal University Jaipur Mentorship ERP</span>
          </div>

          <div className="flex items-center gap-5">
            <a href="#portals" className="transition-colors hover:text-foreground">
              Portals
            </a>
            <a href="#workflow" className="transition-colors hover:text-foreground">
              How it works
            </a>
            <Link to="/login" className="font-semibold text-primary hover:underline">
              Sign In
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
