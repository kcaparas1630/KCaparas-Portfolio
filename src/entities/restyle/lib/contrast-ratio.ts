const sixDigitHex = /^#[\da-f]{6}$/i;

export function luminanceOf(colour: string): number {
  const [red = 0, green = 0, blue = 0] = [1, 3, 5].map((start) => {
    const share = Number.parseInt(colour.slice(start, start + 2), 16) / 255;

    return share <= 0.040_45 ? share / 12.92 : ((share + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export function contrastRatio(text: string, page: string): number | undefined {
  if (!sixDigitHex.test(text) || !sixDigitHex.test(page)) return undefined;

  const lighter = Math.max(luminanceOf(text), luminanceOf(page));
  const darker = Math.min(luminanceOf(text), luminanceOf(page));

  return (lighter + 0.05) / (darker + 0.05);
}
