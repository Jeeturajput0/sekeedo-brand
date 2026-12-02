"use client";

import {
  Activity,
  Boxes,
  Building2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  FileText,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Package,
  Settings,
  UserRound,
  X,
  Image as ImageIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

import { adminNavigation, adminCopy } from "@/data/admin";
import { Logo } from "@/components/site/Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { adminFetch } from "@/lib/cms/client";
import { cn } from "@/lib/utils";

const icons = {
  overview: LayoutDashboard,
  products: Package,
  categories: Boxes,
  faqs: HelpCircle,
  industries: Building2,
  enquiries: ClipboardList,
  banners: ImageIcon,
  testimonials: MessageSquareQuote,
  blogs: FileText,
  settings: Settings,
} as const;

type AdminShellProps = { children: ReactNode; user: { name: string; email: string; role: string } };

export function AdminShell({ children, user }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [newCount, setNewCount] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    const refresh = () => {
      void adminFetch("/api/admin/auth/refresh", { method: "POST" });
    };
    const readNotifications = async () => {
      const response = await adminFetch("/api/admin/dashboard");
      if (!active || !response.ok) return;
      const payload = (await response.json()) as { data?: { counts?: { newEnquiries?: number } } };
      setNewCount(payload.data?.counts?.newEnquiries ?? 0);
    };
    void readNotifications();
    const refreshTimer = window.setInterval(refresh, 10 * 60_000);
    const notificationTimer = window.setInterval(() => void readNotifications(), 15_000);
    return () => {
      active = false;
      window.clearInterval(refreshTimer);
      window.clearInterval(notificationTimer);
    };
  }, []);

  const logout = async () => {
    setLoggingOut(true);
    try {
      await adminFetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // Still leave the dashboard if the session could not be revoked remotely.
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  };

  const nav = (
    <>
      <div className="flex h-20 items-center justify-between border-b border-sidebar-border px-5">
        <Link
          href="/admin"
          aria-label={adminCopy.title}
          className={cn("overflow-hidden", collapsed && "hidden")}
        >
          <Logo className="h-9" />
        </Link>
        <span
          className={cn(
            "grid size-10 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground",
            !collapsed && "hidden",
          )}
        >
          <Activity className="size-5" aria-hidden="true" />
        </span>
        <button
          type="button"
          onClick={() => setCollapsed((value) => !value)}
          className="hidden size-9 cursor-pointer place-items-center rounded-lg text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground lg:grid"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {collapsed ? <ChevronRight className="size-4" /> : <ChevronLeft className="size-4" />}
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="grid size-9 place-items-center rounded-lg lg:hidden"
          aria-label="Close menu"
        >
          <X className="size-5" />
        </button>
      </div>
      <nav aria-label="Admin navigation" className="flex-1 space-y-1 overflow-y-auto p-3">
        {adminNavigation.map((item) => {
          const Icon = icons[item.key as keyof typeof icons] ?? FolderKanban;
          const selected =
            item.href === "/admin"
              ? pathname === item.href
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              title={collapsed ? item.label : undefined}
              aria-current={selected ? "page" : undefined}
              className={cn(
                "relative flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition-colors",
                selected
                  ? "bg-sidebar-primary text-sidebar-primary-foreground"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent hover:text-sidebar-foreground",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon className="size-[18px] shrink-0" aria-hidden="true" />
              <span className={cn("truncate", collapsed && "hidden")}>{item.label}</span>
              {item.key === "enquiries" && newCount > 0 ? (
                <span
                  className={cn(
                    "ml-auto rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold text-primary-foreground",
                    collapsed && "absolute right-1 top-1 px-1.5",
                  )}
                >
                  {newCount > 99 ? "99+" : newCount}
                </span>
              ) : null}
            </Link>
          );
        })}
      </nav>
    </>
  );

  return (
    <div className="min-h-svh bg-surface text-foreground">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 hidden flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] lg:flex",
          collapsed ? "w-[76px]" : "w-[264px]",
        )}
      >
        {nav}
      </aside>
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 cursor-pointer bg-ink/55"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative flex w-[min(86vw,300px)] flex-col border-r border-sidebar-border bg-sidebar text-sidebar-foreground">
            {nav}
          </aside>
        </div>
      ) : null}
      <div
        className={cn(
          "min-h-svh transition-[margin]",
          collapsed ? "lg:ml-[76px]" : "lg:ml-[264px]",
        )}
      >
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-4 border-b border-border bg-background/95 px-4 backdrop-blur sm:px-7">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid size-10 shrink-0 place-items-center rounded-xl border border-border lg:hidden"
            >
              <Menu className="size-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
                SKEEDO / Admin
              </p>
              <h1 className="truncate text-sm font-extrabold sm:text-base">
                {pathname === "/admin/profile"
                  ? adminCopy.profileTitle
                  : (adminNavigation.find((item) => item.href === pathname)?.label ??
                    (pathname === "/admin" ? "Overview" : "Content management"))}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden text-right sm:block">
              <p className="max-w-44 truncate text-sm font-bold">{user.name}</p>
              <p className="max-w-44 truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  aria-label={adminCopy.accountMenu}
                  className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full bg-soft-orange text-primary-deep transition-opacity hover:opacity-80 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <UserRound className="size-5" aria-hidden="true" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel className="min-w-0">
                  <p className="truncate text-sm font-bold">{user.name}</p>
                  <p className="truncate text-xs font-normal text-muted-foreground">{user.email}</p>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild className="cursor-pointer gap-2">
                  <Link href="/admin/profile">
                    <UserRound aria-hidden="true" />
                    {adminCopy.profile}
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={(event) => {
                    event.preventDefault();
                    void logout();
                  }}
                  disabled={loggingOut}
                  className="cursor-pointer gap-2 text-destructive focus:text-destructive"
                >
                  <LogOut aria-hidden="true" />
                  {loggingOut ? adminCopy.signingOut : adminCopy.signOut}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main id="admin-main" className="mx-auto w-full max-w-[1600px] p-4 sm:p-7">
          {children}
        </main>
      </div>
    </div>
  );
}
