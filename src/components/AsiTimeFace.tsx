import type { CSSProperties } from "react";
import {
  DIAL_MINUTES,
  hourHandAngle,
  minuteHandAngle,
  parseClockTime,
  type AsiTimeMilestone,
} from "@/config/asi-time";

const FACE_RADIUS = 100;
const TRACK_RADIUS = 78;
const LABEL_RADIUS = 116;
const TRACK_LENGTH = 2 * Math.PI * TRACK_RADIUS;

function pointAt(radius: number, degrees: number) {
  const rad = (degrees * Math.PI) / 180;
  return { x: radius * Math.sin(rad), y: -radius * Math.cos(rad) };
}

function anchorFor(degrees: number): "start" | "middle" | "end" {
  const d = ((degrees % 360) + 360) % 360;
  if (d < 10 || d > 350 || (d > 170 && d < 190)) return "middle";
  return d < 180 ? "start" : "end";
}

function sweepStyle(angle: number): CSSProperties {
  return {
    "--asitime-from": "0deg",
    "--asitime-to": `${angle}deg`,
    transform: `rotate(${angle}deg)`,
  } as CSSProperties;
}

export default function AsiTimeFace({
  currentTime,
  milestones,
  label,
}: {
  currentTime: string;
  milestones: readonly AsiTimeMilestone[];
  label: string;
}) {
  const nowMinutes = parseClockTime(currentTime);
  const hourAngle = hourHandAngle(nowMinutes);
  const minuteAngle = minuteHandAngle(nowMinutes);
  const remainingLength = TRACK_LENGTH * (1 - nowMinutes / DIAL_MINUTES);

  const trailStyle = {
    "--asitime-trail-from": `${TRACK_LENGTH}`,
    "--asitime-trail-to": `${remainingLength}`,
    strokeDashoffset: remainingLength,
  } as CSSProperties;

  const ticks = Array.from({ length: 60 }, (_, i) => {
    const hour = i % 5 === 0;
    const angle = i * 6;
    return {
      i,
      hour,
      outer: pointAt(97, angle),
      inner: pointAt(hour ? 87 : 92, angle),
    };
  });

  const numerals = Array.from({ length: 12 }, (_, k) => {
    const hour = k === 0 ? 12 : k;
    return { hour, ...pointAt(64, k * 30) };
  });

  return (
    <svg
      viewBox="-150 -150 300 300"
      className="h-auto w-full max-w-[26rem]"
      role="img"
      aria-label={label}
    >
      <circle
        r={FACE_RADIUS}
        className="fill-ink-900 stroke-ink-600"
        strokeWidth={2}
      />

      {ticks.map(({ i, hour, outer, inner }) => (
        <line
          key={i}
          x1={inner.x}
          y1={inner.y}
          x2={outer.x}
          y2={outer.y}
          className={hour ? "stroke-text-300" : "stroke-ink-500"}
          strokeWidth={hour ? 2 : 1}
          strokeLinecap="round"
        />
      ))}

      {numerals.map(({ hour, x, y }) => (
        <text
          key={hour}
          x={x}
          y={y}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-text-500 text-[10px]"
        >
          {hour}
        </text>
      ))}

      <circle
        r={TRACK_RADIUS}
        fill="none"
        className="stroke-ink-700"
        strokeWidth={8}
      />
      <circle
        r={TRACK_RADIUS}
        fill="none"
        strokeDasharray={`${TRACK_LENGTH} ${TRACK_LENGTH}`}
        transform="rotate(-90)"
        style={trailStyle}
        className="stroke-accent-sand motion-safe:animate-asitime-trail"
        strokeWidth={8}
      />

      {milestones.map((m) => {
        const minutes = parseClockTime(m.time);
        const angle = hourHandAngle(minutes);
        const isFinal = minutes === DIAL_MINUTES;
        const reached = minutes <= nowMinutes;
        const dot = pointAt(TRACK_RADIUS, angle);
        const text = pointAt(LABEL_RADIUS, angle);
        const anchor = anchorFor(angle);
        const labelClass = isFinal
          ? "fill-accent-rose"
          : reached
            ? "fill-accent-sand"
            : "fill-text-100";
        return (
          <g key={m.label}>
            <circle
              cx={dot.x}
              cy={dot.y}
              r={isFinal ? 6 : 5}
              className={
                isFinal
                  ? "fill-accent-rose motion-safe:animate-asitime-pulse"
                  : "fill-ink-900 stroke-text-100"
              }
              strokeWidth={isFinal ? 0 : 2}
            />
            <text
              x={text.x}
              y={isFinal ? text.y - 8 : text.y - 5}
              textAnchor={anchor}
              className={`${labelClass} text-[13px] font-medium tracking-widest`}
            >
              {m.label}
            </text>
            <text
              x={text.x}
              y={isFinal ? text.y + 4 : text.y + 8}
              textAnchor={anchor}
              className="fill-text-300 text-[9px]"
            >
              {m.time}
            </text>
          </g>
        );
      })}

      <g
        style={sweepStyle(hourAngle)}
        className="motion-safe:animate-asitime-sweep"
      >
        <circle
          cx={0}
          cy={-TRACK_RADIUS}
          r={5.5}
          className="fill-accent-sand"
        />
        <line
          x1={0}
          y1={10}
          x2={0}
          y2={-50}
          className="stroke-text-100"
          strokeWidth={6}
          strokeLinecap="round"
        />
      </g>
      <g
        style={sweepStyle(minuteAngle)}
        className="motion-safe:animate-asitime-sweep"
      >
        <line
          x1={0}
          y1={14}
          x2={0}
          y2={-90}
          className="stroke-text-100"
          strokeWidth={3}
          strokeLinecap="round"
        />
      </g>
      <circle r={6} className="fill-text-100" />
      <circle r={2.5} className="fill-ink-900" />
    </svg>
  );
}
