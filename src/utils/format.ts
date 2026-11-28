const formatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 2,
});

export function formatCompactNumber(value: number): string {
  return formatter.format(value);
}

export function formatArea(area: number): string {
  return `${formatCompactNumber(area)} km²`;
}
