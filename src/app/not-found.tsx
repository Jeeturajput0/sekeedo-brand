import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[70vh] place-items-center bg-ink px-4 text-on-dark">
      <div className="max-w-md text-center">
        <p className="font-display text-8xl font-extrabold text-primary">404</p>
        <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-sm text-on-dark-muted">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <Button asChild variant="brand" size="pill" className="mt-7">
          <Link href="/">Go home</Link>
        </Button>
      </div>
    </section>
  );
}
