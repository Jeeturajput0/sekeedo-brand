"use client";

import { Search, X } from "lucide-react";

import { cn } from "@/lib/utils";

export function FilterBar({
  options,
  value,
  onChange,
  query,
  onQuery,
  placeholder,
  label,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  query: string;
  onQuery: (query: string) => void;
  placeholder: string;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div
        role="group"
        aria-label={label}
        className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {options.map((o) => {
          const active = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(o.value)}
              className={cn(
                "h-10 shrink-0 cursor-pointer rounded-full border px-4 text-sm font-semibold transition-colors",
                active
                  ? "border-charcoal bg-charcoal text-on-dark"
                  : "border-border bg-card text-foreground hover:border-foreground",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
      <div className="relative w-full shrink-0 lg:w-72">
        <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          type="search"
          value={query}
          onChange={(e) => onQuery(e.target.value)}
          placeholder={placeholder}
          aria-label={placeholder}
          className="h-11 w-full rounded-full border border-input bg-card pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onQuery("")}
            className="absolute right-2 top-1/2 grid size-7 -translate-y-1/2 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
