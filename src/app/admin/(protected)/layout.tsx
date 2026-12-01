import { redirect } from "next/navigation";
import type { ReactNode } from "react";

import { AdminShell } from "@/components/admin/AdminShell";
import { getAdminIdentity } from "@/lib/cms/auth";

export default async function ProtectedAdminLayout({ children }: { children: ReactNode }) {
  try {
    const identity = await getAdminIdentity();
    if (identity) return <AdminShell user={identity}>{children}</AdminShell>;
  } catch {
    // Redirect to the sign-in screen, which can show service configuration errors.
  }
  redirect("/admin/login");
}
