interface WavesProps {
  className?: string;
  strokeColor?: string;
  backgroundColor?: string;
  pointerSize?: number;
}

export function Waves({
  className = "",
  strokeColor = "currentColor",
  backgroundColor = "transparent",
  pointerSize = 0.5
}: WavesProps) {
  const paths = Array.from({ length: 32 }, (_, index) =>
    buildVerticalWavePath(index, 32, 1200, 720)
  );

  return (
    <div
      aria-hidden="true"
      className={`waves-component pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{
        backgroundColor,
        margin: 0,
        padding: 0,
        width: "100%",
        height: "100%",
        overflow: "hidden"
      }}
    >
      <svg
        className="block h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
      >
        {paths.map((path) => (
          <path
            key={path}
            d={path}
            fill="none"
            stroke={strokeColor}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {pointerSize > 0 ? (
        <div
          className="pointer-dot"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            width: `${pointerSize}rem`,
            height: `${pointerSize}rem`,
            background: strokeColor,
            borderRadius: "50%",
            opacity: 0.18,
            transform: "translate3d(-50%, -50%, 0)"
          }}
        />
      ) : null}
    </div>
  );
}

function buildVerticalWavePath(
  index: number,
  total: number,
  width: number,
  height: number
) {
  const x = ((index + 0.5) / total) * width;
  const segments = 18;
  const amplitude = 10 + (index % 5) * 2;
  const frequency = 0.85 + (index % 4) * 0.12;
  const phase = index * 0.7;

  let path = `M ${round(x)} 0`;

  for (let step = 1; step <= segments; step += 1) {
    const y = (step / segments) * height;
    const offset =
      Math.sin(step * frequency + phase) * amplitude +
      Math.cos(step * 0.55 + phase * 0.4) * amplitude * 0.35;
    path += ` L ${round(x + offset)} ${round(y)}`;
  }

  return path;
}

function round(value: number) {
  return Math.round(value * 10) / 10;
}
