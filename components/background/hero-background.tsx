import { NeuralTransform, TransformAnimation } from "./hero-animations";
import { AsciiFluid } from "./ascii-fluid";

const cornerPath =
  "M11 1L11 11L10 11L10 7C10 3.68629 7.31371 1 4 1L0 1L0 0L11 0Z";

function Corner({
  position,
}: {
  position: "tl" | "tr" | "bl" | "br";
}) {
  const classes = {
    tl: "top-0 left-0 -rotate-90",
    tr: "top-0 right-0 rotate-0",
    bl: "bottom-0 left-0 rotate-180",
    br: "bottom-0 right-0 rotate-90",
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

export function CurvyBox({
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
            OUTSIDE SQUARES
        ===================================================== */}

        <CurvyBox className="left-[-121.545px] top-0 w-[121.545px] h-[243.09px]" />
        <CurvyBox className="left-[-121.545px] top-[243.09px] w-[121.545px] h-[243.09px]" />
        <CurvyBox className="left-[-121.545px] top-[486.18px] w-[121.545px] h-[243.09px]" />

        <CurvyBox className="right-[-121.545px] top-0 w-[121.545px] h-[243.09px]" />
        <CurvyBox className="right-[-121.545px] top-[243.09px] w-[121.545px] h-[243.09px]" />
        <CurvyBox className="right-[-121.545px] top-[486.18px] w-[121.545px] h-[243.09px]" />

        <CurvyBox className="left-[-243.09px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[-243.09px] top-[121.545px] w-[121.545px] h-[486.18px]" />
        <CurvyBox className="left-[-243.09px] top-[607.725px] w-[121.545px] h-[121.545px]" />

        <CurvyBox className="right-[-243.09px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="right-[-243.09px] top-[121.545px] w-[121.545px] h-[486.18px]" />
        <CurvyBox className="right-[-243.09px] top-[607.725px] w-[121.545px] h-[121.545px]" />

        {/* =====================================================
            INSIDE SQUARES
        ===================================================== */}
        <CurvyBox className="left-0 top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[121.545px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[243.09px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[364.635px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[486.18px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[607.725px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[729.27px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[850.815px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[972.36px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1093.905px] top-0 w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1215.45px] top-0 w-[121.545px] h-[121.545px]" />


        <CurvyBox className="left-0 top-[121.545px] w-[121.545px] h-[121.545px]">
          <div className="absolute inset-4">
            <TransformAnimation />
          </div>
        </CurvyBox>
        <CurvyBox className="left-[121.545px] top-[121.545px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1093.905px] top-[121.545px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1215.45px] top-[121.545px] w-[121.545px] h-[121.545px]" />


        <CurvyBox className="left-0 top-[243.09px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[121.545px] top-[243.09px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1093.905px] top-[243.09px] w-[121.545px] h-[121.545px]">
          <div className="absolute inset-4">
            <NeuralTransform />
          </div>
        </CurvyBox>
        <CurvyBox className="left-[1215.45px] top-[243.09px] w-[121.545px] h-[121.545px]" />


        <CurvyBox className="left-0 top-[364.635px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[121.545px] top-[364.635px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1093.905px] top-[364.635px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1215.45px] top-[364.635px] w-[121.545px] h-[121.545px]" />


        <CurvyBox className="left-0 top-[486.18px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[121.545px] top-[486.18px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1093.905px] top-[486.18px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1215.45px] top-[486.18px] w-[121.545px] h-[121.545px]" />



        <CurvyBox className="left-0 top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[121.545px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[243.09px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[364.635px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[486.18px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[607.725px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[729.27px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[850.815px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[972.36px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1093.905px] top-[607.725px] w-[121.545px] h-[121.545px]" />
        <CurvyBox className="left-[1215.45px] top-[607.725px] w-[121.545px] h-[121.545px]" /> 

        <CurvyBox className="left-[243.09px] top-[121.545px] w-[850.815px] h-[486.18px]">
          <div className="absolute inset-4">
            <AsciiFluid />
          </div>
        </CurvyBox>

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