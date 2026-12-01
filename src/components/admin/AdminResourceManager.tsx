"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  ImagePlus,
  LoaderCircle,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

import { adminCopy, cmsResources, type CmsField, type CmsResourceKey } from "@/data/admin";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { adminFetch, adminUpload } from "@/lib/cms/client";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import { normalizeBlogBody, sanitizeHtml } from "@/lib/cms/sanitize-html";
import { cn } from "@/lib/utils";

type RecordData = Record<string, unknown> & { _id?: string; status?: string; updatedAt?: string };
type FormValues = Record<string, unknown>;

function initialValue(field: CmsField, value?: unknown) {
  if (value === undefined || value === null) {
    if (field.type === "boolean") return false;
    if (field.type === "number") return 0;
    if (field.type === "list") return "";
    if (field.type === "json") return "[]";
    if (field.type === "select") return field.options?.[0] ?? "";
    return "";
  }
  if (field.type === "list" && Array.isArray(value)) return value.join("\n");
  if (field.type === "richtext") return normalizeBlogBody(value);
  if (field.type === "json") return JSON.stringify(value, null, 2);
  if (field.type === "date" && typeof value === "string") return value.slice(0, 10);
  return value;
}

/** First usable image URL on a record across CMS image field names. */
function imageSrc(record: RecordData): string | undefined {
  const value = record["image"] ?? record["desktopImage"] ?? record["mobileImage"] ?? record["src"];
  return typeof value === "string" && value.trim() ? value : undefined;
}

function recordAlt(record: RecordData): string {
  const alt =
    record["name"] ??
    record["title"] ??
    record["question"] ??
    record["company"] ??
    record["label"] ??
    "";
  return String(alt);
}

/** One image per listed row; placeholder when the resource has no image. */
function ImageCell({ record }: { record: RecordData }) {
  const src = imageSrc(record);
  return (
    <div className="relative size-14 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
      {src ? (
        <Image
          src={src}
          alt={recordAlt(record)}
          width={56}
          height={56}
          unoptimized
          className="size-full object-cover"
        />
      ) : (
        <span className="grid size-full place-items-center px-1 text-center text-[9px] font-semibold uppercase tracking-wide text-muted-foreground">
          No image
        </span>
      )}
    </div>
  );
}

/** URL segment for editing a record: slug when present, else _id. */
function recordParam(record: RecordData): string {
  const slug = record["slug"];
  if (typeof slug === "string" && slug.trim()) return slug;
  return record._id ? String(record._id) : "";
}

function displayValue(value: unknown) {
  if (value === undefined || value === null || value === "") return "—";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (Array.isArray(value))
    return value
      .map((item) => (typeof item === "object" ? JSON.stringify(item) : String(item)))
      .join(", ");
  return String(value);
}

/** Render a field value inside the read-only details popup. */
function renderDetailValue(field: CmsField, value: unknown) {
  if (field.type === "richtext") {
    const html = normalizeBlogBody(value);
    return html ? (
      <div className="rich-text-preview" dangerouslySetInnerHTML={{ __html: sanitizeHtml(html) }} />
    ) : null;
  }
  if (field.type === "image" && typeof value === "string" && value.trim()) {
    return (
      <div className="relative mt-1 aspect-video w-full overflow-hidden rounded-lg border border-border bg-surface">
        <Image
          src={value}
          alt={field.label}
          fill
          unoptimized
          sizes="(max-width: 768px) 100vw, 400px"
          className="object-cover"
        />
      </div>
    );
  }
  return <span className="whitespace-pre-wrap break-words">{displayValue(value)}</span>;
}

/** Read-only details popup for a listed record (not the edit form). */
function RecordDetails({
  resource,
  record,
  onClose,
}: {
  resource: CmsResourceKey;
  record: RecordData;
  onClose: () => void;
}) {
  const definition = cmsResources.find((item) => item.key === resource)!;
  const title = displayValue(
    record["name"] ?? record["title"] ?? record["question"] ?? record["company"] ?? record["key"],
  );
  const heroImage = imageSrc(record);

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90svh] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{definition.description}</DialogDescription>
        </DialogHeader>

        {heroImage ? (
          <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-surface">
            <Image
              src={heroImage}
              alt={recordAlt(record)}
              fill
              unoptimized
              sizes="(max-width: 768px) 100vw, 600px"
              className="object-cover"
            />
          </div>
        ) : null}

        <dl className="grid gap-3 sm:grid-cols-2">
          {definition.fields.map((field) => (
            <div
              key={field.key}
              className={cn(
                field.type === "textarea" ||
                  field.type === "list" ||
                  field.type === "json" ||
                  field.type === "image" ||
                  field.type === "richtext"
                  ? "sm:col-span-2"
                  : "",
              )}
            >
              <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                {field.label}
              </dt>
              <dd className="mt-1 text-sm text-foreground">
                {renderDetailValue(field, record[field.key])}
              </dd>
            </div>
          ))}
          {record._id ? (
            <div className="sm:col-span-2">
              <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                ID
              </dt>
              <dd className="mt-1 break-all font-mono text-xs text-muted-foreground">
                {record._id}
              </dd>
            </div>
          ) : null}
          {record["slug"] ? (
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Slug
              </dt>
              <dd className="mt-1 text-sm">{displayValue(record["slug"])}</dd>
            </div>
          ) : null}
          {record.status ? (
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Status
              </dt>
              <dd className="mt-1 text-sm">{displayValue(record.status)}</dd>
            </div>
          ) : null}
          {record["createdAt"] ? (
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Created
              </dt>
              <dd className="mt-1 text-sm">{displayValue(record["createdAt"])}</dd>
            </div>
          ) : null}
          {record.updatedAt ? (
            <div>
              <dt className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                Updated
              </dt>
              <dd className="mt-1 text-sm">{displayValue(record.updatedAt)}</dd>
            </div>
          ) : null}
        </dl>
      </DialogContent>
    </Dialog>
  );
}

function ImageUrlField({
  field,
  value,
  onChange,
  error,
}: {
  field: CmsField;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [previewFailed, setPreviewFailed] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const imageSource = previewUrl || value;

  useEffect(() => {
    if (!previewUrl.startsWith("blob:")) return;
    return () => URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  useEffect(() => setPreviewFailed(false), [imageSource]);

  const upload = async () => {
    if (!selectedFile) return;
    const form = new FormData();
    form.set("file", selectedFile);
    form.set("folder", field.uploadFolder ?? "products");
    setUploading(true);
    setUploadProgress(0);
    try {
      const response = await adminUpload("/api/admin/uploads", form, setUploadProgress);
      const body = (await response.json()) as {
        data?: { url?: string; fileId?: string };
        error?: string;
      };
      if (!response.ok || !body.data?.url) throw new Error(body.error ?? adminCopy.uploadError);
      onChange(body.data.url);
      setSelectedFile(null);
      setPreviewUrl("");
      toast.success("Image uploaded.");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : adminCopy.uploadError);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          type="url"
          className="h-11 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          aria-label={field.label}
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (!file) return;
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
            event.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="outline"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus />
          {selectedFile ? "Choose another image" : adminCopy.uploadImage}
        </Button>
        {selectedFile ? (
          <Button type="button" variant="brand" disabled={uploading} onClick={() => void upload()}>
            {uploading ? <LoaderCircle className="animate-spin" /> : <ImagePlus />}
            {uploading ? `${adminCopy.uploading} ${uploadProgress}%` : "Upload selected"}
          </Button>
        ) : null}
      </div>
      {imageSource ? (
        <div className="flex items-center gap-3 rounded-lg border border-border bg-surface p-2">
          {previewFailed ? (
            <div className="grid h-20 w-28 place-items-center rounded-md bg-muted px-2 text-center text-xs text-muted-foreground">
              Preview unavailable
            </div>
          ) : (
            <Image
              src={imageSource}
              alt={`${field.label} preview`}
              width={112}
              height={80}
              unoptimized
              onError={() => setPreviewFailed(true)}
              className="h-20 w-28 rounded-md object-cover"
            />
          )}
          <div className="min-w-0 text-xs text-muted-foreground">
            <p className="font-semibold text-foreground">
              {selectedFile ? selectedFile.name : "Current image"}
            </p>
            {selectedFile ? (
              <p>{(selectedFile.size / 1024 / 1024).toFixed(2)} MB · preview before upload</p>
            ) : null}
            {value ? (
              <a
                href={value}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-primary-deep underline-offset-4 hover:underline"
              >
                Image URL set <Check className="size-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      ) : null}
      {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

type GalleryImage = { src: string; alt: string };

function parseGallery(value: string): GalleryImage[] {
  try {
    const parsed = JSON.parse(value) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.flatMap((item) => {
      if (typeof item === "string" && item.trim()) return [{ src: item, alt: "" }];
      if (typeof item === "object" && item !== null && "src" in item) {
        const src = String(item.src ?? "").trim();
        if (src) return [{ src, alt: String("alt" in item ? (item.alt ?? "") : "") }];
      }
      return [];
    });
  } catch {
    return [];
  }
}

function ProductGalleryField({
  value,
  onChange,
  error,
}: {
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const images = useMemo(() => parseGallery(value), [value]);

  useEffect(() => () => previewUrls.forEach((url) => URL.revokeObjectURL(url)), [previewUrls]);

  const upload = async () => {
    if (!selectedFiles.length) return;
    const files = [...selectedFiles];
    let completed = 0;
    const uploadedImages = parseGallery(value);
    setUploading(true);
    setUploadProgress(0);
    try {
      for (const [index, file] of files.entries()) {
        const form = new FormData();
        form.set("file", file);
        form.set("folder", "product-gallery");
        const response = await adminUpload("/api/admin/uploads", form, (percent) =>
          setUploadProgress(Math.round(((index + percent / 100) / files.length) * 100)),
        );
        const body = (await response.json()) as {
          data?: { url?: string };
          error?: string;
        };
        if (!response.ok || !body.data?.url) throw new Error(body.error ?? adminCopy.uploadError);

        uploadedImages.push({ src: body.data.url, alt: file.name });
        onChange(JSON.stringify(uploadedImages, null, 2));
        completed += 1;
        setSelectedFiles((current) => current.slice(1));
        setPreviewUrls((current) => {
          const [preview, ...remaining] = current;
          if (preview) URL.revokeObjectURL(preview);
          return remaining;
        });
      }
      toast.success(`${completed} gallery image${completed === 1 ? "" : "s"} uploaded.`);
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : adminCopy.uploadError);
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    onChange(
      JSON.stringify(
        images.filter((_, imageIndex) => imageIndex !== index),
        null,
        2,
      ),
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="sr-only"
          onChange={(event) => {
            const files = Array.from(event.target.files ?? []).slice(0, 100 - images.length);
            if (files.length) {
              setSelectedFiles(files);
              setPreviewUrls(files.map((file) => URL.createObjectURL(file)));
            }
            if ((event.target.files?.length ?? 0) > files.length)
              toast.error("A product gallery can contain up to 100 images.");
            event.target.value = "";
          }}
        />
        <Button
          type="button"
          variant="outline"
          disabled={uploading || images.length >= 100}
          onClick={() => inputRef.current?.click()}
        >
          <ImagePlus />
          Select gallery images
        </Button>
        {selectedFiles.length ? (
          <Button type="button" variant="brand" disabled={uploading} onClick={() => void upload()}>
            {uploading ? <LoaderCircle className="animate-spin" /> : <ImagePlus />}
            {uploading
              ? `${adminCopy.uploading} ${uploadProgress}%`
              : `Upload ${selectedFiles.length} selected`}
          </Button>
        ) : null}
      </div>

      {selectedFiles.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {selectedFiles.map((file, index) => (
            <div key={`${file.name}-${index}`} className="rounded-lg border border-border p-2">
              <Image
                src={previewUrls[index] ?? ""}
                alt={`${file.name} preview`}
                width={160}
                height={120}
                unoptimized
                className="h-24 w-full rounded-md object-cover"
              />
              <p className="mt-1 truncate text-xs text-muted-foreground">{file.name}</p>
            </div>
          ))}
        </div>
      ) : null}

      {images.length ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((image, index) => (
            <div key={`${image.src}-${index}`} className="rounded-lg border border-border p-2">
              <Image
                src={image.src}
                alt={image.alt || `Gallery image ${index + 1}`}
                width={160}
                height={120}
                unoptimized
                className="h-24 w-full rounded-md object-cover"
              />
              <div className="mt-1 flex items-center justify-between gap-2">
                <p className="truncate text-xs text-muted-foreground">Image {index + 1}</p>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  aria-label={`Remove gallery image ${index + 1}`}
                  disabled={uploading}
                  onClick={() => removeImage(index)}
                >
                  <X className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="rounded-lg border border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground">
          No gallery images added yet.
        </p>
      )}
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function FieldInput({
  field,
  register,
  setValue,
  value,
  error,
}: {
  field: CmsField;
  register: ReturnType<typeof useForm<FormValues>>["register"];
  setValue: ReturnType<typeof useForm<FormValues>>["setValue"];
  value: unknown;
  error?: string | undefined;
}) {
  const common =
    "w-full rounded-lg border border-input bg-background px-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15";
  if (field.type === "image") {
    return (
      <ImageUrlField
        field={field}
        value={String(value ?? "")}
        onChange={(next) => setValue(field.key, next, { shouldValidate: true, shouldDirty: true })}
        error={error}
      />
    );
  }
  if (field.type === "richtext") {
    return (
      <RichTextEditor
        value={String(value ?? "")}
        onChange={(next) => setValue(field.key, next, { shouldValidate: true, shouldDirty: true })}
        error={error}
      />
    );
  }
  if (field.key === "gallery" && field.type === "json") {
    return (
      <ProductGalleryField
        value={String(value ?? "[]")}
        onChange={(next) => setValue(field.key, next, { shouldValidate: true, shouldDirty: true })}
        error={error}
      />
    );
  }
  if (field.type === "boolean") {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
        <input
          id={`field-${field.key}`}
          type="checkbox"
          className="mt-0.5 size-4 accent-primary"
          {...register(field.key)}
        />
        <div>
          <label htmlFor={`field-${field.key}`} className="text-sm font-semibold">
            {field.label}
          </label>
          {field.hint ? <p className="mt-1 text-xs text-muted-foreground">{field.hint}</p> : null}
        </div>
      </div>
    );
  }
  if (field.type === "textarea" || field.type === "list" || field.type === "json") {
    return (
      <div className="space-y-1.5">
        <textarea
          id={`field-${field.key}`}
          rows={field.type === "textarea" ? 4 : 5}
          className={cn(common, "py-2.5")}
          {...register(field.key)}
        />
        {field.hint ? <p className="text-xs text-muted-foreground">{field.hint}</p> : null}
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
      </div>
    );
  }
  if (field.type === "select") {
    return (
      <select id={`field-${field.key}`} className={cn(common, "h-11")} {...register(field.key)}>
        {(field.options ?? []).map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    );
  }
  return (
    <div className="space-y-1.5">
      <input
        id={`field-${field.key}`}
        type={field.type === "number" ? "number" : field.type === "date" ? "date" : "text"}
        step={field.type === "number" ? "1" : undefined}
        className={cn(common, "h-11")}
        {...register(field.key, field.type === "number" ? { valueAsNumber: true } : undefined)}
      />
      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function RecordEditorForm({
  resource,
  record,
  onClose,
  onSaved,
  embedded,
}: {
  resource: CmsResourceKey;
  record: RecordData | null;
  onClose: () => void;
  onSaved: () => void;
  embedded: boolean;
}) {
  const definition = cmsResources.find((item) => item.key === resource)!;
  const schema = useMemo(
    () =>
      z.object(
        Object.fromEntries(
          definition.fields.map((field) => [
            field.key,
            field.type === "boolean" ? z.boolean().optional() : z.unknown().optional(),
          ]),
        ),
        { message: "" },
      ),
    [definition],
  );
  const defaults = Object.fromEntries(
    definition.fields.map((field) => [field.key, initialValue(field, record?.[field.key])]),
  ) as FormValues;
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: defaults,
    resolver: zodResolver(schema) as Resolver<FormValues>,
  });
  const values = watch();

  // Blog `category` dropdown: populate options from existing blogs + known values.
  const [categoryOptions, setCategoryOptions] = useState<string[]>([]);
  const recordCategory = typeof record?.["category"] === "string" ? record["category"].trim() : "";

  useEffect(() => {
    if (resource !== "blogs") return;
    let active = true;
    void (async () => {
      try {
        const response = await adminFetch("/api/admin/blogs?page=1&limit=100");
        const body = (await response.json().catch(() => null)) as {
          data?: { records?: RecordData[] };
        } | null;
        const list = body?.data?.records ?? [];
        const options = list
          .map((item) => (typeof item["category"] === "string" ? item["category"].trim() : ""))
          .filter(Boolean);
        if (active) setCategoryOptions(Array.from(new Set(options)));
      } catch {
        // Keep the field usable even if existing categories can't be loaded.
      }
    })();
    return () => {
      active = false;
    };
  }, [resource]);

  const submit = handleSubmit(async (formValues) => {
    const payload = Object.fromEntries(
      definition.fields.map((field) => {
        let value = formValues[field.key];
        if (field.type === "number") value = Number(value || 0);
        if (field.type === "boolean") value = Boolean(value);
        return [field.key, value];
      }),
    );
    const isNew = !record?._id;
    const response = await adminFetch(`/api/admin/${resource}${isNew ? "" : `/${record._id}`}`, {
      method: isNew ? "POST" : "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      toast.error(body?.error ?? "Could not save changes.");
      return;
    }
    toast.success(adminCopy.recordSaved);
    onSaved();
  });

  const heading = (
    <header className="flex items-start justify-between gap-4 border-b border-border px-5 py-4 sm:px-7">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary-deep">
          {record ? adminCopy.edit : adminCopy.create}
        </p>
        <h2 id="editor-title" className="mt-1 text-xl font-extrabold">
          {record
            ? displayValue(
                record["name"] ?? record["title"] ?? record["question"] ?? record["company"],
              )
            : `New ${definition.singular}`}
        </h2>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label={adminCopy.cancel}
        className="grid size-10 place-items-center rounded-xl border border-border hover:bg-accent"
      >
        <X className="size-4" />
      </button>
    </header>
  );

  const form = (
    <form onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
      <div className="grid gap-x-5 gap-y-4 overflow-y-auto p-5 sm:grid-cols-2 sm:p-7">
        {definition.fields.map((field) => {
          const renderField =
            resource === "blogs" && field.key === "category"
              ? {
                  ...field,
                  type: "select" as const,
                  options: Array.from(
                    new Set(
                      [...(field.options ?? []), ...categoryOptions, recordCategory]
                        .map((option) => option.trim())
                        .filter(Boolean),
                    ),
                  ),
                }
              : field;
          return (
            <div
              key={field.key}
              className={cn(
                renderField.type === "textarea" ||
                  renderField.type === "list" ||
                  renderField.type === "json" ||
                  renderField.type === "image" ||
                  renderField.type === "boolean"
                  ? "sm:col-span-2"
                  : "",
              )}
            >
              {renderField.type !== "boolean" ? (
                <label htmlFor={`field-${field.key}`} className="mb-2 block text-sm font-semibold">
                  {renderField.label}
                  {renderField.required ? (
                    <span className="ml-1 text-primary" aria-hidden="true">
                      *
                    </span>
                  ) : null}
                </label>
              ) : null}
              <FieldInput
                field={renderField}
                register={register}
                setValue={setValue}
                value={values[field.key]}
                error={errors[field.key]?.message as string | undefined}
              />
            </div>
          );
        })}
      </div>
      <footer className="flex flex-wrap justify-end gap-3 border-t border-border bg-surface px-5 py-4 sm:px-7">
        <Button type="button" variant="outline" onClick={onClose}>
          {adminCopy.cancel}
        </Button>
        <Button type="submit" variant="brand" disabled={isSubmitting}>
          {isSubmitting ? adminCopy.saving : adminCopy.save}
        </Button>
      </footer>
    </form>
  );

  if (embedded) {
    return (
      <section
        aria-labelledby="editor-title"
        className="overflow-hidden rounded-2xl border border-border bg-background shadow-card"
      >
        {heading}
        {form}
      </section>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="editor-title"
        className="flex max-h-[94svh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-border bg-background shadow-2xl sm:rounded-3xl"
      >
        {heading}
        {form}
      </section>
    </div>
  );
}

/** Full-page editor wrapper (no popup). Resolves `recordId` (slug or _id) then renders `RecordEditorForm`. */
export function RecordEditor({
  resource,
  record,
  recordId,
  embedded = false,
  onClose,
  onSaved,
}: {
  resource: CmsResourceKey;
  record?: RecordData | null;
  recordId?: string;
  embedded?: boolean;
  onClose?: () => void;
  onSaved?: () => void;
}) {
  const router = useRouter();
  const [resolved, setResolved] = useState<RecordData | null | undefined>(record ?? null);
  const [loading, setLoading] = useState(Boolean(recordId) && record == null);
  const id = recordId ?? "";

  useEffect(() => {
    if (!id || record != null) return;
    let active = true;
    void (async () => {
      try {
        const response = await adminFetch(`/api/admin/${resource}?page=1&limit=100`);
        const body = (await response.json().catch(() => null)) as {
          data?: { records?: RecordData[] };
        } | null;
        const list = body?.data?.records ?? [];
        const found = list.find(
          (item) =>
            (item._id ? String(item._id) === id : false) ||
            (typeof item["slug"] === "string" && item["slug"] === id),
        );
        if (active) setResolved(found ?? null);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id, record, resource]);

  const listPath = `/admin/${resource}`;
  const handleClose =
    onClose ??
    (() => {
      router.push(listPath);
    });
  const handleSaved =
    onSaved ??
    (() => {
      router.push(listPath);
      router.refresh();
    });

  if (loading) {
    return (
      <p role="status" className="text-sm text-muted-foreground">
        {adminCopy.loading}
      </p>
    );
  }

  const rec = resolved ?? null;
  return (
    <RecordEditorForm
      key={rec?._id ? String(rec._id) : "new"}
      resource={resource}
      record={rec}
      embedded={embedded}
      onClose={handleClose}
      onSaved={handleSaved}
    />
  );
}

export function AdminResourceManager({ resource }: { resource: CmsResourceKey }) {
  const definition = cmsResources.find((item) => item.key === resource)!;
  const [records, setRecords] = useState<RecordData[]>([]);
  // Edit/create now navigate to dedicated pages (no popup dialog).
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  // Read-only details popup (separate from edit page / delete).
  const [viewing, setViewing] = useState<RecordData | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams({ page: String(page), limit: "20" });
      if (query.trim()) params.set("q", query.trim());
      if (status) params.set("status", status);
      const response = await adminFetch(`/api/admin/${resource}?${params}`);
      const body = (await response.json()) as {
        data?: { records?: RecordData[]; pages?: number; total?: number };
        error?: string;
      };
      if (!response.ok) throw new Error(body.error ?? "Could not load records.");
      setRecords(body.data?.records ?? []);
      setPages(Math.max(1, body.data?.pages ?? 1));
      setTotal(body.data?.total ?? 0);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not load records.");
    } finally {
      setLoading(false);
    }
  }, [page, query, resource, status]);

  useEffect(() => {
    void load();
  }, [load]);

  const remove = async (record: RecordData) => {
    if (!record._id || !window.confirm(adminCopy.deleteConfirm)) return;
    const response = await adminFetch(`/api/admin/${resource}/${record._id}`, { method: "DELETE" });
    const body = (await response.json().catch(() => null)) as { error?: string } | null;
    if (!response.ok) {
      toast.error(body?.error ?? "Could not delete record.");
      return;
    }
    toast.success(adminCopy.recordDeleted);
    void load();
  };

  const addHref = `/admin/${resource}/add`;

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-muted-foreground">{definition.description}</p>
          <p className="mt-1 text-xs font-semibold text-muted-foreground">
            {total} {adminCopy.resultLabel}
          </p>
        </div>
        {resource !== "settings" || records.length === 0 ? (
          <Button variant="brand" asChild>
            <Link href={addHref}>
              <Plus />
              {adminCopy.create} {definition.singular}
            </Link>
          </Button>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-background p-3 sm:flex-row sm:items-center">
        <label className="relative min-w-0 flex-1">
          <Search
            className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            value={query}
            onChange={(event) => {
              setPage(1);
              setQuery(event.target.value);
            }}
            placeholder={adminCopy.searchPlaceholder}
            className="h-11 w-full rounded-xl border border-input bg-surface pl-10 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
          />
        </label>
        {resource !== "settings" ? (
          <select
            value={status}
            onChange={(event) => {
              setPage(1);
              setStatus(event.target.value);
            }}
            aria-label={adminCopy.statusLabel}
            className="h-11 rounded-xl border border-input bg-surface px-3 text-sm"
          >
            <option value="">{adminCopy.allStatuses}</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        ) : null}
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
        {error ? (
          <p
            role="alert"
            className="m-4 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
          >
            {error}
          </p>
        ) : null}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead className="bg-surface text-xs uppercase tracking-[0.12em] text-muted-foreground">
              <tr>
                <th className="px-5 py-4 font-bold">Image</th>
                {definition.columns.map((key) => (
                  <th key={key} className="px-5 py-4 font-bold">
                    {definition.fields.find((field) => field.key === key)?.label ?? key}
                  </th>
                ))}
                <th className="px-5 py-4 text-right font-bold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {loading ? (
                <tr>
                  <td
                    colSpan={definition.columns.length + 2}
                    className="px-5 py-12 text-center text-muted-foreground"
                  >
                    <LoaderCircle className="mx-auto size-5 animate-spin" />
                    <span className="mt-2 block">{adminCopy.loading}</span>
                  </td>
                </tr>
              ) : null}
              {!loading && records.length === 0 ? (
                <tr>
                  <td
                    colSpan={definition.columns.length + 2}
                    className="px-5 py-12 text-center text-muted-foreground"
                  >
                    {query || status
                      ? adminCopy.noResults
                      : resource === "settings"
                        ? "Site settings are not configured yet."
                        : adminCopy.noRecords}
                  </td>
                </tr>
              ) : null}
              {!loading
                ? records.map((record) => (
                    <tr key={record._id} className="transition-colors hover:bg-surface/70">
                      <td className="px-5 py-4 align-middle">
                        <ImageCell record={record} />
                      </td>
                      {definition.columns.map((key) => {
                        const value = record[key];
                        const statusCell = key === "status";
                        return (
                          <td key={key} className="max-w-[360px] px-5 py-4 align-middle">
                            {statusCell ? (
                              <span
                                className={cn(
                                  "inline-flex rounded-full px-2.5 py-1 text-xs font-bold",
                                  value === "published"
                                    ? "bg-primary/10 text-primary-deep"
                                    : "bg-muted text-muted-foreground",
                                )}
                              >
                                {displayValue(value)}
                              </span>
                            ) : (
                              <span className="line-clamp-2 break-words">
                                {displayValue(value)}
                              </span>
                            )}
                          </td>
                        );
                      })}
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => setViewing(record)}
                            aria-label={`${adminCopy.view} record`}
                            className="grid size-9 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
                          >
                            <Eye className="size-4" />
                          </button>
                          <Link
                            href={`/admin/${resource}/${recordParam(record)}/edit`}
                            aria-label={`${adminCopy.edit} record`}
                            className="grid size-9 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-accent hover:text-foreground"
                          >
                            <Pencil className="size-4" />
                          </Link>
                          {resource !== "settings" ? (
                            <button
                              type="button"
                              onClick={() => void remove(record)}
                              aria-label={`${adminCopy.delete} record`}
                              className="grid size-9 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))
                : null}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 sm:px-5">
          <p className="text-xs text-muted-foreground">
            {adminCopy.pageLabel} {page} {adminCopy.ofLabel} {pages}
          </p>
          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Previous page"
              disabled={page <= 1 || loading}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
            >
              <ChevronLeft />
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Next page"
              disabled={page >= pages || loading}
              onClick={() => setPage((value) => Math.min(pages, value + 1))}
            >
              <ChevronRight />
            </Button>
          </div>
        </div>
      </div>

      {viewing ? (
        <RecordDetails resource={resource} record={viewing} onClose={() => setViewing(null)} />
      ) : null}
    </section>
  );
}
