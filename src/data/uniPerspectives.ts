import { UniversityPerspectives } from '../types/graph';
import { UNI_PERSPECTIVES_PART1 } from './uniPerspectivesPart1';
import { UNI_PERSPECTIVES_PART2 } from './uniPerspectivesPart2';
import { UNI_PERSPECTIVES_PART3 } from './uniPerspectivesPart3';

export const UNI_PERSPECTIVES_MAP: Record<string, UniversityPerspectives> = {
  ...UNI_PERSPECTIVES_PART1,
  ...UNI_PERSPECTIVES_PART2,
  ...UNI_PERSPECTIVES_PART3,
};
