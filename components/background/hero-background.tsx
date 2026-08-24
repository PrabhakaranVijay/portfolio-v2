// export function HeroBackground() {
//   return (
//     <div
//       aria-hidden="true"
//       className="absolute inset-0 -z-0 overflow-hidden"
//     >
//       <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,var(--accent-soft),transparent_35%)] opacity-60" />

//       <div
//         className="absolute inset-0 opacity-[0.06]"
//         style={{
//           backgroundImage: `
//             linear-gradient(to right, var(--foreground) 1px, transparent 1px),
//             linear-gradient(to bottom, var(--foreground) 1px, transparent 1px)
//           `,
//           backgroundSize: "64px 64px",
//         }}
//       />
//     </div>
//   );
// }

// // "use client";

// // import { Canvas, useFrame, useThree } from "@react-three/fiber";
// // import { useTheme } from "next-themes";
// // import { useEffect, useMemo, useRef, useState } from "react";
// // import * as THREE from "three";

// // function Network() {
// //   const pointsRef = useRef<THREE.Points>(null);
// //   const linesRef = useRef<THREE.LineSegments>(null);

// //   const { viewport, size } = useThree();
// //   const { resolvedTheme } = useTheme();

// //   const [mouse, setMouse] = useState({ x: 0, y: 0 });

// //   const isDark = resolvedTheme === "dark";

// //   const particleColor = isDark ? "#00e5ff" : "#ff5a1f";

// //   const particleCount = size.width < 768 ? 60 : 130;

// //   const particles = useMemo(() => {
// //     const positions = new Float32Array(particleCount * 3);
// //     const velocities = new Float32Array(particleCount * 3);

// //     for (let i = 0; i < particleCount; i++) {
// //       const i3 = i * 3;

// //       positions[i3] = (Math.random() - 0.5) * viewport.width * 1.4;
// //       positions[i3 + 1] = (Math.random() - 0.5) * viewport.height * 1.2;
// //       positions[i3 + 2] = (Math.random() - 0.5) * 2;

// //       velocities[i3] = (Math.random() - 0.5) * 0.0008;
// //       velocities[i3 + 1] = (Math.random() - 0.5) * 0.0008;
// //       velocities[i3 + 2] = 0;
// //     }

// //     return { positions, velocities };
// //   }, [particleCount, viewport.width, viewport.height]);

// //   const linePositions = useMemo(
// //     () => new Float32Array(particleCount * particleCount * 6),
// //     [particleCount],
// //   );

// //   useEffect(() => {
// //     const handlePointerMove = (event: PointerEvent) => {
// //       setMouse({
// //         x: (event.clientX / window.innerWidth - 0.5) * 2,
// //         y: -(event.clientY / window.innerHeight - 0.5) * 2,
// //       });
// //     };

// //     window.addEventListener("pointermove", handlePointerMove);

// //     return () => {
// //       window.removeEventListener("pointermove", handlePointerMove);
// //     };
// //   }, []);

// //   useFrame(({ clock }) => {
// //     const points = pointsRef.current;

// //     if (!points) return;

// //     const positions = points.geometry.attributes.position
// //       .array as Float32Array;

// //     const time = clock.getElapsedTime();

// //     for (let i = 0; i < particleCount; i++) {
// //       const i3 = i * 3;

// //       positions[i3] +=
// //         particles.velocities[i3] +
// //         Math.sin(time * 0.15 + i) * 0.00008;

// //       positions[i3 + 1] +=
// //         particles.velocities[i3 + 1] +
// //         Math.cos(time * 0.12 + i) * 0.00008;

// //       const dx = positions[i3] - mouse.x * 0.5;
// //       const dy = positions[i3 + 1] - mouse.y * 0.5;

// //       const distance = Math.sqrt(dx * dx + dy * dy);

// //       if (distance < 0.6) {
// //         positions[i3] += dx * 0.001;
// //         positions[i3 + 1] += dy * 0.001;
// //       }

// //       if (positions[i3] > viewport.width) {
// //         positions[i3] = -viewport.width;
// //       }

// //       if (positions[i3] < -viewport.width) {
// //         positions[i3] = viewport.width;
// //       }

// //       if (positions[i3 + 1] > viewport.height) {
// //         positions[i3 + 1] = -viewport.height;
// //       }

// //       if (positions[i3 + 1] < -viewport.height) {
// //         positions[i3 + 1] = viewport.height;
// //       }
// //     }

// //     points.geometry.attributes.position.needsUpdate = true;

// //     if (!linesRef.current) return;

// //     const lineArray = linePositions;
// //     let lineIndex = 0;

// //     const maxDistance = 1.15;

// //     for (let i = 0; i < particleCount; i++) {
// //       const ix = i * 3;

// //       for (let j = i + 1; j < particleCount; j++) {
// //         const jx = j * 3;

// //         const dx = positions[ix] - positions[jx];
// //         const dy = positions[ix + 1] - positions[jx + 1];

// //         const distance = Math.sqrt(dx * dx + dy * dy);

// //         if (distance < maxDistance) {
// //           lineArray[lineIndex++] = positions[ix];
// //           lineArray[lineIndex++] = positions[ix + 1];
// //           lineArray[lineIndex++] = positions[ix + 2];

// //           lineArray[lineIndex++] = positions[jx];
// //           lineArray[lineIndex++] = positions[jx + 1];
// //           lineArray[lineIndex++] = positions[jx + 2];
// //         }
// //       }
// //     }

// //     for (; lineIndex < lineArray.length; lineIndex++) {
// //       lineArray[lineIndex] = 0;
// //     }

// //     linesRef.current.geometry.setDrawRange(0, lineIndex / 3);
// //     linesRef.current.geometry.attributes.position.needsUpdate = true;
// //   });

// //   return (
// //     <>
// //       <points ref={pointsRef}>
// //         <bufferGeometry>
// //           <bufferAttribute
// //             attach="attributes-position"
// //             count={particleCount}
// //             array={particles.positions}
// //             itemSize={3}
// //           />
// //         </bufferGeometry>

// //         <pointsMaterial
// //           color={particleColor}
// //           size={0.025}
// //           sizeAttenuation
// //           transparent
// //           opacity={0.7}
// //           depthWrite={false}
// //         />
// //       </points>

// //       <lineSegments ref={linesRef}>
// //         <bufferGeometry>
// //           <bufferAttribute
// //             attach="attributes-position"
// //             count={linePositions.length / 3}
// //             array={linePositions}
// //             itemSize={3}
// //           />
// //         </bufferGeometry>

// //         <lineBasicMaterial
// //           color={particleColor}
// //           transparent
// //           opacity={isDark ? 0.12 : 0.1}
// //           depthWrite={false}
// //         />
// //       </lineSegments>
// //     </>
// //   );
// // }

// // function Scene() {
// //   return (
// //     <Canvas
// //       camera={{ position: [0, 0, 5], fov: 60 }}
// //       dpr={[1, 1.5]}
// //       gl={{
// //         antialias: true,
// //         alpha: true,
// //         powerPreference: "high-performance",
// //       }}
// //     >
// //       <Network />
// //     </Canvas>
// //   );
// // }

// // export function HeroBackground() {
// //   return (
// //     <div
// //       aria-hidden="true"
// //       className="pointer-events-none absolute inset-0 z-0"
// //     >
// //       <Scene />

// //       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

// //       <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,var(--accent-soft),transparent_35%)] opacity-30" />
// //     </div>
// //   );
// // }

export function HeroBackground({
  cols = 8,
  rows = 5,
}: {
  cols?: number;
  rows?: number;
}) {
  const cellCount = cols * rows;
  const cells = Array.from({ length: cellCount }, (_, i) => i);

  // six distinct animation "personalities", cycled across the grid
  const variants = [
    "hb-pulse",
    "hb-scan",
    "hb-brackets",
    "hb-ping",
    "hb-trace",
    "hb-fade",
  ] as const;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 -z-0 overflow-hidden"
    >
      {/* ambient glow, same as before, sits behind the grid */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,var(--accent-soft),transparent_35%)] opacity-50" />

      <div
        className="absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${cols}, 1fr)`,
          gridTemplateRows: `repeat(${rows}, 1fr)`,
        }}
      >
        {cells.map((i) => {
          const variant = variants[i % variants.length];
          // stagger so the grid doesn't pulse in lockstep
          const delay = `${(i % 7) * 0.35}s`;
          return (
            <div
              key={i}
              className="hb-cell"
              style={{ animationDelay: delay }}
            >
              <span className={`hb-inner ${variant}`} style={{ animationDelay: delay }} />
            </div>
          );
        })}
      </div>

      <style>{`
        .hb-cell {
          position: relative;
          border: 1px solid color-mix(in srgb, var(--foreground) 6%, transparent);
        }

        .hb-inner {
          position: absolute;
          inset: 0;
          margin: auto;
        }

        /* 1. pulse — soft fill breathing in and out */
        .hb-pulse {
          width: 60%;
          height: 60%;
          background: var(--accent-soft);
          border-radius: 4px;
          opacity: 0;
          animation: hb-pulse-kf 4s ease-in-out infinite;
        }
        @keyframes hb-pulse-kf {
          0%, 100% { opacity: 0; transform: scale(0.85); }
          50% { opacity: 0.5; transform: scale(1); }
        }

        /* 2. scan — a thin line sweeps top to bottom */
        .hb-scan {
          width: 100%;
          height: 1px;
          top: 0;
          background: linear-gradient(to right, transparent, var(--foreground), transparent);
          opacity: 0.4;
          animation: hb-scan-kf 3.5s linear infinite;
        }
        @keyframes hb-scan-kf {
          0% { transform: translateY(0%); opacity: 0; }
          10% { opacity: 0.5; }
          90% { opacity: 0.5; }
          100% { transform: translateY(4000%); opacity: 0; }
        }

        /* 3. brackets — corner marks draw in and out, like a focus reticle */
        .hb-brackets {
          width: 40%;
          height: 40%;
          border: 1px solid transparent;
          border-top-color: var(--foreground);
          border-left-color: var(--foreground);
          opacity: 0;
          animation: hb-brackets-kf 5s ease-in-out infinite;
        }
        @keyframes hb-brackets-kf {
          0%, 100% { opacity: 0; transform: scale(0.7) rotate(0deg); }
          50% { opacity: 0.5; transform: scale(1) rotate(90deg); }
        }

        /* 4. ping — a dot expands and fades, like a radar ping */
        .hb-ping {
          width: 6px;
          height: 6px;
          background: var(--foreground);
          border-radius: 9999px;
          opacity: 0;
          animation: hb-ping-kf 3s cubic-bezier(0, 0, 0.2, 1) infinite;
        }
        @keyframes hb-ping-kf {
          0% { opacity: 0.6; transform: scale(1); }
          75%, 100% { opacity: 0; transform: scale(6); }
        }

        /* 5. trace — border draws around the cell edge */
        .hb-trace {
          width: 70%;
          height: 70%;
          border: 1px solid var(--accent-soft);
          opacity: 0;
          animation: hb-trace-kf 4.5s ease-in-out infinite;
        }
        @keyframes hb-trace-kf {
          0%, 100% { opacity: 0; clip-path: inset(0 100% 100% 0); }
          50% { opacity: 0.6; clip-path: inset(0 0 0 0); }
        }

        /* 6. fade — whole cell washes in and out */
        .hb-fade {
          width: 100%;
          height: 100%;
          background: color-mix(in srgb, var(--foreground) 5%, transparent);
          opacity: 0;
          animation: hb-fade-kf 6s ease-in-out infinite;
        }
        @keyframes hb-fade-kf {
          0%, 100% { opacity: 0; }
          50% { opacity: 1; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hb-pulse, .hb-scan, .hb-brackets, .hb-ping, .hb-trace, .hb-fade {
            animation: none !important;
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}