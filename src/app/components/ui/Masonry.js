"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import BlurFade from "./BlurFade";

export default function Masonry({ items = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const touchStartX = useRef(null);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setSelectedIndex((prev) =>
        prev === null ? null : (prev - 1 + items.length) % items.length
      );
    },
    [items.length]
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setSelectedIndex((prev) =>
        prev === null ? null : (prev + 1) % items.length
      );
    },
    [items.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, closeModal, showPrev, showNext]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <>
      {/* Responsive Pinterest-style CSS Masonry with BlurFade */}
      <div className="columns-2 gap-3 space-y-3 sm:gap-4 sm:space-y-4 lg:columns-3 xl:columns-4">
        {items.map((photo, index) => (
          <BlurFade
            key={photo.id ?? index}
            delay={0.05 * (index % 8)}
            yOffset={12}
            className="break-inside-avoid"
          >
            <div
              onClick={() => setSelectedIndex(index)}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_16px_38px_rgba(0,0,0,0.65)]"
            >
              <img
                src={photo.photo_url}
                alt={photo.caption || "Dokumentasi The Wariso"}
                loading="lazy"
                className="block h-auto w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Subtle bottom blur + gradient overlay with direct caption */}
              {photo.caption && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3.5 pt-10 pb-3 opacity-100 sm:px-5 sm:pt-14 sm:pb-4 sm:opacity-0 sm:backdrop-blur-[2px] sm:[mask-image:linear-gradient(to_top,black_55%,transparent_100%)] sm:transition-opacity sm:duration-300 sm:group-hover:opacity-100">
                  <span className="font-display text-xs font-bold tracking-tight text-white sm:text-base">
                    {photo.caption}
                  </span>
                </div>
              )}
            </div>
          </BlurFade>
        ))}
      </div>

      {/* Interactive Lightbox Modal (supports touch swipe + mobile bottom controls) */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const diff = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(diff) > 45) {
                if (diff > 0) showPrev();
                else showNext();
              }
            }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/92 p-4 pb-20 backdrop-blur-xl sm:pb-4"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Tutup Lightbox"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#ff2a54] hover:bg-[#ff2a54] sm:top-5 sm:right-5 sm:h-11 sm:w-11"
            >
              <X className="h-5 w-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto sebelumnya"
                  className="fixed bottom-5 left-1/2 z-10 inline-flex h-10 w-10 -translate-x-14 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:border-[#ff2a54] hover:bg-[#ff2a54] md:absolute md:top-1/2 md:bottom-auto md:left-8 md:h-11 md:w-11 md:translate-x-0 md:-translate-y-1/2"
                >
                  <ChevronLeft className="h-5 w-5 md:h-6 md:w-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="fixed bottom-5 left-1/2 z-10 inline-flex h-10 w-10 translate-x-4 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition hover:border-[#ff2a54] hover:bg-[#ff2a54] md:absolute md:top-1/2 md:right-8 md:bottom-auto md:left-auto md:h-11 md:w-11 md:translate-x-0 md:-translate-y-1/2"
                >
                  <ChevronRight className="h-5 w-5 md:h-6 md:w-6" />
                </button>
              </>
            )}

            <motion.div
              key={activeItem.id ?? selectedIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[82vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activeItem.photo_url}
                alt={activeItem.caption || "Dokumentasi The Wariso"}
                className="max-h-[70vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl sm:max-h-[78vh]"
              />
              <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-center">
                {activeItem.caption && (
                  <p className="text-sm font-medium text-white sm:text-base">
                    {activeItem.caption}
                  </p>
                )}
                <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-zinc-400">
                  {selectedIndex + 1} / {items.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
