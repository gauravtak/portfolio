// A saved choice wins over the operating system setting
export function resolveMotion(stored: string | null, prefersReducedMotion: boolean): boolean {
  if (stored === "on") return true;
  if (stored === "off") return false;
  return !prefersReducedMotion;
}
