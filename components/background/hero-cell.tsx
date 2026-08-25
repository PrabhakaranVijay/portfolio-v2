type HeroCellVariant =
  | "pulse"
  | "scan"
  | "brackets"
  | "ping"
  | "trace"
  | "fade"
  | "orbit"
  | "none";

type HeroCellProps = {
  index: number;
  variant: HeroCellVariant;
};

export function HeroCell({ index, variant }: HeroCellProps) {
  /*
   * Deterministic delays instead of Math.random().
   * This prevents the animation from changing every render.
   */
  const delay = `${(index % 13) * -0.35}s`;

  return (
    <div className="hero-cell">
      <div
        className={`hero-cell-animation hero-cell-${variant}`}
        style={{
          animationDelay: delay,
        }}
      />

      {/* Tiny technical marker */}
      {index % 17 === 0 && (
        <span
          className="hero-cell-marker"
          style={{
            animationDelay: `${(index % 5) * 0.4}s`,
          }}
        />
      )}
    </div>
  );
}