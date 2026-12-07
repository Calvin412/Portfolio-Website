import { ArrowLeft } from "lucide-react";
import MagneticLink from "@/components/magnetic-link";
import PageTransition from "@/components/page-transition";

export default function NotFound() {
  return (
    <PageTransition>
      <main className="grid min-h-[70vh] place-items-center px-5 py-24">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-accent">404</p>
          <h1 className="mt-5 text-5xl font-medium tracking-[-0.06em] sm:text-7xl">
            This page wandered off.
          </h1>
          <p className="mx-auto mt-5 max-w-md text-base leading-7 text-muted">
            Lorem ipsum dolor sit amet. The page you were looking for is not here, but the portfolio
            is still right where you left it.
          </p>
          <div className="mt-9 flex justify-center">
            <MagneticLink
              href="/"
              transitionType="nav-back"
              className="bg-accent px-6 py-3 text-white hover:bg-accent/85"
            >
              <ArrowLeft size={16} />
              Back home
            </MagneticLink>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
