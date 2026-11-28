import { Link } from "@tanstack/react-router";
import { FileText } from "lucide-react";

import { Reveal } from "@/components/site/Reveal";
import { SampleNote, SectionHeading } from "@/components/site/SectionHeading";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { certificates } from "@/data/content";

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

export function Certifications() {
  return (
    <section className="section-y bg-background">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Certifications & compliance"
              title="Documentation, model by model."
              description="Certificates, compliance documents and product safety information are listed here against the model they apply to."
            />
          </Reveal>
          <Reveal delay={0.1}>
            <SampleNote>Placeholders shown until verified documents are added</SampleNote>
          </Reveal>
        </div>
        <div className="mt-6">
          <CertificateCards />
        </div>
      </div>
    </section>
  );
}
