"use client";

import { useEffect, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

import { BackToTop } from "@/components/site/BackToTop";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Toaster } from "@/components/ui/sonner";

/** Client shell shared by every route; the root layout itself stays a server component. */
export function SiteShell({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Marks the document once client code is interactive (used by browser checks).
    document.documentElement.dataset["hydrated"] = "true";
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <div className="fixed bottom-22 right-6 z-40">
        <WhatsAppButton />
      </div>
      <BackToTop />
      <Toaster position="bottom-center" />
    </MotionConfig>
  );
}
