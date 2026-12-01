import { notFound } from "next/navigation";

import { AdminResourceManager } from "@/components/admin/AdminResourceManager";
import { cmsResources, type CmsResourceKey } from "@/data/admin";

// Only the CMS resources defined in `cmsResources` map to a manager page.
const resourceKeys = new Set<string>(cmsResources.map((resource) => resource.key));

export default async function AdminResourcePage({
  params,
}: {
  params: Promise<{ resource: string }>;
}) {
  const { resource } = await params;
  if (!resourceKeys.has(resource)) notFound();

  return <AdminResourceManager resource={resource as CmsResourceKey} />;
}
