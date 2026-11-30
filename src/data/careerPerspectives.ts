import { CareerPerspectives } from '../types/graph';
import { CAREER_PERSPECTIVES_PART1 } from './careerPerspectivesPart1';
import { CAREER_PERSPECTIVES_PART2 } from './careerPerspectivesPart2';

export const CAREER_PERSPECTIVES_MAP: Record<string, CareerPerspectives> = {
  ...CAREER_PERSPECTIVES_PART1,
  ...CAREER_PERSPECTIVES_PART2,
};
