import { createFileRoute, Link } from "@tanstack/react-router";

import { PageHero } from "@/components/site/PageHero";
import { pageMeta } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: pageMeta("Privacy Policy", "How SKEEDO handles information submitted through this website.") }),
  component: LegalPage,
});

function LegalPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" description="How SKEEDO handles information submitted through this website." />
      <section className="section-y">
        <div className="container-page">
          <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="rounded-2xl border border-sky-border bg-sky p-6 text-base text-sky-foreground">
              This page is a placeholder. The final wording will be published here once it has been approved by SKEEDO.
            </p>
            <p>
              For any question about this policy in the meantime, please{" "}
              <Link to="/contact" className="font-semibold text-primary-deep underline-offset-4 hover:underline">
                contact our team
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
