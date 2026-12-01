"use client";

import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Bold,
  Code2,
  Eye,
  Highlighter,
  ImagePlus,
  Italic,
  Link2,
  Link2Off,
  List,
  ListOrdered,
  LoaderCircle,
  Minus,
  Quote,
  Redo2,
  RemoveFormatting,
  Strikethrough,
  Underline,
  Undo2,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";

import { adminUpload } from "@/lib/cms/client";
import { plainTextFromHtml, sanitizeHtml } from "@/lib/cms/sanitize-html";
import { cn } from "@/lib/utils";

type Mode = "visual" | "html" | "preview";
type Props = { value: string; onChange: (value: string) => void; error?: string | undefined };

const iconButton =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-md border border-transparent text-foreground transition hover:border-border hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50";

export function RichTextEditor({ value, onChange, error }: Props) {
  const [mode, setMode] = useState<Mode>("visual");
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const visualRef = useRef<HTMLDivElement>(null);
  const valueRef = useRef(value);
  const fileRef = useRef<HTMLInputElement>(null);
  const selectionRef = useRef<Range | null>(null);
  const text = useMemo(() => plainTextFromHtml(value), [value]);
  const words = text ? text.split(/\s+/).length : 0;
  valueRef.current = value;

  useEffect(() => {
    if (mode === "visual" && visualRef.current) {
      const safe = sanitizeHtml(valueRef.current);
      if (visualRef.current.innerHTML !== safe) visualRef.current.innerHTML = safe;
    }
  }, [mode]);

  const rememberSelection = () => {
    const selection = window.getSelection();
    if (selection?.rangeCount && visualRef.current?.contains(selection.anchorNode)) {
      selectionRef.current = selection.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    visualRef.current?.focus();
    const selection = window.getSelection();
    if (selection && selectionRef.current) {
      selection.removeAllRanges();
      selection.addRange(selectionRef.current);
    }
  };

  const updateVisual = () => {
    if (visualRef.current) onChange(visualRef.current.innerHTML);
    rememberSelection();
  };

  const command = (name: string, argument?: string) => {
    restoreSelection();
    document.execCommand("styleWithCSS", false, "true");
    document.execCommand(name, false, argument);
    updateVisual();
  };

  const selectMode = (next: Mode) => {
    if (mode === "visual") updateVisual();
    if (next === "visual") onChange(sanitizeHtml(value));
    setMode(next);
  };

  const insertImage = (src: string, alt = "Article image") => {
    restoreSelection();
    document.execCommand(
      "insertHTML",
      false,
      `<img src="${src.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" alt="${alt.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}" />`,
    );
    updateVisual();
  };

  const addImageUrl = () => {
    const src = window.prompt("Paste an image URL (HTTPS)");
    if (!src) return;
    try {
      if (new URL(src).protocol !== "https:") throw new Error("Use an HTTPS image URL.");
      insertImage(src);
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Enter a valid HTTPS image URL.");
    }
  };

  const addLink = () => {
    const href = window.prompt("Paste a link (HTTPS, HTTP, or mailto)");
    if (!href) return;
    try {
      const url = new URL(href);
      if (!["https:", "http:", "mailto:"].includes(url.protocol))
        throw new Error("That link type is not supported.");
      command("createLink", href);
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Enter a valid link.");
    }
  };

  const uploadImage = async (file?: File) => {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      toast.error("Choose a JPEG, PNG, or WebP image.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Images must be 5 MB or smaller.");
      return;
    }
    setUploading(true);
    setProgress(0);
    try {
      const body = new FormData();
      body.append("file", file);
      body.append("folder", "blogs");
      const response = await adminUpload("/api/admin/uploads", body, setProgress);
      const result = (await response.json()) as { data?: { url?: string }; error?: string };
      if (!response.ok || !result.data?.url)
        throw new Error(result.error ?? "Image upload failed.");
      insertImage(result.data.url, file.name);
      toast.success("Image uploaded and inserted.");
    } catch (cause) {
      toast.error(cause instanceof Error ? cause.message : "Image upload failed.");
    } finally {
      setUploading(false);
      setProgress(0);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const action = (label: string, icon: React.ReactNode, run: () => void, active = false) => (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active}
      disabled={uploading}
      onMouseDown={(event) => event.preventDefault()}
      onClick={run}
      className={cn(iconButton, active && "border-border bg-background text-primary")}
    >
      {icon}
    </button>
  );

  const tabs: { id: Mode; label: string; icon: React.ReactNode }[] = [
    { id: "visual", label: "Visual Editor", icon: <Bold className="size-4" /> },
    { id: "html", label: "HTML Code", icon: <Code2 className="size-4" /> },
    { id: "preview", label: "Preview", icon: <Eye className="size-4" /> },
  ];

  return (
    <section
      className="overflow-hidden rounded-xl border border-border bg-background shadow-sm"
      aria-label="Article content editor"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface px-3 py-2">
        <div role="tablist" aria-label="Editor mode" className="flex flex-wrap gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={mode === tab.id}
              onClick={() => selectMode(tab.id)}
              className={cn(
                "inline-flex h-9 items-center gap-2 rounded-md px-3 text-sm font-semibold transition",
                mode === tab.id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
        {mode === "visual" && (
          <div className="flex flex-wrap items-center gap-1" aria-label="Text formatting">
            {action("Undo", <Undo2 className="size-4" />, () => command("undo"))}
            {action("Redo", <Redo2 className="size-4" />, () => command("redo"))}
            <span className="mx-1 h-6 w-px bg-border" />
            {action("Bold", <Bold className="size-4" />, () => command("bold"))}
            {action("Italic", <Italic className="size-4" />, () => command("italic"))}
            {action("Underline", <Underline className="size-4" />, () => command("underline"))}
            {action("Strikethrough", <Strikethrough className="size-4" />, () =>
              command("strikeThrough"),
            )}
            <label title="Text color" className={cn(iconButton, "relative cursor-pointer")}>
              <span className="text-sm font-black">A</span>
              <input
                aria-label="Text color"
                type="color"
                className="absolute inset-0 cursor-pointer opacity-0"
                onMouseDown={() => rememberSelection()}
                onChange={(event) => command("foreColor", event.target.value)}
              />
            </label>
            <label title="Text highlight" className={cn(iconButton, "relative cursor-pointer")}>
              <Highlighter className="size-4" />
              <input
                aria-label="Text highlight"
                type="color"
                defaultValue="#fff2a8"
                className="absolute inset-0 cursor-pointer opacity-0"
                onMouseDown={() => rememberSelection()}
                onChange={(event) => command("hiliteColor", event.target.value)}
              />
            </label>
            <select
              aria-label="Paragraph style"
              defaultValue="p"
              className="h-9 max-w-32 rounded-md border border-border bg-background px-2 text-xs"
              onMouseDown={() => rememberSelection()}
              onChange={(event) => command("formatBlock", `<${event.target.value}>`)}
            >
              <option value="p">Paragraph</option>
              <option value="h1">Heading 1</option>
              <option value="h2">Heading 2</option>
              <option value="h3">Heading 3</option>
            </select>
            <select
              aria-label="Text size"
              defaultValue="3"
              className="h-9 max-w-28 rounded-md border border-border bg-background px-2 text-xs"
              onMouseDown={() => rememberSelection()}
              onChange={(event) => command("fontSize", event.target.value)}
            >
              <option value="2">Small</option>
              <option value="3">Normal</option>
              <option value="5">Large</option>
              <option value="7">Extra Large</option>
            </select>
            {action("Align left", <AlignLeft className="size-4" />, () => command("justifyLeft"))}
            {action("Align center", <AlignCenter className="size-4" />, () =>
              command("justifyCenter"),
            )}
            {action("Align right", <AlignRight className="size-4" />, () =>
              command("justifyRight"),
            )}
            {action("Justify", <AlignJustify className="size-4" />, () => command("justifyFull"))}
            {action("Ordered list", <ListOrdered className="size-4" />, () =>
              command("insertOrderedList"),
            )}
            {action("Unordered list", <List className="size-4" />, () =>
              command("insertUnorderedList"),
            )}
            {action("Blockquote", <Quote className="size-4" />, () =>
              command("formatBlock", "<blockquote>"),
            )}
            {action("Divider", <Minus className="size-4" />, () => command("insertHorizontalRule"))}
            {action("Insert link", <Link2 className="size-4" />, addLink)}
            {action("Remove link", <Link2Off className="size-4" />, () => command("unlink"))}
            {action("Insert image URL", <ImagePlus className="size-4" />, addImageUrl)}
            {action("Clear formatting", <RemoveFormatting className="size-4" />, () =>
              command("removeFormat"),
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => void uploadImage(event.target.files?.[0])}
            />
            {action(
              uploading ? `Uploading ${progress}%` : "Upload image",
              uploading ? (
                <LoaderCircle className="size-4 animate-spin" />
              ) : (
                <ImagePlus className="size-4" />
              ),
              () => {
                rememberSelection();
                fileRef.current?.click();
              },
            )}
          </div>
        )}
      </div>

      {mode === "visual" && (
        <div
          ref={visualRef}
          contentEditable
          suppressContentEditableWarning
          role="textbox"
          aria-label="Article text"
          aria-multiline="true"
          data-placeholder="Write your article here…"
          className="rich-text-editor min-h-72 px-5 py-4 text-base leading-7 outline-none sm:min-h-96 sm:px-7"
          onInput={updateVisual}
          onKeyUp={rememberSelection}
          onMouseUp={rememberSelection}
          onBlur={updateVisual}
        />
      )}
      {mode === "html" && (
        <textarea
          aria-label="HTML source"
          spellCheck={false}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-h-72 w-full resize-y bg-charcoal px-5 py-4 font-mono text-sm leading-6 text-on-dark outline-none sm:min-h-96 sm:px-7"
        />
      )}
      {mode === "preview" && (
        <div
          className="rich-text-preview min-h-72 px-5 py-5 sm:min-h-96 sm:px-8"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(value) }}
        />
      )}

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-surface px-4 py-2 text-xs text-muted-foreground">
        <span>
          {words} words · {text.length} characters
        </span>
        <span>Rich text is sanitized before it is saved.</span>
      </footer>
      {error ? (
        <p role="alert" className="border-t border-border px-4 py-2 text-sm text-destructive">
          {error}
        </p>
      ) : null}
      <div className="sr-only" aria-live="polite">
        {uploading ? `Uploading image, ${progress}%` : ""}
      </div>
    </section>
  );
}
