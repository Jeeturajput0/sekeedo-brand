"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

// Plain links only — no Products/Industries dropdown menus.
const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Technology & Safety", to: "/technology" },
  { label: "Industries", to: "/industries" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

export function Header() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  const solid = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300",
        solid ? "border-on-dark/15 bg-ink/85 shadow-card" : "border-transparent bg-ink/60",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label="SKEEDO home" className="shrink-0">
          <Logo tone="light" />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => {
              const active = isActive(pathname, item.to);
              const linkClass = cn(
                "relative inline-flex h-10 items-center whitespace-nowrap px-2.5 text-sm font-medium transition-colors",
                "text-on-dark/90 hover:text-on-dark",
                active && "text-on-dark",
              );
              const indicator = (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-2.5 -bottom-0.5 h-0.5 origin-left rounded-full bg-primary transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                />
              );
              return (
                <li key={item.to}>
                  <Link
                    href={item.to}
                    className={linkClass}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                    {indicator}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/distributor"
            className="hidden h-10 items-center whitespace-nowrap rounded-full border border-on-dark/35 px-4 text-sm font-semibold text-on-dark transition-colors hover:bg-on-dark hover:text-charcoal xl:inline-flex"
          >
            Become a Distributor
          </Link>
          <Button asChild variant="brand" size="pill" className="hidden h-10 px-5 sm:inline-flex">
            <Link href="/contact?type=bulk">
              Request a Quote
              <ArrowRight />
            </Link>
          </Button>

          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-on-dark/35 text-on-dark transition-colors xl:hidden"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="flex w-[88vw] max-w-sm flex-col gap-0 overflow-y-auto p-0"
            >
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="border-b border-border px-6 py-2.5">
                <Logo />
              </div>
              <nav aria-label="Mobile" className="flex-1 px-3 py-4">
                <ul className="space-y-1">
                  {nav.map((item) => {
                    const active = isActive(pathname, item.to);
                    return (
                      <li key={item.to}>
                        <SheetClose asChild>
                          <Link
                            href={item.to}
                            className={cn(
                              "block rounded-lg px-3 py-3 font-display text-lg font-bold transition-colors",
                              active ? "text-primary-deep" : "text-foreground hover:bg-accent",
                            )}
                          >
                            {item.label}
                          </Link>
                        </SheetClose>
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="grid gap-3 border-t border-border p-6">
                <Button asChild variant="brand" size="pill">
                  <Link href="/contact?type=bulk" onClick={() => setDrawerOpen(false)}>
                    Request a Quote
                  </Link>
                </Button>
                <Button asChild variant="soft" size="pill">
                  <Link href="/distributor" onClick={() => setDrawerOpen(false)}>
                    Become a Distributor
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
