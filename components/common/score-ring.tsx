import { cn } from "@/lib/utils";

interface ScoreRingProps {
  /** 0–100; values outside the range are clamped. */
  percent: number;
  /** Text colour class; the filled arc uses the same colour. */
  toneClassName?: string;
  className?: string;
}

const VIEW_BOX_SIZE = 80;
const STROKE_WIDTH = 6;
const RADIUS = (VIEW_BOX_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function ScoreRing({
  percent,
  toneClassName,
  className,
}: ScoreRingProps) {
  const value = Math.min(100, Math.max(0, Math.round(percent)));
  const center = VIEW_BOX_SIZE / 2;

  return (
    <div
      role="img"
      aria-label={`${value}% match`}
      className={cn("relative size-20", toneClassName, className)}
    >
      <svg
        viewBox={`0 0 ${VIEW_BOX_SIZE} ${VIEW_BOX_SIZE}`}
        className="size-full -rotate-90"
        aria-hidden="true"
      >
        <circle
          cx={center}
          cy={center}
          r={RADIUS}
          fill="none"
          strokeWidth={STROKE_WIDTH}
          className="stroke-border"
        />
        <circle
          cx={center}
          cy={center}
          r={RADIUS}
          fill="none"
          stroke="currentColor"
          strokeWidth={STROKE_WIDTH}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE * (1 - value / 100)}
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-heading-lg font-bold">
        {value}%
      </span>
    </div>
  );
}
