import type { Theme } from "bottega-ui/tokens";

export interface SavedRestyle {
  name: string;
  theme: Theme;
}

export const savedRestyles: SavedRestyle[] = [
  {
    name: "Night train",
    theme: {
      text: {
        colour: "#ece6d6",
        mutedColour: "#b4bcc4",
        fontFamily: "Barlow Condensed",
      },
      background: { page: "#0e1822", panel: "#15212c" },
      colours: { primary: "#7a4a00", error: "#ff8a75" },
    },
  },
  {
    name: "Seaside kiosk",
    theme: {
      text: { colour: "#183a4a", mutedColour: "#3d5a66" },
      background: { page: "#bfe6ec", panel: "#fff7ec" },
      border: { radius: 12 },
      colours: { primary: "#ffc6d3", error: "#b3261e" },
    },
  },
  {
    name: "Field notebook",
    theme: {
      text: {
        colour: "#2b2a1f",
        mutedColour: "#55523f",
        fontFamily: "Martian Mono",
      },
      background: { page: "#d9d3bd", panel: "#f4efdc" },
      border: { radius: 2 },
      colours: { primary: "#a9c48b", error: "#9c2f1b" },
      motion: "reduced",
    },
  },
];
