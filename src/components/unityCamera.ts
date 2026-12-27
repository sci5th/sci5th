// Camera control for a Unity build whose source we don't have. The build moves
// its camera a fixed distance per second while a key is held, so we press its
// keys for exact amounts of time. All distances are therefore in key-seconds.

export type CameraAxis = "x" | "y" | "z";
export type CameraMove = Record<CameraAxis, number>;

const AXES: readonly CameraAxis[] = ["x", "y", "z"];

// y is a slide across the floor (W or S alone would also change the zoom).
const KEYS: Record<CameraAxis, { plus: string[]; minus: string[] }> = {
  x: { plus: ["D"], minus: ["A"] },
  y: { plus: ["W", "F"], minus: ["S", "R"] },
  z: { plus: ["R"], minus: ["F"] },
};

/** How far the view may move from the start, so nobody gets lost. */
export const CAMERA_LIMITS: Record<CameraAxis, readonly [number, number]> = {
  x: [-0.5, 0.5],
  y: [-1, 1],
  z: [-0.4, 0.22],
};

/** Share of full key speed while a direction is held. */
const HOLD_SPEED: CameraMove = { x: 0.35, y: 0.9, z: 0.3 };

const MAX_FRAME = 0.34;

export function createCameraDriver(send: (key: string, down: boolean) => void) {
  const position: CameraMove = { x: 0, y: 0, z: 0 };
  const pending: CameraMove = { x: 0, y: 0, z: 0 };
  const held: CameraMove = { x: 0, y: 0, z: 0 };
  const pressed = new Set<string>();
  let zoomFirst = false;

  const add = (axis: CameraAxis, amount: number) => {
    const [min, max] = CAMERA_LIMITS[axis];
    const target = position[axis] + pending[axis] + amount;
    pending[axis] = Math.min(max, Math.max(min, target)) - position[axis];
  };

  return {
    position: position as Readonly<CameraMove>,
    move: add,
    hold(axis: CameraAxis, direction: -1 | 0 | 1) {
      held[axis] = direction;
    },
    reset() {
      for (const axis of AXES) {
        held[axis] = 0;
        pending[axis] = -position[axis];
      }
    },
    /** Call once per animation frame with the frame time in seconds. */
    step(frameSeconds: number) {
      const dt = Math.min(MAX_FRAME, Math.max(0, frameSeconds));
      const wanted = new Set<string>();
      if (dt > 0) {
        for (const axis of AXES) {
          if (held[axis]) add(axis, held[axis] * HOLD_SPEED[axis] * dt);
        }
        const due = AXES.filter((axis) => Math.abs(pending[axis]) >= dt / 2);
        // y and z share the keys R and F, so they take turns.
        if (due.includes("y") && due.includes("z")) {
          due.splice(due.indexOf(zoomFirst ? "y" : "z"), 1);
          zoomFirst = !zoomFirst;
        }
        for (const axis of due) {
          const sign = Math.sign(pending[axis]);
          for (const key of KEYS[axis][sign > 0 ? "plus" : "minus"]) {
            wanted.add(key);
          }
          pending[axis] -= sign * dt;
          position[axis] += sign * dt;
        }
      }
      for (const key of [...pressed]) {
        if (!wanted.has(key)) {
          pressed.delete(key);
          send(key, false);
        }
      }
      for (const key of wanted) {
        if (!pressed.has(key)) {
          pressed.add(key);
          send(key, true);
        }
      }
    },
  };
}

export type CameraDriver = ReturnType<typeof createCameraDriver>;

const KEY_MAP: Record<string, readonly [CameraAxis, -1 | 1]> = {
  KeyW: ["y", 1],
  ArrowUp: ["y", 1],
  KeyS: ["y", -1],
  ArrowDown: ["y", -1],
  KeyA: ["x", -1],
  ArrowLeft: ["x", -1],
  KeyD: ["x", 1],
  ArrowRight: ["x", 1],
  KeyR: ["z", 1],
  Equal: ["z", 1],
  NumpadAdd: ["z", 1],
  KeyF: ["z", -1],
  Minus: ["z", -1],
  NumpadSubtract: ["z", -1],
};

function sendKey(canvas: HTMLCanvasElement, key: string, down: boolean) {
  const keyCode = key.charCodeAt(0);
  canvas.dispatchEvent(
    new KeyboardEvent(down ? "keydown" : "keyup", {
      key: key.toLowerCase(),
      code: `Key${key}`,
      keyCode,
      which: keyCode,
      bubbles: true,
      cancelable: true,
    })
  );
}

/**
 * Connects mouse, wheel and keyboard to the camera. Must run before the build
 * loads: our window listeners then come first and can keep the real key events
 * away from Unity, which would otherwise block them for the whole page.
 */
export function attachUnityCamera(
  canvas: HTMLCanvasElement,
  area: HTMLElement
): { driver: CameraDriver; detach: () => void } {
  const driver = createCameraDriver((key, down) => sendKey(canvas, key, down));
  const stop = new AbortController();
  const capture = { capture: true, signal: stop.signal };
  let active = true;
  let panning = false;
  let dragging = false;

  const onKey = (e: KeyboardEvent) => {
    if (!e.isTrusted) return;
    e.stopImmediatePropagation();
    const move = KEY_MAP[e.code];
    if (!move) return;
    const [axis, direction] = move;
    if (e.type === "keyup") {
      driver.hold(axis, 0);
    } else if (active && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      driver.hold(axis, direction);
    }
  };
  for (const type of ["keydown", "keypress", "keyup"] as const) {
    window.addEventListener(type, onKey, capture);
  }

  const release = () => {
    (["x", "y", "z"] as const).forEach((axis) => driver.hold(axis, 0));
  };
  window.addEventListener("blur", release, { signal: stop.signal });

  window.addEventListener(
    "pointerdown",
    (e) => {
      active = area.contains(e.target as Node);
      if (!active) release();
    },
    capture
  );

  const onMouse = (e: MouseEvent) => {
    if (!e.isTrusted) return;
    if (e.type === "mousedown") {
      if (e.target !== canvas) return;
      if (e.button === 0) dragging = true;
      else {
        panning = e.button === 2;
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      return;
    }
    const box = canvas.getBoundingClientRect();
    if (panning) {
      if (e.type === "mouseup") panning = false;
      else {
        driver.move("x", (-e.movementX / box.width) * 1.4);
        driver.move("y", (e.movementY / box.width) * 5);
      }
      e.stopImmediatePropagation();
      return;
    }
    if (!dragging) return;
    if (e.type === "mouseup") dragging = false;
    // A room dropped outside the frame would disappear, so keep it inside.
    const x = Math.min(box.right - 4, Math.max(box.left + 4, e.clientX));
    const y = Math.min(box.bottom - 4, Math.max(box.top + 4, e.clientY));
    if (x === e.clientX && y === e.clientY) return;
    e.stopImmediatePropagation();
    canvas.dispatchEvent(
      new MouseEvent(e.type, {
        clientX: x,
        clientY: y,
        button: e.button,
        buttons: e.buttons,
        bubbles: true,
        cancelable: true,
      })
    );
  };
  for (const type of ["mousedown", "mousemove", "mouseup"] as const) {
    window.addEventListener(type, onMouse, capture);
  }
  canvas.addEventListener("contextmenu", (e) => e.preventDefault(), {
    signal: stop.signal,
  });

  window.addEventListener(
    "wheel",
    (e) => {
      if (e.target !== canvas) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      const pixels = e.deltaMode === 1 ? e.deltaY * 33 : e.deltaY;
      driver.move("z", Math.min(120, Math.max(-120, -pixels)) * 0.0004);
    },
    { ...capture, passive: false }
  );

  let last = 0;
  let frame = requestAnimationFrame(function tick(now) {
    driver.step(last ? (now - last) / 1000 : 0);
    last = now;
    frame = requestAnimationFrame(tick);
  });

  return {
    driver,
    detach() {
      cancelAnimationFrame(frame);
      stop.abort();
    },
  };
}
