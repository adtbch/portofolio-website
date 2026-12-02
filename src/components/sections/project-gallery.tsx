"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

interface ProjectGalleryProps {
  images: string[];
  projectTitle: string;
  initialIndex?: number | null;
}

export function ProjectGallery({
  images,
  projectTitle,
  initialIndex = null,
}: ProjectGalleryProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    initialIndex ?? null
  );
  const [isTransitioning, setIsTransitioning] = useState(false);

  const closeLightbox = useCallback(() => {
    setIsTransitioning(true);
    setTimeout(() => {
      setOpenIndex(null);
      setIsTransitioning(false);
    }, 150);
  }, []);

  const openLightbox = useCallback((index: number) => {
    setOpenIndex(index);
  }, []);

  const navigate = useCallback((direction: "prev" | "next") => {
    if (openIndex === null) return;
    setIsTransitioning(true);
    setTimeout(() => {
      const newIndex = direction === "prev"
        ? (openIndex - 1 + images.length) % images.length
        : (openIndex + 1) % images.length;
      setOpenIndex(newIndex);
      setIsTransitioning(false);
    }, 150);
  }, [openIndex, images.length]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (openIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") navigate("prev");
      if (e.key === "ArrowRight") navigate("next");
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [openIndex, closeLightbox, navigate]);

  if (images.length === 0) return null;

  return (
    <>
      <section className="flex flex-col gap-4">
        <h2 className="font-heading text-xl font-semibold text-foreground">Galeri</h2>
        <div className="grid gap-4 sm:grid-cols-2" role="list">
          {images.map((src, i) => (
            <div
              key={`${src}-${i}`}
              className="relative aspect-video w-full overflow-hidden border border-border bg-surface cursor-zoom-in group"
              role="listitem"
              onClick={() => openLightbox(i)}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") openLightbox(i); }}
            >
              <Image
                src={src}
                alt={`${projectTitle} — gambar ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                <svg className="w-8 h-8 text-white/80 group-hover:text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </section>

      {openIndex !== null && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 transition-opacity duration-150 ${isTransitioning ? "opacity-0 pointer-events-none" : "opacity-100"}`}
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} — gambar ${openIndex + 1} dari ${images.length}`}
          onClick={closeLightbox}
        >
          <button
            onClick={(e) => { e.stopPropagation(); navigate("prev"); }}
            className="absolute left-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Gambar sebelumnya"
            tabIndex={0}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className={`relative max-w-[90vw] max-h-[90vh] transition-opacity duration-150 ${isTransitioning ? "opacity-50" : "opacity-100"}`}>
            <Image
              src={images[openIndex]}
              alt={`${projectTitle} — gambar ${openIndex + 1}`}
              width={1920}
              height={1080}
              className="max-w-[90vw] max-h-[90vh] object-contain"
              priority
              loading="lazy"
            />
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); navigate("next"); }}
            className="absolute right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Gambar selanjutnya"
            tabIndex={0}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Tutup"
            tabIndex={0}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/70 text-sm font-mono">
            {openIndex + 1} / {images.length}
          </div>
        </div>
      )}
    </>
  );
}