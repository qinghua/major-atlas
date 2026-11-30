import { CareerMarketStats } from '../types/graph';
import { CAREER_MARKET_STATS_PART1 } from './careerMarketStatsPart1';
import { CAREER_MARKET_STATS_PART2 } from './careerMarketStatsPart2';

export const CAREER_MARKET_STATS_MAP: Record<string, CareerMarketStats> = {
  ...CAREER_MARKET_STATS_PART1,
  ...CAREER_MARKET_STATS_PART2,
};
