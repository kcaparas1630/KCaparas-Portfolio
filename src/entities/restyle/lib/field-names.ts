const plainNames: Record<string, string> = {
  "text.colour": "Text",
  "text.mutedColour": "Muted text",
  "text.fontFamily": "Typeface",
  "background.page": "Page",
  "background.panel": "Panel",
  "border.colour": "Borders",
  "border.radius": "Corners",
  "colours.primary": "Highlight",
  "colours.error": "Red accent",
  motion: "Motion",
};

export function plainFieldName(field: string): string {
  return Object.hasOwn(plainNames, field)
    ? (plainNames[field] ?? field)
    : field;
}
