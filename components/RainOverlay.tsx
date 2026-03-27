"use client";

import { useEffect, useRef } from "react";

type Drop = {
  x: number;
  y: number;
  len: number;
  speed: number;
  thickness: number;
  drift: number;
  alpha: number;
};

type LensDrop = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
};

type Splash = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
};

type Streak = {
  x: number;
  y: number;
  len: number;
  speed: number;
  width: number;
  alpha: number;
};

type StreamDrop = {
  x: number;
  y: number;
  radius: number;
  speed: number;
  alpha: number;
  wobble: number;
};

type GlassImpact = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  size: number;
};

type Ripple = {
  x: number;
  y: number;
  radius: number;
  growth: number;
  life: number;
  maxLife: number;
};

export function RainOverlay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const isCinematic = true;
    let width = 0;
    let height = 0;
    let rafId = 0;
    const backDrops: Drop[] = [];
    const frontDrops: Drop[] = [];
    const lensDrops: LensDrop[] = [];
    const splashes: Splash[] = [];
    const streaks: Streak[] = [];
    const streamDrops: StreamDrop[] = [];
    const glassImpacts: GlassImpact[] = [];
    const ripples: Ripple[] = [];
    const dropCountBase = isCinematic ? 280 : 225;
    let flashAlpha = 0;
    let nextFlashAt = performance.now() + 9000 + Math.random() * 15000;
    let windDrift = isCinematic ? -1.45 : -0.8;
    let targetWindDrift = isCinematic ? -1.45 : -0.8;
    // Updated by AmbiencePlayer visualization via CSS variable `--audio-intensity`.
    let audioIntensity = 0;
    let glassRects: DOMRect[] = [];

    const resetDrop = (drop: Drop, topSpawn: boolean, layer: "back" | "front") => {
      drop.x = Math.random() * width;
      drop.y = topSpawn ? Math.random() * -height : Math.random() * height;
      const verticalChance = layer === "front" ? 0.32 : 0.4;
      const isVertical = Math.random() < verticalChance;
      if (layer === "back") {
        drop.len = (isCinematic ? 12 : 9) + Math.random() * (isCinematic ? 16 : 11);
        drop.speed = (isCinematic ? 6.2 : 5) + Math.random() * (isCinematic ? 6.2 : 4.2);
        drop.thickness = (isCinematic ? 0.4 : 0.3) + Math.random() * (isCinematic ? 0.45 : 0.28);
        drop.drift = isVertical
          ? -0.22 + Math.random() * 0.44
          : (isCinematic ? -1.65 : -1.1) + Math.random() * (isCinematic ? 0.8 : 0.5);
        drop.alpha = (isCinematic ? 0.09 : 0.06) + Math.random() * (isCinematic ? 0.14 : 0.09);
      } else {
        drop.len = (isCinematic ? 22 : 16) + Math.random() * (isCinematic ? 30 : 20);
        drop.speed = (isCinematic ? 9.4 : 7.4) + Math.random() * (isCinematic ? 10.5 : 7.4);
        drop.thickness = (isCinematic ? 0.86 : 0.64) + Math.random() * (isCinematic ? 1.1 : 0.72);
        drop.drift = isVertical
          ? -0.3 + Math.random() * 0.6
          : (isCinematic ? -2.85 : -2.05) + Math.random() * (isCinematic ? 1.3 : 0.9);
        drop.alpha = (isCinematic ? 0.18 : 0.12) + Math.random() * (isCinematic ? 0.28 : 0.16);
      }
    };

    const resetLensDrop = (drop: LensDrop, fromTop: boolean) => {
      drop.x = Math.random() * width;
      drop.y = fromTop ? -30 - Math.random() * 120 : Math.random() * height;
      drop.radius = (isCinematic ? 10 : 8) + Math.random() * (isCinematic ? 24 : 14);
      drop.speed = (isCinematic ? 0.25 : 0.2) + Math.random() * (isCinematic ? 0.6 : 0.38);
      drop.alpha = (isCinematic ? 0.045 : 0.03) + Math.random() * (isCinematic ? 0.08 : 0.045);
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetBackCount = Math.floor((width / 1440) * dropCountBase + dropCountBase);
      const targetFrontCount = Math.floor((width / 1440) * (isCinematic ? 126 : 92) + (isCinematic ? 126 : 92));
      const targetLensCount = Math.floor((width / 1440) * (isCinematic ? 18 : 10) + (isCinematic ? 18 : 10));

      backDrops.length = 0;
      frontDrops.length = 0;
      lensDrops.length = 0;
      splashes.length = 0;
      streaks.length = 0;
      streamDrops.length = 0;
      glassImpacts.length = 0;
      ripples.length = 0;

      for (let i = 0; i < targetBackCount; i += 1) {
        const d = {} as Drop;
        resetDrop(d, false, "back");
        backDrops.push(d);
      }
      for (let i = 0; i < targetFrontCount; i += 1) {
        const d = {} as Drop;
        resetDrop(d, false, "front");
        frontDrops.push(d);
      }
      for (let i = 0; i < targetLensCount; i += 1) {
        const d = {} as LensDrop;
        resetLensDrop(d, false);
        lensDrops.push(d);
      }
      for (let i = 0; i < (isCinematic ? 12 : 8); i += 1) {
        streaks.push({
          x: Math.random() * width,
          y: Math.random() * height * 0.45,
          len: (isCinematic ? 150 : 110) + Math.random() * (isCinematic ? 220 : 130),
          speed: (isCinematic ? 14 : 9) + Math.random() * (isCinematic ? 18 : 10),
          width: (isCinematic ? 1.1 : 0.8) + Math.random() * (isCinematic ? 1.35 : 0.8),
          alpha: (isCinematic ? 0.05 : 0.028) + Math.random() * (isCinematic ? 0.07 : 0.04)
        });
      }
      for (let i = 0; i < Math.floor((width / 1440) * (isCinematic ? 11 : 7) + (isCinematic ? 11 : 7)); i += 1) {
        streamDrops.push({
          x: Math.random() * width,
          y: -60 - Math.random() * 300,
          radius: (isCinematic ? 1.8 : 1.4) + Math.random() * (isCinematic ? 3.8 : 2.4),
          speed: (isCinematic ? 0.65 : 0.45) + Math.random() * (isCinematic ? 1.15 : 0.7),
          alpha: (isCinematic ? 0.07 : 0.04) + Math.random() * (isCinematic ? 0.08 : 0.05),
          wobble: Math.random() * Math.PI * 2
        });
      }
    };

    const refreshGlassRects = () => {
      glassRects = Array.from(document.querySelectorAll(".nav, .hero, .card")).map((el) =>
        el.getBoundingClientRect()
      );
    };

    const spawnSplash = (x: number, y: number, strength: number) => {
      const count = isCinematic ? 5 + Math.floor(Math.random() * 4) : 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i += 1) {
        splashes.push({
          x,
          y,
          vx: (-1 + Math.random() * 2) * strength * (isCinematic ? 0.7 : 0.36),
          vy: -(isCinematic ? 0.9 : 0.45) - Math.random() * (isCinematic ? 1.7 : 0.9) * strength,
          life: (isCinematic ? 24 : 14) + Math.random() * (isCinematic ? 16 : 9),
          size: (isCinematic ? 1 : 0.7) + Math.random() * (isCinematic ? 1.4 : 0.8)
        });
      }
      ripples.push({
        x,
        y: y + 1,
        radius: (isCinematic ? 0.6 : 0.35) + Math.random() * (isCinematic ? 1.2 : 0.55),
        growth: (isCinematic ? 0.62 : 0.34) + Math.random() * (isCinematic ? 0.45 : 0.22),
        life: (isCinematic ? 20 : 13) + Math.random() * (isCinematic ? 14 : 8),
        maxLife: isCinematic ? 34 : 22
      });
    };

    const spawnGlassImpact = (x: number, y: number) => {
      const count = isCinematic ? 6 + Math.floor(Math.random() * 3) : 3 + Math.floor(Math.random() * 2);
      for (let i = 0; i < count; i += 1) {
        glassImpacts.push({
          x,
          y,
          vx: (-0.9 + Math.random() * 1.8) * (isCinematic ? 1 : 0.65),
          vy: -(isCinematic ? 0.2 : 0.08) - Math.random() * (isCinematic ? 1.15 : 0.6),
          life: (isCinematic ? 16 : 10) + Math.random() * (isCinematic ? 13 : 8),
          size: (isCinematic ? 14 : 9) + Math.random() * (isCinematic ? 22 : 12)
        });
      }
      ripples.push({
        x,
        y,
        radius: (isCinematic ? 0.6 : 0.45) + Math.random() * (isCinematic ? 1.1 : 0.6),
        growth: (isCinematic ? 0.5 : 0.28) + Math.random() * (isCinematic ? 0.32 : 0.16),
        life: (isCinematic ? 22 : 14) + Math.random() * (isCinematic ? 16 : 9),
        maxLife: isCinematic ? 36 : 24
      });
    };

    const drawRainLayer = (drops: Drop[], color: string, layer: "back" | "front") => {
      const alphaScale = 0.78 + audioIntensity * (isCinematic ? 0.9 : 0.75);
      for (const drop of drops) {
        const layerTilt = layer === "front" ? 1.42 : 1.15;
        const slant = (drop.drift + windDrift) * layerTilt;
        ctx.beginPath();
        ctx.lineWidth = drop.thickness;
        const alpha = Math.min(0.9, drop.alpha * alphaScale);
        ctx.strokeStyle = `${color}${alpha})`;
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x + slant, drop.y + drop.len);
        ctx.stroke();

        drop.y += drop.speed;
        drop.x += slant * (layer === "front" ? 0.24 : 0.14);

        if (drop.y > height + drop.len || drop.x < -35 || drop.x > width + 35) {
          if (layer === "front" && drop.y > height - 3) {
            spawnSplash(
              drop.x,
              height - 2,
              (drop.speed / 12) * (0.65 + audioIntensity * (isCinematic ? 1.05 : 0.85))
            );
          }
          resetDrop(drop, true, layer);
          continue;
        }

        if (layer === "front") {
          for (const rect of glassRects) {
            const inX = drop.x >= rect.left - 8 && drop.x <= rect.right + 8;
            const hitTop = drop.y < rect.top && drop.y + drop.speed >= rect.top;
            if (inX && hitTop) {
              // Slightly below the glass edge to mimic a "wet mark" on the surface.
              spawnGlassImpact(drop.x, rect.top + 10);
              break;
            }
          }
        }
      }
    };

    const drawLensDrops = () => {
      for (const drop of lensDrops) {
        const g = ctx.createRadialGradient(
          drop.x,
          drop.y,
          drop.radius * 0.1,
          drop.x,
          drop.y,
          drop.radius
        );
        g.addColorStop(0, `rgba(240, 249, 255, ${drop.alpha * 1.6})`);
        g.addColorStop(0.7, `rgba(206, 228, 244, ${drop.alpha})`);
        g.addColorStop(1, "rgba(190, 220, 242, 0)");

        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(drop.x, drop.y, drop.radius * 0.65, drop.radius, 0.25, 0, Math.PI * 2);
        ctx.fill();

        drop.y += drop.speed;
        drop.x -= 0.04;
        if (drop.y > height + drop.radius + 30) {
          resetLensDrop(drop, true);
        }
      }
    };

    const drawStreaks = () => {
      for (const streak of streaks) {
        const angle = -0.21 + windDrift * 0.02;
        const endX = streak.x + Math.sin(angle) * streak.len;
        const endY = streak.y + Math.cos(angle) * streak.len;

        const g = ctx.createLinearGradient(streak.x, streak.y, endX, endY);
        g.addColorStop(0, `rgba(224, 241, 255, ${streak.alpha * 0.08})`);
        g.addColorStop(0.48, `rgba(224, 241, 255, ${streak.alpha * 1.1})`);
        g.addColorStop(1, "rgba(224, 241, 255, 0)");

        ctx.strokeStyle = g;
        ctx.lineWidth = streak.width;
        ctx.beginPath();
        ctx.moveTo(streak.x, streak.y);
        ctx.lineTo(endX, endY);
        ctx.stroke();

        streak.y += streak.speed;
        streak.x += windDrift * 0.45;
        if (streak.y > height + streak.len || streak.x < -150 || streak.x > width + 150) {
          streak.x = Math.random() * width;
          streak.y = -100 - Math.random() * 220;
          streak.len = 130 + Math.random() * 200;
          streak.speed = 12 + Math.random() * 16;
          streak.width = 1 + Math.random() * 1.25;
          streak.alpha = 0.04 + Math.random() * 0.055;
        }
      }
    };

    const drawMistHaze = () => {
      const topFog = ctx.createLinearGradient(0, 0, 0, height * 0.55);
      topFog.addColorStop(0, `rgba(228, 242, 255, ${isCinematic ? 0.09 : 0.05})`);
      topFog.addColorStop(1, "rgba(228, 242, 255, 0)");
      ctx.fillStyle = topFog;
      ctx.fillRect(0, 0, width, height * 0.55);

      const sideGlow = ctx.createRadialGradient(
        width * 0.12,
        height * 0.28,
        20,
        width * 0.12,
        height * 0.28,
        width * 0.62
      );
      sideGlow.addColorStop(0, `rgba(210, 233, 255, ${isCinematic ? 0.1 : 0.05})`);
      sideGlow.addColorStop(1, "rgba(210, 233, 255, 0)");
      ctx.fillStyle = sideGlow;
      ctx.fillRect(0, 0, width, height);
    };

    const drawStreamDrops = () => {
      for (const d of streamDrops) {
        d.wobble += 0.025;
        d.y += d.speed;
        d.x += Math.sin(d.wobble) * 0.32 + windDrift * 0.02;

        const tailLen = 16 + d.radius * 4.5;
        const g = ctx.createLinearGradient(d.x, d.y - tailLen, d.x, d.y + d.radius);
        g.addColorStop(0, "rgba(213, 233, 248, 0)");
        g.addColorStop(0.55, `rgba(213, 233, 248, ${d.alpha * 0.55})`);
        g.addColorStop(1, `rgba(237, 246, 255, ${d.alpha})`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.ellipse(d.x, d.y, d.radius * 0.75, d.radius * 1.2, 0.2, 0, Math.PI * 2);
        ctx.fill();

        if (d.y > height + 40 || d.x < -40 || d.x > width + 40) {
          d.x = Math.random() * width;
          d.y = -60 - Math.random() * 260;
          d.radius = (isCinematic ? 1.8 : 1.4) + Math.random() * (isCinematic ? 3.8 : 2.4);
          d.speed = (isCinematic ? 0.65 : 0.45) + Math.random() * (isCinematic ? 1.15 : 0.7);
          d.alpha = (isCinematic ? 0.07 : 0.04) + Math.random() * (isCinematic ? 0.08 : 0.05);
        }
      }
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const rawIntensity = document.documentElement.style.getPropertyValue("--audio-intensity");
      const parsed = Number.parseFloat(rawIntensity || "");
      audioIntensity = Number.isFinite(parsed) ? Math.min(1, Math.max(0, parsed)) : 0;

      // Let rain drift subtly "breathe" with the music/rain intensity.
      const reactiveTarget =
        targetWindDrift + (audioIntensity - 0.08) * (isCinematic ? 1.05 : 0.8);
      windDrift += (reactiveTarget - windDrift) * 0.02;

      const gradient = ctx.createLinearGradient(0, 0, 0, height);
      gradient.addColorStop(0, `rgba(219, 234, 248, ${isCinematic ? 0.06 : 0.035})`);
      gradient.addColorStop(1, `rgba(132, 162, 188, ${isCinematic ? 0.12 : 0.075})`);
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);
      drawMistHaze();

      drawRainLayer(backDrops, "rgba(170, 201, 228, ", "back");
      drawRainLayer(frontDrops, "rgba(209, 234, 252, ", "front");
      drawStreaks();
      drawStreamDrops();
      drawLensDrops();
      for (let i = splashes.length - 1; i >= 0; i -= 1) {
        const p = splashes[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.life -= 1;

        if (p.life <= 0) {
          splashes.splice(i, 1);
          continue;
        }

        const alpha = Math.max(0, p.life / (isCinematic ? 30 : 18)) * (isCinematic ? 0.3 : 0.22);
        ctx.fillStyle = `rgba(222, 242, 255, ${alpha})`;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      }
      for (let i = glassImpacts.length - 1; i >= 0; i -= 1) {
        const p = glassImpacts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.life -= 1;

        if (p.life <= 0) {
          glassImpacts.splice(i, 1);
          continue;
        }

        const alpha = Math.max(0, p.life / (isCinematic ? 26 : 16)) * (isCinematic ? 0.32 : 0.22);
        const radius = Math.max(0.7, p.size * (isCinematic ? 0.06 : 0.045));
        ctx.fillStyle = `rgba(220, 238, 252, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i];
        ripple.radius += ripple.growth;
        ripple.life -= 1;
        if (ripple.life <= 0) {
          ripples.splice(i, 1);
          continue;
        }
        const alpha = (ripple.life / ripple.maxLife) * (isCinematic ? 0.2 : 0.12);
        ctx.strokeStyle = `rgba(214, 233, 248, ${alpha})`;
        ctx.lineWidth = isCinematic ? 1.15 : 0.9;
        ctx.beginPath();
        ctx.ellipse(ripple.x, ripple.y, ripple.radius * 1.2, ripple.radius * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      const now = performance.now();
      if (now > nextFlashAt && flashAlpha < 0.01) {
        flashAlpha = (isCinematic ? 0.1 : 0.04) + Math.random() * (isCinematic ? 0.08 : 0.04);
        nextFlashAt = now + (isCinematic ? 14000 : 19000) + Math.random() * (isCinematic ? 22000 : 26000);
      }
      if (flashAlpha > 0.002) {
        ctx.fillStyle = `rgba(226, 241, 255, ${flashAlpha})`;
        ctx.fillRect(0, 0, width, height);
        flashAlpha *= 0.92;
      }

      rafId = window.requestAnimationFrame(drawFrame);
    };

    resize();
    refreshGlassRects();
    drawFrame();
    window.addEventListener("resize", resize);
    window.addEventListener("resize", refreshGlassRects);
    const handlePointerMove = (event: PointerEvent) => {
      const ratio = width > 0 ? event.clientX / width : 0.5;
      targetWindDrift = (isCinematic ? -2.4 : -1.25) + ratio * (isCinematic ? 3.9 : 2.2);
      document.documentElement.style.setProperty("--glass-x", `${Math.round(ratio * 100)}%`);
      const yRatio = height > 0 ? event.clientY / height : 0.5;
      document.documentElement.style.setProperty("--glass-y", `${Math.round(yRatio * 100)}%`);
    };
    const handleScroll = () => {
      const scrollBias = Math.min(window.scrollY / 1200, 1);
      targetWindDrift += (scrollBias - 0.5) * 0.08;
      refreshGlassRects();
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    const rectTimer = window.setInterval(refreshGlassRects, 750);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("resize", refreshGlassRects);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.clearInterval(rectTimer);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <canvas ref={canvasRef} className="rain-canvas" aria-hidden="true" />;
}
