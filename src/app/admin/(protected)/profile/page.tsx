import { redirect } from "next/navigation";

import { adminCopy } from "@/data/admin";
import { getAdminIdentity } from "@/lib/cms/auth";

/**
 * Admin account profile. The protected layout authenticates the request;
 * this page reads the same identity to show the signed-in administrator.
 */
export default async function AdminProfilePage() {
  const identity = await getAdminIdentity();
  if (!identity) redirect("/admin/login");

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-xl font-extrabold">{adminCopy.profileTitle}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{adminCopy.profileDescription}</p>
      </div>
      <section className="max-w-2xl overflow-hidden rounded-2xl border border-border bg-background shadow-card">
        <div className="flex items-center gap-4 border-b border-border p-5">
          <span
            className="grid size-14 place-items-center rounded-full bg-soft-orange text-lg font-extrabold text-primary-deep"
            aria-hidden="true"
          >
            {(identity.name[0] ?? "A").toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-base font-extrabold">{identity.name}</p>
            <p className="truncate text-sm text-muted-foreground">{identity.email}</p>
          </div>
        </div>
        <dl className="divide-y divide-border">
          <div className="px-5 py-4 sm:flex sm:gap-6">
            <dt className="w-36 shrink-0 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {adminCopy.nameLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold sm:mt-0">{identity.name}</dd>
          </div>
          <div className="px-5 py-4 sm:flex sm:gap-6">
            <dt className="w-36 shrink-0 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {adminCopy.emailLabel}
            </dt>
            <dd className="mt-1 break-all text-sm font-semibold sm:mt-0">{identity.email}</dd>
          </div>
          <div className="px-5 py-4 sm:flex sm:gap-6">
            <dt className="w-36 shrink-0 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {adminCopy.roleLabel}
            </dt>
            <dd className="mt-1 text-sm font-semibold sm:mt-0">
              {identity.role === "super-admin" ? adminCopy.superAdmin : adminCopy.accountRole}
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
