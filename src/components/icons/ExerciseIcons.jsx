const iconProps = { fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' }

export function RowIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* seat */}
      <rect x="18" y="26" width="12" height="3" rx="1" />
      {/* body seated */}
      <line x1="24" y1="26" x2="24" y2="16" />
      {/* head */}
      <circle cx="24" cy="13" r="3" />
      {/* legs */}
      <line x1="24" y1="26" x2="14" y2="36" />
      <line x1="24" y1="26" x2="30" y2="36" />
      {/* foot rest */}
      <line x1="10" y1="36" x2="34" y2="36" />
      {/* arms pulling handle */}
      <line x1="24" y1="20" x2="10" y2="22" />
      <circle cx="9" cy="22" r="1.5" />
      {/* handle cable */}
      <line x1="9" y1="22" x2="6" y2="18" />
    </svg>
  )
}

export function JogIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="26" cy="10" r="3" />
      {/* torso leaning forward */}
      <line x1="26" y1="13" x2="22" y2="24" />
      {/* front leg bent */}
      <line x1="22" y1="24" x2="28" y2="34" />
      <line x1="28" y1="34" x2="34" y2="38" />
      {/* back leg extended behind */}
      <line x1="22" y1="24" x2="16" y2="32" />
      <line x1="16" y1="32" x2="12" y2="28" />
      {/* front arm back */}
      <line x1="22" y1="24" x2="16" y2="20" />
      {/* back arm forward */}
      <line x1="22" y1="24" x2="30" y2="18" />
    </svg>
  )
}

export function WalkIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="10" r="3" />
      {/* torso */}
      <line x1="24" y1="13" x2="23" y2="25" />
      {/* front leg */}
      <line x1="23" y1="25" x2="27" y2="35" />
      <line x1="27" y1="35" x2="32" y2="39" />
      {/* back leg */}
      <line x1="23" y1="25" x2="19" y2="33" />
      <line x1="19" y1="33" x2="15" y2="38" />
      {/* arms swinging */}
      <line x1="23" y1="17" x2="16" y2="22" />
      <line x1="23" y1="17" x2="30" y2="21" />
    </svg>
  )
}

export function SquatIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="9" r="3" />
      {/* torso upright */}
      <line x1="24" y1="12" x2="24" y2="22" />
      {/* arms holding dumbbell */}
      <line x1="24" y1="18" x2="18" y2="20" />
      <line x1="24" y1="18" x2="30" y2="20" />
      <rect x="15" y="19" width="6" height="3" rx="1" />
      <rect x="27" y="19" width="6" height="3" rx="1" />
      <line x1="21" y1="20.5" x2="27" y2="20.5" />
      {/* thighs parallel */}
      <line x1="24" y1="22" x2="14" y2="30" />
      <line x1="24" y1="22" x2="34" y2="30" />
      {/* lower legs */}
      <line x1="14" y1="30" x2="12" y2="40" />
      <line x1="34" y1="30" x2="36" y2="40" />
      {/* feet */}
      <line x1="8" y1="40" x2="16" y2="40" />
      <line x1="32" y1="40" x2="40" y2="40" />
    </svg>
  )
}

export function PushUpIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="38" cy="18" r="3" />
      {/* torso flat */}
      <line x1="35" y1="20" x2="14" y2="28" />
      {/* arms bent, lowered */}
      <line x1="35" y1="20" x2="30" y2="26" />
      <line x1="30" y1="26" x2="28" y2="32" />
      {/* legs */}
      <line x1="14" y1="28" x2="10" y2="36" />
      {/* ground */}
      <line x1="6" y1="36" x2="42" y2="36" />
    </svg>
  )
}

export function PlankIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="38" cy="16" r="3" />
      {/* body straight line */}
      <line x1="35" y1="18" x2="10" y2="28" />
      {/* forearms on ground */}
      <line x1="30" y1="22" x2="26" y2="30" />
      <line x1="35" y1="20" x2="31" y2="28" />
      {/* legs */}
      <line x1="10" y1="28" x2="8" y2="34" />
      {/* ground */}
      <line x1="4" y1="34" x2="44" y2="34" />
    </svg>
  )
}

export function CurlIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="9" r="3" />
      {/* torso */}
      <line x1="24" y1="12" x2="24" y2="28" />
      {/* curled arm with dumbbell */}
      <line x1="24" y1="18" x2="32" y2="22" />
      <line x1="32" y1="22" x2="34" y2="16" />
      <rect x="31" y="13" width="6" height="3" rx="1" />
      {/* straight arm down */}
      <line x1="24" y1="18" x2="16" y2="28" />
      <rect x="13" y="27" width="6" height="3" rx="1" />
      {/* legs */}
      <line x1="24" y1="28" x2="20" y2="40" />
      <line x1="24" y1="28" x2="28" y2="40" />
      <line x1="16" y1="40" x2="24" y2="40" />
      <line x1="24" y1="40" x2="32" y2="40" />
    </svg>
  )
}

export function PressIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="8" r="3" />
      {/* torso */}
      <line x1="24" y1="11" x2="24" y2="26" />
      {/* arms overhead */}
      <line x1="24" y1="16" x2="14" y2="8" />
      <line x1="24" y1="16" x2="34" y2="8" />
      <rect x="10" y="5" width="6" height="3" rx="1" />
      <rect x="32" y="5" width="6" height="3" rx="1" />
      {/* legs */}
      <line x1="24" y1="26" x2="20" y2="38" />
      <line x1="24" y1="26" x2="28" y2="38" />
      <line x1="16" y1="38" x2="24" y2="38" />
      <line x1="24" y1="38" x2="32" y2="38" />
    </svg>
  )
}

export function RowDbIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="36" cy="10" r="3" />
      {/* torso hinged forward */}
      <line x1="36" y1="13" x2="20" y2="22" />
      {/* arm rowing up */}
      <line x1="36" y1="18" x2="38" y2="26" />
      <rect x="35" y="25" width="6" height="3" rx="1" />
      {/* arm hanging */}
      <line x1="20" y1="22" x2="18" y2="32" />
      <rect x="15" y="31" width="6" height="3" rx="1" />
      {/* legs */}
      <line x1="20" y1="22" x2="16" y2="36" />
      <line x1="20" y1="22" x2="28" y2="36" />
      <line x1="12" y1="36" x2="20" y2="36" />
      <line x1="24" y1="36" x2="32" y2="36" />
    </svg>
  )
}

export function StepUpIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* step box */}
      <rect x="8" y="30" width="18" height="10" rx="1" />
      {/* head */}
      <circle cx="26" cy="10" r="3" />
      {/* torso */}
      <line x1="26" y1="13" x2="26" y2="24" />
      {/* front leg on box */}
      <line x1="26" y1="24" x2="22" y2="30" />
      {/* back leg */}
      <line x1="26" y1="24" x2="32" y2="32" />
      <line x1="32" y1="32" x2="34" y2="40" />
      {/* arms */}
      <line x1="26" y1="18" x2="20" y2="22" />
      <line x1="26" y1="18" x2="32" y2="20" />
      {/* ground */}
      <line x1="4" y1="40" x2="44" y2="40" />
    </svg>
  )
}

export function DeadliftIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="34" cy="10" r="3" />
      {/* torso hinged at hips */}
      <line x1="34" y1="13" x2="18" y2="22" />
      {/* arms hanging at shins */}
      <line x1="30" y1="16" x2="28" y2="32" />
      <line x1="34" y1="14" x2="32" y2="30" />
      <rect x="24" y="31" width="12" height="3" rx="1" />
      {/* legs */}
      <line x1="18" y1="22" x2="16" y2="36" />
      <line x1="18" y1="22" x2="26" y2="34" />
      <line x1="12" y1="36" x2="20" y2="36" />
      <line x1="22" y1="36" x2="30" y2="36" />
    </svg>
  )
}

export function CalfIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* step edge */}
      <line x1="8" y1="38" x2="40" y2="38" />
      <line x1="8" y1="38" x2="8" y2="44" />
      {/* head */}
      <circle cx="24" cy="8" r="3" />
      {/* torso */}
      <line x1="24" y1="11" x2="24" y2="24" />
      {/* arms holding wall */}
      <line x1="24" y1="16" x2="14" y2="18" />
      <line x1="24" y1="16" x2="34" y2="18" />
      {/* legs on tiptoes */}
      <line x1="24" y1="24" x2="20" y2="36" />
      <line x1="24" y1="24" x2="28" y2="36" />
      {/* feet on tiptoe */}
      <line x1="18" y1="36" x2="22" y2="38" />
      <line x1="26" y1="36" x2="30" y2="38" />
    </svg>
  )
}

export function GluteIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* yoga ball */}
      <circle cx="24" cy="36" r="8" />
      {/* body in bridge: head on floor */}
      <circle cx="10" cy="22" r="3" />
      {/* torso raised */}
      <line x1="10" y1="25" x2="24" y2="22" />
      {/* hips up */}
      <line x1="24" y1="22" x2="30" y2="28" />
      {/* legs to ball */}
      <line x1="30" y1="28" x2="32" y2="30" />
      {/* arms flat */}
      <line x1="12" y1="26" x2="6" y2="30" />
      <line x1="12" y1="26" x2="18" y2="30" />
    </svg>
  )
}

export function CrunchIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* yoga ball */}
      <ellipse cx="24" cy="36" rx="14" ry="8" />
      {/* body crunching up */}
      <circle cx="24" cy="14" r="3" />
      {/* torso curled forward */}
      <path d="M24 17 Q20 24 22 30" />
      {/* lower back on ball */}
      <path d="M22 30 Q24 34 28 32" />
      {/* legs bent, feet flat */}
      <line x1="28" y1="32" x2="34" y2="24" />
      <line x1="34" y1="24" x2="38" y2="32" />
      {/* hands behind ears */}
      <line x1="24" y1="15" x2="20" y2="14" />
      <line x1="24" y1="15" x2="28" y2="14" />
    </svg>
  )
}

export function DeadBugIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* figure on back */}
      {/* head */}
      <circle cx="12" cy="20" r="3" />
      {/* torso */}
      <line x1="15" y1="20" x2="32" y2="22" />
      {/* arm extended overhead */}
      <line x1="18" y1="20" x2="10" y2="12" />
      {/* opposite arm up */}
      <line x1="25" y1="21" x2="38" y2="14" />
      {/* leg extended */}
      <line x1="32" y1="22" x2="42" y2="30" />
      {/* opposite leg bent 90 */}
      <line x1="25" y1="21" x2="22" y2="30" />
      <line x1="22" y1="30" x2="14" y2="30" />
      {/* floor */}
      <line x1="4" y1="36" x2="44" y2="36" />
    </svg>
  )
}

export function StretchIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* seated forward fold */}
      {/* head down */}
      <circle cx="20" cy="22" r="3" />
      {/* torso hinged forward */}
      <line x1="20" y1="25" x2="32" y2="28" />
      {/* arms reaching to feet */}
      <line x1="20" y1="24" x2="36" y2="32" />
      <line x1="20" y1="26" x2="36" y2="34" />
      {/* legs extended */}
      <line x1="32" y1="28" x2="40" y2="32" />
      <line x1="32" y1="30" x2="40" y2="34" />
      {/* feet */}
      <line x1="38" y1="30" x2="42" y2="34" />
      {/* floor */}
      <line x1="6" y1="38" x2="44" y2="38" />
    </svg>
  )
}

export function LateralIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="9" r="3" />
      {/* torso */}
      <line x1="24" y1="12" x2="24" y2="26" />
      {/* arms raised T position */}
      <line x1="24" y1="18" x2="10" y2="16" />
      <line x1="24" y1="18" x2="38" y2="16" />
      {/* dumbbells at ends */}
      <rect x="6" y="14" width="5" height="3" rx="1" />
      <rect x="37" y="14" width="5" height="3" rx="1" />
      {/* legs */}
      <line x1="24" y1="26" x2="20" y2="38" />
      <line x1="24" y1="26" x2="28" y2="38" />
      <line x1="16" y1="38" x2="24" y2="38" />
      <line x1="24" y1="38" x2="32" y2="38" />
    </svg>
  )
}

export function RolloutIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* yoga ball */}
      <circle cx="32" cy="26" r="8" />
      {/* figure kneeling, arms on ball */}
      {/* head */}
      <circle cx="14" cy="18" r="3" />
      {/* torso angled forward */}
      <line x1="14" y1="21" x2="20" y2="28" />
      {/* arms extended to ball */}
      <line x1="16" y1="23" x2="26" y2="22" />
      <line x1="18" y1="26" x2="28" y2="26" />
      {/* knees on ground */}
      <line x1="20" y1="28" x2="20" y2="36" />
      <line x1="22" y1="28" x2="22" y2="36" />
      {/* floor */}
      <line x1="4" y1="36" x2="44" y2="36" />
    </svg>
  )
}

export function SquatPressIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="8" r="3" />
      {/* torso */}
      <line x1="24" y1="11" x2="24" y2="22" />
      {/* arms pressing overhead mid-movement */}
      <line x1="24" y1="16" x2="16" y2="10" />
      <line x1="24" y1="16" x2="32" y2="10" />
      <rect x="12" y="7" width="5" height="3" rx="1" />
      <rect x="31" y="7" width="5" height="3" rx="1" />
      {/* thighs in squat */}
      <line x1="24" y1="22" x2="14" y2="30" />
      <line x1="24" y1="22" x2="34" y2="30" />
      {/* lower legs */}
      <line x1="14" y1="30" x2="12" y2="40" />
      <line x1="34" y1="30" x2="36" y2="40" />
      {/* ground */}
      <line x1="8" y1="40" x2="40" y2="40" />
    </svg>
  )
}

export function RestIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* crescent moon */}
      <path d="M20 10 Q12 18 18 28 Q8 22 10 12 Q14 6 20 10Z" />
      {/* Z's */}
      <text x="26" y="16" fontSize="8" fill={color} stroke="none" fontFamily="sans-serif" fontWeight="bold">Z</text>
      <text x="30" y="24" fontSize="6" fill={color} stroke="none" fontFamily="sans-serif" fontWeight="bold">z</text>
      <text x="33" y="30" fontSize="4" fill={color} stroke="none" fontFamily="sans-serif" fontWeight="bold">z</text>
    </svg>
  )
}

export function PikeIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* yoga ball behind */}
      <circle cx="36" cy="34" r="8" />
      {/* inverted V position */}
      {/* head down */}
      <circle cx="12" cy="22" r="3" />
      {/* arms to floor */}
      <line x1="12" y1="25" x2="14" y2="34" />
      <line x1="14" y1="34" x2="10" y2="34" />
      {/* torso up forming peak */}
      <line x1="12" y1="25" x2="24" y2="14" />
      {/* legs on ball */}
      <line x1="24" y1="14" x2="34" y2="26" />
      {/* ground */}
      <line x1="4" y1="42" x2="44" y2="42" />
    </svg>
  )
}

export function SidePlankIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="38" cy="14" r="3" />
      {/* body diagonal */}
      <line x1="35" y1="16" x2="10" y2="32" />
      {/* top arm raised */}
      <line x1="28" y1="22" x2="30" y2="14" />
      {/* forearm on ground */}
      <line x1="18" y1="27" x2="12" y2="34" />
      {/* ground */}
      <line x1="4" y1="38" x2="44" y2="38" />
    </svg>
  )
}

export function BallPassIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* figure on back */}
      <circle cx="10" cy="18" r="3" />
      {/* torso */}
      <line x1="13" y1="18" x2="30" y2="20" />
      {/* arms up */}
      <line x1="16" y1="18" x2="20" y2="10" />
      {/* legs up */}
      <line x1="30" y1="20" x2="36" y2="12" />
      <line x1="30" y1="22" x2="38" y2="14" />
      {/* ball between hands and feet */}
      <circle cx="28" cy="12" r="5" />
      {/* floor */}
      <line x1="4" y1="34" x2="44" y2="34" />
    </svg>
  )
}

export function MarchIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="9" r="3" />
      {/* torso */}
      <line x1="24" y1="12" x2="24" y2="26" />
      {/* high knee */}
      <line x1="24" y1="26" x2="20" y2="32" />
      <line x1="20" y1="32" x2="22" y2="22" />
      {/* standing leg */}
      <line x1="24" y1="26" x2="28" y2="38" />
      <line x1="24" y1="38" x2="32" y2="38" />
      {/* opposite arm forward */}
      <line x1="24" y1="16" x2="16" y2="22" />
      {/* arm back */}
      <line x1="24" y1="16" x2="32" y2="20" />
    </svg>
  )
}

export function ArnoldIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="9" r="3" />
      {/* torso */}
      <line x1="24" y1="12" x2="24" y2="26" />
      {/* arms mid-rotation press */}
      <line x1="24" y1="17" x2="14" y2="14" />
      <line x1="14" y1="14" x2="12" y2="8" />
      <rect x="8" y="6" width="5" height="3" rx="1" />
      <line x1="24" y1="17" x2="34" y2="13" />
      <line x1="34" y1="13" x2="36" y2="7" />
      <rect x="35" y="5" width="5" height="3" rx="1" />
      {/* rotation arrows */}
      <path d="M16 20 Q14 16 18 14" strokeDasharray="2 2" />
      {/* legs */}
      <line x1="24" y1="26" x2="20" y2="38" />
      <line x1="24" y1="26" x2="28" y2="38" />
      <line x1="16" y1="38" x2="24" y2="38" />
      <line x1="24" y1="38" x2="32" y2="38" />
    </svg>
  )
}

export function TricepIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="34" cy="10" r="3" />
      {/* torso hinged forward */}
      <line x1="34" y1="13" x2="18" y2="22" />
      {/* upper arm parallel to floor */}
      <line x1="30" y1="16" x2="30" y2="24" />
      {/* forearm extended back */}
      <line x1="30" y1="24" x2="38" y2="26" />
      <rect x="36" y="25" width="6" height="3" rx="1" />
      {/* other arm down */}
      <line x1="22" y1="19" x2="22" y2="28" />
      {/* legs */}
      <line x1="18" y1="22" x2="14" y2="36" />
      <line x1="18" y1="22" x2="26" y2="34" />
      <line x1="10" y1="36" x2="18" y2="36" />
      <line x1="22" y1="36" x2="30" y2="36" />
    </svg>
  )
}

export function HipCircleIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* head */}
      <circle cx="24" cy="9" r="3" />
      {/* torso */}
      <line x1="24" y1="12" x2="24" y2="24" />
      {/* hip circle arrow */}
      <path d="M16 26 Q12 20 18 16 Q24 12 30 16 Q36 20 34 26 Q32 32 26 34" />
      <polyline points="24,36 26,34 22,33" />
      {/* legs */}
      <line x1="24" y1="24" x2="20" y2="36" />
      <line x1="24" y1="24" x2="28" y2="36" />
      <line x1="16" y1="36" x2="24" y2="36" />
      <line x1="24" y1="36" x2="32" y2="36" />
    </svg>
  )
}

export function CatCowIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* all fours - cat/cow */}
      {/* head */}
      <circle cx="36" cy="16" r="3" />
      {/* arched back (cat) */}
      <path d="M34 18 Q28 14 22 18 Q16 22 14 20" />
      {/* hands */}
      <line x1="34" y1="20" x2="34" y2="30" />
      <line x1="14" y1="20" x2="14" y2="30" />
      {/* knees */}
      <line x1="34" y1="20" x2="26" y2="28" />
      <line x1="26" y1="28" x2="24" y2="36" />
      <line x1="14" y1="20" x2="18" y2="28" />
      <line x1="18" y1="28" x2="16" y2="36" />
      {/* floor */}
      <line x1="6" y1="36" x2="42" y2="36" />
    </svg>
  )
}

export function FoamRollIcon({ color = '#1A1814' }) {
  return (
    <svg viewBox="0 0 48 48" {...iconProps} stroke={color} strokeWidth={1.8}>
      {/* yoga ball / foam roller */}
      <ellipse cx="24" cy="34" rx="16" ry="8" />
      {/* figure draped over it */}
      <circle cx="36" cy="22" r="3" />
      {/* torso over ball */}
      <path d="M33 24 Q28 26 24 28 Q20 30 16 28" />
      {/* arms hanging */}
      <line x1="32" y1="26" x2="38" y2="32" />
      {/* legs */}
      <line x1="16" y1="28" x2="10" y2="34" />
      <line x1="16" y1="30" x2="8" y2="36" />
    </svg>
  )
}

export const iconMap = {
  row: RowIcon,
  jog: JogIcon,
  walk: WalkIcon,
  squat: SquatIcon,
  pushup: PushUpIcon,
  plank: PlankIcon,
  curl: CurlIcon,
  press: PressIcon,
  row_db: RowDbIcon,
  stepup: StepUpIcon,
  deadlift: DeadliftIcon,
  calf: CalfIcon,
  glute: GluteIcon,
  crunch: CrunchIcon,
  deadbug: DeadBugIcon,
  stretch: StretchIcon,
  lateral: LateralIcon,
  rollout: RolloutIcon,
  squat_press: SquatPressIcon,
  rest: RestIcon,
  pike: PikeIcon,
  side_plank: SidePlankIcon,
  ball_pass: BallPassIcon,
  march: MarchIcon,
  arnold: ArnoldIcon,
  tricep: TricepIcon,
  hip_circle: HipCircleIcon,
  cat_cow: CatCowIcon,
  foam_roll: FoamRollIcon,
}
