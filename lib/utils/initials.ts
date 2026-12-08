export function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/, 3)
    .filter(Boolean)
    .reduce((initials, part) => initials + part.charAt(0), "");
}
