"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useReducedMotionPreference } from "@/hooks/useReducedMotion";

// Exact normalized (u, v) outer silhouette contour from the Porsche 911 GT3 profile (922 x 186)
const PORSCHE_CONTOUR: ReadonlyArray<readonly [number, number]> = [
  [0.013, 0.8763], [0.0239, 0.8387], [0.0347, 0.8065], [0.0456, 0.7796],
  [0.0564, 0.7527], [0.0672, 0.7258], [0.0781, 0.6989], [0.0889, 0.672],
  [0.0998, 0.6237], [0.1106, 0.5914], [0.1215, 0.5645], [0.1323, 0.5484],
  [0.1432, 0.5376], [0.154, 0.5323], [0.1649, 0.5269], [0.1757, 0.5215],
  [0.1866, 0.5161], [0.1974, 0.5108], [0.2082, 0.5054], [0.2191, 0.5],
  [0.2299, 0.4946], [0.2408, 0.4946], [0.2516, 0.4946], [0.2625, 0.4731],
  [0.2733, 0.4677], [0.2842, 0.4624], [0.295, 0.4677], [0.3059, 0.4731],
  [0.3167, 0.4355], [0.3275, 0.4032], [0.3384, 0.3763], [0.3492, 0.3441],
  [0.3601, 0.3172], [0.3709, 0.2903], [0.3818, 0.2634], [0.3926, 0.2366],
  [0.4035, 0.2097], [0.4143, 0.1828], [0.4252, 0.1559], [0.436, 0.1344],
  [0.4469, 0.1075], [0.4577, 0.086], [0.4685, 0.0699], [0.4794, 0.0591],
  [0.4902, 0.0484], [0.5011, 0.0376], [0.5119, 0.0323], [0.5228, 0.0269],
  [0.5336, 0.0269], [0.5445, 0.0215], [0.5553, 0.0215], [0.5662, 0.0269],
  [0.577, 0.0269], [0.5879, 0.0269], [0.5987, 0.0323], [0.6095, 0.0376],
  [0.6204, 0.043], [0.6312, 0.0484], [0.6421, 0.0215], [0.6529, 0.0484],
  [0.6638, 0.0753], [0.6746, 0.0806], [0.6855, 0.0914], [0.6963, 0.1075],
  [0.7072, 0.1183], [0.718, 0.129], [0.7289, 0.1452], [0.7397, 0.1559],
  [0.7505, 0.172], [0.7614, 0.1828], [0.7722, 0.1989], [0.7831, 0.2151],
  [0.7939, 0.2312], [0.8048, 0.2473], [0.8156, 0.2634], [0.8265, 0.2796],
  [0.8373, 0.2957], [0.8482, 0.3118], [0.859, 0.328], [0.8698, 0.3441],
  [0.8807, 0.3495], [0.8915, 0.3441], [0.9024, 0.3441], [0.9132, 0.3387],
  [0.9241, 0.3333], [0.9349, 0.3333], [0.9458, 0.328], [0.9566, 0.3226],
  [0.9675, 0.3226], [0.9783, 0.6129], [0.9892, 0.6667],
];

const footerLinks = [
  { num: "01", label: "Who Am I", href: "/#who-am-i" },
  { num: "02", label: "R&D Laboratories", href: "/#work" },
  { num: "03", label: "Industry Experiences", href: "/#experience" },
  { num: "04", label: "Technical Arsenal", href: "/#tools" },
  { num: "05", label: "Honours", href: "/#recognition" },
  { num: "06", label: "Published Works", href: "/#publications" },
  { num: "07", label: "Initiatives", href: "/#involvement" },
  { num: "08", label: "Get In Touch", href: "/#contact" },
];

export function SiteFooter() {
  const { resolvedTheme } = useTheme();
  const reducedMotion = useReducedMotionPreference();
  const isLight = resolvedTheme === "light";

  const footerRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const carBoxRef = useRef<HTMLDivElement>(null);
  const grainPatternRef = useRef<CanvasPattern | null>(null);

  const mouseTargetRef = useRef({ x: 0.5, y: 0.48, active: false });
  const mouseSmoothRef = useRef({ x: 0.5, y: 0.48 });

  const [eggSpotlight, setEggSpotlight] = useState<{
    x: number;
    y: number;
    active: boolean;
  }>({ x: -200, y: -200, active: false });
  const [eggPinned, setEggPinned] = useState(false);

  useEffect(() => {
    const footer = footerRef.current;
    const canvas = canvasRef.current;
    if (!footer || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Pre-generate subtle Pryzm fine analog film grain tile
    const grainCanvas = document.createElement("canvas");
    grainCanvas.width = 128;
    grainCanvas.height = 128;
    const gctx = grainCanvas.getContext("2d");
    if (gctx) {
      const imgData = gctx.createImageData(128, 128);
      for (let i = 0; i < imgData.data.length; i += 4) {
        const v = (Math.random() * 255) | 0;
        imgData.data[i] = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 20;
      }
      gctx.putImageData(imgData, 0, 0);
      grainPatternRef.current = ctx.createPattern(grainCanvas, "repeat");
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let carLayout = { left: 0, top: 0, carW: 0, carH: 0, horizonY: 0 };

    const syncDimensions = () => {
      const rect = footer.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(420, rect.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      const carW = Math.min(760, Math.max(300, width * 0.66));
      const carH = carW * (186 / 922);
      const left = (width - carW) * 0.5;
      const top = 12;
      const horizonY = top + carH * 0.975;
      carLayout = { left, top, carW, carH, horizonY };

      if (carBoxRef.current) {
        carBoxRef.current.style.left = `${left.toFixed(1)}px`;
        carBoxRef.current.style.top = `${top.toFixed(1)}px`;
        carBoxRef.current.style.width = `${carW.toFixed(1)}px`;
        carBoxRef.current.style.height = `${carH.toFixed(1)}px`;
      }
    };

    syncDimensions();
    const ro = new ResizeObserver(syncDimensions);
    ro.observe(footer);

    let rafId: number | null = null;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const t = reducedMotion ? 0 : (now - startTime) * 0.001;
      const tgt = mouseTargetRef.current;
      const sm = mouseSmoothRef.current;

      if (!tgt.active && !reducedMotion) {
        // Gentle idle drift when cursor is away
        tgt.x = 0.5 + Math.sin(t * 0.35) * 0.14;
        tgt.y = 0.44 + Math.cos(t * 0.28) * 0.08;
      }
      sm.x += (tgt.x - sm.x) * (reducedMotion ? 1 : 0.085);
      sm.y += (tgt.y - sm.y) * (reducedMotion ? 1 : 0.085);

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Clip precisely to Porsche 911 horizon silhouette + lower footer rectangle
      const { left, top, carW, carH, horizonY } = carLayout;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, horizonY);
      ctx.lineTo(left + PORSCHE_CONTOUR[0][0] * carW, horizonY);
      for (let i = 0; i < PORSCHE_CONTOUR.length; i++) {
        const [u, v] = PORSCHE_CONTOUR[i];
        ctx.lineTo(left + u * carW, top + v * carH);
      }
      ctx.lineTo(
        left + PORSCHE_CONTOUR[PORSCHE_CONTOUR.length - 1][0] * carW,
        horizonY
      );
      ctx.lineTo(width, horizonY);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.clip();

      // Base deep Pryzm backdrop aligned to portfolio theme palette
      ctx.fillStyle = isLight ? "#050914" : "#07070b";
      ctx.fillRect(0, 0, width, height);

      const mx = sm.x * width;
      const my = sm.y * height;

      // Primary cursor-following Pryzm aurora bloom
      const rad1 = Math.max(width, height) * 0.72;
      const g1 = ctx.createRadialGradient(mx, my, rad1 * 0.02, mx, my, rad1);
      if (isLight) {
        // Cobalt & sapphire spectrum (mirrors Light Mode #0073e6 + Pryzm ice-indigo)
        g1.addColorStop(0, "rgba(186, 230, 253, 0.56)");
        g1.addColorStop(0.24, "rgba(0, 115, 230, 0.72)");
        g1.addColorStop(0.54, "rgba(56, 72, 185, 0.46)");
        g1.addColorStop(1, "rgba(5, 9, 20, 0)");
      } else {
        // Crimson & ember-titanium spectrum (mirrors Dark Mode #e1251b)
        g1.addColorStop(0, "rgba(255, 196, 178, 0.44)");
        g1.addColorStop(0.24, "rgba(225, 37, 27, 0.68)");
        g1.addColorStop(0.54, "rgba(136, 22, 48, 0.44)");
        g1.addColorStop(1, "rgba(7, 7, 11, 0)");
      }
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      // Counter-drifting secondary refractive Pryzm ribbon lobe
      const sx = width * (1 - sm.x * 0.65) + Math.sin(t * 0.5) * 40;
      const sy = height * 0.74 - sm.y * 55;
      const rad2 = Math.max(width, height) * 0.68;
      const g2 = ctx.createRadialGradient(sx, sy, 0, sx, sy, rad2);
      if (isLight) {
        g2.addColorStop(0, "rgba(56, 189, 248, 0.42)");
        g2.addColorStop(0.4, "rgba(99, 102, 241, 0.28)");
        g2.addColorStop(1, "rgba(5, 9, 20, 0)");
      } else {
        g2.addColorStop(0, "rgba(249, 115, 22, 0.30)");
        g2.addColorStop(0.4, "rgba(190, 24, 93, 0.22)");
        g2.addColorStop(1, "rgba(7, 7, 11, 0)");
      }
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Flowing refractive caustic waves responding smoothly to pointer X/Y (like Pryzm video)
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      for (let band = 0; band < 3; band++) {
        const phase = t * (0.42 + band * 0.14) + sm.x * 2.8 + band * 1.1;
        const crestY = horizonY + 55 + band * 88 + (sm.y - 0.5) * 70;
        const amp = 44 + band * 16;

        ctx.beginPath();
        ctx.moveTo(-40, crestY);
        ctx.bezierCurveTo(
          width * 0.3,
          crestY - Math.sin(phase) * amp,
          width * 0.68,
          crestY + Math.cos(phase * 0.9) * amp,
          width + 40,
          crestY - Math.sin(phase * 0.6) * (amp * 0.6)
        );
        ctx.lineTo(width + 40, height + 40);
        ctx.lineTo(-40, height + 40);
        ctx.closePath();

        const bandGrad = ctx.createLinearGradient(
          0,
          crestY - amp,
          width,
          crestY + 180
        );
        if (isLight) {
          bandGrad.addColorStop(0, "rgba(0, 115, 230, 0.14)");
          bandGrad.addColorStop(
            Math.max(0.1, Math.min(0.9, sm.x)),
            "rgba(125, 211, 252, 0.24)"
          );
          bandGrad.addColorStop(1, "rgba(67, 56, 202, 0.12)");
        } else {
          bandGrad.addColorStop(0, "rgba(225, 37, 27, 0.12)");
          bandGrad.addColorStop(
            Math.max(0.1, Math.min(0.9, sm.x)),
            "rgba(255, 130, 105, 0.20)"
          );
          bandGrad.addColorStop(1, "rgba(110, 20, 42, 0.10)");
        }
        ctx.fillStyle = bandGrad;
        ctx.fill();
      }
      ctx.restore();

      // Tactile fine film grain overlay (authentic Pryzm surface)
      if (grainPatternRef.current) {
        ctx.fillStyle = grainPatternRef.current;
        ctx.fillRect(0, 0, width, height);
      }

      // Crisp luminous horizon road highlight along the top divider edge
      ctx.strokeStyle = isLight
        ? "rgba(186, 230, 253, 0.45)"
        : "rgba(255, 255, 255, 0.26)";
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(left + PORSCHE_CONTOUR[0][0] * carW, horizonY);
      ctx.moveTo(
        left + PORSCHE_CONTOUR[PORSCHE_CONTOUR.length - 1][0] * carW,
        horizonY
      );
      ctx.lineTo(width, horizonY);
      ctx.stroke();

      ctx.restore();

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    if (reducedMotion) {
      drawFrame(startTime);
    } else {
      rafId = window.requestAnimationFrame(drawFrame);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = footer.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouseTargetRef.current = {
        x: Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width)),
        y: Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height)),
        active: true,
      };
    };

    const onPointerLeave = () => {
      mouseTargetRef.current.active = false;
    };

    footer.addEventListener("pointermove", onPointerMove, { passive: true });
    footer.addEventListener("pointerleave", onPointerLeave, { passive: true });

    return () => {
      ro.disconnect();
      footer.removeEventListener("pointermove", onPointerMove);
      footer.removeEventListener("pointerleave", onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [isLight, reducedMotion]);

  const footerAccent = isLight ? "#7dd3fc" : "#ff4d42";

  return (
    <footer
      id="site-footer"
      ref={footerRef}
      className="relative overflow-hidden text-white select-none"
    >
      {/* Interactive Porsche-Clipped Pryzm Canvas Backdrop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Porsche 911 GT3 Rim-Light Silhouette Layer */}
      <div
        ref={carBoxRef}
        aria-hidden="true"
        className="pointer-events-none absolute z-10"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/porsche-911-lines.png"
          alt=""
          className="h-full w-full object-contain drop-shadow-[0_0_14px_rgba(255,255,255,0.28)]"
        />
      </div>

      {/* Footer Content Container Positioned Below Porsche Silhouette Horizon */}
      <div className="relative z-20 mx-auto max-w-[1360px] px-4 sm:px-8 pt-24 sm:pt-36 md:pt-48 pb-12">
        {/* Top Footer Row (Quick Links + Connect + Brand) */}
        <div className="grid grid-cols-1 gap-10 border-t border-white/15 pt-10 md:grid-cols-12 md:items-start">
          {/* Leftmost Brand Column */}
          <div className="md:col-span-4 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-3 w-3"
              style={{
                backgroundColor: footerAccent,
                boxShadow: `0 0 12px ${footerAccent}`,
              }}
            />
            <span className="font-display text-3xl sm:text-4xl font-extrabold lowercase tracking-[-0.03em] text-white">
              akshay
            </span>
          </div>

          {/* Quick Links Navigation Column */}
          <nav
            aria-label="Footer Quick Links"
            className="md:col-span-4 space-y-3.5"
          >
            <div className="font-mono-tech text-sm font-bold uppercase tracking-[0.16em] text-white/85">
              Quick Links
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 font-body text-base sm:text-[17.5px] font-semibold text-white/95 hover:text-white transition-colors no-underline"
                >
                  <span
                    className="font-mono-tech text-xs sm:text-sm font-bold"
                    style={{ color: footerAccent }}
                  >
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </Link>
              ))}
            </div>
          </nav>

          {/* Direct Contact & Social Links Column */}
          <div className="md:col-span-4 space-y-3.5 md:text-right">
            <div className="font-mono-tech text-sm font-bold uppercase tracking-[0.16em] text-white/85">
              Connect
            </div>
            <div className="flex flex-col gap-3 md:items-end">
              <a
                href="mailto:akshaypraj2005@gmail.com"
                className="inline-flex items-center gap-2 font-body text-base sm:text-[17.5px] font-semibold text-white hover:text-white/85 transition-colors no-underline break-all"
              >
                <Mail size={18} style={{ color: footerAccent }} className="shrink-0" />
                <span>akshaypraj2005@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/akshay-p-raj/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-body text-base sm:text-[17.5px] font-semibold text-white hover:text-white/85 transition-colors no-underline"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={18} style={{ color: footerAccent }} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Prominent Centered Cursor-Reveal Easter Egg */}
        <div className="mt-10 border-t border-white/15 pt-7 flex flex-col items-center justify-center gap-3 text-center">
          <p className="font-mono-tech text-sm font-medium text-white/85 m-0">
            © 2026 Akshay P. Raj — All rights reserved
          </p>

          {/* Interactive Centered Cursor-Spotlight Easter Egg (Larger + Subtle Hint) */}
          <div
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setEggSpotlight({
                x: e.clientX - r.left,
                y: e.clientY - r.top,
                active: true,
              });
            }}
            onPointerLeave={() =>
              setEggSpotlight((prev) => ({ ...prev, active: false }))
            }
            onClick={() => setEggPinned((p) => !p)}
            title="Move cursor over this strip"
            className="relative w-full max-w-2xl py-4 px-4 cursor-crosshair flex justify-center"
          >
            {/* Subtle discoverable ghost text when idle */}
            <p
              aria-hidden="true"
              className="font-display w-full text-center text-lg sm:text-xl md:text-2xl font-bold tracking-[0.02em] text-white/16 m-0 pointer-events-none select-none"
            >
              Yes, Akshay can design websites too
            </p>
            {/* Bright cursor spotlight layer directly aligned over the ghost text */}
            <p
              className="font-display absolute inset-0 flex items-center justify-center w-full text-center text-lg sm:text-xl md:text-2xl font-bold tracking-[0.02em] text-white drop-shadow-[0_0_18px_rgba(255,255,255,0.7)] m-0 transition-opacity duration-150"
              style={
                eggPinned
                  ? { opacity: 1 }
                  : {
                      opacity: eggSpotlight.active ? 1 : 0,
                      WebkitMaskImage: eggSpotlight.active
                        ? `radial-gradient(170px circle at ${eggSpotlight.x}px ${eggSpotlight.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 42%, rgba(0,0,0,0) 100%)`
                        : "none",
                      maskImage: eggSpotlight.active
                        ? `radial-gradient(170px circle at ${eggSpotlight.x}px ${eggSpotlight.y}px, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 42%, rgba(0,0,0,0) 100%)`
                        : "none",
                    }
              }
            >
              Yes, Akshay can design websites too
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
