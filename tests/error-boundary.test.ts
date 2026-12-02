import { describe, expect, it, vi } from "vitest";
import { runSafely } from "../src/scripts/error-boundary.js";

describe("runSafely", () => {
  it("returns true when the render task succeeds", () => {
    const container = document.createElement("div");
    const result = runSafely(container, () => {
      const p = document.createElement("p");
      p.textContent = "Loaded";
      container.appendChild(p);
    });

    expect(result).toBe(true);
    expect(container.textContent).toBe("Loaded");
  });

  it("logs with console.error and renders fallback UI on error", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const container = document.createElement("div");
    container.textContent = "Partial content";

    const result = runSafely(
      container,
      () => {
        throw new Error("Render boom");
      },
      "Custom fallback",
    );

    expect(result).toBe(false);
    expect(errorSpy).toHaveBeenCalledTimes(1);

    const alert = container.querySelector('[role="alert"]');
    expect(alert?.textContent).toBe("Custom fallback");
    errorSpy.mockRestore();
  });
});
