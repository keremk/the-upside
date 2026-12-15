/**
 * A drawn stand-in for a story that has no photograph.
 * The field color is a bar, not a flat fill, and the headline sits on the plate.
 */
export function CoverPlate({ title, color }: { title: string; color: string }) {
  return (
    <span className="cover-plate">
      <svg viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect width="1600" height="1000" fill="#f6efe4" />
        <rect width="36" height="1000" fill={color} />
        <circle cx="430" cy="520" r="230" fill="#f3d7c4" />
        <path
          d="M250 520c40-150 150-230 270-210 90 15 150 90 150 190 0 130-80 210-190 230"
          fill="none"
          stroke="#1a1410"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M360 520c20-70 70-110 130-100 45 8 75 48 75 100 0 70-40 110-100 120"
          fill="none"
          stroke={color}
          strokeWidth="16"
          strokeLinecap="round"
        />
        <path d="M860 300c120 40 220 140 240 280" fill="none" stroke="#0d7a45" strokeWidth="10" strokeLinecap="round" />
        <path
          d="M860 400c90 30 160 100 180 200"
          fill="none"
          stroke="#0d7a45"
          strokeWidth="10"
          strokeLinecap="round"
          opacity="0.7"
        />
        <path d="M860 500c60 20 110 70 120 130" fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" />
        <circle cx="1240" cy="640" r="16" fill="#1a1410" />
        <circle cx="1340" cy="560" r="9" fill={color} />
      </svg>
      <span className="cover-kicker">Drawn for The Upside</span>
      <span className="cover-title">{title}</span>
    </span>
  );
}
