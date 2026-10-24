"use client";

import { useEffect, useRef, CSSProperties } from "react";

type AsciiPortraitProps = {
  src: string;
  width?: number;
  fontSize?: number;
  className?: string;
};

export default function AsciiPortrait({
  src,
  width = 100,
  fontSize = 8,
  className = "",
}: AsciiPortraitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", {
      willReadFrequently: true,
    });

    if (!ctx) return;

    const img = new Image();

    img.onload = () => {
      /*
       * Preserve the portrait's aspect ratio.
       *
       * ASCII characters are usually taller than they are wide,
       * so we compensate for that below.
       */
      const aspectRatio = img.height / img.width;

      const cols = width;
      const rows = Math.floor(cols * aspectRatio * 0.5);

      canvas.width = cols * fontSize;
      canvas.height = rows * fontSize;

      /*
       * Offscreen canvas for processing the photograph.
       */
      const source = document.createElement("canvas");

      source.width = cols;
      source.height = rows;

      const sourceCtx = source.getContext("2d", {
        willReadFrequently: true,
      });

      if (!sourceCtx) return;

      sourceCtx.drawImage(img, 0, 0, cols, rows);

      const imageData = sourceCtx.getImageData(
        0,
        0,
        cols,
        rows
      );

      /*
       * Transparent output.
       */
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      /*
       * Get theme color from CSS.
       *
       * Example:
       *
       * --ascii-color: #111111
       *
       * or
       *
       * --ascii-color: #ffffff
       */
      const color = getComputedStyle(canvas)
        .getPropertyValue("--ascii-color")
        .trim() || "#ffffff";

      ctx.fillStyle = color;

      ctx.font = `${fontSize}px monospace`;
      ctx.textBaseline = "top";

      /*
       * Characters ordered from dark → bright.
       *
       * You can experiment with this.
       */
      const chars = [
        " ",
        ".",
        ":",
        "-",
        "=",
        "+",
        "*",
        "#",
        "@",
      ];

      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const index = (y * cols + x) * 4;

          const r = imageData.data[index];
          const g = imageData.data[index + 1];
          const b = imageData.data[index + 2];

          /*
           * Convert RGB → luminance.
           */
          let brightness =
            0.2126 * r +
            0.7152 * g +
            0.0722 * b;

          /*
           * Increase contrast.
           */
          brightness =
            ((brightness - 128) * 1.35) + 128;

          brightness = Math.max(
            0,
            Math.min(255, brightness)
          );

          /*
           * Dark pixels → dense characters
           * Bright pixels → sparse characters.
           */
          const normalized = 1 - brightness / 255;

          const charIndex = Math.floor(
            normalized * (chars.length - 1)
          );

          const char = chars[charIndex];

          if (char === " ") continue;

          ctx.fillText(
            char,
            x * fontSize,
            y * fontSize
          );
        }
      }
    };

    img.src = src;
  }, [src, width, fontSize]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        "--ascii-color": "var(--portrait-color)",
      } as CSSProperties}
    />
  );
}