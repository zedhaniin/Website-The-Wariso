"use client";

import { useEffect, useRef } from "react";
import { Renderer, Program, Mesh, Triangle } from "ogl";

const VERTEX_SHADER = `
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision mediump float;
  uniform float uTime;
  uniform vec2 uResolution;
  uniform vec2 uMouse;
  varying vec2 vUv;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = vec2((uv.x - 0.5) * aspect, uv.y - 0.5);

    vec2 m = vec2((uMouse.x - 0.5) * aspect, (1.0 - uMouse.y) - 0.5);
    float dist = length(p - m);
    float warp = exp(-dist * 3.0) * 0.14;

    float t = uTime * 0.22;
    float lines = 0.0;

    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float freq = 1.6 + fi * 0.38;
      float offset = fi * 0.52;
      float n = noise(vec2(p.x * 1.4 + t * 0.6 + fi, p.y * 1.1 - t * 0.35));
      float wave = sin(p.x * freq + t + offset + n * 2.2 + warp * 4.0) * 0.18;
      float yLine = (fi - 2.5) * 0.16 + wave;
      float d = abs(p.y - yLine);
      float thickness = 0.0022 + 0.0012 * sin(t + fi);
      lines += smoothstep(thickness * 4.5, 0.0, d) * (0.45 + 0.55 * (1.0 - fi / 6.0));
    }

    vec3 bg = vec3(0.012, 0.012, 0.02);
    vec3 crimson = vec3(1.0, 0.165, 0.329);
    vec3 deepCrimson = vec3(0.48, 0.04, 0.14);

    float glow = exp(-length(p) * 1.35) * 0.16;
    vec3 col = bg + deepCrimson * glow + crimson * lines * 0.42;

    gl_FragColor = vec4(col, 1.0);
  }
`;

export default function FluxLines() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    let rafId = null;
    const mouse = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    try {
      renderer = new Renderer({
        alpha: false,
        antialias: false,
        powerPreference: "low-power",
        dpr: Math.min(window.devicePixelRatio || 1, 0.75),
      });
    } catch {
      return;
    }

    const gl = renderer.gl;
    gl.canvas.style.width = "100%";
    gl.canvas.style.height = "100%";
    gl.canvas.style.display = "block";
    container.appendChild(gl.canvas);

    const geometry = new Triangle(gl);
    const program = new Program(gl, {
      vertex: VERTEX_SHADER,
      fragment: FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: [container.clientWidth, container.clientHeight] },
        uMouse: { value: [0.5, 0.5] },
      },
    });
    const mesh = new Mesh(gl, { geometry, program });

    const resize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      program.uniforms.uResolution.value = [w, h];
    };

    const onMouseMove = (e) => {
      mouse.targetX = e.clientX / Math.max(window.innerWidth, 1);
      mouse.targetY = e.clientY / Math.max(window.innerHeight, 1);
    };

    resize();
    window.addEventListener("resize", resize);
    if (!prefersReduced) {
      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    const start = performance.now();
    let lastDraw = 0;
    const FRAME_INTERVAL = 1000 / 30; // Cap at 30fps for smooth low-GPU waves

    const render = (now) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      if (now - lastDraw >= FRAME_INTERVAL || lastDraw === 0) {
        lastDraw = now;
        mouse.x += (mouse.targetX - mouse.x) * 0.08;
        mouse.y += (mouse.targetY - mouse.y) * 0.08;
        program.uniforms.uMouse.value = [mouse.x, mouse.y];
        program.uniforms.uTime.value = prefersReduced ? 0 : (now - start) * 0.001;
        renderer.render({ scene: mesh });
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onVisibilityChange = () => {
      if (!document.hidden && !prefersReduced && rafId === null) {
        lastDraw = 0;
        rafId = requestAnimationFrame(render);
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    rafId = requestAnimationFrame(render);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      if (gl.canvas && gl.canvas.parentNode === container) {
        container.removeChild(gl.canvas);
      }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030305]"
    >
      <div ref={containerRef} className="h-full w-full opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent_0%,rgba(3,3,5,0.55)_65%,rgba(3,3,5,0.92)_100%)]" />
    </div>
  );
}
