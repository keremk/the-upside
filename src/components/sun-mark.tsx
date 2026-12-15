export function SunMark({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="sun-mark">
      <path d="M6 40h52" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 40a16 16 0 0 1 32 0" fill="var(--dawn)" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
