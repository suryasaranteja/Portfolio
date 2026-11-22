/**
 * A small flat figure facing right. Limbs are separate groups so CSS can animate them
 * (see `.climber` in src/styles/index.css); the pose comes from `data-pose` on a parent.
 */
export default function Climber() {
  return (
    <svg
      viewBox="0 0 44 64"
      width="53"
      height="77"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g className="climber-body">
        <g className="limb arm-back">
          <line x1="22" y1="24" x2="22" y2="35" stroke="#C98A12" strokeWidth="4.5" />
        </g>
        <g className="limb leg-back">
          <line x1="21" y1="40" x2="21" y2="60" stroke="#14213D" strokeWidth="5" />
          <line x1="21" y1="60" x2="26" y2="60" stroke="#14213D" strokeWidth="5" />
        </g>
        <g className="limb leg-front">
          <line x1="23" y1="40" x2="23" y2="60" stroke="#1B3A5C" strokeWidth="5" />
          <line x1="23" y1="60" x2="28" y2="60" stroke="#1B3A5C" strokeWidth="5" />
        </g>
        <rect x="15" y="18" width="14" height="24" rx="6" fill="#F2B134" />
        <g className="limb arm-front">
          <line x1="22" y1="24" x2="22" y2="35" stroke="#F2B134" strokeWidth="4.5" />
          <circle cx="22" cy="36.5" r="2.4" fill="#E8B48F" />
        </g>
        <circle cx="23" cy="10" r="7" fill="#E8B48F" />
        <path d="M16.1 10.6 A7 7 0 0 1 29.9 8.4 C26.5 6.6 22 7.4 19.6 10.2 L18.6 13 C17.4 12.6 16.4 11.8 16.1 10.6 Z" fill="#14213D" />
        <circle cx="26.6" cy="10.4" r="1" fill="#14213D" />
      </g>
    </svg>
  )
}
