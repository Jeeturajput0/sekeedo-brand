"use client";

import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";

import { Logo } from "@/components/site/Logo";
import { site } from "@/data/site";

const socialIcons = { LinkedIn: Linkedin, Instagram, Facebook, YouTube: Youtube } as const;

const linkClass = "text-sm text-on-dark-muted transition-colors hover:text-primary-glow";

export function Footer() {
  return (
    <footer className="bg-charcoal text-on-dark">
      <div className="container-page grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:py-10">
        <div>
          <Logo tone="light" className="h-11 sm:h-12" />
          <p className="mt-4 max-w-xs font-display text-sm font-semibold leading-snug text-safety-yellow">
            {site.slogan}
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-on-dark-muted">
            Industrial safety footwear for businesses, bulk buyers and distributors. Built for the
            people who keep industry moving.
          </p>
          <ul className="mt-6 flex gap-2">
            {site.social.map((s) => {
              const Icon = socialIcons[s.label];
              return (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="grid size-10 place-items-center rounded-full border border-line-dark text-on-dark-muted transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="size-4" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <nav aria-label="Company">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-on-dark">
            Company
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/" className={linkClass}>
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className={linkClass}>
                About Us
              </Link>
            </li>
            <li>
              <Link href="/products" className={linkClass}>
                Our Products
              </Link>
            </li>
            <li>
              <Link href="/technology" className={linkClass}>
                Technology &amp; Safety
              </Link>
            </li>
            <li>
              <Link href="/industries" className={linkClass}>
                Industries
              </Link>
            </li>
          </ul>
        </nav>

        <nav aria-label="Business">
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-on-dark">
            Business
          </h2>
          <ul className="mt-5 space-y-3">
            <li>
              <Link href="/distributor" className={linkClass}>
                Become a Distributor
              </Link>
            </li>
            <li>
              <Link href="/contact?type=bulk" className={linkClass}>
                Bulk Enquiry
              </Link>
            </li>
            <li>
              <Link href="/blog" className={linkClass}>
                Blog
              </Link>
            </li>
            <li>
              <Link href="/faq" className={linkClass}>
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/contact" className={linkClass}>
                Contact Us
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-on-dark">
            Business Enquiries
          </h2>
          <ul className="mt-5 space-y-4 text-sm text-on-dark-muted">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary-glow" />
              <a href={`mailto:${site.contact.email}`} className="break-all hover:text-on-dark">
                {site.contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary-glow" />
              <span>{site.contact.phone}</span>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary-glow" />
              <span>{site.contact.address}</span>
            </li>
          </ul>
          <p className="mt-5 text-sm text-on-dark-muted">
            For bulk and distributor enquiries: {site.contact.hours}.
          </p>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-page flex flex-col gap-3 py-6 text-sm text-on-dark-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} SKEEDO. All rights reserved.</p>
          <ul className="flex gap-6 pr-16">
            <li>
              <Link href="/privacy" className="hover:text-on-dark">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-on-dark">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
