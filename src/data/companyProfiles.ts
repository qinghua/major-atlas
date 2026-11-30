import { CompanyProfile } from '../types/graph';
import { COMPANY_PROFILES_PART1 } from './companyProfilesPart1';
import { COMPANY_PROFILES_PART2 } from './companyProfilesPart2';

export const COMPANY_PROFILES_MAP: Record<string, CompanyProfile> = {
  ...COMPANY_PROFILES_PART1,
  ...COMPANY_PROFILES_PART2,
};
