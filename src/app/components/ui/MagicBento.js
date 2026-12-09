"use client";

import { useCallback, useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

const DEFAULT_GLOW_COLOR = "255, 42, 84"; // #ff2a54

function createParticleElement(x, y, glowColor = DEFAULT_GLOW_COLOR) {
  const el = document.createElement("div");
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${glowColor}, 1);
    box-shadow: 0 0 8px rgba(${glowColor}, 0.75);
    pointer-events: none;
    z-index: 5;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
}

export function MagicBentoCard({
  children,
  className = "",
  onClick,
  glowColor = DEFAULT_GLOW_COLOR,
  enableStars = true,
  particleCount = 10,
  enableTilt = true,
  enableMagnetism = false,
  clickEffect = true,
}) {
  const cardRef = useRef(null);
  const particlesRef = useRef([]);
  const timeoutsRef = useRef([]);
  const isHoveredRef = useRef(false);

  const clearParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    particlesRef.current.forEach((p) => {
      gsap.to(p, {
        scale: 0,
        opacity: 0,
        duration: 0.25,
        ease: "back.in(1.7)",
        onComplete: () => p.parentNode?.removeChild(p),
      });
    });
    particlesRef.current = [];
  }, []);

  const spawnParticles = useCallback(() => {
    const el = cardRef.current;
    if (!el || !enableStars || !isHoveredRef.current) return;
    const { width, height } = el.getBoundingClientRect();

    for (let i = 0; i < particleCount; i++) {
      const tid = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;
        const p = createParticleElement(
          Math.random() * width,
          Math.random() * height,
          glowColor
        );
        cardRef.current.appendChild(p);
        particlesRef.current.push(p);

        gsap.fromTo(
          p,
          { scale: 0, opacity: 0 },
          { scale: 1, opacity: 0.85, duration: 0.3, ease: "back.out(1.7)" }
        );

        gsap.to(p, {
          x: (Math.random() - 0.5) * 70,
          y: (Math.random() - 0.5) * 70,
          duration: 2 + Math.random() * 1.5,
          ease: "none",
          repeat: -1,
          yoyo: true,
        });

        gsap.to(p, {
          opacity: 0.25,
          duration: 1.4,
          ease: "power2.inOut",
          repeat: -1,
          yoyo: true,
        });
      }, i * 75);

      timeoutsRef.current.push(tid);
    }
  }, [enableStars, particleCount, glowColor]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const onEnter = () => {
      isHoveredRef.current = true;
      spawnParticles();
    };

    const onLeave = () => {
      isHoveredRef.current = false;
      clearParticles();
      if (enableTilt) {
        gsap.to(el, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.35,
          ease: "power2.out",
        });
      }
      if (enableMagnetism) {
        gsap.to(el, { x: 0, y: 0, duration: 0.35, ease: "power2.out" });
      }
    };

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width / 2;
      const cy = rect.height / 2;

      if (enableTilt) {
        const rx = ((y - cy) / cy) * -5;
        const ry = ((x - cx) / cx) * 5;
        gsap.to(el, {
          rotateX: rx,
          rotateY: ry,
          duration: 0.15,
          ease: "power2.out",
          transformPerspective: 1000,
        });
      }

      if (enableMagnetism) {
        gsap.to(el, {
          x: (x - cx) * 0.03,
          y: (y - cy) * 0.03,
          duration: 0.25,
          ease: "power2.out",
        });
      }
    };

    const onMouseDown = (e) => {
      if (!clickEffect) return;
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const maxD = Math.max(
        Math.hypot(x, y),
        Math.hypot(x - rect.width, y),
        Math.hypot(x, y - rect.height),
        Math.hypot(x - rect.width, y - rect.height)
      );

      const ripple = document.createElement("div");
      ripple.style.cssText = `
        position: absolute;
        width: ${maxD * 2}px;
        height: ${maxD * 2}px;
        border-radius: 50%;
        background: radial-gradient(circle, rgba(${glowColor}, 0.32) 0%, rgba(${glowColor}, 0.14) 35%, transparent 70%);
        left: ${x - maxD}px;
        top: ${y - maxD}px;
        pointer-events: none;
        z-index: 20;
      `;
      el.appendChild(ripple);
      gsap.fromTo(
        ripple,
        { scale: 0, opacity: 1 },
        {
          scale: 1,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          onComplete: () => ripple.remove(),
        }
      );
    };

    el.addEventListener("mouseenter", onEnter);
    el.addEventListener("mouseleave", onLeave);
    el.addEventListener("mousemove", onMove);
    el.addEventListener("click", onMouseDown);

    return () => {
      isHoveredRef.current = false;
      clearParticles();
      el.removeEventListener("mouseenter", onEnter);
      el.removeEventListener("mouseleave", onLeave);
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("click", onMouseDown);
    };
  }, [spawnParticles, clearParticles, enableTilt, enableMagnetism, clickEffect, glowColor]);

  const Component = onClick ? "button" : "div";

  return (
    <Component
      ref={cardRef}
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        "--glow-x": "50%",
        "--glow-y": "50%",
        "--glow-intensity": "0",
      }}
      className={cn(
        "magic-bento-card relative overflow-hidden rounded-2xl border border-white/12 bg-white/[0.04] text-left backdrop-blur-2xl transition-colors duration-300 hover:border-white/25",
        onClick && "cursor-pointer",
        className
      )}
    >
      {/* Border / Interior Spotlight Overlay driven by MagicBentoGrid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-300"
        style={{
          opacity: "var(--glow-intensity)",
          background: `radial-gradient(280px circle at var(--glow-x) var(--glow-y), rgba(${glowColor}, 0.16), transparent 65%)`,
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-2xl p-[1px]"
        style={{
          opacity: "var(--glow-intensity)",
          background: `radial-gradient(240px circle at var(--glow-x) var(--glow-y), rgba(${glowColor}, 0.55), transparent 65%)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative z-10 h-full w-full">{children}</div>
    </Component>
  );
}

export function MagicBentoGrid({
  children,
  className = "",
  spotlightRadius = 320,
  glowColor = DEFAULT_GLOW_COLOR,
}) {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const handleMove = (e) => {
      const cards = grid.querySelectorAll(".magic-bento-card");
      const rect = grid.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;

      cards.forEach((card) => {
        if (!inside) {
          card.style.setProperty("--glow-intensity", "0");
          return;
        }
        const cRect = card.getBoundingClientRect();
        const relX = ((e.clientX - cRect.left) / cRect.width) * 100;
        const relY = ((e.clientY - cRect.top) / cRect.height) * 100;
        const cx = cRect.left + cRect.width / 2;
        const cy = cRect.top + cRect.height / 2;
        const dist =
          Math.hypot(e.clientX - cx, e.clientY - cy) -
          Math.max(cRect.width, cRect.height) / 2;
        const eff = Math.max(0, dist);
        const proximity = spotlightRadius * 0.45;
        const fade = spotlightRadius * 0.85;

        let intensity = 0;
        if (eff <= proximity) intensity = 1;
        else if (eff <= fade) intensity = (fade - eff) / (fade - proximity);

        card.style.setProperty("--glow-x", `${relX}%`);
        card.style.setProperty("--glow-y", `${relY}%`);
        card.style.setProperty("--glow-intensity", intensity.toFixed(3));
      });
    };

    const handleLeave = () => {
      const cards = grid.querySelectorAll(".magic-bento-card");
      cards.forEach((card) => card.style.setProperty("--glow-intensity", "0"));
    };

    document.addEventListener("mousemove", handleMove, { passive: true });
    grid.addEventListener("mouseleave", handleLeave);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      grid.removeEventListener("mouseleave", handleLeave);
    };
  }, [spotlightRadius, glowColor]);

  return (
    <div ref={gridRef} className={cn("relative", className)}>
      {children}
    </div>
  );
}
