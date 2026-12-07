"use client";

import "./AmbientWaves.css";

export default function AmbientWaves() {
  return (
    <div className="ambient-waves-wrapper" aria-hidden="true">
      {/* Wave Layer 1: Top & Right Full Screen Span */}
      <svg className="wave-layer wave-layer-1" viewBox="0 0 1920 1080" preserveAspectRatio="none" fill="none">
        <path d="M-400 200 C 300 550, 800 -150, 1400 450 C 1800 650, 2100 250, 2400 500" stroke="rgba(255, 42, 84, 0.22)" strokeWidth="3.5" fill="none" />
        <path d="M-400 300 C 300 650, 800 -50, 1400 550 C 1800 750, 2100 350, 2400 600" stroke="rgba(255, 42, 84, 0.14)" strokeWidth="2.5" strokeDasharray="14 10" fill="none" />
      </svg>

      {/* Wave Layer 2: Bottom & Left Full Screen Span */}
      <svg className="wave-layer wave-layer-2" viewBox="0 0 1920 1080" preserveAspectRatio="none" fill="none">
        <path d="M-300 800 C 400 1100, 1000 550, 1500 900 C 1850 1100, 2100 800, 2300 950" stroke="rgba(255, 42, 84, 0.2)" strokeWidth="3.5" fill="none" />
        <path d="M-300 880 C 400 1180, 1000 630, 1500 980 C 1850 1180, 2100 880, 2300 1030" stroke="rgba(255, 42, 84, 0.12)" strokeWidth="2.5" strokeDasharray="12 12" fill="none" />
      </svg>

      {/* Wave Layer 3: Diagonal Center Sweep */}
      <svg className="wave-layer wave-layer-3" viewBox="0 0 1920 1080" preserveAspectRatio="none" fill="none">
        <path d="M-300 550 C 350 200, 950 800, 1450 250 C 1750 400, 2050 150, 2300 350" stroke="rgba(255, 77, 112, 0.18)" strokeWidth="3" fill="none" />
      </svg>
    </div>
  );
}
