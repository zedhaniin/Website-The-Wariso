"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export default function LineupAccordion({ members = [] }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const panelRefs = useRef([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isDesktop = window.matchMedia("(min-width: 768px)").matches;
    if (!isDesktop) return;

    panelRefs.current.forEach((el, idx) => {
      if (!el) return;
      const targetFlex =
        activeIndex === null ? 1 : idx === activeIndex ? 3 : 0.72;
      gsap.to(el, {
        flexGrow: targetFlex,
        duration: 0.5,
        ease: "power3.out",
      });
    });
  }, [activeIndex]);

  return (
    <div
      onMouseLeave={() => setActiveIndex(null)}
      className="flex flex-col gap-3 md:h-[380px] md:flex-row"
    >
      {members.map((member, idx) => {
        const isActive = idx === activeIndex;

        return (
          <div
            key={member.id ?? member.name}
            ref={(el) => {
              panelRefs.current[idx] = el;
            }}
            onMouseEnter={() => setActiveIndex(idx)}
            onClick={() => setActiveIndex(isActive ? null : idx)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveIndex(isActive ? null : idx);
              }
            }}
            className={cn(
              "relative flex-none cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] transition-[height,border-color,box-shadow] duration-500 ease-out md:h-full md:flex-1",
              isActive
                ? "h-[280px] border-white/25 shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
                : "h-[68px]"
            )}
          >
            {/* Member Photo */}
            <img
              src={member.photo_url || "/images/wariso.jpeg"}
              alt={member.name}
              className={cn(
                "absolute inset-0 h-full w-full object-cover object-[50%_20%] transition-all duration-500",
                isActive
                  ? "scale-105 grayscale-0 brightness-100"
                  : "scale-100 grayscale-[65%] brightness-75"
              )}
            />

            {/* Thin Gray Overlay when closed/idle; disappears when hovered/tapped */}
            <div
              className={cn(
                "pointer-events-none absolute inset-0 bg-zinc-700/35 transition-opacity duration-400",
                isActive ? "opacity-0" : "opacity-100"
              )}
            />

            {/* Bottom Legibility Gradient & Name + Role (shown when opened) */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-[#030305]/95 via-[#030305]/55 to-transparent p-5 pt-16 transition-all duration-400",
                isActive
                  ? "translate-y-0 opacity-100"
                  : "translate-y-3 opacity-0"
              )}
            >
              <h3 className="font-display text-2xl font-bold text-white">
                {member.name}
              </h3>
              <span className="mt-0.5 text-sm font-medium text-[#ff4d70]">
                {member.eventRole || member.role}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
