"use client";

import React, { useEffect, useRef } from "react";
import Box from "@mui/material/Box";

interface AnimatedDotGridProps {
  side: "left" | "right";
}

export default function AnimatedDotGrid({ side }: AnimatedDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let mouseX = -9999;
    let mouseY = -9999;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouseX = -9999;
      mouseY = -9999;
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave);

    const spacing = 22;
    const baseRadius = 1.6;
    const startTime = performance.now();

    const render = (time: number) => {
      if (!ctx || width === 0 || height === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const elapsed = (time - startTime) / 1000;
      const scanPeriod = 7;
      const scanProgress = (elapsed % scanPeriod) / scanPeriod;
      const scanY = scanProgress * (height + 160) - 80;

      const cols = Math.floor(width / spacing);
      const rows = Math.floor(height / spacing);

      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const x = c * spacing + spacing / 2;
          const y = r * spacing + spacing / 2;

          const horizontalFactor =
            side === "left"
              ? Math.max(0, Math.min(1, 1 - x / width))
              : Math.max(0, Math.min(1, x / width));

          const alphaFade = Math.pow(horizontalFactor, 1.4);

          let opacity = alphaFade * 0.38;

          let isInteracting = false;
          let isScanningBeam = false;

          if (!prefersReducedMotion) {
            const wave = Math.sin(elapsed * 1.8 + x * 0.04 + y * 0.035) * 0.09 * alphaFade;
            opacity = Math.max(0.02, opacity + wave);

            const distToScan = Math.abs(y - scanY);
            if (distToScan < 60) {
              const scanIntensity = (1 - distToScan / 60) * 0.52 * alphaFade;
              opacity += scanIntensity;
              isScanningBeam = true;
            }

            const dx = x - mouseX;
            const dy = y - mouseY;
            const distToMouse = Math.sqrt(dx * dx + dy * dy);
            const mouseGlowRadius = 130;
            if (distToMouse < mouseGlowRadius) {
              const mouseIntensity =
                (1 - distToMouse / mouseGlowRadius) * 0.65 * alphaFade;
              opacity += mouseIntensity;
              isInteracting = true;
            }
          }

          const radius = baseRadius + (opacity > 0.45 ? 0.6 : 0);

          if (isInteracting) {
            ctx.fillStyle = `rgba(128, 84, 246, ${Math.min(0.95, Math.max(0, opacity)).toFixed(3)})`;
          } else if (isScanningBeam) {
            ctx.fillStyle = `rgba(54, 217, 232, ${Math.min(0.85, Math.max(0, opacity)).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(50, 20, 95, ${Math.min(0.35, Math.max(0, opacity)).toFixed(3)})`;
          }
          ctx.fill();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [side]);

  return (
    <Box
      sx={{
        position: "absolute",
        top: 24,
        bottom: 80,
        width: 220,
        height: "calc(100% - 100px)",
        pointerEvents: "none",
        zIndex: 1,
        display: { xs: "none", md: "block" },
        ...(side === "left" ? { left: 24 } : { right: 24 }),
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          display: "block",
        }}
      />
    </Box>
  );
}
