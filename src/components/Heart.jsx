export const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

export default function Heart({ className = "", gradientId = "heartGrad", glow = false }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f3aebf" />
          <stop offset="50%" stopColor="#c0395c" />
          <stop offset="100%" stopColor="#7f1d37" />
        </linearGradient>
        <radialGradient id={gradientId + "-shine"} cx="0.32" cy="0.28" r="0.5">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        {glow && (
          <filter id={gradientId + "-glow"} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        )}
      </defs>
      <g filter={glow ? `url(#${gradientId}-glow)` : undefined}>
        <path d={HEART_PATH} fill={`url(#${gradientId})`} />
        <path d={HEART_PATH} fill={`url(#${gradientId}-shine)`} />
      </g>
    </svg>
  );
}
