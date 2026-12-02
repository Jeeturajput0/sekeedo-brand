"use client";

import { Eye, Pencil, Search, Trash2 } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { adminCopy } from "@/data/admin";
import { enquiryTypeLabels, enquiryTypes, type EnquiryType } from "@/data/site";
import { adminFetch } from "@/lib/cms/client";
import { cn } from "@/lib/utils";

type Enquiry = {
  _id: string;
  name: string;
  company?: string;
  email: string;
  phone?: string;
  type?: string;
  status: string;
  subject?: string;
  product?: string;
  quantity?: string;
  region?: string;
  source?: string;
  message?: string;
  notes?: string;
  createdAt?: string;
};

function Detail({ label, value, wide = false }: { label: string; value: string; wide?: boolean }) {
  if (!value) return null;
  return (
    <div className={cn(wide && "sm:col-span-2")}>
      <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{label}</dt>
      <dd className="mt-1 whitespace-pre-wrap break-words text-sm text-foreground">{value}</dd>
    </div>
  );
}

export default function AdminEnquiriesPage() {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const urlType = searchParams.get("type") ?? "";

  const [search, setSearch] = useState(urlQuery);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [viewing, setViewing] = useState<Enquiry | null>(null);
  const [editing, setEditing] = useState<Enquiry | null>(null);
  const [editStatus, setEditStatus] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [reloadToken, setReloadToken] = useState(0);

  const updateParams = useCallback(
    (patch: Record<string, string>) => {
      const params = new URLSearchParams(searchParams.toString());
      for (const [key, value] of Object.entries(patch)) {
        if (value) params.set(key, value);
        else params.delete(key);
      }
      const query = params.toString();
      router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
    },
    [pathname, router, searchParams],
  );

  useEffect(() => {
    setSearch(urlQuery);
  }, [urlQuery]);

  useEffect(() => {
    if (search.trim() === urlQuery) return;
    const timer = window.setTimeout(() => updateParams({ q: search.trim() }), 300);
    return () => window.clearTimeout(timer);
  }, [search, urlQuery, updateParams]);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const params = new URLSearchParams({ limit: "100" });
        if (urlQuery) params.set("q", urlQuery);
        if (urlType) params.set("type", urlType);
        const response = await adminFetch(`/api/admin/enquiries?${params}`);
        const payload = (await response.json()) as {
          data?: { records?: Enquiry[]; total?: number };
          error?: string;
        };
        if (!response.ok) throw new Error(payload.error ?? adminCopy.loadError);
        if (active) {
          setEnquiries(payload.data?.records ?? []);
          setTotal(payload.data?.total ?? payload.data?.records?.length ?? 0);
          setError("");
        }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : adminCopy.loadError);
      } finally {
        if (active) setLoading(false);
      }
    };
    const refresh = () => {
      void load();
    };
    refresh();
    const timer = window.setInterval(refresh, 15_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") refresh();
    };
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [urlQuery, urlType, reloadToken]);

  const saveEdit = async () => {
    if (!editing) return;
    setSaving(true);
    try {
      const response = await adminFetch(`/api/admin/enquiries/${editing._id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: editStatus }),
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        toast.error(payload.error ?? adminCopy.loadError);
        return;
      }
      toast.success(adminCopy.recordSaved);
      setEditing(null);
      setReloadToken((value) => value + 1);
    } catch {
      toast.error(adminCopy.loadError);
    } finally {
      setSaving(false);
    }
  };

  const remove = async (item: Enquiry) => {
    if (!window.confirm(adminCopy.deleteConfirm)) return;
    setDeletingId(item._id);
    try {
      const response = await adminFetch(`/api/admin/enquiries/${item._id}`, { method: "DELETE" });
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        toast.error(payload.error ?? adminCopy.loadError);
        return;
      }
      toast.success(adminCopy.recordDeleted);
      if (viewing?._id === item._id) setViewing(null);
      if (editing?._id === item._id) setEditing(null);
      setReloadToken((value) => value + 1);
    } catch {
      toast.error(adminCopy.loadError);
    } finally {
      setDeletingId("");
    }
  };

  const typeFilters = [
    { value: "", label: adminCopy.allEnquiries },
    ...enquiryTypes.map((item) => ({ value: item.value, label: enquiryTypeLabels[item.value] })),
  ];

  return (
    <div className="space-y-5">
      {error ? (
        <p
          role="alert"
          className="rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-xl font-extrabold">
          {urlType
            ? (enquiryTypeLabels[urlType as EnquiryType] ?? adminCopy.allEnquiries)
            : adminCopy.allEnquiries}
        </h2>
        <p className="text-sm text-muted-foreground">
          {total} {adminCopy.resultLabel}
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-3 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={adminCopy.enquirySearchPlaceholder}
            className="h-11 w-full rounded-xl border border-input bg-surface pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>
      </div>

      <div role="group" aria-label={adminCopy.filterByType} className="flex flex-wrap gap-2">
        {typeFilters.map((item) => {
          const active = urlType === item.value;
          return (
            <button
              key={item.value || "all"}
              type="button"
              aria-pressed={active}
              onClick={() => updateParams({ type: item.value })}
              className={cn(
                "cursor-pointer rounded-xl border px-4 py-2 text-sm font-semibold transition-colors",
                active
                  ? "border-primary bg-soft-orange text-primary-deep"
                  : "border-border text-foreground hover:border-foreground",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <section className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs font-bold uppercase tracking-wide text-muted-foreground">
                <th scope="col" className="px-5 py-3">
                  {adminCopy.nameLabel}
                </th>
                <th scope="col" className="px-5 py-3">
                  {adminCopy.companyLabel}
                </th>
                <th scope="col" className="px-5 py-3">
                  {adminCopy.emailLabel}
                </th>
                <th scope="col" className="px-5 py-3">
                  {adminCopy.typeLabel}
                </th>
                <th scope="col" className="px-5 py-3">
                  {adminCopy.statusLabel}
                </th>
                <th scope="col" className="px-5 py-3">
                  {adminCopy.receivedLabel}
                </th>
                <th scope="col" className="px-5 py-3 text-right">
                  {adminCopy.actionsLabel}
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-5 py-9 text-center text-muted-foreground">
                    {adminCopy.loading}
                  </td>
                </tr>
              ) : enquiries.length ? (
                enquiries.map((item) => (
                  <tr key={item._id} className="border-b border-border last:border-0">
                    <td className="px-5 py-3 font-semibold">{item.name}</td>
                    <td className="px-5 py-3 text-muted-foreground">{item.company ?? ""}</td>
                    <td className="px-5 py-3 text-muted-foreground">{item.email}</td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {item.type ? (enquiryTypeLabels[item.type as EnquiryType] ?? item.type) : "—"}
                    </td>
                    <td className="px-5 py-3">
                      <span className="rounded-full bg-soft-orange px-2.5 py-1 text-[10px] font-bold text-primary-deep">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-muted-foreground">
                      {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : ""}
                    </td>
                    <td className="px-5 py-3 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setViewing(item)}
                          title={adminCopy.view}
                          aria-label={`${adminCopy.view} ${item.name}`}
                        >
                          <Eye />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            setEditing(item);
                            setEditStatus(item.status);
                          }}
                          title={adminCopy.edit}
                          aria-label={`${adminCopy.edit} ${item.name}`}
                        >
                          <Pencil />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="text-destructive hover:text-destructive"
                          disabled={deletingId === item._id}
                          onClick={() => void remove(item)}
                          title={adminCopy.delete}
                          aria-label={`${adminCopy.delete} ${item.name}`}
                        >
                          <Trash2 />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-5 py-9 text-center text-muted-foreground">
                    {adminCopy.noEnquiries}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {viewing ? (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open) setViewing(null);
          }}
        >
          <DialogContent className="max-h-[90svh] max-w-2xl overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{viewing.name}</DialogTitle>
              <DialogDescription>{viewing.company || viewing.email}</DialogDescription>
            </DialogHeader>
            <dl className="grid gap-3 sm:grid-cols-2">
              <Detail label={adminCopy.nameLabel} value={viewing.name} />
              <Detail label={adminCopy.companyLabel} value={viewing.company ?? ""} />
              <Detail label={adminCopy.emailLabel} value={viewing.email} />
              <Detail label={adminCopy.phoneLabel} value={viewing.phone ?? ""} />
              <Detail
                label={adminCopy.typeLabel}
                value={
                  viewing.type
                    ? (enquiryTypeLabels[viewing.type as EnquiryType] ?? viewing.type)
                    : ""
                }
              />
              <Detail label={adminCopy.statusLabel} value={viewing.status} />
              <Detail label={adminCopy.subjectLabel} value={viewing.subject ?? ""} />
              <Detail label={adminCopy.productLabel} value={viewing.product ?? ""} />
              <Detail label={adminCopy.quantityLabel} value={viewing.quantity ?? ""} />
              <Detail label={adminCopy.regionLabel} value={viewing.region ?? ""} />
              <Detail label={adminCopy.sourceLabel} value={viewing.source ?? ""} />
              <Detail
                label={adminCopy.receivedLabel}
                value={viewing.createdAt ? new Date(viewing.createdAt).toLocaleString() : ""}
              />
              <Detail label={adminCopy.messageLabel} value={viewing.message ?? ""} wide />
              <Detail label={adminCopy.notesLabel} value={viewing.notes ?? ""} wide />
            </dl>
          </DialogContent>
        </Dialog>
      ) : null}

      {editing ? (
        <Dialog
          open
          onOpenChange={(open) => {
            if (!open) setEditing(null);
          }}
        >
          <DialogContent className="max-h-[90svh] max-w-lg overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{adminCopy.editEnquiry}</DialogTitle>
              <DialogDescription>
                {editing.name} · {editing.email}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-5">
              <label className="block space-y-2">
                <span className="text-sm font-semibold">{adminCopy.statusLabel}</span>
                <select
                  value={editStatus}
                  onChange={(event) => setEditStatus(event.target.value)}
                  className="h-11 w-full cursor-pointer rounded-xl border border-input bg-surface px-3 text-sm"
                >
                  {adminCopy.editableEnquiryStatuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </label>
              <div className="flex justify-end gap-2">
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  {adminCopy.cancel}
                </Button>
                <Button
                  type="button"
                  variant="brand"
                  disabled={saving}
                  onClick={() => void saveEdit()}
                >
                  {saving ? adminCopy.saving : adminCopy.save}
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      ) : null}
    </div>
  );
}
