import { redirect } from "next/navigation";

import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { Logo } from "@/components/site/Logo";
import { adminCopy } from "@/data/admin";
import { getAdminIdentity } from "@/lib/cms/auth";

export default async function AdminLoginPage() {
  try {
    if (await getAdminIdentity()) redirect("/admin");
  } catch {
    // Login stays available so a missing database can be reported in the form.
  }

  return (
    <main className="grid min-h-svh bg-surface lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-ink p-12 text-on-dark lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,var(--color-charcoal-soft)_0%,var(--color-ink)_72%)]" aria-hidden="true" />
        <div className="absolute inset-0 opacity-30 [background-image:linear-gradient(#ffffff0a_1px,transparent_1px),linear-gradient(90deg,#ffffff0a_1px,transparent_1px)] [background-size:64px_64px]" aria-hidden="true" />
        <div className="relative z-10"><Logo tone="light" className="h-11" /></div>
        <div className="relative z-10 max-w-xl pb-10">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-primary-glow">Industrial footwear / operations</p>
          <h1 className="mt-5 font-display text-5xl font-extrabold leading-[1.05]">One place to manage the SKEEDO website.</h1>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-on-dark-muted">Keep catalogue content, customer enquiries and published stories organized for your business team.</p>
        </div>
        <p className="relative z-10 text-xs text-on-dark-muted">{adminCopy.title}</p>
      </section>
      <section className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-md">
          <div className="mb-9 lg:hidden"><Logo className="h-10" /></div>
          <div className="rounded-3xl border border-border bg-background p-6 shadow-card sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary-deep">Secure admin access</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold">{adminCopy.loginTitle}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{adminCopy.loginDescription}</p>
            <div className="mt-8"><AdminLoginForm /></div>
          </div>
        </div>
      </section>
    </main>
  );
}
