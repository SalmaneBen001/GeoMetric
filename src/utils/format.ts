const formatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 2,
});

export function formatCompactNumber(value: number): string {
  return formatter.format(value);
}

export function formatFullNumber(value: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value);
}

export function formatArea(area: number): string {
  return `${formatCompactNumber(area)} km²`;
}

export function formatPercent(value: unknown, fractionDigits = 1): string {
  const percent = Number(value) * 100;

  if (percent === 0) return "0%";
  if (fractionDigits === 1 && percent < 0.1) return "< 0.1%";

  return `${percent.toFixed(fractionDigits)}%`;
}

export function formatRegion(region: string): string {
  return region.charAt(0).toUpperCase() + region.slice(1);
}
