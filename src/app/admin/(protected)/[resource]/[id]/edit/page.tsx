import { notFound } from "next/navigation";

import { RecordEditor } from "@/components/admin/AdminResourceManager";
import { cmsResources, type CmsResourceKey } from "@/data/admin";

// Only CMS resources defined in `cmsResources` have an edit page.
const resourceKeys = new Set<string>(cmsResources.map((resource) => resource.key));

/** Edit page (`/admin/<resource>/<slug|id>/edit`). Full page, no popup. */
export default async function AdminEditPage({
  params,
}: {
  params: Promise<{ resource: string; id: string }>;
}) {
  const { resource, id } = await params;
  if (!resourceKeys.has(resource)) notFound();

  return (
    <div className="mx-auto max-w-3xl">
      <RecordEditor embedded resource={resource as CmsResourceKey} recordId={id} />
    </div>
  );
}
