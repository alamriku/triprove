/** Closed polar curve like the engraved rosettes on passports and banknotes. */
export function rosettePath(petals: number, depth: number, radius = 100): string {
  const steps = petals * 24;
  const points: string[] = [];
  for (let i = 0; i < steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const wave = (1 + Math.cos(petals * t)) / 2;
    const ripple = Math.sin(petals * 2 * t) * 0.05;
    const r = radius * (1 - depth + depth * wave + ripple * depth);
    points.push(`${(r * Math.cos(t)).toFixed(1)} ${(r * Math.sin(t)).toFixed(1)}`);
  }
  return `M${points.join('L')}Z`;
}
