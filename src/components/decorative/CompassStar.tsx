interface CompassStarProps {
  className?: string;
}

export function CompassStar({ className }: CompassStarProps) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <title>Compass star</title>
      <path
        d="M100 0 L108 92 L200 100 L108 108 L100 200 L92 108 L0 100 L92 92 Z"
        fill="rgba(212, 160, 23, 0.12)"
      />
      <path
        d="M100 30 L106 94 L170 100 L106 106 L100 170 L94 106 L30 100 L94 94 Z"
        stroke="rgba(212, 160, 23, 0.25)"
        strokeWidth="0.5"
        fill="none"
      />
      <circle
        cx="100"
        cy="100"
        r="60"
        stroke="rgba(212, 160, 23, 0.08)"
        strokeWidth="0.5"
        fill="none"
      />
      <circle
        cx="100"
        cy="100"
        r="85"
        stroke="rgba(212, 160, 23, 0.05)"
        strokeWidth="0.5"
        fill="none"
        strokeDasharray="4 6"
      />
    </svg>
  );
}
