"use client";

import { useEffect, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import BlurFade from "./BlurFade";

export default function Masonry({ items = [] }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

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
      <div className="columns-1 gap-4 space-y-4 sm:columns-2 lg:columns-3 xl:columns-4">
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
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/90 via-black/45 to-transparent px-5 pt-14 pb-4 opacity-0 backdrop-blur-[2px] [mask-image:linear-gradient(to_top,black_55%,transparent_100%)] transition-opacity duration-300 group-hover:opacity-100">
                {photo.caption && (
                  <span className="font-display text-sm font-bold tracking-tight text-white sm:text-base">
                    {photo.caption}
                  </span>
                )}
              </div>
            </div>
          </BlurFade>
        ))}
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Tutup Lightbox"
              className="absolute top-5 right-5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#ff2a54] hover:bg-[#ff2a54]"
            >
              <X className="h-5 w-5" />
            </button>

            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Foto sebelumnya"
                  className="absolute left-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#ff2a54] hover:bg-[#ff2a54] md:left-8"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Foto berikutnya"
                  className="absolute right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:border-[#ff2a54] hover:bg-[#ff2a54] md:right-8"
                >
                  <ChevronRight className="h-6 w-6" />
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
              className="relative flex max-h-[88vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activeItem.photo_url}
                alt={activeItem.caption || "Dokumentasi The Wariso"}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
              <div className="mt-4 flex items-center gap-4 text-center">
                {activeItem.caption && (
                  <p className="text-base font-medium text-white">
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
