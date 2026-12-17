"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

export function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(255, 42, 84, 0.18)",
}) {
  const cardRef = useRef(null);

  const handlePointerMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType === "touch") return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const handlePointerEnter = (e) => {
    if (e.pointerType === "touch") return;
    cardRef.current?.style.setProperty("--spot-opacity", "1");
  };

  const handlePointerLeave = () => {
    cardRef.current?.style.setProperty("--spot-opacity", "0");
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      style={{
        "--spot-x": "50%",
        "--spot-y": "50%",
        "--spot-opacity": "0",
      }}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d12]/80 backdrop-blur-md transition-all duration-300 hover:border-white/20 hover:shadow-[0_14px_40px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: "var(--spot-opacity)",
          background: `radial-gradient(360px circle at var(--spot-x) var(--spot-y), ${spotlightColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
