export function notify(message, error = false) {
  window.dispatchEvent(new CustomEvent("studio-notice", { detail: { message, error } }));
}
