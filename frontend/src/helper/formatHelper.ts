export function parseSales(sales: string | null): number {
  if (!sales) return 0;
  const match = sales.match(/([\d,.]+)([KkMm]?)/);
  if (!match) return 0;

  const [_, numStr, suffix] = match;
  let num = parseFloat(numStr.replace(/,/g, ""));
  if (suffix.toUpperCase() === "K") num *= 1000;
  else if (suffix.toUpperCase() === "M") num *= 1_000_000;
  console.log(_, numStr);
  return num;
}
