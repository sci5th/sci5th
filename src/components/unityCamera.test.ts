import { describe, expect, it } from "vitest";
import { CAMERA_LIMITS, createCameraDriver } from "./unityCamera";

const FRAME = 1 / 60;

function setup() {
  const down = new Set<string>();
  const time: Record<string, number> = {};
  const driver = createCameraDriver((key, isDown) => {
    if (isDown) down.add(key);
    else down.delete(key);
  });
  const run = (frames: number) => {
    for (let i = 0; i < frames; i++) {
      driver.step(FRAME);
      for (const key of down) time[key] = (time[key] ?? 0) + FRAME;
    }
  };
  return { driver, down, time, run };
}

describe("unity camera driver", () => {
  it("presses a key for the requested time, then lets go", () => {
    const { driver, down, time, run } = setup();
    driver.move("x", 0.2);
    run(60);
    expect(time.D).toBeCloseTo(0.2, 1);
    expect(down.size).toBe(0);
  });

  it("stops at the limits while a direction is held", () => {
    const { driver, run } = setup();
    driver.hold("z", 1);
    run(600);
    expect(driver.position.z).toBeLessThanOrEqual(CAMERA_LIMITS.z[1] + FRAME);
    expect(driver.position.z).toBeGreaterThan(CAMERA_LIMITS.z[1] - FRAME);
  });

  it("returns every key to balance on reset", () => {
    const { driver, down, time, run } = setup();
    driver.move("x", -0.3);
    driver.move("y", 0.7);
    driver.move("z", -0.3);
    run(200);
    driver.reset();
    run(300);
    expect(down.size).toBe(0);
    for (const [a, b] of [
      ["A", "D"],
      ["W", "S"],
      ["R", "F"],
    ]) {
      expect(Math.abs((time[a] ?? 0) - (time[b] ?? 0))).toBeLessThan(0.03);
    }
  });
});
