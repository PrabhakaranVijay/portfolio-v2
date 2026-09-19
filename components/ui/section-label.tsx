type SectionLabelProps = {
  index: string;
  total: string;
  label: string;
};

export function SectionLabel({
  index,
  total,
  label,
}: SectionLabelProps) {
  return (
    <div className="section-label">
      <span className="section-label-marker" />

      <div className="section-label-content">
        <span className="section-label-bracket">[</span>

        <span className="section-label-index">
          {index}
        </span>

        <span className="section-label-separator">/</span>

        <span className="section-label-total">
          {total}
        </span>

        <span className="section-label-bracket">]</span>

        <span className="section-label-dot">·</span>

        <span className="section-label-name">
          {label}
        </span>
      </div>
    </div>
  );
}
