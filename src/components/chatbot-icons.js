// Corevolvix star mascot: a soft, puffy five-point star character with a
// brand-blue gradient body, navy eyes, blush, a small smile and a gold scarf.
// Animations (bob, wobble, blink, glance) live in chatbot.css and are disabled
// under prefers-reduced-motion.
const STAR = "M50.0 18.0 L61.2 38.6 L84.2 42.9 L68.1 59.9 L71.2 83.1 L50.0 73.0 L28.8 83.1 L31.9 59.9 L15.8 42.9 L38.8 38.6Z";

export function StarMascotIcon({ size = 24, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`star-mascot ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="star-body" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#0280C6" />
          <stop offset="100%" stopColor="#1F41AB" />
        </linearGradient>
        <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="65%" stopColor="#ffffff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g className="star-body">
        {/* Soft ground shadow */}
        <ellipse cx="50" cy="93" rx="22" ry="3.2" fill="#0F1E4A" opacity="0.14" className="star-shadow" />

        {/* Puffy body: thick rounded stroke gives the soft 3D silhouette */}
        <path d={STAR} fill="url(#star-body)" stroke="url(#star-body)" strokeWidth="12" strokeLinejoin="round" />
        {/* Soft highlight shading */}
        <ellipse cx="41" cy="36" rx="17" ry="11" fill="url(#star-glow)" transform="rotate(-28 41 36)" />
        <ellipse cx="33" cy="30" rx="4.5" ry="2.2" fill="#ffffff" opacity="0.55" transform="rotate(-40 33 30)" />

        {/* Gold scarf: rounded band across the lower body with a small tail */}
        <path d="M27 67 Q50 77 73 67" stroke="#F5B942" strokeWidth="10" strokeLinecap="round" fill="none" />
        <path d="M27 64.5 Q50 74.5 73 64.5" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        <path d="M60 73 L70 71 L73 86 Q66.500 89.500 61.500 85 Z" fill="#F5B942" />
        <path d="M61 79.500 L71.500 77.500" stroke="#0280C6" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />

        {/* Face */}
        <g className="star-face">
          <g className="star-eyes">
            <g className="star-eye star-eye-left">
              <ellipse cx="40" cy="51" rx="4.6" ry="5.6" fill="#0F1E4A" />
              <circle cx="41.7" cy="48.8" r="1.7" fill="#ffffff" />
            </g>
            <g className="star-eye star-eye-right">
              <ellipse cx="60" cy="51" rx="4.6" ry="5.6" fill="#0F1E4A" />
              <circle cx="61.7" cy="48.8" r="1.7" fill="#ffffff" />
            </g>
          </g>
          <ellipse cx="31.5" cy="59" rx="4.4" ry="2.8" fill="#FF8FA8" opacity="0.6" />
          <ellipse cx="68.5" cy="59" rx="4.4" ry="2.8" fill="#FF8FA8" opacity="0.6" />
          <path d="M45 60.5 Q50 65 55 60.5" stroke="#0F1E4A" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </g>
      </g>
    </svg>
  );
}
