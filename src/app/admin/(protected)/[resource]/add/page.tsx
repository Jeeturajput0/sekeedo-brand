import { notFound } from "next/navigation";

import { RecordEditor } from "@/components/admin/AdminResourceManager";
import { cmsResources, type CmsResourceKey } from "@/data/admin";

// Only CMS resources defined in `cmsResources` have a create page.
const resourceKeys = new Set<string>(cmsResources.map((resource) => resource.key));

/** New-record page (`/admin/<resource>/add`). Full page, no popup. */
export default async function AdminAddPage({ params }: { params: Promise<{ resource: string }> }) {
  const { resource } = await params;
  if (!resourceKeys.has(resource)) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <RecordEditor embedded resource={resource as CmsResourceKey} record={null} />
    </div>
  );
}
