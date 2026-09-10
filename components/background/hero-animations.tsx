"use client";

export function TransformAnimation() {
  return (
    <svg
      viewBox="0 0 160 160"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* =========================
          CENTER DOT
      ========================== */}
      <g className="animate-[fadeDot_8s_ease-in-out_infinite]">
        <circle
          cx="80"
          cy="80"
          r="3"
          fill="var(--border)"
        />
      </g>

      {/* =========================
          2 x 2 MATRIX
      ========================== */}
      <g className="animate-[matrix2_8s_ease-in-out_infinite]">
        <rect x="58" y="58" width="12" height="12" fill="var(--border)" />
        <rect x="90" y="58" width="12" height="12" fill="var(--border)" />
        <rect x="58" y="90" width="12" height="12" fill="var(--border)" />
        <rect x="90" y="90" width="12" height="12" fill="var(--border)" />
      </g>

      {/* =========================
          4 x 4 MATRIX
      ========================== */}
      <g className="animate-[matrix4_8s_ease-in-out_infinite]">
        <rect x="46" y="46" width="10" height="10" fill="var(--border)" />
        <rect x="68" y="46" width="10" height="10" fill="var(--border)" />
        <rect x="90" y="46" width="10" height="10" fill="var(--border)" />
        <rect x="112" y="46" width="10" height="10" fill="var(--border)" />

        <rect x="46" y="68" width="10" height="10" fill="var(--border)" />
        <rect x="68" y="68" width="10" height="10" fill="var(--border)" />
        <rect x="90" y="68" width="10" height="10" fill="var(--border)" />
        <rect x="112" y="68" width="10" height="10" fill="var(--border)" />

        <rect x="46" y="90" width="10" height="10" fill="var(--border)" />
        <rect x="68" y="90" width="10" height="10" fill="var(--border)" />
        <rect x="90" y="90" width="10" height="10" fill="var(--border)" />
        <rect x="112" y="90" width="10" height="10" fill="var(--border)" />

        <rect x="46" y="112" width="10" height="10" fill="var(--border)" />
        <rect x="68" y="112" width="10" height="10" fill="var(--border)" />
        <rect x="90" y="112" width="10" height="10" fill="var(--border)" />
        <rect x="112" y="112" width="10" height="10" fill="var(--border)" />
      </g>

      {/* =========================
          CODE
      ========================== */}
      <g className="animate-[code_8s_ease-in-out_infinite]">
        <rect
          x="35"
          y="52"
          width="58"
          height="6"
          rx="1"
          fill="var(--border)"
        />

        <rect
          x="35"
          y="64"
          width="42"
          height="6"
          rx="1"
          fill="var(--border)"
        />

        <rect
          x="35"
          y="82"
          width="70"
          height="6"
          rx="1"
          fill="var(--border)"
        />

        <rect
          x="35"
          y="94"
          width="55"
          height="6"
          rx="1"
          fill="var(--border)"
        />

        <rect
          x="35"
          y="112"
          width="35"
          height="6"
          rx="1"
          fill="var(--border)"
        />

        <rect
          x="75"
          y="112"
          width="42"
          height="6"
          rx="1"
          fill="var(--border)"
        />
      </g>

      {/* =========================
          DOTS
      ========================== */}

      <g
        opacity="0.45"
        className="animate-[dots_8s_ease-in-out_infinite]"
        fill="var(--border)"
      >
        <circle cx="40" cy="40" r="1.5" />
        <circle cx="120" cy="40" r="1.5" />
        <circle cx="40" cy="120" r="1.5" />
        <circle cx="120" cy="120" r="1.5" />
      </g>
    </svg>
  );
}

export function NeuralTransform() {
  return (
    <svg
      viewBox="0 0 160 160"
      className="h-full w-full"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* ==================================================
          CONNECTIONS
          These are drawn progressively rather than faded.
      ================================================== */}

      {/* Tree 1 */}
      <path
        d="M80 50V78M80 78L62 96M80 78L98 96"
        className="nt-line nt-tree-line"
      />

      {/* Tree 2 */}
      <path
        d="
          M80 38V58
          M80 58L58 78
          M80 58L102 78
          M58 78L47 106
          M58 78L69 106
          M102 78L91 106
          M102 78L113 106
        "
        className="nt-line nt-tree2-line"
      />

      {/* Neural network */}
      <g className="nt-neural-lines">
        <path d="M45 52L80 42" className="nt-line" />
        <path d="M45 52L80 80" className="nt-line" />
        <path d="M45 108L80 42" className="nt-line" />
        <path d="M45 108L80 80" className="nt-line" />

        <path d="M80 42L115 52" className="nt-line" />
        <path d="M80 42L115 108" className="nt-line" />
        <path d="M80 80L115 52" className="nt-line" />
        <path d="M80 80L115 108" className="nt-line" />
        <path d="M80 108L115 52" className="nt-line" />
        <path d="M80 108L115 108" className="nt-line" />
      </g>

      {/* ==================================================
          PERSISTENT NODES

          These are NOT replaced.

          They physically move between states.
      ================================================== */}

      {[0, 1, 2, 3, 4, 5, 6].map((node) => (
        <rect
          key={node}
          className={`nt-node nt-node-${node}`}
          width="8"
          height="8"
          rx="2"
          fill="var(--border)"
        />
      ))}

      {/* ==================================================
          FINAL DOT
      ================================================== */}

      <rect
        x="76"
        y="76"
        width="8"
        height="8"
        rx="4"
        fill="var(--border)"
        className="nt-final-dot"
      />
    </svg>
  );
}