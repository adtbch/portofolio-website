"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { siteConfig, socials } from "@/config/site";
import { Container } from "@/components/layout/container";
import { SectionLink } from "@/components/shared/section-link";

const drawerNavItems = [
  { index: "01", label: "TENTANG SAYA", href: "/#about" },
  { index: "02", label: "PENDIDIKAN", href: "/#education" },
  { index: "03", label: "PENGALAMAN", href: "/#experience" },
  { index: "04", label: "KARYA UNGGULAN", href: "/#works" },
  { index: "05", label: "PRESTASI & SERTIFIKAT", href: "/#certificates" },
  { index: "06", label: "KEAHLIAN TEKNIS", href: "/#skills" },
  { index: "07", label: "HUBUNGI SAYA", href: "/#contact" },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // Lock body scroll saat drawer mobile terbuka
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Tutup drawer saat rute berpindah
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Tutup drawer saat menekan Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-background/80 border-b border-border">
      <Container className="flex h-14 sm:h-16 items-center justify-between">
        <div className="flex items-center gap-4 sm:gap-6">
          <SectionLink
            href="/"
            onClick={() => setIsOpen(false)}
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

        {/* Desktop Nav */}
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

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <SectionLink
            href="/#contact"
            className="inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 text-xs font-mono font-medium border border-border text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            Kontak
          </SectionLink>
        </div>

        {/* Mobile Header Controls */}
        <div className="flex items-center gap-2 md:hidden">
          {siteConfig.status.available && (
            <div className="flex items-center gap-1.5 px-2 py-1 text-[10px] font-mono text-muted-foreground bg-surface border border-border">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-1.5 w-1.5 bg-emerald-500"></span>
              </span>
              <span>Online</span>
            </div>
          )}

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-mono border border-border bg-surface text-foreground hover:border-accent hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <span className="text-accent">{isOpen ? "[✕]" : "[≡]"}</span>
            <span>{isOpen ? "TUTUP" : "MENU"}</span>
          </button>
        </div>
      </Container>

      {/* Mobile Industrial Drawer Overlay */}
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu navigasi mobile"
          className="fixed inset-x-0 top-14 bottom-0 z-50 bg-background/95 backdrop-blur-xl md:hidden flex flex-col justify-between border-t border-border overflow-y-auto animate-in fade-in duration-200"
        >
          <div className="flex flex-col divide-y divide-border/60 px-5 py-4">
            <div className="pb-3 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
              <span>// DIRECTORY INDEX</span>
              <span className="text-[10px] tracking-widest text-accent uppercase">
                PORTFOLIO V1
              </span>
            </div>

            {drawerNavItems.map((item) => (
              <SectionLink
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-between py-3.5 text-sm font-mono tracking-wider text-muted-foreground hover:text-accent transition-colors group"
              >
                <span className="flex items-center gap-3">
                  <span className="text-xs text-accent font-mono">{item.index}</span>
                  <span className="font-medium text-foreground group-hover:text-accent transition-colors">
                    {item.label}
                  </span>
                </span>
                <span className="text-xs text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all">
                  →
                </span>
              </SectionLink>
            ))}
          </div>

          {/* Drawer Footer Status & Quick Socials */}
          <div className="border-t border-border bg-surface/80 p-5 mt-auto flex items-center justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-xs font-mono font-medium text-foreground">
                {siteConfig.shortName} // dev
              </span>
              <span className="text-[10px] font-mono text-muted-foreground">
                Batang, Jawa Tengah
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs font-mono">
              {socials
                .filter((s) => s.published)
                .slice(0, 3)
                .map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-accent transition-colors border-b border-transparent hover:border-accent"
                  >
                    {social.platform.toUpperCase()}
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
