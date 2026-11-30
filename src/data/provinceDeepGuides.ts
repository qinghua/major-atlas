import { ProvinceCode, ProvinceDeepGuide } from '../types/graph';
import { PROVINCE_DEEP_GUIDES_PART1 } from './provinceDeepGuidesPart1';
import { PROVINCE_DEEP_GUIDES_PART2 } from './provinceDeepGuidesPart2';

export const PROVINCE_DEEP_GUIDES_MAP: Partial<
  Record<ProvinceCode, ProvinceDeepGuide>
> = {
  ...PROVINCE_DEEP_GUIDES_PART1,
  ...PROVINCE_DEEP_GUIDES_PART2,
};
