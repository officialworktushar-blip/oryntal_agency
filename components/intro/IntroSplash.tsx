export default function BrandLogo() {
  return (
    <svg
      className="brand-logo"
      viewBox="0 0 430 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Qryntal"
    >
      <defs>
        <linearGradient
          id="brand-q-ring"
          x1="36"
          y1="30"
          x2="132"
          y2="124"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#6D28D9" />
          <stop offset="1" stopColor="#7C3AED" />
        </linearGradient>
        <linearGradient
          id="brand-q-tail"
          x1="98"
          y1="106"
          x2="152"
          y2="142"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#7C3AED" />
          <stop offset="1" stopColor="#C4B5FD" />
        </linearGradient>
        <filter
          id="brand-q-depth"
          x="-40%"
          y="-40%"
          width="180%"
          height="180%"
        >
          <feDropShadow
            dx="0"
            dy="5"
            stdDeviation="5"
            floodColor="#4C1D95"
            floodOpacity="0.28"
          />
        </filter>
        <filter
          id="brand-word-depth"
          x="-10%"
          y="-30%"
          width="130%"
          height="170%"
        >
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="2.5"
            floodColor="#2F1C6A"
            floodOpacity="0.28"
          />
        </filter>
      </defs>

      <g className="brand-logo__mark">
        <circle
          cx="80"
          cy="74"
          r="46"
          fill="none"
          stroke="url(#brand-q-ring)"
          strokeWidth="17"
          filter="url(#brand-q-depth)"
        />
        <circle
          cx="80"
          cy="74"
          r="46"
          fill="none"
          stroke="rgba(255,255,255,0.24)"
          strokeWidth="2"
        />
        <circle
          cx="128"
          cy="28"
          r="10"
          fill="#7C3AED"
          filter="url(#brand-q-depth)"
        />
        <path
          d="M100 108 L148 138"
          stroke="url(#brand-q-tail)"
          strokeWidth="18"
          strokeLinecap="round"
          filter="url(#brand-q-depth)"
        />
        <path
          d="M105 107 L147 134"
          stroke="rgba(255,255,255,0.3)"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      <text
        className="brand-logo__word"
        x="150"
        y="102"
        fill="#18181B"
        fontSize="80"
        fontWeight={800}
        letterSpacing="-3.2"
        filter="url(#brand-word-depth)"
      >
        ryntal
      </text>
    </svg>
  );
}
