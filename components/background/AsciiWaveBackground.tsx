"use client";

import { useEffect, useRef } from "react";

type AsciiWaveBackgroundProps = {
  className?: string;
  opacity?: number;
  speed?: number;
  density?: number;
};

export default function AsciiWaveBackground({
  className = "",
  opacity = 0.8,
  speed = 0.035,
  density = 7,
}: AsciiWaveBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    if (!ctx) return;

    let animationFrame = 0;
    let time = 0;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;

      canvas.width = width * dpr;
      canvas.height = height * dpr;

      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    window.addEventListener("resize", resize);

    // --------------------------------------------------
    // Theme color
    // --------------------------------------------------

    const getColor = () => {
      const styles = getComputedStyle(canvas);

      return (
        styles.getPropertyValue("--ascii-wave-color").trim() ||
        "#ff5a00"
      );
    };

    // --------------------------------------------------
    // ASCII characters
    // --------------------------------------------------

    const characters = [
      ".",
      ".",
      ":",
      "-",
      "=",
      "+",
      "*",
      "#",
      "@",
    ];

    // --------------------------------------------------
    // Main animation
    // --------------------------------------------------

    const render = () => {
      time += speed;

      ctx.clearRect(0, 0, width, height);

      const color = getColor();

      ctx.fillStyle = color;
      ctx.textBaseline = "middle";
      ctx.textAlign = "center";

      /*
       * Smaller font = more detailed ASCII.
       */
      const fontSize = density;

      ctx.font = `${fontSize}px monospace`;

      /*
       * Grid spacing.
       */
      const stepX = fontSize * 1.35;
      const stepY = fontSize * 1.45;

      /*
       * Wave origin.
       *
       * Move this around to change where
       * the waves originate.
       */
      const originX = width * 0.5;
      const originY = height * 0.48;

      for (let y = -20; y < height + 20; y += stepY) {
        for (let x = -20; x < width + 20; x += stepX) {
          /*
           * Distance from wave origin.
           */
          const dx = x - originX;
          const dy = y - originY;

          const distance = Math.sqrt(
            dx * dx + dy * dy
          );

          /*
           * Convert distance into a travelling wave.
           *
           * The negative distance makes the wave
           * appear to expand outward.
           */
          const wave =
            Math.sin(
              distance * 0.045 - time * 5
            );

          /*
           * Secondary wave gives the background
           * more organic movement.
           */
          const secondary =
            Math.sin(
              distance * 0.018 - time * 2
            );

          /*
           * Horizontal distortion.
           */
          const distortion =
            Math.sin(
              y * 0.025 + time * 1.4
            ) * 5;

          /*
           * Combine waves.
           */
          const value =
            wave * 0.75 +
            secondary * 0.25;

          /*
           * Only show characters when the wave
           * reaches this location.
           */
          const intensity =
            (value + 1) / 2;

          /*
           * Add a subtle vertical field so the
           * whole background doesn't disappear.
           */
          const ambient =
            Math.sin(
              x * 0.008 +
              y * 0.012 +
              time
            );

          const finalIntensity =
            intensity * 0.8 +
            ((ambient + 1) / 2) * 0.2;

          /*
           * Threshold creates the sparse
           * ASCII appearance from your reference.
           */
          if (finalIntensity < 0.48) {
            continue;
          }

          /*
           * Character selection.
           */
          const charIndex = Math.floor(
            finalIntensity *
              (characters.length - 1)
          );

          const char =
            characters[
              Math.min(
                characters.length - 1,
                charIndex
              )
            ];

          /*
           * Fade the outer edges.
           */
          const edgeX =
            Math.min(
              x / width,
              1 - x / width
            );

          const edgeY =
            Math.min(
              y / height,
              1 - y / height
            );

          const edgeFade = Math.max(
            0,
            Math.min(
              1,
              Math.min(edgeX, edgeY) * 5
            )
          );

          /*
           * Opacity.
           */
          ctx.globalAlpha =
            opacity *
            (0.15 + intensity * 0.85) *
            edgeFade;

          /*
           * Draw.
           */
          ctx.fillText(
            char,
            x + distortion,
            y
          );
        }
      }

      ctx.globalAlpha = 1;

      animationFrame =
        requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrame);

      window.removeEventListener(
        "resize",
        resize
      );
    };
  }, [opacity, speed, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
      style={
        {
          "--ascii-wave-color":
            "var(--ascii-accent)",
        } as React.CSSProperties
      }
      aria-hidden="true"
    />
  );
}