// Corevolvix chat launcher: a glossy white sphere with a navy visor,
// brand-blue rim glow and two glowing oval eyes. Animations (blink,
// glance) live in chatbot.css and stop under prefers-reduced-motion.
export function BotMascotIcon({ size = 56, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`bot-mascot ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id="cvx-bot-sphere" cx="36%" cy="28%" r="74%">
          <stop offset="0%" stopColor="var(--white, #ffffff)" />
          <stop offset="55%" stopColor="var(--bot-sphere-mid, #f3f7fb)" />
          <stop offset="100%" stopColor="var(--bot-sphere-shade, #d4e0ec)" />
        </radialGradient>
        <linearGradient id="cvx-bot-rim" x1="8%" y1="8%" x2="95%" y2="96%">
          <stop offset="0%" stopColor="var(--heading-color, #1F41AB)" />
          <stop offset="40%" stopColor="var(--blue, #0280C6)" />
          <stop offset="70%" stopColor="var(--bot-rim-cyan, #5EC8F0)" />
          <stop offset="100%" stopColor="var(--heading-color, #1F41AB)" />
        </linearGradient>
        <clipPath id="cvx-bot-sphere-clip">
          <circle cx="50" cy="48" r="38" />
        </clipPath>
        <filter id="cvx-bot-rim-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="cvx-bot-eye-glow" x="-90%" y="-90%" width="280%" height="280%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="1.7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse className="bot-ground-shadow" cx="50" cy="93" rx="24" ry="3.4" fill="var(--ink, #0F1E4A)" opacity="0.14" />

      <circle cx="50" cy="48" r="38" fill="url(#cvx-bot-sphere)" />
      {/* Soft sheen, clipped to the forehead so it never sits on the visor */}
      <g clipPath="url(#cvx-bot-sphere-clip)">
        <ellipse cx="38" cy="26" rx="16" ry="9" fill="var(--white, #ffffff)" opacity="0.85" />
        <ellipse cx="64" cy="68" rx="15" ry="10" fill="var(--ink, #0F1E4A)" opacity="0.04" />
      </g>

      {/* Glowing visor rim — brand blues and a touch of cyan, no magenta */}
      <rect
        x="20"
        y="32"
        width="60"
        height="36"
        rx="18"
        fill="none"
        stroke="url(#cvx-bot-rim)"
        strokeWidth="5.2"
        filter="url(#cvx-bot-rim-glow)"
      />

      <rect x="22.5" y="34.5" width="55" height="31" rx="15.5" fill="var(--ink, #0F1E4A)" />

      {/* Small glass glint on the upper-left of the visor */}
      <path
        d="M27.5 39.5 Q34 36.2 42 38.2"
        stroke="var(--white, #ffffff)"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />

      <g className="bot-eyes">
        <g className="bot-eye bot-eye-left">
          <ellipse cx="39" cy="50" rx="7.4" ry="8.8" fill="var(--bot-eye-glow, #8fd4f5)" opacity="0.7" filter="url(#cvx-bot-eye-glow)" />
          <ellipse cx="39" cy="50" rx="5.4" ry="7" fill="var(--white, #ffffff)" />
        </g>
        <g className="bot-eye bot-eye-right">
          <ellipse cx="61" cy="50" rx="7.4" ry="8.8" fill="var(--bot-eye-glow, #8fd4f5)" opacity="0.7" filter="url(#cvx-bot-eye-glow)" />
          <ellipse cx="61" cy="50" rx="5.4" ry="7" fill="var(--white, #ffffff)" />
        </g>
      </g>
    </svg>
  );
}
