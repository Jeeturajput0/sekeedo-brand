import { Link, useLocation } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Menu } from "lucide-react";
import { useEffect, useState } from "react";

import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { industries } from "@/data/industries";
import { categories } from "@/data/products";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products", menu: "products" },
  { label: "Technology & Safety", to: "/technology" },
  { label: "Industries", to: "/industries", menu: "industries" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

type MenuId = "products" | "industries";

function isActive(pathname: string, to: string) {
  return to === "/" ? pathname === "/" : pathname === to || pathname.startsWith(`${to}/`);
}

function MenuLinks({ menu, onNavigate, dense }: { menu: MenuId; onNavigate?: () => void; dense?: boolean }) {
  const itemClass = cn(
    "block rounded-lg text-sm transition-colors hover:bg-accent hover:text-accent-foreground",
    dense ? "px-3 py-2 text-muted-foreground" : "px-3 py-2.5 font-medium text-foreground",
  );
  if (menu === "products") {
    return (
      <>
        {categories.map((c) => (
          <Link key={c.slug} to="/products" search={{ category: c.slug }} className={itemClass} onClick={onNavigate}>
            {c.title}
          </Link>
        ))}
        <Link to="/products" className={cn(itemClass, "text-primary-deep")} onClick={onNavigate}>
          View all products
        </Link>
      </>
    );
  }
  return (
    <>
      {industries.map((i) => (
        <Link key={i.slug} to="/industries" hash={i.slug} className={itemClass} onClick={onNavigate}>
          {i.title}
        </Link>
      ))}
    </>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuId | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState<MenuId | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!openMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenMenu(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [openMenu]);

  const solid = scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300",
        solid
          ? "border-b border-border bg-background/95 shadow-card backdrop-blur-md"
          : "border-b border-transparent bg-linear-to-b from-ink/70 to-transparent",
      )}
    >
      <div className="container-page flex h-18 items-center justify-between gap-4">
        <Link to="/" aria-label="SKEEDO home" className="shrink-0">
          <Logo tone={solid ? "dark" : "light"} />
        </Link>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((item) => {
              const active = isActive(pathname, item.to);
              const menu = "menu" in item ? item.menu : null;
              const linkClass = cn(
                "relative inline-flex h-10 items-center whitespace-nowrap px-2.5 text-sm font-medium transition-colors",
                solid ? "text-foreground hover:text-primary-deep" : "text-on-dark/90 hover:text-on-dark",
                active && (solid ? "text-primary-deep" : "text-on-dark"),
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
              if (!menu) {
                return (
                  <li key={item.to}>
                    <Link to={item.to} className={linkClass} aria-current={active ? "page" : undefined}>
                      {item.label}
                      {indicator}
                    </Link>
                  </li>
                );
              }
              const open = openMenu === menu;
              return (
                <li
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(menu)}
                  onMouseLeave={() => setOpenMenu(null)}
                >
                  <div className="flex items-center">
                    <Link to={item.to} className={cn(linkClass, "pr-1")} aria-current={active ? "page" : undefined}>
                      {item.label}
                      {indicator}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={open}
                      onClick={() => setOpenMenu(open ? null : menu)}
                      className={cn(
                        "grid size-6 cursor-pointer place-items-center rounded-full transition-colors",
                        solid ? "text-foreground hover:bg-accent" : "text-on-dark hover:bg-on-dark/15",
                      )}
                    >
                      <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} />
                    </button>
                  </div>
                  <div
                    className={cn(
                      "absolute left-0 top-full w-72 pt-3 transition-all duration-200",
                      open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
                    )}
                  >
                    <div className="rounded-2xl border border-border bg-popover p-2 shadow-lift">
                      <MenuLinks menu={menu} onNavigate={() => setOpenMenu(null)} />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/distributor"
            className={cn(
              "hidden h-10 items-center whitespace-nowrap rounded-full border px-4 text-sm font-semibold transition-colors xl:inline-flex",
              solid
                ? "border-border text-foreground hover:border-foreground"
                : "border-on-dark/35 text-on-dark hover:bg-on-dark hover:text-charcoal",
            )}
          >
            Become a Distributor
          </Link>
          <Button asChild variant="brand" size="pill" className="hidden h-10 px-5 sm:inline-flex">
            <Link to="/contact" search={{ type: "bulk" }}>
              Request a Quote
              <ArrowRight />
            </Link>
          </Button>

          <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className={cn(
                  "grid size-10 cursor-pointer place-items-center rounded-full border transition-colors xl:hidden",
                  solid ? "border-border text-foreground" : "border-on-dark/35 text-on-dark",
                )}
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>
            <SheetContent side="right" className="flex w-[88vw] max-w-sm flex-col gap-0 overflow-y-auto p-0">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <div className="border-b border-border px-6 py-5">
                <Logo />
              </div>
              <nav aria-label="Mobile" className="flex-1 px-3 py-4">
                <ul className="space-y-1">
                  {nav.map((item) => {
                    const active = isActive(pathname, item.to);
                    const menu = "menu" in item ? item.menu : null;
                    const subOpen = menu !== null && mobileSub === menu;
                    return (
                      <li key={item.to}>
                        <div className="flex items-center">
                          <SheetClose asChild>
                            <Link
                              to={item.to}
                              className={cn(
                                "flex-1 rounded-lg px-3 py-3 font-display text-lg font-bold transition-colors",
                                active ? "text-primary-deep" : "text-foreground hover:bg-accent",
                              )}
                            >
                              {item.label}
                            </Link>
                          </SheetClose>
                          {menu ? (
                            <button
                              type="button"
                              aria-label={`${item.label} submenu`}
                              aria-expanded={subOpen}
                              onClick={() => setMobileSub(subOpen ? null : menu)}
                              className="grid size-10 cursor-pointer place-items-center rounded-full text-foreground hover:bg-accent"
                            >
                              <ChevronDown className={cn("size-5 transition-transform", subOpen && "rotate-180")} />
                            </button>
                          ) : null}
                        </div>
                        {menu && subOpen ? (
                          <div className="mb-2 ml-3 border-l border-border pl-2">
                            <MenuLinks menu={menu} dense onNavigate={() => setDrawerOpen(false)} />
                          </div>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </nav>
              <div className="grid gap-3 border-t border-border p-6">
                <Button asChild variant="brand" size="pill">
                  <Link to="/contact" search={{ type: "bulk" }} onClick={() => setDrawerOpen(false)}>
                    Request a Quote
                  </Link>
                </Button>
                <Button asChild variant="soft" size="pill">
                  <Link to="/distributor" onClick={() => setDrawerOpen(false)}>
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
