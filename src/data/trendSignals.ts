import { NodeType, TrendSignal } from '../types/graph';
import { TREND_SIGNALS_PART1 } from './trendSignalsPart1';
import { TREND_SIGNALS_PART2 } from './trendSignalsPart2';

export const BUILT_IN_TREND_SIGNALS: TrendSignal[] = [
  ...TREND_SIGNALS_PART1,
  ...TREND_SIGNALS_PART2,
].sort((a, b) => b.date.localeCompare(a.date));

export function getAllTrendSignals(
  customSignals: TrendSignal[] = [],
  order: 'desc' | 'asc' = 'desc'
): TrendSignal[] {
  const merged = [...customSignals, ...BUILT_IN_TREND_SIGNALS];
  return merged.sort((a, b) =>
    order === 'desc'
      ? b.date.localeCompare(a.date)
      : a.date.localeCompare(b.date)
  );
}

export function getSignalsForNode(
  type: NodeType,
  id: string,
  customSignals: TrendSignal[] = []
): TrendSignal[] {
  const all = getAllTrendSignals(customSignals, 'desc');
  return all.filter((s) => {
    if (type === 'major') return s.majorIds.includes(id);
    if (type === 'career') return s.careerIds.includes(id);
    if (type === 'university') return Boolean(s.universityIds?.includes(id));
    if (type === 'company') return Boolean(s.companyIds?.includes(id));
    return false;
  });
}
