"use client";

import { useEffect, useRef } from "react";
import { asciiBackground } from "asciify-engine";

interface AsciiFluidProps {
  className?: string;
}

export function AsciiFluid({ className = "" }: AsciiFluidProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const { destroy } = asciiBackground(containerRef.current, {
      type: "aurora",
      opacity: 1,
      colorScheme: "light",
      fontSize: 12,
      speed: 0.8,
      zIndex: 0,
    });

    return destroy;
  }, []);

  return (
    <div
      ref={containerRef}
      className={`absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    />
  );
}