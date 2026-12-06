import { useAuth } from "@clerk/react";
import { LandingNavbar } from "@/features/landing/components/LandingNavbar";
import { LandingHero } from "@/features/landing/components/LandingHero";
import { DualPortalSection } from "@/features/landing/components/DualPortalSection";
import { WorkflowSection } from "@/features/landing/components/WorkflowSection";

const Landing = () => {
  const { isLoaded, isSignedIn } = useAuth();
  const signedIn = Boolean(isLoaded && isSignedIn);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNavbar isSignedIn={signedIn} />
      <main>
        <LandingHero isSignedIn={signedIn} />
        <DualPortalSection />
        <WorkflowSection isSignedIn={signedIn} />
      </main>
    </div>
  );
};

export default Landing;
