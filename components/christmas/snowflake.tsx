/** Six-armed snowflake, drawn in the current text color. */
export function Snowflake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" aria-hidden>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} transform={`rotate(${angle} 50 50)`} d="M50 50V6M50 32l-11-10M50 32l11-10M50 18l-7-7M50 18l7-7" />
      ))}
    </svg>
  );
}
