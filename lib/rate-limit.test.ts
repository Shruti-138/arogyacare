import { beforeEach, describe, expect, it } from "vitest";
import { clearFailures, isBlocked, recordFailure } from "./rate-limit";

const W = 10 * 60 * 1000;

describe("rate limit", () => {
  beforeEach(() => {
    clearFailures("a");
    clearFailures("b");
  });

  it("does not block before the limit", () => {
    for (let i = 0; i < 4; i++) recordFailure("a", W, 1000);
    expect(isBlocked("a", 5, W, 2000)).toBe(false);
  });

  it("blocks after 5 failures", () => {
    for (let i = 0; i < 5; i++) recordFailure("a", W, 1000);
    expect(isBlocked("a", 5, W, 2000)).toBe(true);
  });

  it("unblocks after the window has passed", () => {
    for (let i = 0; i < 5; i++) recordFailure("a", W, 1000);
    expect(isBlocked("a", 5, W, 1000 + W + 1)).toBe(false);
  });

  it("clears the counter on success", () => {
    for (let i = 0; i < 5; i++) recordFailure("a", W, 1000);
    clearFailures("a");
    expect(isBlocked("a", 5, W, 2000)).toBe(false);
  });

  it("keeps different keys separate", () => {
    for (let i = 0; i < 5; i++) recordFailure("a", W, 1000);
    expect(isBlocked("b", 5, W, 2000)).toBe(false);
  });
});
