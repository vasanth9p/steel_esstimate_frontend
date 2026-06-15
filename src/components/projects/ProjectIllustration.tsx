/** Stylized building-under-construction preview for project cards */
export function ProjectIllustration() {
  return (
    <svg
      viewBox="0 0 200 120"
      className="h-full w-full"
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <rect width="200" height="120" fill="#fff7ed" />
      <rect x="70" y="35" width="60" height="55" fill="#fdba74" rx="2" />
      <rect x="78" y="42" width="12" height="12" fill="#ffedd5" />
      <rect x="96" y="42" width="12" height="12" fill="#ffedd5" />
      <rect x="114" y="42" width="12" height="12" fill="#ffedd5" />
      <rect x="78" y="58" width="12" height="12" fill="#ffedd5" />
      <rect x="96" y="58" width="12" height="12" fill="#ffedd5" />
      <rect x="114" y="58" width="12" height="12" fill="#ffedd5" />
      <line x1="130" y1="90" x2="130" y2="25" stroke="#78716c" strokeWidth="3" />
      <line x1="130" y1="30" x2="155" y2="45" stroke="#78716c" strokeWidth="2" />
      <line x1="130" y1="40" x2="100" y2="55" stroke="#78716c" strokeWidth="2" />
      <rect x="40" y="75" width="120" height="8" fill="#a8a29e" />
    </svg>
  );
}
