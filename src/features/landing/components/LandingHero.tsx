import { ArrowDown, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PortalPreviewCard } from "@/features/landing/components/PortalPreviewCard";

type LandingHeroProps = {
  isSignedIn: boolean;
};

export function LandingHero({ isSignedIn }: LandingHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      {/* Subtle architectural grid background */}
      <div
        className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-75"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background"
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-semibold text-foreground shadow-sm">
              <span className="h-2 w-2 rounded-full bg-primary" />
              <span>Manipal University Jaipur · Mentorship ERP</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl lg:leading-[1.08]">
              Structured mentorship for{" "}
              <span className="text-primary">faculty</span> and{" "}
              <span className="text-primary">students.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              One workspace to schedule one-on-one meetings, record attendance
              and discussion notes, handle session requests, and keep student
              academic profiles organized across every semester.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-11 gap-2 px-6 text-sm font-semibold shadow-sm">
                <Link to="/login">
                  {isSignedIn ? "Continue to your portal" : "Sign in to your portal"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="h-11 gap-2 bg-card px-5 text-sm font-semibold"
              >
                <a href="#portals">
                  Explore portals
                  <ArrowDown className="h-4 w-4 text-muted-foreground" />
                </a>
              </Button>
            </div>

            <div className="mt-9 grid grid-cols-3 gap-4 border-t border-border pt-6">
              <div>
                <p className="text-xs font-semibold text-foreground">Role-routed</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Dedicated mentor &amp; mentee portals
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Email OTP auth</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Instant code or password login
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">Exportable logs</p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  Attendance &amp; CSV mentee sheets
                </p>
              </div>
            </div>
          </div>

          {/* Right Interactive Preview Column */}
          <div className="lg:col-span-6">
            <PortalPreviewCard />
          </div>
        </div>
      </div>
    </section>
  );
}
