import { UNIVERSITIES } from './universities';
import { MAJORS } from './majors';
import { CAREERS } from './careers';
import { COMPANIES } from './companies';
import {
  UNIVERSITY_MAJOR_EDGES,
  MAJOR_CAREER_EDGES,
  CAREER_COMPANY_EDGES,
} from './relations';
import {
  University,
  Major,
  Career,
  Company,
  NodeType,
  SelectedNode,
  SubjectChoice,
  EdgeStrength,
  PathScope,
} from '../types/graph';

// Lookup maps
export const universityMap = new Map<string, University>(
  UNIVERSITIES.map((u) => [u.id, u])
);
export const majorMap = new Map<string, Major>(MAJORS.map((m) => [m.id, m]));
export const careerMap = new Map<string, Career>(CAREERS.map((c) => [c.id, c]));
export const companyMap = new Map<string, Company>(
  COMPANIES.map((c) => [c.id, c])
);

// Adjacency maps
export const uniToMajors = new Map<string, Set<string>>();
export const majorToUnis = new Map<string, Set<string>>();
export const uniMajorFlagshipSet = new Set<string>();

for (const e of UNIVERSITY_MAJOR_EDGES) {
  if (!uniToMajors.has(e.universityId)) uniToMajors.set(e.universityId, new Set());
  uniToMajors.get(e.universityId)!.add(e.majorId);

  if (!majorToUnis.has(e.majorId)) majorToUnis.set(e.majorId, new Set());
  majorToUnis.get(e.majorId)!.add(e.universityId);

  if (e.isFlagship) {
    uniMajorFlagshipSet.add(`${e.universityId}__${e.majorId}`);
  }
}

export const majorToCareers = new Map<string, Set<string>>();
export const careerToMajors = new Map<string, Set<string>>();
export const majorCareerPrimarySet = new Set<string>();
export const majorCareerStrengthMap = new Map<string, EdgeStrength>();
export const majorCareerNoteMap = new Map<string, string>();

const STRENGTH_RANK: Record<EdgeStrength, number> = {
  主流直通: 3,
  常见转行: 2,
  小众跨界: 1,
};

export function getEdgeStrengthRank(strength?: EdgeStrength): number {
  return strength ? STRENGTH_RANK[strength] : 0;
}

export function getMajorCareerStrength(
  majorId: string,
  careerId: string
): EdgeStrength | undefined {
  return majorCareerStrengthMap.get(`${majorId}__${careerId}`);
}

export function getMajorCareerNote(
  majorId: string,
  careerId: string
): string | undefined {
  return majorCareerNoteMap.get(`${majorId}__${careerId}`);
}

export function matchesPathScope(
  strength: EdgeStrength | undefined,
  scope: PathScope
): boolean {
  if (!strength) return false;
  if (scope === 'all') return true;
  if (scope === 'standard') return strength === '主流直通' || strength === '常见转行';
  return strength === '主流直通';
}

for (const e of MAJOR_CAREER_EDGES) {
  if (!majorToCareers.has(e.majorId)) majorToCareers.set(e.majorId, new Set());
  majorToCareers.get(e.majorId)!.add(e.careerId);

  if (!careerToMajors.has(e.careerId)) careerToMajors.set(e.careerId, new Set());
  careerToMajors.get(e.careerId)!.add(e.majorId);

  const key = `${e.majorId}__${e.careerId}`;
  const prev = majorCareerStrengthMap.get(key);
  if (!prev || STRENGTH_RANK[e.strength] > STRENGTH_RANK[prev]) {
    majorCareerStrengthMap.set(key, e.strength);
  }
  if (e.note) {
    majorCareerNoteMap.set(key, e.note);
  }
  if (e.strength === '主流直通') {
    majorCareerPrimarySet.add(key);
  }
}

export const careerToCompanies = new Map<string, Set<string>>();
export const companyToCareers = new Map<string, Set<string>>();
export const careerCompanyCoreSet = new Set<string>();

for (const e of CAREER_COMPANY_EDGES) {
  if (!careerToCompanies.has(e.careerId)) careerToCompanies.set(e.careerId, new Set());
  careerToCompanies.get(e.careerId)!.add(e.companyId);

  if (!companyToCareers.has(e.companyId)) companyToCareers.set(e.companyId, new Set());
  companyToCareers.get(e.companyId)!.add(e.careerId);

  if (e.isCoreRole) {
    careerCompanyCoreSet.add(`${e.careerId}__${e.companyId}`);
  }
}

export interface ReachableSubgraph {
  universities: Set<string>;
  majors: Set<string>;
  careers: Set<string>;
  companies: Set<string>;
}

/**
 * Helper to fetch careers for a major respecting pathScope,
 * with graceful fallback if a major has zero direct matches in strict mode.
 */
function getScopedCareersForMajor(
  majorId: string,
  scope: PathScope,
  allowFallback: boolean
): string[] {
  const all = Array.from(majorToCareers.get(majorId) ?? []);
  const filtered = all.filter((cid) =>
    matchesPathScope(majorCareerStrengthMap.get(`${majorId}__${cid}`), scope)
  );
  if (filtered.length > 0 || !allowFallback) return filtered;
  return all;
}

/**
 * Helper to fetch majors for a career respecting pathScope,
 * with graceful fallback if a career (e.g. tech-founder) has zero mainstream majors.
 */
function getScopedMajorsForCareer(
  careerId: string,
  scope: PathScope,
  allowFallback: boolean
): string[] {
  const all = Array.from(careerToMajors.get(careerId) ?? []);
  const filtered = all.filter((mid) =>
    matchesPathScope(majorCareerStrengthMap.get(`${mid}__${careerId}`), scope)
  );
  if (filtered.length > 0 || !allowFallback) return filtered;
  return all;
}

/**
 * Given any active node (University, Major, Career, or Company),
 * computes the complete upstream & downstream reachable subgraph across all 4 layers,
 * respecting the chosen PathScope ('mainstream' | 'standard' | 'all').
 */
export function getReachableSubgraph(
  active: SelectedNode | null,
  pathScope: PathScope = 'all'
): ReachableSubgraph | null {
  if (!active) return null;

  const universities = new Set<string>();
  const majors = new Set<string>();
  const careers = new Set<string>();
  const companies = new Set<string>();

  if (active.type === 'university') {
    universities.add(active.id);
    const ms = uniToMajors.get(active.id) ?? new Set();
    ms.forEach((m) => {
      if (pathScope === 'mainstream' && !uniMajorFlagshipSet.has(`${active.id}__${m}`)) {
        return;
      }
      majors.add(m);
      getScopedCareersForMajor(m, pathScope, false).forEach((c) => {
        careers.add(c);
        (careerToCompanies.get(c) ?? new Set()).forEach((co) => {
          if (pathScope === 'mainstream' && !careerCompanyCoreSet.has(`${c}__${co}`)) {
            return;
          }
          companies.add(co);
        });
      });
    });
    // Graceful fallback if a university somehow had 0 flagship edges
    if (majors.size === 0) {
      ms.forEach((m) => {
        majors.add(m);
        getScopedCareersForMajor(m, pathScope, true).forEach((c) => {
          careers.add(c);
          (careerToCompanies.get(c) ?? new Set()).forEach((co) => companies.add(co));
        });
      });
    }
  } else if (active.type === 'major') {
    majors.add(active.id);
    (majorToUnis.get(active.id) ?? new Set()).forEach((u) => {
      if (pathScope === 'mainstream' && !uniMajorFlagshipSet.has(`${u}__${active.id}`)) {
        return;
      }
      universities.add(u);
    });
    if (universities.size === 0) {
      (majorToUnis.get(active.id) ?? new Set()).forEach((u) => universities.add(u));
    }
    getScopedCareersForMajor(active.id, pathScope, true).forEach((c) => {
      careers.add(c);
      (careerToCompanies.get(c) ?? new Set()).forEach((co) => {
        if (pathScope === 'mainstream' && !careerCompanyCoreSet.has(`${c}__${co}`)) {
          return;
        }
        companies.add(co);
      });
    });
  } else if (active.type === 'career') {
    careers.add(active.id);
    (careerToCompanies.get(active.id) ?? new Set()).forEach((co) => {
      if (pathScope === 'mainstream' && !careerCompanyCoreSet.has(`${active.id}__${co}`)) {
        return;
      }
      companies.add(co);
    });
    if (companies.size === 0) {
      (careerToCompanies.get(active.id) ?? new Set()).forEach((co) => companies.add(co));
    }
    getScopedMajorsForCareer(active.id, pathScope, true).forEach((m) => {
      majors.add(m);
      (majorToUnis.get(m) ?? new Set()).forEach((u) => {
        if (pathScope === 'mainstream' && !uniMajorFlagshipSet.has(`${u}__${m}`)) {
          return;
        }
        universities.add(u);
      });
    });
  } else if (active.type === 'company') {
    companies.add(active.id);
    (companyToCareers.get(active.id) ?? new Set()).forEach((c) => {
      if (pathScope === 'mainstream' && !careerCompanyCoreSet.has(`${c}__${active.id}`)) {
        return;
      }
      careers.add(c);
      getScopedMajorsForCareer(c, pathScope, false).forEach((m) => {
        majors.add(m);
        (majorToUnis.get(m) ?? new Set()).forEach((u) => {
          if (pathScope === 'mainstream' && !uniMajorFlagshipSet.has(`${u}__${m}`)) {
            return;
          }
          universities.add(u);
        });
      });
    });
    if (careers.size === 0) {
      (companyToCareers.get(active.id) ?? new Set()).forEach((c) => {
        careers.add(c);
        getScopedMajorsForCareer(c, pathScope, true).forEach((m) => {
          majors.add(m);
          (majorToUnis.get(m) ?? new Set()).forEach((u) => universities.add(u));
        });
      });
    }
  }

  return { universities, majors, careers, companies };
}

/**
 * Checks whether a student's chosen Grade 10 subjects satisfy a major's New Gaokao subject requirement.
 */
export function isMajorEligibleForSubjects(
  major: Major,
  chosenSubjects: SubjectChoice[]
): boolean {
  if (chosenSubjects.length === 0) return true;
  if (major.subjectReq.requiredSubjects.length === 0) return true;
  return major.subjectReq.requiredSubjects.every((req) =>
    chosenSubjects.includes(req)
  );
}

/**
 * Helper to get node display name by type & id.
 */
export function getNodeTitle(type: NodeType, id: string): string {
  switch (type) {
    case 'university':
      return universityMap.get(id)?.name ?? id;
    case 'major':
      return majorMap.get(id)?.name ?? id;
    case 'career':
      return careerMap.get(id)?.name ?? id;
    case 'company':
      return companyMap.get(id)?.name ?? id;
  }
}

export function getMajorAvgMedianSalary(majorId: string): {
  fresh: number;
  fiveYear: number;
  tenYear: number;
} | null {
  const careerIds = Array.from(majorToCareers.get(majorId) ?? []);
  const cs = careerIds
    .map((id) => careerMap.get(id))
    .filter((c): c is Career => Boolean(c));
  if (cs.length === 0) return null;

  const avg = (idx: number) =>
    Math.round(
      cs.reduce((acc, c) => acc + c.salaryCurve[idx].median, 0) / cs.length
    );

  return {
    fresh: avg(0),
    fiveYear: avg(2),
    tenYear: avg(4),
  };
}
