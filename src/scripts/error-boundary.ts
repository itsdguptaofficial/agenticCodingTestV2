/**
 * Run a DOM rendering callback inside a try/catch boundary.
 * Logs errors with console.error and renders a safe fallback message.
 */
export function runSafely(
  container: HTMLElement,
  renderTask: () => void,
  fallbackMessage = "Unable to load this section right now.",
): boolean {
  try {
    renderTask();
    return true;
  } catch (error: unknown) {
    console.error("Section render failed:", error);
    container.replaceChildren();

    const alert = document.createElement("p");
    alert.className = "error-fallback";
    alert.setAttribute("role", "alert");
    alert.textContent = fallbackMessage;
    container.appendChild(alert);
    return false;
  }
}
