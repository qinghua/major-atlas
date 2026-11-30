import { MajorPerspectives } from '../types/graph';
import { MAJOR_PERSPECTIVES_PART1 } from './majorPerspectivesPart1';
import { MAJOR_PERSPECTIVES_PART2 } from './majorPerspectivesPart2';

export const MAJOR_PERSPECTIVES_MAP: Record<string, MajorPerspectives> = {
  ...MAJOR_PERSPECTIVES_PART1,
  ...MAJOR_PERSPECTIVES_PART2,
};
