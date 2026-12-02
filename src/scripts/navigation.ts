const NAV_TOGGLE_ID = "nav-toggle";
const PRIMARY_NAV_ID = "primary-nav";
const NAV_OPEN_CLASS = "is-open";

/**
 * Represent the state and cleanup handle for the navigation menu.
 */
export interface NavigationState {
  isOpen: () => boolean;
  setOpen: (nextOpen: boolean) => void;
  destroy: () => void;
}

/**
 * Initialize responsive navigation behavior and keyboard Escape handling.
 * Returns a state controller when the expected elements exist, or null otherwise.
 */
export function initNavigation(root: Document = document): NavigationState | null {
  try {
    const toggleButton = root.getElementById(NAV_TOGGLE_ID);
    const navElement = root.getElementById(PRIMARY_NAV_ID);

    if (!toggleButton || !navElement) {
      return null;
    }

    const isOpen = (): boolean => toggleButton.getAttribute("aria-expanded") === "true";

    const setOpen = (nextOpen: boolean): void => {
      toggleButton.setAttribute("aria-expanded", String(nextOpen));
      navElement.classList.toggle(NAV_OPEN_CLASS, nextOpen);
    };

    const handleToggleClick = (): void => {
      setOpen(!isOpen());
    };

    const handleKeyDown = (event: KeyboardEvent): void => {
      // Return focus to the toggle button so keyboard users do not lose their place.
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggleButton.focus();
      }
    };

    const handleNavClick = (event: Event): void => {
      const target = event.target as HTMLElement | null;
      if (target && target.closest(".nav-link")) {
        setOpen(false);
      }
    };

    toggleButton.addEventListener("click", handleToggleClick);
    root.addEventListener("keydown", handleKeyDown);
    navElement.addEventListener("click", handleNavClick);

    const destroy = (): void => {
      toggleButton.removeEventListener("click", handleToggleClick);
      root.removeEventListener("keydown", handleKeyDown);
      navElement.removeEventListener("click", handleNavClick);
    };

    return { isOpen, setOpen, destroy };
  } catch (error) {
    console.error("Failed to initialize navigation:", error);
    return null;
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initNavigation(document);
    });
  } else {
    initNavigation(document);
  }
}
