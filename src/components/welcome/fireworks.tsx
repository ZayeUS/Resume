"use client";

import { useEffect, useRef } from "react";

const COLORS = ["#e2b34a", "#d85a28", "#1f4d3a", "#c9842a", "#6e9a78"] as const;

type Spark = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
};

type Ring = {
  x: number;
  y: number;
  life: number;
  max: number;
  color: string;
};

type FireworksProps = {
  density: "low" | "high";
};

export function Fireworks({ density }: FireworksProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const mobile = density === "low";
    const dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 2);
    let width = 0;
    let height = 0;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas!.width = Math.floor(width * dpr);
      canvas!.height = Math.floor(height * dpr);
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      context!.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const sparks: Spark[] = [];
    const rings: Ring[] = [];
    const timers: number[] = [];
    const count = mobile ? 28 : 56;
    const bursts = mobile ? 3 : 4;

    function burst() {
      const originX = width * (0.18 + Math.random() * 0.64);
      const originY = height * (0.16 + Math.random() * 0.34);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)] ?? COLORS[0];
      rings.push({ x: originX, y: originY, life: 0, max: mobile ? 28 : 36, color });

      for (let index = 0; index < count; index += 1) {
        const angle = (Math.PI * 2 * index) / count + Math.random() * 0.15;
        const speed = (mobile ? 1.15 : 1.45) + Math.random() * (mobile ? 1.6 : 2.2);
        sparks.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 0,
          max: (mobile ? 36 : 46) + Math.random() * 18,
          color,
          size: (mobile ? 2 : 2.4) + Math.random() * 1.4,
        });
      }
    }

    burst();
    for (let index = 1; index < bursts; index += 1) {
      timers.push(window.setTimeout(burst, index * (mobile ? 240 : 300)));
    }

    let frame = 0;

    function tick() {
      context!.clearRect(0, 0, width, height);

      for (let index = rings.length - 1; index >= 0; index -= 1) {
        const ring = rings[index];
        if (!ring) continue;
        ring.life += 1;
        if (ring.life > ring.max) {
          rings.splice(index, 1);
          continue;
        }
        const progress = ring.life / ring.max;
        context!.globalAlpha = (1 - progress) * 0.55;
        context!.strokeStyle = ring.color;
        context!.lineWidth = mobile ? 1.25 : 1.6;
        context!.beginPath();
        context!.arc(ring.x, ring.y, progress * (mobile ? 70 : 110), 0, Math.PI * 2);
        context!.stroke();
      }

      for (let index = sparks.length - 1; index >= 0; index -= 1) {
        const spark = sparks[index];
        if (!spark) continue;
        spark.life += 1;
        if (spark.life > spark.max) {
          sparks.splice(index, 1);
          continue;
        }

        spark.vy += mobile ? 0.02 : 0.026;
        spark.x += spark.vx;
        spark.y += spark.vy;
        spark.vx *= 0.986;
        spark.vy *= 0.986;

        const progress = spark.life / spark.max;
        context!.globalAlpha = 1 - progress;
        context!.fillStyle = spark.color;
        context!.beginPath();
        context!.arc(spark.x, spark.y, spark.size * (1 - progress * 0.4), 0, Math.PI * 2);
        context!.fill();
      }

      context!.globalAlpha = 1;
      frame = window.requestAnimationFrame(tick);
    }

    frame = window.requestAnimationFrame(tick);
    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("resize", resize);
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
