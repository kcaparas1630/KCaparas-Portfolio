export const announcerId = "site-announcer";

export function announce(message: string): void {
  const announcer = document.getElementById(announcerId);

  if (announcer === null) return;

  announcer.textContent = "";
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}
