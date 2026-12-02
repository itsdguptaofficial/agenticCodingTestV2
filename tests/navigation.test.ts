import { beforeEach, describe, expect, it, vi } from "vitest";
import { initNavigation } from "../src/scripts/navigation";

function renderNavFixture(): void {
  document.body.innerHTML = `
    <header>
      <button id="nav-toggle" type="button" aria-expanded="false" aria-controls="primary-nav">
        Menu
      </button>
      <nav id="primary-nav" aria-label="Primary navigation">
        <ul>
          <li><a class="nav-link" href="#hero">Overview</a></li>
          <li><a class="nav-link" href="#projects">Projects</a></li>
        </ul>
      </nav>
    </header>
  `;
}

describe("initNavigation", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  it("returns null when required navigation elements are missing", () => {
    const state = initNavigation(document);
    expect(state).toBeNull();
  });

  it("toggles aria-expanded and is-open class on button click", () => {
    renderNavFixture();
    const state = initNavigation(document);
    const toggle = document.getElementById("nav-toggle") as HTMLButtonElement;
    const nav = document.getElementById("primary-nav") as HTMLElement;

    expect(state).not.toBeNull();
    expect(state?.isOpen()).toBe(false);

    toggle.click();
    expect(state?.isOpen()).toBe(true);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");
    expect(nav.classList.contains("is-open")).toBe(true);

    toggle.click();
    expect(state?.isOpen()).toBe(false);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(nav.classList.contains("is-open")).toBe(false);

    state?.destroy();
  });

  it("closes the mobile menu and restores focus on Escape key", () => {
    renderNavFixture();
    const state = initNavigation(document);
    const toggle = document.getElementById("nav-toggle") as HTMLButtonElement;
    const focusSpy = vi.spyOn(toggle, "focus");

    toggle.click();
    expect(state?.isOpen()).toBe(true);

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(state?.isOpen()).toBe(false);
    expect(toggle.getAttribute("aria-expanded")).toBe("false");
    expect(focusSpy).toHaveBeenCalledTimes(1);

    state?.destroy();
  });

  it("ignores Escape key when the menu is already closed", () => {
    renderNavFixture();
    const state = initNavigation(document);
    const toggle = document.getElementById("nav-toggle") as HTMLButtonElement;
    const focusSpy = vi.spyOn(toggle, "focus");

    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    expect(state?.isOpen()).toBe(false);
    expect(focusSpy).not.toHaveBeenCalled();

    state?.destroy();
  });

  it("closes the mobile menu when a navigation link is clicked", () => {
    renderNavFixture();
    const state = initNavigation(document);
    const toggle = document.getElementById("nav-toggle") as HTMLButtonElement;
    const link = document.querySelector(".nav-link") as HTMLAnchorElement;

    toggle.click();
    expect(state?.isOpen()).toBe(true);

    link.click();
    expect(state?.isOpen()).toBe(false);

    state?.destroy();
  });

  it("logs an error and returns null if DOM access throws", () => {
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const brokenRoot = {
      getElementById: () => {
        throw new Error("DOM failure");
      },
    } as unknown as Document;

    const state = initNavigation(brokenRoot);
    expect(state).toBeNull();
    expect(errorSpy).toHaveBeenCalledTimes(1);

    errorSpy.mockRestore();
  });
});
