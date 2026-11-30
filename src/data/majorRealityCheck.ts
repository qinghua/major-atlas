import { RealityCheckPerspective } from '../types/graph';
import { MAJOR_REALITY_CHECK_PART1 } from './majorRealityCheckPart1';
import { MAJOR_REALITY_CHECK_PART2 } from './majorRealityCheckPart2';

export const MAJOR_REALITY_CHECK_MAP: Record<string, RealityCheckPerspective> = {
  ...MAJOR_REALITY_CHECK_PART1,
  ...MAJOR_REALITY_CHECK_PART2,
};
