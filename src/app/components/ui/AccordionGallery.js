"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import InteractiveHoverButton from "./InteractiveHoverButton";
import { cn } from "@/lib/utils";

export default function AccordionGallery({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const panelRefs = useRef([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    panelRefs.current.forEach((el, idx) => {
      if (!el) return;
      gsap.to(el, {
        flexGrow: idx === activeIndex ? 3.2 : 1,
        duration: 0.55,
        ease: "power3.out",
      });
    });
  }, [activeIndex]);

  return (
    <div className="flex flex-col gap-4 md:h-[440px] md:flex-row md:gap-3">
      {items.map((item, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={item.href}
            ref={(el) => {
              panelRefs.current[idx] = el;
            }}
            onMouseEnter={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(idx)}
            className={cn(
              "group relative flex min-h-[220px] flex-1 cursor-pointer flex-col justify-between overflow-hidden rounded-2xl border transition-colors duration-300 md:min-h-0",
              isActive
                ? "border-[#ff2a54]/60 shadow-[0_0_35px_rgba(255,42,84,0.2)]"
                : "border-white/10 hover:border-white/25"
            )}
          >
            {/* Background photo */}
            <img
              src={item.image}
              alt={item.title}
              className={cn(
                "absolute inset-0 h-full w-full object-cover transition-all duration-700",
                isActive
                  ? "scale-105 grayscale-0 brightness-75"
                  : "scale-100 grayscale brightness-45"
              )}
            />

            {/* Gradient overlay */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-500",
                isActive
                  ? "bg-gradient-to-t from-[#030305] via-[#030305]/55 to-transparent opacity-95"
                  : "bg-gradient-to-t from-[#030305]/95 via-[#030305]/70 to-[#030305]/40 opacity-90"
              )}
            />

            {/* Top Watermark Number (matching Story Cards style) */}
            <div className="relative z-10 flex items-start justify-end p-6 pb-0">
              <span
                className={cn(
                  "font-display text-4xl font-extrabold tracking-tight transition-colors duration-300",
                  isActive ? "text-[#ff2a54]/55" : "text-white/15"
                )}
              >
                0{idx + 1}
              </span>
            </div>

            {/* Bottom Content */}
            <div className="relative z-10 p-6">
              <span
                className={cn(
                  "block text-[11px] font-bold tracking-[0.22em] uppercase transition-colors",
                  isActive ? "text-[#ff4d70]" : "text-zinc-400"
                )}
              >
                {item.tag}
              </span>

              <h3 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl">
                {item.title}
              </h3>

              <div
                className={cn(
                  "overflow-hidden transition-all duration-500",
                  isActive
                    ? "mt-3 max-h-40 opacity-100"
                    : "mt-0 max-h-0 opacity-0 md:max-h-0"
                )}
              >
                <p className="max-w-md text-sm text-zinc-300 md:text-base">
                  {item.description}
                </p>
                <InteractiveHoverButton
                  href={item.href}
                  variant="primary"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 px-5 py-2.5 text-sm"
                >
                  {item.cta}
                </InteractiveHoverButton>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
