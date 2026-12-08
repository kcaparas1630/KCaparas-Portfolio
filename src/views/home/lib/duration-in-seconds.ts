export function durationInSeconds(duration: string): number {
  const amount = Number.parseFloat(duration);

  return duration.trim().endsWith("ms") ? amount / 1000 : amount;
}
