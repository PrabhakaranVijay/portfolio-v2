const cornerPath =
  "M11 1L11 11L10 11L10 7C10 3.68629 7.31371 1 4 1L0 1L0 0L11 0Z";

function Corner({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const classes = {
    tl: "top-0 left-0",
    tr: "top-0 right-0 rotate-90",
    bl: "bottom-0 left-0 -rotate-90",
    br: "bottom-0 right-0 rotate-180",
  };

  return (
    <svg
      viewBox="0 0 11 11"
      className={`absolute h-[11px] w-[11px] ${classes[position]}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d={cornerPath}
        fill="var(--border)"
      />
    </svg>
  );
}

function CurvyBox({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`pointer-events-none absolute border border-border ${className}`}
    >
      <Corner position="tl" />
      <Corner position="tr" />
      <Corner position="bl" />
      <Corner position="br" />

      {children}
    </div>
  );
}

export function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* =========================================================
          OUTER PAGE GRID
      ========================================================= */}

      <div
        className="
          absolute inset-0
          opacity-70
          bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)]
          bg-[size:102px_102px]
        "
      />

      {/* =========================================================
          MAIN FRAME
      ========================================================= */}

      <div
        className="
          absolute
          left-1/2
          top-0
          h-full
          w-[min(1335px,calc(100vw-32px))]
          -translate-x-1/2
        "
      >
        {/* Main vertical frame */}
        <div className="absolute inset-y-0 left-0 w-px bg-border" />
        <div className="absolute inset-y-0 right-0 w-px bg-border" />

        {/* =====================================================
            102px GRID STRUCTURE
        ===================================================== */}

        {/* horizontal */}
        <div className="absolute left-0 right-0 top-[102px] h-px bg-border" />
        <div className="absolute left-0 right-0 top-[203px] h-px bg-border" />
        <div className="absolute left-0 right-0 top-[304px] h-px bg-border" />
        <div className="absolute left-0 right-0 top-[405px] h-px bg-border" />
        <div className="absolute left-0 right-0 top-[506px] h-px bg-border" />

        {/* vertical */}
        <div className="absolute inset-y-0 left-[102px] w-px bg-border/60" />
        <div className="absolute inset-y-0 left-[203px] w-px bg-border/60" />
        <div className="absolute inset-y-0 left-[304px] w-px bg-border/60" />

        <div className="absolute inset-y-0 right-[102px] w-px bg-border/60" />
        <div className="absolute inset-y-0 right-[203px] w-px bg-border/60" />
        <div className="absolute inset-y-0 right-[304px] w-px bg-border/60" />

        {/* =====================================================
            OUTER CURVED FRAME
        ===================================================== */}

        <CurvyBox
          className="
            left-[-1px]
            right-[-1px]
            top-[102px]
            h-[calc(100%-102px)]
            border-x
            border-y-0
          "
        />

        {/* =====================================================
            LEFT / RIGHT SQUARES
        ===================================================== */}

        <CurvyBox
          className="
            left-0
            top-[102px]
            h-[102px]
            w-[102px]
          "
        />

        <CurvyBox
          className="
            right-0
            top-[102px]
            h-[102px]
            w-[102px]
          "
        />

        {/* =====================================================
            SECOND ROW
        ===================================================== */}

        <CurvyBox
          className="
            left-[102px]
            top-[203px]
            h-[102px]
            w-[102px]
          "
        />

        <CurvyBox
          className="
            right-[102px]
            top-[203px]
            h-[102px]
            w-[102px]
          "
        />

        {/* =====================================================
            THIRD ROW
        ===================================================== */}

        <CurvyBox
          className="
            left-[203px]
            top-[304px]
            h-[102px]
            w-[203px]
          "
        />

        <CurvyBox
          className="
            right-[203px]
            top-[304px]
            h-[102px]
            w-[203px]
          "
        />

        {/* =====================================================
            INNER CENTRAL FRAME
        ===================================================== */}

        <div
          className="
            absolute
            left-1/2
            top-[102px]
            h-[calc(100%-102px)]
            w-[min(708px,calc(100%-408px))]
            -translate-x-1/2
            border-x
            border-border
          "
        >
          {/* top */}
          <div className="absolute left-0 right-0 top-0 h-px bg-border" />

          {/* inner horizontal divisions */}
          <div className="absolute left-0 right-0 top-[102px] h-px bg-border/50" />
          <div className="absolute left-0 right-0 top-[203px] h-px bg-border/50" />
          <div className="absolute left-0 right-0 top-[304px] h-px bg-border/50" />
          <div className="absolute left-0 right-0 top-[405px] h-px bg-border/50" />

          {/* central corner treatment */}
          <Corner position="tl" />
          <Corner position="tr" />
        </div>
      </div>

      {/* =========================================================
          SMALL TECHNICAL MARKS
      ========================================================= */}

      <div className="absolute left-[calc(50%-520px)] top-[190px] hidden h-3 w-3 lg:block">
        <span className="absolute left-0 top-0 h-px w-3 bg-border" />
        <span className="absolute left-0 top-0 h-3 w-px bg-border" />
      </div>

      <div className="absolute right-[calc(50%-520px)] top-[190px] hidden h-3 w-3 lg:block">
        <span className="absolute right-0 top-0 h-px w-3 bg-border" />
        <span className="absolute right-0 top-0 h-3 w-px bg-border" />
      </div>

      {/* Bottom fade */}
      <div
        className="
          absolute
          inset-x-0
          bottom-0
          h-48
          bg-gradient-to-t
          from-background
          to-transparent
        "
      />
    </div>
  );
}