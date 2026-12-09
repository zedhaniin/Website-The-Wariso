"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";

export default function EventDocsGrid({ photos = [], eventTitle = "Event" }) {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setSelectedIndex((prev) =>
        prev === null ? null : (prev - 1 + photos.length) % photos.length
      );
    },
    [photos.length]
  );

  const showNext = useCallback(
    (e) => {
      e?.stopPropagation?.();
      setSelectedIndex((prev) =>
        prev === null ? null : (prev + 1) % photos.length
      );
    },
    [photos.length]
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

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((photoUrl, index) => (
          <button
            type="button"
            key={`${photoUrl}-${index}`}
            onClick={() => setSelectedIndex(index)}
            className="group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] text-left transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_14px_34px_rgba(0,0,0,0.65)]"
          >
            <img
              src={photoUrl}
              alt={`${eventTitle} dokumentasi ${index + 1}`}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end bg-gradient-to-t from-black/80 via-black/30 to-transparent px-4 pt-10 pb-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-xs font-medium text-white">
                Dokumentasi #{index + 1}
              </span>
            </div>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {activePhoto && (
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

            {photos.length > 1 && (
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
              key={selectedIndex}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] max-w-5xl flex-col items-center"
            >
              <img
                src={activePhoto}
                alt={`${eventTitle} dokumentasi ${selectedIndex + 1}`}
                className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-white/15 object-contain shadow-2xl"
              />
              <span className="mt-4 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs text-zinc-300">
                {eventTitle} • {selectedIndex + 1} / {photos.length}
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
