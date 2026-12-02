"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { Container } from "@/components/layout/container";
import { buildCoverUrl } from "@/lib/cloudinary/url";

interface ProjectDetailClientProps {
  project: {
    title: string;
    subtitle?: string | null;
    category?: string | null;
    cover_image_url: string | null;
    gallery?: string[] | null;
    tech_stack?: string[] | null;
    live_url?: string | null;
    repo_url?: string | null;
    description?: string | null;
    challenge?: string | null;
    solution?: string | null;
    slug: string;
  };
}

export default function ProjectDetailClient({
  project,
}: ProjectDetailClientProps) {
  const rawCover = project.cover_image_url
    ? buildCoverUrl(project.cover_image_url)
    : null;
  const rawGallery = (project.gallery ?? []).map(buildCoverUrl);

  const allImages = Array.from(
    new Set([...(rawCover ? [rawCover] : []), ...rawGallery])
  ).filter(Boolean);

  const displayImages =
    allImages.length > 0 ? allImages : [buildCoverUrl(null)];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const handlePrev = useCallback(() => {
    if (displayImages.length <= 1) return;
    setCurrentIndex(
      (prev) => (prev - 1 + displayImages.length) % displayImages.length
    );
  }, [displayImages.length]);

  const handleNext = useCallback(() => {
    if (displayImages.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % displayImages.length);
  }, [displayImages.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLightboxOpen, handlePrev, handleNext]);

  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isLightboxOpen]);

  return (
    <article className="py-8 sm:py-14 lg:py-20">
      <Container className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
        {/* Top Breadcrumb & Project Tag */}
        <div className="flex items-center justify-between border-b border-border pb-3 sm:pb-4 gap-2">
          <Link
            href="/#works"
            className="group inline-flex items-center gap-1.5 sm:gap-2 font-mono text-xs uppercase tracking-wider sm:tracking-widest text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <span className="transition-transform group-hover:-translate-x-1">&larr;</span>
            <span>Kembali</span>
          </Link>
          <span className="font-mono text-[11px] sm:text-xs text-muted-foreground truncate max-w-[200px] sm:max-w-none">
            {project.category ? project.category.toUpperCase() : "CASE STUDY"}
          </span>
        </div>

        {/* Header Section */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 border-b border-border pb-6 sm:pb-8">
          <div className="flex flex-col gap-2.5 sm:gap-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              {project.category && (
                <span className="inline-block px-2.5 py-0.5 font-mono text-[11px] sm:text-xs uppercase tracking-wider border border-accent/40 bg-accent/10 text-accent rounded-xs">
                  {project.category}
                </span>
              )}
              {project.subtitle && (
                <span className="font-mono text-xs sm:text-sm text-muted-foreground font-medium">
                  [{project.subtitle}]
                </span>
              )}
            </div>
            <h1 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-foreground leading-tight">
              {project.title}
            </h1>
          </div>

          {/* Action Links */}
          {(project.live_url || project.repo_url) && (
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto shrink-0 pt-2 md:pt-0">
              {project.repo_url && (
                <a
                  href={project.repo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider border border-border bg-surface text-foreground hover:border-accent hover:text-accent transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                  </svg>
                  <span>Repo</span>
                </a>
              )}
              {project.live_url && (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 font-mono text-xs uppercase tracking-wider border border-accent bg-accent text-background font-semibold hover:bg-accent/90 transition-colors rounded-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                >
                  <span>Live</span>
                  <span>&nearr;</span>
                </a>
              )}
            </div>
          )}
        </header>

        {/* Hero Viewport (Cover Carousel & Lightbox Trigger) */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between font-mono text-[11px] sm:text-xs text-muted-foreground px-0.5">
            <span className="flex items-center gap-1.5 sm:gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              ARTEFAK {String(currentIndex + 1).padStart(2, "0")} / {String(displayImages.length).padStart(2, "0")}
            </span>
            <span className="text-[10px] sm:text-xs text-muted-foreground/80">
              KETUK GAMBAR UNTUK FULLSCREEN
            </span>
          </div>

          <div
            className="relative aspect-video w-full overflow-hidden border border-border bg-surface cursor-pointer select-none group rounded-xs"
            onClick={() => setIsLightboxOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                setIsLightboxOpen(true);
              }
            }}
            aria-label={`Buka gambar ${currentIndex + 1} di layar penuh`}
          >
            <Image
              src={displayImages[currentIndex]}
              alt={`${project.title} — gambar ${currentIndex + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
              className="object-cover"
            />

            {displayImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePrev();
                  }}
                  aria-label="Gambar sebelumnya"
                  className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-10 min-w-[38px] min-h-[38px] sm:min-w-[42px] sm:min-h-[42px] flex items-center justify-center border border-border bg-background/85 hover:bg-background text-foreground backdrop-blur-sm transition-all rounded-xs cursor-pointer opacity-90 sm:opacity-80 sm:group-hover:opacity-100"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleNext();
                  }}
                  aria-label="Gambar selanjutnya"
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-10 min-w-[38px] min-h-[38px] sm:min-w-[42px] sm:min-h-[42px] flex items-center justify-center border border-border bg-background/85 hover:bg-background text-foreground backdrop-blur-sm transition-all rounded-xs cursor-pointer opacity-90 sm:opacity-80 sm:group-hover:opacity-100"
                >
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Responsive Grid: Specs Sidebar sits right after cover on Mobile, and sticky right-column on Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-1">
          {/* System Specs Sidebar */}
          {/* MOBILE: order-1 (muncul tepat setelah cover untuk quick scan) */}
          {/* DESKTOP: lg:order-2 lg:col-span-4 (kolom kanan sticky) */}
          <aside className="order-1 lg:order-2 lg:col-span-4 flex flex-col gap-4 lg:sticky lg:top-24">
            <div className="border border-border bg-surface/50 rounded-xs p-4 sm:p-5 flex flex-col gap-4">
              <div className="border-b border-border pb-2.5 flex items-center justify-between">
                <h3 className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold">
                  Spesifikasi Proyek
                </h3>
                <span className="font-mono text-[10px] text-accent">SPECS</span>
              </div>

              {/* Peran / Lingkup */}
              {project.subtitle && (
                <div className="flex flex-col gap-1">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Peran & Fokus
                  </span>
                  <span className="text-xs sm:text-sm text-foreground font-medium">
                    {project.subtitle}
                  </span>
                </div>
              )}

              {/* Tech Stack Chips */}
              {project.tech_stack && project.tech_stack.length > 0 && (
                <div className="flex flex-col gap-2 pt-2 border-t border-border">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Teknologi & Infrastruktur
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech_stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center px-2 py-0.5 font-mono text-[11px] sm:text-xs border border-border bg-background text-foreground/90 rounded-xs"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Links on Mobile/Sidebar */}
              {(project.live_url || project.repo_url) && (
                <div className="flex flex-col gap-2 pt-2 border-t border-border">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    Akses Cepat
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {project.repo_url && (
                      <a
                        href={project.repo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3 py-2 text-xs font-mono border border-border hover:border-accent text-foreground transition-colors rounded-xs"
                      >
                        <span>Source Code</span>
                        <span>&rarr;</span>
                      </a>
                    )}
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-between px-3 py-2 text-xs font-mono border border-accent bg-accent/10 text-accent hover:bg-accent hover:text-background transition-colors rounded-xs"
                      >
                        <span>Akses Live Platform</span>
                        <span>&nearr;</span>
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main Case Study Column */}
          {/* MOBILE: order-2 (dibaca setelah melihat specs) */}
          {/* DESKTOP: lg:order-1 lg:col-span-8 */}
          <div className="order-2 lg:order-1 lg:col-span-8 flex flex-col gap-8 sm:gap-10">
            {/* Overview & Key Narrative */}
            {project.description && (
              <section className="flex flex-col gap-3">
                <div className="flex items-center gap-2 border-b border-border pb-2">
                  <span className="font-mono text-xs text-accent">01 //</span>
                  <h2 className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold">
                    Ringkasan Sistem & Peran
                  </h2>
                </div>
                <div className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line space-y-4">
                  {project.description}
                </div>
              </section>
            )}

            {/* Engineering Challenge */}
            {project.challenge && (
              <section className="flex flex-col gap-3 p-4 sm:p-5 border border-border bg-surface/40 rounded-xs">
                <div className="flex items-center gap-2 border-b border-border/60 pb-2">
                  <span className="font-mono text-xs text-accent">02 //</span>
                  <h2 className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold">
                    Tantangan Teknis
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                  {project.challenge}
                </p>
              </section>
            )}

            {/* Engineering Solution */}
            {project.solution && (
              <section className="flex flex-col gap-3 p-4 sm:p-5 border border-border bg-surface/40 rounded-xs">
                <div className="flex items-center gap-2 border-b border-border/60 pb-2">
                  <span className="font-mono text-xs text-accent">03 //</span>
                  <h2 className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold">
                    Solusi Arsitektur
                  </h2>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                  {project.solution}
                </p>
              </section>
            )}

            {/* Gallery Filmstrip (Compact 2-columns on Mobile, so it doesn't cause infinite scroll fatigue) */}
            {displayImages.length > 1 && (
              <section className="flex flex-col gap-3 sm:gap-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-accent">04 //</span>
                    <h2 className="font-mono text-xs uppercase tracking-widest text-foreground font-semibold">
                      Galeri Dokumen & Artefak
                    </h2>
                  </div>
                  <span className="font-mono text-[11px] sm:text-xs text-muted-foreground">
                    {displayImages.length} DOKUMEN
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 sm:gap-3" role="list">
                  {displayImages.map((src, i) => (
                    <div
                      key={`${src}-${i}`}
                      className={`group relative aspect-video w-full overflow-hidden border bg-surface cursor-pointer rounded-xs transition-all ${
                        i === currentIndex
                          ? "border-accent ring-1 ring-accent"
                          : "border-border hover:border-accent/60"
                      }`}
                      role="listitem"
                      tabIndex={0}
                      onClick={() => {
                        setCurrentIndex(i);
                        setIsLightboxOpen(true);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setCurrentIndex(i);
                          setIsLightboxOpen(true);
                        }
                      }}
                    >
                      <Image
                        src={src}
                        alt={`${project.title} — artefak ${i + 1}`}
                        fill
                        sizes="(max-width: 640px) 50vw, 33vw"
                        className="object-cover"
                        loading="lazy"
                      />
                      <div className="absolute bottom-1.5 left-1.5 px-1 py-0.5 font-mono text-[9px] sm:text-[10px] uppercase border border-border/80 bg-background/90 text-foreground backdrop-blur-sm rounded-xs">
                        ARTEFAK {String(i + 1).padStart(2, "0")}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </Container>

      {/* Lightbox Modal Fullscreen */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-3 sm:p-4 select-none"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — gambar ${currentIndex + 1} dari ${displayImages.length}`}
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Header Lightbox */}
          <div
            className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between z-20 pointer-events-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="font-mono text-[11px] sm:text-xs text-white/80 bg-black/60 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-xs border border-white/10 backdrop-blur-sm pointer-events-auto">
              ARTEFAK {currentIndex + 1} / {displayImages.length}
            </div>
            <button
              type="button"
              onClick={() => setIsLightboxOpen(false)}
              className="p-2 text-white/70 hover:text-white bg-black/60 hover:bg-black/80 rounded-xs border border-white/10 backdrop-blur-sm transition-colors cursor-pointer pointer-events-auto min-w-[36px] min-h-[36px] flex items-center justify-center"
              aria-label="Tutup lightbox"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Container Gambar Aktif */}
          <div
            className="relative w-full max-w-5xl aspect-video max-h-[80vh] sm:max-h-[85vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={displayImages[currentIndex]}
              src={displayImages[currentIndex]}
              alt={`${project.title} — gambar ${currentIndex + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          {/* Tombol Navigasi Lightbox (Touch friendly) */}
          {displayImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 min-w-[42px] min-h-[42px] flex items-center justify-center text-white/80 hover:text-white bg-black/60 hover:bg-black/90 rounded-xs border border-white/10 backdrop-blur-sm transition-colors cursor-pointer"
                aria-label="Gambar sebelumnya"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 min-w-[42px] min-h-[42px] flex items-center justify-center text-white/80 hover:text-white bg-black/60 hover:bg-black/90 rounded-xs border border-white/10 backdrop-blur-sm transition-colors cursor-pointer"
                aria-label="Gambar selanjutnya"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>
      )}
    </article>
  );
}
