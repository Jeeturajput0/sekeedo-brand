"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { EnquiryForm } from "@/components/site/EnquiryForm";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { enquiryTypes, site, type EnquiryType } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { cn } from "@/lib/utils";

const shortLabels: Record<EnquiryType, string> = {
  general: "Business enquiry",
  bulk: "Bulk enquiry",
  distributor: "Distributor enquiry",
  catalogue: "Catalogue request",
};

function ContactPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const product = searchParams.get("product") ?? "";
  const updateSearch = (patch: Record<string, string>) => {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(patch)) {
      if (value) params.set(key, value);
      else params.delete(key);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };
  const type = searchParams.get("type") ?? "general";
  const activeType = enquiryTypes.find((t) => t.value === type)?.value ?? "general";

  const details = [
    { icon: Mail, label: "Email", value: site.contact.email, href: `mailto:${site.contact.email}` },
    { icon: Phone, label: "Phone", value: site.contact.phone },
    { icon: MapPin, label: "Address", value: site.contact.address },
    { icon: Clock, label: "Hours", value: site.contact.hours },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Talk to the SKEEDO team."
        description="Bulk quotations, distributor partnerships, catalogue requests or a general question. Choose an option and send us the details."
      />

      <section className="section-y bg-surface">
        <div className="container-page grid gap-5 lg:grid-cols-[1fr_1.4fr] lg:gap-8">
          <Reveal>
            <h2 className="text-3xl font-extrabold">Contact information</h2>
            <ul className="mt-4 space-y-4">
              {details.map((d) => (
                <li
                  key={d.label}
                  className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-soft-orange text-primary-deep">
                    <d.icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm text-muted-foreground">{d.label}</p>
                    {d.href ? (
                      <a
                        href={d.href}
                        className="break-all font-semibold text-foreground hover:text-primary-deep"
                      >
                        {d.value}
                      </a>
                    ) : (
                      <p className="font-semibold text-foreground">{d.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>

            <div className="relative mt-6 grid h-64 place-items-center overflow-hidden rounded-2xl border border-sky-border bg-sky text-center">
              <div
                className="grid-lines absolute inset-0 opacity-60 [--line-dark:var(--sky-border)]"
                aria-hidden="true"
              />
              <div className="relative px-6">
                <MapPin className="mx-auto size-9 text-primary" />
                <p className="mt-3 font-display font-bold text-foreground">Map placeholder</p>
                <p className="mt-1 text-sm text-sky-foreground">
                  A location map will be shown here once the address is confirmed.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal
            delay={0.1}
            className="rounded-3xl border border-border bg-card p-6 shadow-card sm:p-9"
          >
            <h2 className="text-3xl font-extrabold">Business enquiry form</h2>
            <div
              role="group"
              aria-label="Enquiry type"
              className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {enquiryTypes.map((t) => {
                const active = t.value === activeType;
                return (
                  <button
                    key={t.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => updateSearch({ type: t.value })}
                    className={cn(
                      "cursor-pointer rounded-xl border px-3 py-3 text-sm font-semibold transition-colors",
                      active
                        ? "border-primary bg-soft-orange text-primary-deep"
                        : "border-border text-foreground hover:border-foreground",
                    )}
                  >
                    {shortLabels[t.value]}
                  </button>
                );
              })}
            </div>
            <div className="mt-4">
              <EnquiryForm lockType defaultType={activeType} defaultProduct={product} />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
