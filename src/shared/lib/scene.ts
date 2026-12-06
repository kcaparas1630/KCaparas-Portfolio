export interface WordPoint {
  x: number;
  y: number;
  scale: number;
}

export const wordPoints = new Map<string, WordPoint>();

export const fallProgress = new Map<string, number>();
