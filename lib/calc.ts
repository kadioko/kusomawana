export function factorial(n: number): number {
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

export function combinations(n: number, r: number): number {
  if (r < 0 || r > n) return 0;
  const k = Math.min(r, n - r);
  let result = 1;
  for (let i = 0; i < k; i++) {
    result *= (n - i) / (i + 1);
  }
  return Math.round(result);
}

export function binomialPMF(n: number, p: number, x: number): number {
  return combinations(n, x) * Math.pow(p, x) * Math.pow(1 - p, n - x);
}

export function poissonPMF(lambda: number, x: number): number {
  if (lambda <= 0) return 0;
  return (Math.exp(-lambda) * Math.pow(lambda, x)) / factorial(x);
}

export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const y =
    1 -
    (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) *
      t *
      Math.exp(-ax * ax);
  return sign * y;
}

export function normalCDF(z: number): number {
  return 0.5 * (1 + erf(z / Math.SQRT2));
}

export interface DescriptiveStats {
  n: number;
  sum: number;
  mean: number;
  median: number;
  mode: number[];
  min: number;
  max: number;
  range: number;
  sampleVariance: number;
  sampleSD: number;
  populationVariance: number;
  populationSD: number;
  q1: number;
  q3: number;
  iqr: number;
}

export function descriptiveStats(values: number[]): DescriptiveStats | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const n = sorted.length;
  const sum = sorted.reduce((a, b) => a + b, 0);
  const mean = sum / n;

  const median =
    n % 2 === 1
      ? sorted[(n - 1) / 2]
      : (sorted[n / 2 - 1] + sorted[n / 2]) / 2;

  const counts = new Map<number, number>();
  for (const v of values) counts.set(v, (counts.get(v) ?? 0) + 1);
  const maxCount = Math.max(...counts.values());
  const mode =
    maxCount > 1 ? [...counts.entries()].filter(([, c]) => c === maxCount).map(([v]) => v) : [];

  const q1 = percentile(sorted, 0.25);
  const q3 = percentile(sorted, 0.75);

  const squaredDeviations = values.reduce((acc, v) => acc + (v - mean) ** 2, 0);
  const populationVariance = squaredDeviations / n;
  const sampleVariance = n > 1 ? squaredDeviations / (n - 1) : 0;

  return {
    n,
    sum,
    mean,
    median,
    mode,
    min: sorted[0],
    max: sorted[n - 1],
    range: sorted[n - 1] - sorted[0],
    sampleVariance,
    sampleSD: Math.sqrt(sampleVariance),
    populationVariance,
    populationSD: Math.sqrt(populationVariance),
    q1,
    q3,
    iqr: q3 - q1,
  };
}

function percentile(sorted: number[], p: number): number {
  const pos = p * (sorted.length - 1);
  const lo = Math.floor(pos);
  const hi = Math.ceil(pos);
  return hi === lo ? sorted[lo] : sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
}

export interface RegressionResult {
  n: number;
  meanX: number;
  meanY: number;
  slope: number;
  intercept: number;
  r: number;
  rSquared: number;
  sumX: number;
  sumY: number;
  sumXY: number;
  sumX2: number;
  sumY2: number;
}

export function regression(points: Array<[number, number]>): RegressionResult | null {
  const n = points.length;
  if (n < 2) return null;
  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumX2 = 0;
  let sumY2 = 0;
  for (const [x, y] of points) {
    sumX += x;
    sumY += y;
    sumXY += x * y;
    sumX2 += x * x;
    sumY2 += y * y;
  }
  const denomX = n * sumX2 - sumX * sumX;
  const denomY = n * sumY2 - sumY * sumY;
  if (denomX === 0) return null;
  const slope = (n * sumXY - sumX * sumY) / denomX;
  const meanX = sumX / n;
  const meanY = sumY / n;
  const intercept = meanY - slope * meanX;
  const rDenom = Math.sqrt(denomX * denomY);
  const r = rDenom === 0 ? 0 : (n * sumXY - sumX * sumY) / rDenom;
  return {
    n,
    meanX,
    meanY,
    slope,
    intercept,
    r,
    rSquared: r * r,
    sumX,
    sumY,
    sumXY,
    sumX2,
    sumY2,
  };
}