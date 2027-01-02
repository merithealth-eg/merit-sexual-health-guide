/**
 * Egyptian identity motifs (feat/egyptian-identity, preview only until the
 * owner approves merging).
 *
 * Eye of Horus (wedjat, the left eye) rather than the Eye of Ra (the right,
 * solar/royal eye): Horus's eye stands for protection, healing and
 * wholeness, which fits a community health guide. All motifs are inline SVG
 * — no image requests, negligible weight on low-end Android — and purely
 * decorative, so every one is aria-hidden and unfocusable.
 */

interface MotifProps {
  className?: string;
}

/** Wedjat eye: brow, almond eye, gold iris, teardrop line and spiral curl. */
export function EyeOfHorus({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 72 44"
      className={className}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Brow */}
      <path d="M6 12 C22 3 50 3 66 12" strokeWidth="4" />
      {/* Eye outline */}
      <path d="M8 20 C20 9 52 9 64 20 C52 30 20 30 8 20 Z" strokeWidth="3.5" />
      {/* Iris and pupil */}
      <circle cx="36" cy="19.5" r="6" fill="var(--egypt-gold, #c9972f)" stroke="none" />
      <circle cx="36" cy="19.5" r="2.4" fill="currentColor" stroke="none" />
      {/* Teardrop line */}
      <path d="M27 27.5 V40" strokeWidth="3.5" />
      {/* Spiral curl */}
      <path
        d="M45 27.5 C45 36 52 40 58 37 C63 34.5 61 28 56.5 28.5 C52.5 29 52 33 55 34.5"
        strokeWidth="3"
      />
    </svg>
  );
}

/** Eye of Horus flanked by hairlines, placed before each article. */
export function ArticleEyeMark({ className = '' }: MotifProps) {
  return (
    <div className={`article-eye-mark ${className}`} aria-hidden="true">
      <span className="article-eye-rule" />
      <EyeOfHorus className="eye-of-horus" />
      <span className="article-eye-rule" />
    </div>
  );
}

const NUT_STARS: Array<[number, number, number]> = [
  // [x, y, scale] — scattered under Nut's arched body
  [70, 88, 0.8],
  [105, 62, 1],
  [140, 44, 0.7],
  [178, 34, 1.1],
  [215, 32, 0.75],
  [252, 38, 1],
  [288, 50, 0.7],
  [320, 68, 0.95],
  [345, 92, 0.75],
  [92, 104, 0.6],
  [160, 66, 0.6],
  [232, 60, 0.65],
  [300, 92, 0.6],
  [196, 82, 0.55],
];

const STAR_PATH =
  '0,-6 1.8,-1.8 6,-1.8 2.6,1.2 3.8,5.5 0,2.8 -3.8,5.5 -2.6,1.2 -6,-1.8 -1.8,-1.8';

/**
 * Goddess Nut arched over the world — the pharaonic starry ceiling of
 * Upper Egyptian tombs and temples (e.g. Dendera), drawn as a quiet
 * silhouette band with gold stars. Sits behind hero text at low opacity.
 */
export function NutCeiling({ className }: MotifProps) {
  return (
    <svg
      viewBox="0 0 400 140"
      className={className}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMin slice"
    >
      {/* Arched body */}
      <path
        d="M15 132 C90 18 310 18 385 132 L362 132 C298 44 102 44 38 132 Z"
        fill="currentColor"
      />
      {/* Head resting at one horizon, feet at the other */}
      <circle cx="27" cy="124" r="11" fill="currentColor" />
      <path
        d="M368 118 L382 132 M356 112 L366 132"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      {/* Stars on the ceiling */}
      {NUT_STARS.map(([x, y, s]) => (
        <polygon
          key={`${x}-${y}`}
          points={STAR_PATH}
          transform={`translate(${x} ${y}) scale(${s})`}
          fill="var(--egypt-gold, #c9972f)"
        />
      ))}
    </svg>
  );
}

/** Lotus divider — the Upper Egyptian (southern) emblem flower. */
export function LotusDivider({ className = '' }: MotifProps) {
  return (
    <div className={`lotus-divider ${className}`} aria-hidden="true">
      <span className="article-eye-rule" />
      <svg
        viewBox="0 0 48 26"
        className="lotus-mark"
        aria-hidden="true"
        focusable="false"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        {/* Side petals */}
        <path
          d="M22 22 C14 20 8 14 7 5 C14 7 20 12 22 20 Z"
          fill="var(--egypt-faience, #0e7c86)"
          fillOpacity="0.55"
        />
        <path
          d="M26 22 C34 20 40 14 41 5 C34 7 28 12 26 20 Z"
          fill="var(--egypt-faience, #0e7c86)"
          fillOpacity="0.55"
        />
        {/* Centre petal */}
        <path
          d="M24 3 C19.5 9 19.5 16 24 22 C28.5 16 28.5 9 24 3 Z"
          fill="var(--egypt-gold, #c9972f)"
          fillOpacity="0.8"
        />
        {/* Water line */}
        <path d="M10 24.5 H38" strokeLinecap="round" />
      </svg>
      <span className="article-eye-rule" />
    </div>
  );
}
