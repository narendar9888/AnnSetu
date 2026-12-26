// Deterministic SVG QR matrix for pickup / delivery verification badges
export function QRCodeBadge({ code = 'FR-0000', size = 84 }) {
  const grid = 9;
  const cells = [];
  let seed = 0;
  for (let i = 0; i < code.length; i += 1) {
    seed = (seed * 31 + code.charCodeAt(i)) % 999983;
  }

  for (let r = 0; r < grid; r += 1) {
    for (let c = 0; c < grid; c += 1) {
      const isCorner =
        (r < 3 && c < 3) || (r < 3 && c >= grid - 3) || (r >= grid - 3 && c < 3);
      const val = (seed + r * 17 + c * 29 + r * c) % 3;
      if (isCorner || val === 0) {
        cells.push({ r, c });
      }
    }
  }

  return (
    <div className="inline-flex flex-col items-center gap-1.5 rounded-2xl border border-[#14532D]/15 bg-white p-2.5 shadow-sm">
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${grid} ${grid}`}
        className="rounded-md"
        aria-label={`QR verification code ${code}`}
      >
        <rect width={grid} height={grid} fill="#FFFFFF" />
        {cells.map((cell) => (
          <rect
            key={`${cell.r}-${cell.c}`}
            x={cell.c + 0.12}
            y={cell.r + 0.12}
            width={0.76}
            height={0.76}
            rx={0.14}
            fill="#14532D"
          />
        ))}
      </svg>
      <span className="font-mono text-[10px] font-semibold text-[#14532D] tracking-wide">
        {code}
      </span>
    </div>
  );
}
