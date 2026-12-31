/** A print-style isometric plot. Shared paths keep the linework out of the client bundle. */
// OG rendering has no stylesheet, so it needs explicit light-theme colours.
export function GrowthFigure({ staticPalette = false }: { staticPalette?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 480 360"
      width="480"
      height="360"
      className="h-auto w-full text-accent"
      fill="none"
      stroke={staticPalette ? "#096444" : "currentColor"}
      strokeLinejoin="round"
    >
      <defs>
        <pattern id="plot-grid" width="32" height="16" patternUnits="userSpaceOnUse">
          <path d="M0 8 16 0 32 8 16 16Z" opacity=".22" strokeWidth=".7" />
        </pattern>
        <pattern id="plot-hatch" width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 4 4 0" strokeWidth=".8" />
        </pattern>
        <path id="plot-curve" d="M32 248C98 215 85 133 158 150S259 198 336 40" />
        <path id="plot-cross" d="M-5 0H5M0-5V5" />
      </defs>

      {/* Registration marks and the projection plane. */}
      <g opacity=".65">
        <use href="#plot-cross" x="16" y="16" />
        <use href="#plot-cross" x="464" y="16" />
        <use href="#plot-cross" x="16" y="344" />
        <use href="#plot-cross" x="464" y="344" />
      </g>
      <path d="M0 272 336 104 480 176 144 344Z" fill="url(#plot-grid)" stroke="none" />
      <path d="M32 248V80L160 144V312M32 80 160 16M336 40V16M464 104V216" strokeDasharray="3 5" opacity=".55" />
      <circle cx="255" cy="100" r="68" fill={staticPalette ? "#e7592e" : "var(--signal)"} stroke="none" />

      {/* Upper surface, cross-sections, and shaded end face. */}
      <path
        d="M32 248C98 215 85 133 158 150S259 198 336 40L464 104C387 262 359 231 286 214S226 279 160 312Z"
        fill={staticPalette ? "#faf9f4" : "var(--background)"}
      />
      <g strokeWidth="1.15">
        {Array.from({ length: 25 }, (_, i) => (
          <use key={i} href="#plot-curve" x={i * 128 / 24} y={i * 64 / 24} />
        ))}
      </g>
      <path
        d="M32 248l128 64M46.9 238.8l128 64M59.2 228.1l128 64M69.3 216.4l128 64M77.8 204.1l128 64M85.3 191.9l128 64M92.4 180.3l128 64M99.6 169.6l128 64M107.6 160.5l128 64M116.8 153.5l128 64M127.9 149.1l128 64M141.4 147.7l128 64M158 150l128 64M175.4 154.4l128 64M191.2 158.7l128 64M205.8 162.2l128 64M219.5 164.1l128 64M232.6 163.9l128 64M245.5 160.6l128 64M258.5 153.7l128 64M271.9 142.5l128 64M286 126.2l128 64M301.1 104.2l128 64M317.7 75.7l128 64M336 40l128 64"
        strokeWidth=".85"
      />
      <path d="M160 312C226 279 213 197 286 214S387 262 464 104V184L160 336Z" fill="url(#plot-hatch)" />
      <path d="M32 248 160 312V336L32 272Z" fill={staticPalette ? "#096444" : "currentColor"} />
    </svg>
  );
}
