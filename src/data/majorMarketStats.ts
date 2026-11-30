import { MajorMarketStats } from '../types/graph';
import { MAJOR_MARKET_STATS_PART1 } from './majorMarketStatsPart1';
import { MAJOR_MARKET_STATS_PART2 } from './majorMarketStatsPart2';

export const MAJOR_MARKET_STATS_MAP: Record<string, MajorMarketStats> = {
  ...MAJOR_MARKET_STATS_PART1,
  ...MAJOR_MARKET_STATS_PART2,
};
