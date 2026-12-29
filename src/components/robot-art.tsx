// Pixel robots from the DoRoboty.ai design system (docs/design-system/skill/doroboty-ui-ekrany/assets/robots.js).
// 12x12 grids: b = category colour, d = visor, y = yellow eyes, w = light. Decorative illustration; category
// colours are allowed here (illustrations only), never on interface controls.
const GRIDS = {
  A: [
    ".....y......",
    ".....w......",
    "..bbbbbbbb..",
    ".bbbbbbbbbb.",
    ".bddddddddb.",
    ".bddyddyddb.",
    ".bddddddddb.",
    ".bbbbbbbbbb.",
    "..bbbbbbbb..",
    ".bbbbbbbbbb.",
    ".bb.bbbb.bb.",
    ".bb......bb.",
  ],
  B: [
    "............",
    "..bbbbbbbb..",
    ".bbbbbbbbbb.",
    "wbbddddddbbw",
    "wbbdyddydbbw",
    "wbbddddddbbw",
    "wbbdddyydbbw",
    ".bbbbbbbbbb.",
    "..bbbbbbbb..",
    ".bbbbbbbbbb.",
    ".bb......bb.",
    ".bb......bb.",
  ],
  C: [
    ".....yyyy...",
    ".....y......",
    ".....w......",
    "..bbbbbbbb..",
    ".bbbbbbbbbb.",
    ".bbbddddbbb.",
    ".bbddyyddbb.",
    ".bbbddddbbb.",
    ".bbbbbbbbbb.",
    "..bbbbbbbb..",
    "...bb..bb...",
    "...bb..bb...",
  ],
} as const;

type RobotKind = keyof typeof GRIDS;

const COLORS = { d: "#1C1F24", y: "#FFC72C", w: "#EDEAE3" } as const;

const TRIO: { kind: RobotKind; color: string }[] = [
  { kind: "A", color: "#7CC8FF" }, // Build
  { kind: "B", color: "#FF8A6B" }, // Apply
  { kind: "C", color: "#6EE0B0" }, // Lead
];

function robotRects(kind: RobotKind, color: string, offsetX: number) {
  const palette: Record<string, string> = { b: color, ...COLORS };
  return GRIDS[kind].flatMap((row, y) =>
    [...row].flatMap((cell, x) =>
      palette[cell] ? (
        <rect
          key={`${offsetX}-${x}-${y}`}
          x={offsetX + x}
          y={y}
          width="1.02"
          height="1.02"
          fill={palette[cell]}
        />
      ) : (
        []
      ),
    ),
  );
}

const CATEGORY_ROBOT: Record<string, { kind: RobotKind; color: string }> = {
  build: TRIO[0],
  apply: TRIO[1],
  lead: TRIO[2],
};

/** One decorative robot in the colour of a job category (Build / Apply / Lead). */
export function PixelRobot({ category, className }: { category: string; className?: string }) {
  const robot = CATEGORY_ROBOT[category] ?? TRIO[0];
  return (
    <svg viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} aria-hidden="true">
      {robotRects(robot.kind, robot.color, 0)}
    </svg>
  );
}

/** Build / Apply / Lead robots side by side. Pass `label` for a meaningful image, omit it for decoration. */
export function RobotArt({ className, label }: { className?: string; label?: string }) {
  return (
    <svg
      viewBox="0 0 40 12"
      shapeRendering="crispEdges"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {TRIO.map((robot, index) => robotRects(robot.kind, robot.color, index * 14))}
    </svg>
  );
}
