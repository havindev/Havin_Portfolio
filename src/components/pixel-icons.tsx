/**
 * Hand-authored pixel-grid icons (stepped rects, no anti-aliasing) for simple
 * geometric glyphs — crisper and more "chuẩn pixel" than a smooth vector icon
 * in a chunky border. Each cell is drawn with `fill="currentColor"` so the
 * icon tints with the surrounding text color (including the role accent).
 */

function cells(pattern: string[], size: number) {
  const cell = size / pattern[0].length;
  const rects: { x: number; y: number }[] = [];
  pattern.forEach((row, y) => {
    row.split("").forEach((c, x) => {
      if (c === "X") rects.push({ x: x * cell, y: y * cell });
    });
  });
  return { rects, cell };
}

function PixelGrid({
  pattern,
  size = 16,
  className,
}: {
  pattern: string[];
  size?: number;
  className?: string;
}) {
  const { rects, cell } = cells(pattern, size);
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      className={className}
      aria-hidden
    >
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={cell} height={cell} fill="currentColor" />
      ))}
    </svg>
  );
}

const MENU_PATTERN = ["XXXXXXX", ".......", "XXXXXXX", ".......", "XXXXXXX"];

const CLOSE_PATTERN = [
  "X....X",
  ".X..X.",
  "..XX..",
  "..XX..",
  ".X..X.",
  "X....X",
];

const CHEVRON_DOWN_PATTERN = ["XXXXXXX", ".XXXXX.", "..XXX..", "...X..."];

export function PixelMenuIcon(props: { size?: number; className?: string }) {
  return <PixelGrid pattern={MENU_PATTERN} {...props} />;
}

export function PixelCloseIcon(props: { size?: number; className?: string }) {
  return <PixelGrid pattern={CLOSE_PATTERN} {...props} />;
}

export function PixelChevronDownIcon({
  rotate = 0,
  ...props
}: {
  size?: number;
  className?: string;
  rotate?: number;
}) {
  return (
    <span style={{ display: "inline-flex", transform: `rotate(${rotate}deg)` }}>
      <PixelGrid pattern={CHEVRON_DOWN_PATTERN} {...props} />
    </span>
  );
}
