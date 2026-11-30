import React, { useState, useMemo } from 'react';
import {
  Compass,
  Building2,
  Briefcase,
  BookOpen,
  GraduationCap,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';
import { COMPANIES } from '../data/companies';
import { CAREERS } from '../data/careers';
import {
  companyMap,
  careerMap,
  majorMap,
  universityMap,
  companyToCareers,
  careerToMajors,
  majorToUnis,
  careerCompanyCoreSet,
  uniMajorFlagshipSet,
  getMajorCareerStrength,
  getEdgeStrengthRank,
  isMajorEligibleForSubjects,
} from '../data/graphEngine';
import { EdgeStrength, SelectedNode, SubjectChoice } from '../types/graph';

interface ReversePathViewProps {
  chosenSubjects: SubjectChoice[];
  onInspectNode: (node: SelectedNode) => void;
  onJumpToGraph: (node: SelectedNode) => void;
}

const FEATURED_COMPANIES = [
  'nvidia',
  'apple',
  'openai',
  'anthropic',
  'huawei',
  'bytedance',
  'baidu',
  'jd',
  'pdd',
  'deepseek',
  'zhipu-moonshot',
  'tesla',
  'li-auto',
  'dji',
  'unitree',
  'naura',
  'state-grid',
  'catl',
  'byd',
  'united-imaging',
  'mihoyo',
  'game-science',
  'goldman-sachs',
  'citic-sec',
  'mckinsey',
  'pumch',
  'hxkq',
  'asml',
  'casc',
  'avic',
  'junhe',
  'gov-ministries',
];

export const ReversePathView: React.FC<ReversePathViewProps> = ({
  chosenSubjects,
  onInspectNode,
  onJumpToGraph,
}) => {
  const [mode, setMode] = useState<'company' | 'career'>('company');
  const [targetCompanyId, setTargetCompanyId] = useState<string>('nvidia');
  const [targetCareerId, setTargetCareerId] = useState<string>('ai-algo');

  const reverseData = useMemo(() => {
    if (mode === 'company') {
      const company = companyMap.get(targetCompanyId);
      if (!company) return null;

      const careers = Array.from(companyToCareers.get(company.id) ?? [])
        .map((cid) => ({
          career: careerMap.get(cid)!,
          isCore: careerCompanyCoreSet.has(`${cid}__${company.id}`),
        }))
        .filter((x) => Boolean(x.career))
        .sort((a, b) => Number(b.isCore) - Number(a.isCore));

      // Aggregate majors ranked by connection weight & highest path strength to these careers
      const majorScores = new Map<string, number>();
      const majorBestStrength = new Map<string, EdgeStrength>();
      for (const { career, isCore } of careers) {
        const wBase = isCore ? 3 : 1;
        for (const mid of careerToMajors.get(career.id) ?? []) {
          const strength = getMajorCareerStrength(mid, career.id) ?? '常见转行';
          const mult =
            strength === '主流直通' ? 3 : strength === '常见转行' ? 1.5 : 0.4;
          majorScores.set(mid, (majorScores.get(mid) ?? 0) + wBase * mult);
          const prev = majorBestStrength.get(mid);
          if (!prev || getEdgeStrengthRank(strength) > getEdgeStrengthRank(prev)) {
            majorBestStrength.set(mid, strength);
          }
        }
      }
      const majors = Array.from(majorScores.entries())
        .sort((a, b) => {
          const rankDiff =
            getEdgeStrengthRank(majorBestStrength.get(b[0])) -
            getEdgeStrengthRank(majorBestStrength.get(a[0]));
          if (rankDiff !== 0) return rankDiff;
          return b[1] - a[1];
        })
        .slice(0, 12)
        .map(([mid]) => ({
          major: majorMap.get(mid)!,
          strength: majorBestStrength.get(mid) ?? ('常见转行' as EdgeStrength),
        }))
        .filter((x) => Boolean(x.major));

      // Aggregate universities ranked by flagship match to top mainstream majors
      const uniScores = new Map<string, number>();
      for (const { major: m } of majors.slice(0, 8)) {
        for (const uid of majorToUnis.get(m.id) ?? []) {
          const isFlagship = uniMajorFlagshipSet.has(`${uid}__${m.id}`);
          uniScores.set(uid, (uniScores.get(uid) ?? 0) + (isFlagship ? 3 : 1));
        }
      }
      const universities = Array.from(uniScores.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 14)
        .map(([uid]) => universityMap.get(uid)!)
        .filter(Boolean);

      return { company, careers, majors, universities };
    } else {
      const career = careerMap.get(targetCareerId);
      if (!career) return null;

      const majors = Array.from(careerToMajors.get(career.id) ?? [])
        .map((mid) => ({
          major: majorMap.get(mid)!,
          strength:
            getMajorCareerStrength(mid, career.id) ?? ('常见转行' as EdgeStrength),
        }))
        .filter((x) => Boolean(x.major))
        .sort(
          (a, b) =>
            getEdgeStrengthRank(b.strength) - getEdgeStrengthRank(a.strength)
        );

      const uniScores = new Map<string, number>();
      for (const { major: m, strength } of majors) {
        const w = strength === '主流直通' ? 2 : strength === '常见转行' ? 1 : 0.3;
        for (const uid of majorToUnis.get(m.id) ?? []) {
          const isFlagship = uniMajorFlagshipSet.has(`${uid}__${m.id}`);
          uniScores.set(
            uid,
            (uniScores.get(uid) ?? 0) + (isFlagship ? 3 : 1) * w
          );
        }
      }
      const universities = Array.from(uniScores.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 14)
        .map(([uid]) => universityMap.get(uid)!)
        .filter(Boolean);

      return {
        company: null,
        careers: [{ career, isCore: true }],
        majors,
        universities,
      };
    }
  }, [mode, targetCompanyId, targetCareerId]);

  // Summarize required subjects across top recommended majors
  const subjectRecommendation = useMemo(() => {
    if (!reverseData) return '';
    const topMajors = reverseData.majors.slice(0, 6).map((x) => x.major);
    const needPhysChem = topMajors.filter((m) =>
      m.subjectReq.requiredSubjects.includes('物理')
    ).length;
    const needPol = topMajors.filter((m) =>
      m.subjectReq.requiredSubjects.includes('政治')
    ).length;
    if (needPhysChem >= 4) {
      return '强烈建议选择【物理 + 化学】（再配生物/地理/政治），该方向核心对口专业几乎全部要求物化捆绑。';
    }
    if (needPhysChem >= 2) {
      return '该方向既有理工硬核路径（需物+化），也有商科/综合路径（不限选科）；如果物理化学不弱，选物化能保留最大选择权。';
    }
    if (needPol >= 1) {
      return '多数核心专业不限选科，部分方向涉及政治或历史，适合“历史+政治+地理”或“物化政”组合。';
    }
    return '核心对口专业绝大多数【不限选科】，选科可按孩子最容易考高分的优势学科组合来选！';
  }, [reverseData]);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Intro & Selector */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-2">
                <Compass className="w-3.5 h-3.5" />
                以终为始 · 目标倒推向导
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                如果未来想进这家公司或从事这份职业，升学选科与专业该如何规划？
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                选一个你向往的全球公司或理想职业，系统自动为你倒推：对应核心岗位 → 推荐本科专业与选科要求 → 目标梯队高校。
              </p>
            </div>

            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => setMode('company')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  mode === 'company'
                    ? 'bg-white text-rose-700 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                从心仪公司倒推
              </button>
              <button
                onClick={() => setMode('career')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  mode === 'career'
                    ? 'bg-white text-amber-700 shadow-sm'
                    : 'text-slate-600'
                }`}
              >
                从心仪职业倒推
              </button>
            </div>
          </div>

          {mode === 'company' ? (
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">
                  热门目标：
                </span>
                {FEATURED_COMPANIES.map((cid) => {
                  const co = companyMap.get(cid);
                  if (!co) return null;
                  const active = targetCompanyId === cid;
                  return (
                    <button
                      key={cid}
                      onClick={() => setTargetCompanyId(cid)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition ${
                        active
                          ? 'bg-rose-600 text-white border-rose-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-rose-300 hover:bg-rose-50'
                      }`}
                    >
                      {co.name.split(' ')[0]}
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-500">
                  或从全部 {COMPANIES.length} 家全球机构选择：
                </span>
                <select
                  value={targetCompanyId}
                  onChange={(e) => setTargetCompanyId(e.target.value)}
                  className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-medium text-slate-800 outline-none focus:border-rose-400"
                >
                  {COMPANIES.map((co) => (
                    <option key={co.id} value={co.id}>
                      {co.name} ({co.country} · {co.sector})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ) : (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-xs font-semibold text-slate-600">
                选择目标职业：
              </span>
              <select
                value={targetCareerId}
                onChange={(e) => setTargetCareerId(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 font-medium text-slate-800 outline-none focus:border-amber-400"
              >
                {CAREERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.category} · {c.salaryRangeSummary})
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Grade 10 Subject Action Summary Banner */}
        {reverseData && (
          <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-teal-600 to-emerald-600 text-white p-4 shadow-md flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-amber-300" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-teal-100">
                  选科与专业路径关键结论
                </div>
                <div className="text-sm font-semibold mt-0.5">
                  {subjectRecommendation}
                </div>
              </div>
            </div>
            <button
              onClick={() =>
                onJumpToGraph(
                  mode === 'company'
                    ? { type: 'company', id: targetCompanyId }
                    : { type: 'career', id: targetCareerId }
                )
              }
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur text-xs font-semibold transition"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              在全景连线图中查看
            </button>
          </div>
        )}

        {/* 4-Step Reverse Flow Cards */}
        {reverseData && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
            {/* Step 1: Target Destination */}
            <div className="bg-white rounded-2xl border border-rose-200 p-4 shadow-soft flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-rose-700 flex items-center gap-1.5">
                  <Building2 className="w-4 h-4" />
                  终点目标
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 font-semibold">
                  Step 1
                </span>
              </div>
              {reverseData.company ? (
                <div className="space-y-3 flex-1">
                  <button
                    onClick={() =>
                      onInspectNode({
                        type: 'company',
                        id: reverseData.company!.id,
                      })
                    }
                    className="w-full text-left p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 hover:bg-rose-100/70 transition"
                  >
                    <div className="text-base font-extrabold text-slate-900">
                      {reverseData.company.name}
                    </div>
                    <div className="text-xs text-rose-700 mt-1">
                      {reverseData.company.hq} · {reverseData.company.sector}
                    </div>
                    <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                      {reverseData.company.summary}
                    </p>
                  </button>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                    <div className="font-semibold text-slate-900 mb-1">
                      校招偏好：
                    </div>
                    {reverseData.company.hiringPreference}
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                  <div className="text-base font-extrabold text-slate-900">
                    {reverseData.careers[0].career.name}
                  </div>
                  <div className="text-xs text-amber-800 mt-1">
                    {reverseData.careers[0].career.salaryRangeSummary}
                  </div>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    {reverseData.careers[0].career.summary}
                  </p>
                </div>
              )}
            </div>

            {/* Step 2: Core Careers */}
            <div className="bg-white rounded-2xl border border-amber-200 p-4 shadow-soft flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <Briefcase className="w-4 h-4" />
                  对应核心职业 ({reverseData.careers.length})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 font-semibold">
                  Step 2
                </span>
              </div>
              <div className="space-y-2 overflow-y-auto max-h-[440px] custom-scrollbar pr-1">
                {reverseData.careers.map(({ career, isCore }) => (
                  <button
                    key={career.id}
                    onClick={() =>
                      onInspectNode({ type: 'career', id: career.id })
                    }
                    className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 transition"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900">
                        {career.name}
                      </span>
                      {isCore && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold shrink-0">
                          核心岗
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-amber-700 font-medium mt-1">
                      {career.salaryRangeSummary}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-1 line-clamp-2">
                      {career.summary}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Recommended Majors + Subject Req */}
            <div className="bg-white rounded-2xl border border-teal-200 p-4 shadow-soft flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-teal-800 flex items-center gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <BookOpen className="w-4 h-4" />
                  对口大学专业 ({reverseData.majors.length})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 font-semibold">
                  Step 3
                </span>
              </div>
              <div className="space-y-2 overflow-y-auto max-h-[440px] custom-scrollbar pr-1">
                {reverseData.majors.map(({ major: m, strength }) => {
                  const ok = isMajorEligibleForSubjects(m, chosenSubjects);
                  const tierBadge =
                    strength === '主流直通'
                      ? {
                          label: '主流直通',
                          cls: 'bg-emerald-100 text-emerald-800',
                        }
                      : strength === '常见转行'
                      ? {
                          label: '常见转行',
                          cls: 'bg-sky-100 text-sky-800',
                        }
                      : {
                          label: '小众跨界·非首选',
                          cls: 'bg-amber-100 text-amber-900',
                        };
                  return (
                    <button
                      key={m.id}
                      onClick={() => onInspectNode({ type: 'major', id: m.id })}
                      className={`w-full text-left p-3 rounded-xl border transition ${
                        !ok && chosenSubjects.length > 0
                          ? 'border-rose-200 bg-rose-50/40 opacity-80'
                          : strength === '小众跨界'
                          ? 'border-amber-200/80 bg-amber-50/25 hover:border-amber-400'
                          : 'border-slate-200 hover:border-teal-400 hover:bg-teal-50/40'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-slate-900 truncate">
                          {m.name}
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-teal-50 text-teal-800 font-semibold shrink-0">
                          {m.subjectReq.code}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-1 mt-1 text-[11px]">
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${tierBadge.cls}`}
                        >
                          {tierBadge.label}
                        </span>
                        <span className="text-slate-500 truncate">
                          {m.postgradNeed}
                        </span>
                        {chosenSubjects.length > 0 && (
                          <span
                            className={`inline-flex items-center gap-0.5 font-medium shrink-0 ${
                              ok ? 'text-emerald-600' : 'text-rose-600'
                            }`}
                          >
                            {ok ? (
                              <>
                                <CheckCircle2 className="w-3 h-3" /> 符合
                              </>
                            ) : (
                              <>
                                <AlertTriangle className="w-3 h-3" /> 不符
                              </>
                            )}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 mt-1.5 line-clamp-2 italic">
                        张雪峰观点：{m.zhangXuefeng.quoteSummary}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Target Universities */}
            <div className="bg-white rounded-2xl border border-indigo-200 p-4 shadow-soft flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-indigo-800 flex items-center gap-1.5">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <GraduationCap className="w-4 h-4" />
                  重点目标高校 ({reverseData.universities.length})
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-800 font-semibold">
                  Step 4
                </span>
              </div>
              <div className="space-y-2 overflow-y-auto max-h-[440px] custom-scrollbar pr-1">
                {reverseData.universities.map((u) => (
                  <button
                    key={u.id}
                    onClick={() =>
                      onInspectNode({ type: 'university', id: u.id })
                    }
                    className="w-full text-left p-3 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition"
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900">
                        {u.name}
                      </span>
                      <span className="text-[10px] text-slate-500">
                        {u.city}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {u.tiers.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                      <span className="text-[10px] text-slate-500 ml-auto">
                        {u.selectivity}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
