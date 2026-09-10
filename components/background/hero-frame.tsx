// const cornerPath =
//   "M11 1L11 11L10 11L10 7C10 3.68629 7.31371 1 4 1L0 1L0 0L11 0Z";

// export function HeroFrame() {
//   return (
//     <>
//       {/* Main centered frame */}
//       <div className="hero-frame">
//         <div className="hero-frame-inner" />

//         {/* Top corners */}
//         <HeroCorner className="left-0 top-0" />
//         <HeroCorner className="right-0 top-0 rotate-90" />

//         {/* Bottom corners */}
//         <HeroCorner className="bottom-0 left-0 -rotate-90" />
//         <HeroCorner className="bottom-0 right-0 rotate-180" />
//       </div>

//       {/* Center horizontal guide */}
//       <div className="absolute left-0 right-0 top-[90px] h-px bg-foreground/[0.08]" />

//       {/* Center vertical guides */}
//       <div className="absolute bottom-0 left-[max(16px,calc(50%-667px))] top-[90px] w-px bg-foreground/[0.08]" />
//       <div className="absolute bottom-0 right-[max(16px,calc(50%-667px))] top-[90px] w-px bg-foreground/[0.08]" />

//       {/* Center cell markers */}
//       <div className="hero-frame-marker hero-frame-marker-left" />
//       <div className="hero-frame-marker hero-frame-marker-right" />
//     </>
//   );
// }

// function HeroCorner({ className }: { className: string }) {
//   return (
//     <svg
//       fill="none"
//       height="21"
//       viewBox="0 0 22 21"
//       width="22"
//       xmlns="http://www.w3.org/2000/svg"
//       className={`absolute ${className}`}
//     >
//       <path
//         d={cornerPath}
//         fill="var(--foreground)"
//         fillOpacity="0.12"
//       />
//     </svg>
//   );
// }