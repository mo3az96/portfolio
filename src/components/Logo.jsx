/**
 * The mark: an "M" drawn twice, one layer offset behind the other.
 * Front layer = the interface, back layer = everything that powers it.
 */
export function Mark({ size = 40, tone = "dark" }) {
  const tile = tone === "dark" ? "var(--ink)" : "var(--white)";
  const front = tone === "dark" ? "var(--white)" : "var(--ink)";
  const d = "M11.5 29.5V12.5L20 21.5L28.5 12.5V29.5";
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className="mark-svg">
      <rect width="40" height="40" rx="11" fill={tile} />
      <path d={d} fill="none" stroke="var(--blue)" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" transform="translate(2.2 2.2)" />
      <path d={d} fill="none" stroke={front} strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ tone = "dark", href = "#top" }) {
  return (
    <a className={`logo logo-${tone}`} href={href} aria-label="Moaz Mohamed, back to top">
      <Mark tone={tone} size={38} />
      <span className="logo-words">
        <span className="logo-name">Moaz Mohamed</span>
        <span className="logo-role">Full-stack developer</span>
      </span>
    </a>
  );
}
