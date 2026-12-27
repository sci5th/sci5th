import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  MinusIcon,
  PlusIcon,
} from "@heroicons/react/24/outline";
import type { CameraAxis, CameraDriver } from "./unityCamera";

const BUTTONS: readonly {
  label: string;
  Icon: typeof PlusIcon;
  axis: CameraAxis;
  direction: -1 | 1;
}[] = [
  { label: "Move left", Icon: ArrowLeftIcon, axis: "x", direction: -1 },
  { label: "Move forward", Icon: ArrowUpIcon, axis: "y", direction: 1 },
  { label: "Move back", Icon: ArrowDownIcon, axis: "y", direction: -1 },
  { label: "Move right", Icon: ArrowRightIcon, axis: "x", direction: 1 },
  { label: "Zoom in", Icon: PlusIcon, axis: "z", direction: 1 },
  { label: "Zoom out", Icon: MinusIcon, axis: "z", direction: -1 },
];

// A tap moves the view a little; holding the button keeps it moving.
const TAP: Record<CameraAxis, number> = { x: 0.04, y: 0.12, z: 0.03 };

const STYLE =
  "inline-flex h-9 touch-none select-none items-center justify-center rounded-md border border-line-700 bg-ink-800 text-text-300 transition-colors hover:border-brand-pink hover:text-text-100 focus-visible:text-text-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue";

export default function CameraButtons({
  getDriver,
}: {
  getDriver: () => CameraDriver | null;
}) {
  return (
    <div
      role="group"
      aria-label="Camera"
      className="flex flex-wrap items-center justify-center gap-1.5"
      onContextMenu={(e) => e.preventDefault()}
    >
      {BUTTONS.map(({ label, Icon, axis, direction }) => {
        const stop = () => getDriver()?.hold(axis, 0);
        return (
          <button
            key={label}
            type="button"
            title={label}
            aria-label={label}
            className={`${STYLE} w-9`}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              getDriver()?.move(axis, direction * TAP[axis]);
              getDriver()?.hold(axis, direction);
            }}
            onPointerUp={stop}
            onPointerLeave={stop}
            onPointerCancel={stop}
            onClick={(e) => {
              // Enter or Space on the keyboard: no pointer events came first.
              if (e.detail === 0) {
                getDriver()?.move(axis, direction * TAP[axis] * 2);
              }
            }}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
          </button>
        );
      })}
      <button
        type="button"
        className={`${STYLE} px-3 text-sm`}
        onClick={() => getDriver()?.reset()}
      >
        Reset view
      </button>
    </div>
  );
}
