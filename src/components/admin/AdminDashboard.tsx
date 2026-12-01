"use client";

import {
  Activity,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Boxes,
  ClipboardList,
  FileText,
  Image as ImageIcon,
  LoaderCircle,
  MessageSquareQuote,
  Package,
  RefreshCw,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import Image from "next/image";

import { adminCopy, adminDashboardCards, cmsResources } from "@/data/admin";
import { Button } from "@/components/ui/button";
import { adminFetch } from "@/lib/cms/client";
import { cn } from "@/lib/utils";

type DashboardData = {
  counts: Record<string, number>;
  recentEnquiries: Array<{
    _id: string;
    name: string;
    company: string;
    email: string;
    type: string;
    status: string;
    createdAt: string;
  }>;
  recentProducts: Array<{ _id: string; name: string; sku: string; status: string; image: string }>;
  recentBlogs: Array<{
    _id: string;
    title: string;
    category: string;
    status: string;
    image: string;
  }>;
  enquiryStatuses: Array<{ status: string; count: number }>;
  monthlyEnquiries: Array<{ month: string; count: number }>;
};

const icons = {
  products: Package,
  categories: Boxes,
  blogs: FileText,
  enquiries: ClipboardList,
  new: ArrowUpRight,
  pending: Activity,
  testimonials: MessageSquareQuote,
  banners: ImageIcon,
} as const;
const chartColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

function formatMonth(value: string) {
  const [year, month] = value.split("-").map(Number);
  if (!year || !month) return value;
  return new Intl.DateTimeFormat("en", { month: "short" }).format(
    new Date(Date.UTC(year, month - 1, 1)),
  );
}

export function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await adminFetch("/api/admin/dashboard");
      const payload = (await response.json()) as { data?: DashboardData; error?: string };
      if (!response.ok || !payload.data)
        throw new Error(payload.error ?? "Dashboard data could not be loaded.");
      setData(payload.data);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Dashboard data could not be loaded.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm text-muted-foreground">{adminCopy.dashboardDescription}</p>
          <p className="mt-1 text-xs text-muted-foreground">{adminCopy.sampleContent}</p>
        </div>
        <Button type="button" variant="outline" onClick={() => void load()} disabled={loading}>
          <RefreshCw className={cn(loading && "animate-spin")} />
          Refresh
        </Button>
      </div>

      {error ? (
        <div
          role="alert"
          className="flex flex-col gap-3 rounded-2xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive sm:flex-row sm:items-center sm:justify-between"
        >
          <p>{error}</p>
          <Button type="button" variant="outline" onClick={() => void load()}>
            <RefreshCw />
            Try again
          </Button>
        </div>
      ) : null}

      <section aria-label="Content statistics" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {adminDashboardCards.map((card, index) => {
          const Icon = icons[card.icon];
          return (
            <Link
              key={card.key}
              href={card.href}
              className="group rounded-2xl border border-border bg-background p-5 shadow-card transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={cn(
                    "grid size-11 place-items-center rounded-xl",
                    index % 2 ? "bg-sky text-sky-foreground" : "bg-soft-orange text-primary-deep",
                  )}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <ArrowRight
                  className="mt-1 size-4 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-5 font-display text-3xl font-extrabold tabular-nums">
                {loading ? (
                  <span className="inline-block h-9 w-14 animate-pulse rounded bg-muted" />
                ) : (
                  (data?.counts[card.key] ?? 0).toLocaleString()
                )}
              </p>
              <p className="mt-1 text-sm font-semibold text-muted-foreground">{card.label}</p>
            </Link>
          );
        })}
      </section>

      <section className="grid gap-5 xl:grid-cols-[1.35fr_0.85fr]">
        <article className="rounded-2xl border border-border bg-background p-5 shadow-card sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-lg font-extrabold">Enquiry activity</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Monthly submissions over the past six months.
              </p>
            </div>
            <span className="grid size-10 place-items-center rounded-xl bg-soft-orange text-primary-deep">
              <ArrowUpRight className="size-5" />
            </span>
          </div>
          <div className="mt-5 h-[260px]">
            {loading ? (
              <div className="grid h-full place-items-center text-muted-foreground">
                <LoaderCircle className="size-5 animate-spin" />
              </div>
            ) : data?.monthlyEnquiries.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={data.monthlyEnquiries}
                  margin={{ top: 12, right: 10, bottom: 0, left: -18 }}
                >
                  <defs>
                    <linearGradient id="enquiryFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.24} />
                      <stop offset="95%" stopColor="var(--chart-1)" stopOpacity={0.01} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} stroke="var(--border)" strokeDasharray="4 4" />
                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  />
                  <YAxis
                    allowDecimals={false}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  />
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      borderColor: "var(--border)",
                      background: "var(--background)",
                    }}
                    labelFormatter={(value) => formatMonth(String(value))}
                  />
                  <Area
                    type="monotone"
                    dataKey="count"
                    stroke="var(--chart-1)"
                    strokeWidth={3}
                    fill="url(#enquiryFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <p className="grid h-full place-items-center text-sm text-muted-foreground">
                Enquiries will appear here after the public form receives submissions.
              </p>
            )}
          </div>
        </article>

        <article className="rounded-2xl border border-border bg-background p-5 shadow-card sm:p-6">
          <div>
            <h2 className="text-lg font-extrabold">Enquiry status</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Current pipeline across all submissions.
            </p>
          </div>
          <div className="mt-4 h-[220px]">
            {loading ? (
              <div className="grid h-full place-items-center text-muted-foreground">
                <LoaderCircle className="size-5 animate-spin" />
              </div>
            ) : data?.enquiryStatuses.length ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.enquiryStatuses}
                    dataKey="count"
                    nameKey="status"
                    innerRadius={56}
                    outerRadius={84}
                    paddingAngle={3}
                    stroke="var(--background)"
                  >
                    {data.enquiryStatuses.map((item, index) => (
                      <Cell key={item.status} fill={chartColors[index % chartColors.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      borderRadius: 12,
                      borderColor: "var(--border)",
                      background: "var(--background)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <p className="grid h-full place-items-center text-sm text-muted-foreground">
                No enquiry status data yet.
              </p>
            )}
          </div>
          {data?.enquiryStatuses.length ? (
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {data.enquiryStatuses.map((item, index) => (
                <span
                  key={item.status}
                  className="inline-flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <i
                    className="size-2 rounded-full"
                    style={{ backgroundColor: chartColors[index % chartColors.length] }}
                  />
                  {item.status} <b className="text-foreground">{item.count}</b>
                </span>
              ))}
            </div>
          ) : null}
        </article>
      </section>

      <section className="grid gap-5 xl:grid-cols-3">
        <article className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
          <header className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-extrabold">Recent enquiries</h2>
            <Link
              href="/admin/enquiries"
              className="text-xs font-bold text-primary-deep hover:underline"
            >
              View all
            </Link>
          </header>
          {data?.recentEnquiries.length ? (
            <ul className="divide-y divide-border">
              {data.recentEnquiries.map((item) => (
                <li key={item._id} className="flex items-center justify-between gap-4 px-5 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold">
                      {item.name}{" "}
                      <span className="font-normal text-muted-foreground">/ {item.company}</span>
                    </p>
                    <p className="mt-0.5 truncate text-xs text-muted-foreground">{item.email}</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-soft-orange px-2.5 py-1 text-[10px] font-bold text-primary-deep">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-9 text-center text-sm text-muted-foreground">
              No customer enquiries yet.
            </p>
          )}
        </article>
        <article className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
          <header className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-extrabold">Recent products</h2>
            <Link
              href="/admin/products"
              className="text-xs font-bold text-primary-deep hover:underline"
            >
              View all
            </Link>
          </header>
          {data?.recentProducts.length ? (
            <ul className="divide-y divide-border">
              {data.recentProducts.map((item) => (
                <li key={item._id} className="flex items-center justify-between gap-4 px-5 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt=""
                          width={40}
                          height={40}
                          unoptimized
                          className="size-full object-cover"
                        />
                      ) : (
                        <span className="grid size-full place-items-center text-[9px] font-semibold uppercase text-muted-foreground">
                          No image
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">{item.name}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.sku}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-9 text-center text-sm text-muted-foreground">
              No products are stored yet.
            </p>
          )}
        </article>
        <article className="overflow-hidden rounded-2xl border border-border bg-background shadow-card">
          <header className="flex items-center justify-between border-b border-border px-5 py-4">
            <h2 className="font-extrabold">Recent blog posts</h2>
            <Link
              href="/admin/blogs"
              className="text-xs font-bold text-primary-deep hover:underline"
            >
              View all
            </Link>
          </header>
          {data?.recentBlogs.length ? (
            <ul className="divide-y divide-border">
              {data.recentBlogs.map((item) => (
                <li key={item._id} className="flex items-center justify-between gap-4 px-5 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="relative size-10 shrink-0 overflow-hidden rounded-lg border border-border bg-surface">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt=""
                          width={40}
                          height={40}
                          unoptimized
                          className="size-full object-cover"
                        />
                      ) : (
                        <span className="grid size-full place-items-center text-[9px] font-semibold uppercase text-muted-foreground">
                          No image
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="line-clamp-2 text-sm font-bold">{item.title}</p>
                      <p className="mt-0.5 text-xs text-muted-foreground">{item.category}</p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-[10px] font-bold text-muted-foreground">
                    {item.status}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-5 py-9 text-center text-sm text-muted-foreground">
              No blog posts are stored yet.
            </p>
          )}
        </article>
      </section>

      <section className="rounded-2xl border border-border bg-background p-5 shadow-card sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-extrabold">Quick actions</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Jump to a section to review or update its content.
            </p>
          </div>
          <ArrowDownRight className="size-5 text-primary" aria-hidden="true" />
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {cmsResources.slice(0, 6).map((resource) => (
            <Button key={resource.key} asChild type="button" variant="outline" size="sm">
              <Link href={`/admin/${resource.key}`}>
                {resource.label}
                <ArrowRight />
              </Link>
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}
