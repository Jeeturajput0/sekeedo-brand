import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarDays,
  Check,
  FileText,
  FlaskConical,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { certificationHighlights, certificates, type CertificationHighlight } from "@/data/content";

const highlightIcons: Record<CertificationHighlight["icon"], LucideIcon> = {
  shield: ShieldCheck,
  badge: BadgeCheck,
  flask: FlaskConical,
};

const rowIcons: Record<CertificationHighlight["rows"][number]["icon"], LucideIcon> = {
  file: FileText,
  calendar: CalendarDays,
  shield: ShieldCheck,
};

export function CertificateCards() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {certificates.map((c, i) => (
        <li key={c.id}>
          <Reveal
            delay={0.06 * i}
            className="flex h-full flex-col rounded-2xl border border-sky-border bg-sky p-6 transition-shadow duration-300 hover:shadow-lift"
          >
            <div className="flex items-center justify-between">
              <span className="grid size-12 place-items-center rounded-xl bg-card text-sky-foreground shadow-card">
                <FileText className="size-6" />
              </span>
              <span className="rounded-full bg-card px-3 py-1 text-xs font-semibold text-sky-foreground">
                {c.documentUrl ? "Available" : "Document pending"}
              </span>
            </div>
            <h3 className="mt-6 text-lg font-bold tracking-normal">{c.title}</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-muted-foreground">Product / model</dt>
                <dd className="font-medium text-foreground">{c.model}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Issuing authority</dt>
                <dd className="font-medium text-foreground">{c.authority}</dd>
              </div>
            </dl>
            <div className="mt-auto pt-6">
              {c.documentUrl ? (
                <Button asChild variant="dark" className="h-10 w-full">
                  <a href={c.documentUrl} target="_blank" rel="noreferrer">
                    View Document
                  </a>
                </Button>
              ) : (
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="dark" className="h-10 w-full">
                      View Document
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>{c.title}</DialogTitle>
                      <DialogDescription>
                        The verified document for {c.model} has not been published here yet. Send us
                        an enquiry and we will share the available documentation for the model you
                        need.
                      </DialogDescription>
                    </DialogHeader>
                    <Button asChild variant="brand" size="pill" className="justify-self-start">
                      <Link to="/contact" search={{ type: "general" }}>
                        Request documentation
                      </Link>
                    </Button>
                  </DialogContent>
                </Dialog>
              )}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

function DocumentDialog({ item }: { item: CertificationHighlight }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="dark" className="h-11 w-full justify-center">
          {item.actionLabel}
          <ArrowUpRight className="size-4" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{item.title}</DialogTitle>
          <DialogDescription>
            The verified document for this entry has not been published yet. This card shows the
            intended certification layout only. Send us an enquiry and we will share the
            documentation available for the model you need.
          </DialogDescription>
        </DialogHeader>
        <Button asChild variant="brand" size="pill" className="justify-self-start">
          <Link to="/contact" search={{ type: "general" }}>
            Request documentation
          </Link>
        </Button>
      </DialogContent>
    </Dialog>
  );
}

function HighlightCard({ item, index }: { item: CertificationHighlight; index: number }) {
  const Icon = highlightIcons[item.icon];

  return (
    <Reveal delay={0.06 * index} className="h-full">
      <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 text-card-foreground shadow-card transition-shadow duration-300 hover:shadow-lift sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <span className="grid size-16 place-items-center rounded-2xl bg-soft-orange text-primary-deep">
            <Icon className="size-8" aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary-deep">
            <Check className="size-3.5" aria-hidden="true" />
            {item.badge}
          </span>
        </div>

        <h3 className="mt-6 font-display text-xl font-extrabold tracking-normal sm:text-2xl">
          {item.title}
        </h3>
        <p className="mt-1 text-sm font-medium text-muted-foreground">{item.subtitle}</p>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">
          {item.description}
        </p>

        <dl className="mt-5 space-y-3 border-t border-border pt-5">
          {item.rows.map((row) => {
            const RowIcon = rowIcons[row.icon];
            return (
              <div key={row.label} className="flex items-start gap-3 text-sm">
                <RowIcon className="mt-0.5 size-4 shrink-0 text-primary-deep" aria-hidden="true" />
                <div>
                  <dt className="text-xs text-muted-foreground">{row.label}</dt>
                  <dd className="font-semibold">{row.value}</dd>
                </div>
              </div>
            );
          })}
        </dl>

        <div className="mt-6">
          {item.action === "process" ? (
            <Button asChild variant="dark" className="h-11 w-full justify-center">
              <Link to="/technology">
                {item.actionLabel}
                <ArrowRight className="size-4" />
              </Link>
            </Button>
          ) : (
            <DocumentDialog item={item} />
          )}
        </div>
      </article>
    </Reveal>
  );
}

export function Certifications() {
  return (
    <section className="section-y bg-surface" aria-label="Certifications and standards">
      <div className="container-page">
        <Reveal>
          <h2 className="max-w-3xl text-3xl font-extrabold leading-[1.1] sm:text-4xl lg:text-[2.75rem]">
            Certified Quality. <span className="text-primary-deep">Trusted Protection.</span>
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Our approach to safety standards, testing and documentation — shown here as an
            illustrative layout until verified certificates are available.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {certificationHighlights.map((item, i) => (
            <HighlightCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
