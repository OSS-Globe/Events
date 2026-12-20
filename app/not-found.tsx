import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <section className="atlas-grid flex flex-1 items-center justify-center px-4 py-20">
      <div className="site-container text-center">
        <div className="mx-auto max-w-2xl">
          <p className="atlas-kicker justify-center">
            Lost in the atlas
          </p>

          <div className="relative mt-8">
            <h1 className="font-display text-8xl font-bold tracking-tighter text-accent-blue sm:text-9xl">
              404
            </h1>
            <Compass className="mx-auto mt-4 h-12 w-12 text-accent-green" />
          </div>

          <h2 className="mt-8 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
            Page not found.
          </h2>

          <p className="mx-auto mt-4 max-w-md text-base leading-7 text-secondary">
            Looks like this page has wandered off the map.
            The page you are looking for doesn&apos;t exist or
            may have been moved.
          </p>

          <div className="mt-8 flex justify-center">
            <Link href="/events" className="button-primary">
              Explore all events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-tertiary">
            OSS Globe · Explore beyond boundaries
          </p>
        </div>
      </div>
    </section>
  );
}
