import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

type LandingNavbarProps = {
  isSignedIn: boolean;
};

export function LandingNavbar({ isSignedIn }: LandingNavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 focus:outline-none">
          <img
            src="/logo.png"
            alt="Manipal University Jaipur"
            className="h-10 w-auto object-contain sm:h-11"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
          <span className="hidden h-6 w-px bg-border sm:inline-block" aria-hidden />
          <div className="flex flex-col">
            <span className="text-sm font-extrabold uppercase tracking-wider text-primary sm:text-base">
              Mentor-Connect
            </span>
            <span className="hidden text-[11px] font-medium text-muted-foreground sm:block">
              Academic Mentorship Portal
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-muted-foreground md:flex">
          <a href="#portals" className="transition-colors hover:text-foreground">
            Portals
          </a>
          <a href="#workflow" className="transition-colors hover:text-foreground">
            How it works
          </a>
          <a href="#access" className="transition-colors hover:text-foreground">
            Sign-in guide
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="sm" className="h-9 gap-1.5 px-4 font-semibold shadow-sm">
            <Link to="/login">
              {isSignedIn ? "Open Portal" : "Sign In"}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
