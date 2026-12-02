"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect, useCallback } from "react";
import { Container } from "@/components/layout/container";
import { TechBadge } from "@/components/shared/tech-badge";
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
    <article className="py-12 sm:py-16 lg:py-20">
      <Container className="flex flex-col gap-10">
        <Link
          href="/#works"
          className="font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-accent focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
        >
          &larr; Kembali
        </Link>

        <header className="flex flex-col gap-3">
          {project.category && (
            <span className="font-mono text-xs uppercase tracking-widest text-accent">
              {project.category}
            </span>
          )}
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
            {project.title}
          </h1>
          {project.subtitle && (
            <p className="text-base sm:text-lg text-muted-foreground w-full">
              {project.subtitle}
            </p>
          )}
        </header>

        {/* Cover Utama dengan Arrow Slider & Klik Buka Lightbox */}
        <div
          className="relative aspect-video w-full overflow-hidden border border-border bg-surface cursor-pointer select-none group"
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
              {/* Tombol panah kiri di cover utama */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Gambar sebelumnya"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2.5 border border-border bg-background/80 hover:bg-background text-foreground backdrop-blur-sm transition-all rounded cursor-pointer opacity-80 group-hover:opacity-100"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              {/* Tombol panah kanan di cover utama */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Gambar selanjutnya"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2.5 border border-border bg-background/80 hover:bg-background text-foreground backdrop-blur-sm transition-all rounded cursor-pointer opacity-80 group-hover:opacity-100"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Indikator nomor gambar pada cover */}
              <div className="absolute bottom-3 right-3 z-10 px-2 py-1 font-mono text-xs border border-border bg-background/80 text-foreground backdrop-blur-sm rounded">
                {currentIndex + 1} / {displayImages.length}
              </div>
            </>
          )}
        </div>

        {project.tech_stack && project.tech_stack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tech_stack.map((tech) => (
              <TechBadge key={tech} label={tech} />
            ))}
          </div>
        )}

        {(project.live_url || project.repo_url) && (
          <div className="flex flex-col sm:flex-row gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium border border-border bg-foreground text-background hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                Live Demo
              </a>
            )}
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium border border-border text-foreground hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
              >
                Repository
              </a>
            )}
          </div>
        )}

        {project.description && (
          <p className="text-base text-muted-foreground leading-relaxed w-full whitespace-pre-line">
            {project.description}
          </p>
        )}

        {project.challenge && (
          <section className="flex flex-col gap-3 w-full">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Tantangan
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
              {project.challenge}
            </p>
          </section>
        )}

        {project.solution && (
          <section className="flex flex-col gap-3 w-full">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Solusi
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed whitespace-pre-line">
              {project.solution}
            </p>
          </section>
        )}

        {/* Section Galeri Thumbnails */}
        {displayImages.length > 0 && (
          <section className="flex flex-col gap-4">
            <h2 className="font-heading text-xl font-semibold text-foreground">
              Galeri
            </h2>
            <div className="grid gap-4 sm:grid-cols-2" role="list">
              {displayImages.map((src, i) => (
                <div
                  key={`${src}-${i}`}
                  className={`relative aspect-video w-full overflow-hidden border bg-surface cursor-pointer transition-colors ${
                    i === currentIndex
                      ? "border-accent ring-1 ring-accent"
                      : "border-border hover:border-accent/50"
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
                    alt={`${project.title} — gambar ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </section>
        )}
      </Container>

      {/* Lightbox Modal Fullscreen — tanpa flicker/exit animation */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 select-none"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} — gambar ${currentIndex + 1} dari ${displayImages.length}`}
          onClick={() => setIsLightboxOpen(false)}
        >
          {/* Tombol Sebelumnya */}
          {displayImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Gambar sebelumnya"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
          )}

          {/* Gambar Aktif */}
          <div
            className="relative max-w-[90vw] max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              key={displayImages[currentIndex]}
              src={displayImages[currentIndex]}
              alt={`${project.title} — gambar ${currentIndex + 1}`}
              width={1920}
              height={1080}
              className="max-w-[90vw] max-h-[85vh] w-auto h-auto object-contain"
              priority
            />
          </div>

          {/* Tombol Selanjutnya */}
          {displayImages.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              aria-label="Gambar selanjutnya"
            >
              <svg
                className="w-8 h-8"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          )}

          {/* Tombol Tutup */}
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
            aria-label="Tutup"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Counter Posisi Gambar */}
          {displayImages.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/80 text-sm font-mono bg-black/60 px-3 py-1 rounded-full border border-white/10 backdrop-blur-sm">
              {currentIndex + 1} / {displayImages.length}
            </div>
          )}
        </div>
      )}
    </article>
  );
}
