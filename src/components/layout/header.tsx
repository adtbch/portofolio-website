"use client";

import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionLink } from "@/components/shared/section-link";

export function Header() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border">
      <Container className="flex h-14 sm:h-16 items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <SectionLink
            href="/"
            className="flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:rounded-sm"
          >
            <span className="font-heading font-bold text-base sm:text-lg tracking-tight text-foreground group-hover:text-accent transition-colors">
              {siteConfig.shortName}
            </span>
            <span className="text-muted-foreground font-mono text-xs hidden sm:inline-block">
              // dev
            </span>
          </SectionLink>

          {siteConfig.status.available && (
            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 text-xs font-mono text-muted-foreground bg-surface border border-border">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>{siteConfig.status.text}</span>
            </div>
          )}
        </div>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6">
          {siteConfig.nav.map((item) => (
            <SectionLink
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:rounded-sm"
            >
              {item.label}
            </SectionLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {siteConfig.status.available && (
            <div className="sm:hidden flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono text-muted-foreground bg-surface border border-border">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span>Available</span>
            </div>
          )}
          <SectionLink
            href="/#contact"
            className="inline-flex items-center justify-center min-h-[36px] sm:min-h-[40px] px-3 py-1 text-xs font-mono font-medium border border-border text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            Kontak
          </SectionLink>
        </div>
      </Container>

      {/* Quick-Jump Nav Bar Mobile */}
      <div className="md:hidden border-t border-border/60 bg-surface/40 overflow-x-auto py-1 px-4 scrollbar-none">
        <div className="flex items-center gap-1 min-w-max text-[11px] font-mono uppercase tracking-wider text-muted-foreground">
          {siteConfig.nav.map((item) => (
            <SectionLink
              key={item.href}
              href={item.href}
              className="px-2 py-0.5 hover:text-accent transition-colors"
            >
              {item.label}
            </SectionLink>
          ))}
        </div>
      </div>
    </header>
  );
}
