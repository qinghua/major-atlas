import React, { useState, useMemo } from 'react';
import {
  Scale,
  Plus,
  X,
  TrendingUp,
  Quote,
  BookOpen,
  Briefcase,
  GraduationCap,
  MapPin,
  Layers,
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { UNIVERSITIES } from '../data/universities';
import { MAJORS } from '../data/majors';
import { CAREERS } from '../data/careers';
import {
  universityMap,
  majorMap,
  careerMap,
  getMajorAvgMedianSalary,
} from '../data/graphEngine';
import {
  ABZPlan,
  GradeStage,
  ProvinceCode,
  SelectedNode,
} from '../types/graph';
import {
  estimateAfterTaxWan,
  formatMonthlyFromAnnualWan,
} from '../utils/salaryCalc';
import {
  classifyProvinceMatchTier,
  estimateProvinceRankFromScore,
  getUniversityProvinceAdmission,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import { GRADE_STAGE_MAP } from '../data/gradeStages';
import { CompareDecisionScorer } from './CompareDecisionScorer';

export type CompareSubTab = 'university' | 'major' | 'career';

interface CompareViewProps {
  subTab: CompareSubTab;
  onChangeSubTab: (tab: CompareSubTab) => void;
  compareUniIds: string[];
  onChangeUniIds: (ids: string[]) => void;
  compareMajorIds: string[];
  onChangeMajorIds: (ids: string[]) => void;
  compareCareerIds: string[];
  onChangeCareerIds: (ids: string[]) => void;
  provinceCode: ProvinceCode;
  gradeStage: GradeStage;
  targetScore: number | null;
  abzPlan: ABZPlan;
  onInspectNode: (node: SelectedNode) => void;
}

const CHART_COLORS = ['#4f46e5', '#0d9488', '#d97706'];

export const CompareView: React.FC<CompareViewProps> = ({
  subTab,
  onChangeSubTab,
  compareUniIds,
  onChangeUniIds,
  compareMajorIds,
  onChangeMajorIds,
  compareCareerIds,
  onChangeCareerIds,
  provinceCode,
  gradeStage,
  targetScore,
  abzPlan,
  onInspectNode,
}) => {
  const [salaryTier, setSalaryTier] = useState<'median' | 'high' | 'low'>(
    'median'
  );
  const [taxMode, setTaxMode] = useState<'gross' | 'net'>('gross');
  const [abzImportHint, setAbzImportHint] = useState<string | null>(null);

  const prov = PROVINCE_MAP[provinceCode];
  const stage = GRADE_STAGE_MAP[gradeStage];
  const studentRank = useMemo(
    () =>
      !stage.hideGaokaoInputs && targetScore
        ? estimateProvinceRankFromScore(provinceCode, targetScore)
        : null,
    [provinceCode, targetScore, stage.hideGaokaoInputs]
  );

  const selectedUnis = useMemo(
    () =>
      compareUniIds
        .map((id) => universityMap.get(id))
        .filter((u): u is NonNullable<typeof u> => Boolean(u)),
    [compareUniIds]
  );

  const selectedMajors = useMemo(
    () =>
      compareMajorIds
        .map((id) => majorMap.get(id))
        .filter((m): m is NonNullable<typeof m> => Boolean(m)),
    [compareMajorIds]
  );

  const selectedCareers = useMemo(
    () =>
      compareCareerIds
        .map((id) => careerMap.get(id))
        .filter((c): c is NonNullable<typeof c> => Boolean(c)),
    [compareCareerIds]
  );

  const overlaidSalaryData = useMemo(() => {
    const stages = ['应届(0年)', '1-3年', '3-5年', '5-10年', '10年+'];
    return stages.map((stageLabel, idx) => {
      const row: Record<string, string | number> = { stage: stageLabel };
      selectedCareers.forEach((c) => {
        const gross = c.salaryCurve[idx]?.[salaryTier] ?? 0;
        row[c.id] =
          taxMode === 'gross'
            ? gross
            : estimateAfterTaxWan(gross, prov.annualSocialCapYuan);
      });
      return row;
    });
  }, [selectedCareers, salaryTier, taxMode, prov.annualSocialCapYuan]);

  const handleImportFromAbz = () => {
    const field =
      subTab === 'university'
        ? 'universityIds'
        : subTab === 'major'
        ? 'majorIds'
        : 'careerIds';
    const picked = Array.from(
      new Set([
        ...abzPlan.planA[field],
        ...abzPlan.planB[field],
        ...abzPlan.planZ[field],
      ])
    ).slice(0, 3);
    if (picked.length === 0) {
      setAbzImportHint('你的 A/B/Z 画布里还没有添加该类型节点，可先去「规划笔记」套用范例或添加！');
      setTimeout(() => setAbzImportHint(null), 3500);
      return;
    }
    if (subTab === 'university') onChangeUniIds(picked);
    else if (subTab === 'major') onChangeMajorIds(picked);
    else onChangeCareerIds(picked);
    setAbzImportHint(`已从你的 A/B/Z 画布一键导入 ${picked.length} 项进行同屏对比！`);
    setTimeout(() => setAbzImportHint(null), 3000);
  };

  const addUni = (id: string) => {
    if (!id || compareUniIds.includes(id) || compareUniIds.length >= 3)
      return;
    onChangeUniIds([...compareUniIds, id]);
  };

  const addMajor = (id: string) => {
    if (!id || compareMajorIds.includes(id) || compareMajorIds.length >= 3)
      return;
    onChangeMajorIds([...compareMajorIds, id]);
  };

  const addCareer = (id: string) => {
    if (!id || compareCareerIds.includes(id) || compareCareerIds.length >= 3)
      return;
    onChangeCareerIds([...compareCareerIds, id]);
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header + Mode Toggle */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold mb-1.5">
              <Scale className="w-3.5 h-3.5" />
              横向对比决策台
            </div>
            <h2 className="text-xl font-extrabold text-slate-900">
              把最纠结的大学、专业或职业放在一起，看清避坑真相、选科点评与十年薪资曲线
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={handleImportFromAbz}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 transition"
              title="把我的 A/B/Z 规划画布里的前 3 项直接拉来同屏对比"
            >
              <Layers className="w-3.5 h-3.5" />
              导入我的 A/B/Z 对比
            </button>
            <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button
              onClick={() => onChangeSubTab('university')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                subTab === 'university'
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              高校与避坑对比 ({selectedUnis.length}/3)
            </button>
            <button
              onClick={() => onChangeSubTab('major')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                subTab === 'major'
                  ? 'bg-white text-teal-700 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              专业与点评对比 ({selectedMajors.length}/3)
            </button>
            <button
              onClick={() => onChangeSubTab('career')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-bold transition ${
                subTab === 'career'
                  ? 'bg-white text-amber-700 shadow-sm'
                  : 'text-slate-600'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5" />
              职业与薪资曲线对比 ({selectedCareers.length}/3)
            </button>
          </div>
          </div>
        </div>

        {abzImportHint && (
          <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-semibold text-indigo-800">
            {abzImportHint}
          </div>
        )}

        {/* === UNIVERSITY COMPARISON === */}
        {subTab === 'university' && (
          <div className="space-y-6">
            {/* Selector bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center gap-2">
              {selectedUnis.map((u, idx) => (
                <span
                  key={u.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: CHART_COLORS[idx % 3] }}
                >
                  {u.name}
                  <button
                    onClick={() =>
                      onChangeUniIds(compareUniIds.filter((x) => x !== u.id))
                    }
                    className="hover:bg-white/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {compareUniIds.length < 3 && (
                <div className="inline-flex items-center gap-1">
                  <Plus className="w-4 h-4 text-slate-400" />
                  <select
                    value=""
                    onChange={(e) => addUni(e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-indigo-400"
                  >
                    <option value="">添加对比高校 (最多3所)...</option>
                    {UNIVERSITIES.filter(
                      (u) => !compareUniIds.includes(u.id)
                    ).map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} ({u.city} · {u.tiers.slice(0, 2).join('/')})
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* University Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedUnis.map((u, idx) => (
                <div
                  key={u.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft flex flex-col gap-3.5"
                >
                  <div>
                    <button
                      onClick={() =>
                        onInspectNode({ type: 'university', id: u.id })
                      }
                      className="text-left"
                    >
                      <span
                        className="inline-block w-3 h-3 rounded-full mr-1.5"
                        style={{ backgroundColor: CHART_COLORS[idx % 3] }}
                      />
                      <span className="text-base font-extrabold text-slate-900 hover:text-indigo-700">
                        {u.name}
                      </span>
                    </button>
                    <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                      <span className="inline-flex items-center gap-0.5 text-[11px] text-slate-500">
                        <MapPin className="w-3 h-3" />
                        {u.city} · {u.category}
                      </span>
                      {u.tiers.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-indigo-50 text-indigo-700 border border-indigo-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
                      <div className="text-[10px] text-indigo-700">
                        录取分数/竞争梯队
                      </div>
                      <div className="font-bold text-indigo-950 mt-0.5 leading-snug">
                        {u.selectivity}
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-emerald-50/70 border border-emerald-100">
                      <div className="text-[10px] text-emerald-700">
                        本科保研率参考
                      </div>
                      <div className="font-bold text-emerald-950 mt-0.5 leading-snug">
                        {u.postgradRate}
                      </div>
                    </div>
                  </div>

                  {!stage.hideGaokaoInputs &&
                    u.admission &&
                    (() => {
                      const provAdm = getUniversityProvinceAdmission(
                        u,
                        provinceCode
                      );
                      const tier = studentRank
                        ? classifyProvinceMatchTier(
                            studentRank,
                            u,
                            provinceCode
                          )
                        : null;
                      if (!provAdm) return null;
                      return (
                        <div className="p-2.5 rounded-xl bg-slate-50 border border-indigo-200/70 space-y-1 text-xs">
                          <div className="flex items-center justify-between gap-1">
                            <span className="font-bold text-indigo-900">
                              🎯 {prov.name}参考 & 校内分差
                            </span>
                            <div className="flex items-center gap-1">
                              {tier && (
                                <span
                                  className={`text-[10px] px-1.5 py-0.5 rounded font-extrabold ${
                                    tier === '冲'
                                      ? 'bg-rose-100 text-rose-800'
                                      : tier === '稳'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : 'bg-sky-100 text-sky-800'
                                  }`}
                                >
                                  {tier}
                                </span>
                              )}
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-amber-800 border border-amber-200 font-semibold">
                                分差 {u.admission.majorSpread}
                              </span>
                            </div>
                          </div>
                          <div className="text-slate-800 font-semibold leading-snug">
                            {provAdm.scoreRef}（约{' '}
                            {provAdm.rankMin.toLocaleString()}–
                            {provAdm.rankMax.toLocaleString()} 名 ·{' '}
                            {provAdm.verified ? '核验' : '估算'}）
                          </div>
                          <div className="text-[11px] text-slate-600 leading-snug">
                            {u.admission.majorSpreadNote}
                          </div>
                        </div>
                      );
                    })()}

                  {u.perspectives && (
                    <div className="space-y-2.5 text-xs">
                      {/* Campus Vibe & Transfer */}
                      <div className="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-100">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-indigo-900">
                            🎓 学风与转专业
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-indigo-700 font-semibold border border-indigo-200">
                            {u.perspectives.vibe.atmosphereTag}
                          </span>
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {u.perspectives.vibe.dailyVibe}
                        </p>
                        <p className="text-indigo-950 mt-1.5 pt-1.5 border-t border-indigo-100 leading-relaxed">
                          <span className="font-bold">转专业/分流：</span>
                          {u.perspectives.vibe.transferPolicy}
                        </p>
                      </div>

                      {/* Red Dark Side & Complaints */}
                      <div className="p-3 rounded-xl bg-red-50/90 border border-red-200 space-y-1.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-bold text-red-900">
                            ⚠️ 在校生吐槽 & 避坑
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-600 text-white font-semibold shrink-0">
                            {u.perspectives.darkSide.warningTag}
                          </span>
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          {u.perspectives.darkSide.brutalComplaints}
                        </p>
                        <ul className="list-disc pl-4 text-slate-700 space-y-0.5">
                          {u.perspectives.darkSide.hiddenTraps.map((trap, i) => (
                            <li key={i}>{trap}</li>
                          ))}
                        </ul>
                        <p className="text-red-900/90 pt-1.5 border-t border-red-200/70 leading-relaxed">
                          <span className="font-bold">慎报人群：</span>
                          {u.perspectives.darkSide.whoShouldAvoid}
                        </p>
                      </div>

                      {/* Career & Alumni */}
                      <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-100">
                        <div className="font-bold text-amber-900 mb-0.5">
                          💼 校招含金量 & 校友网
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {u.perspectives.careerPower.employerTier}
                        </p>
                        <p className="text-amber-950 mt-1 leading-relaxed">
                          <span className="font-bold">校友壁垒：</span>
                          {u.perspectives.careerPower.alumniAdvantage}
                        </p>
                      </div>

                      {/* Postgrad & Abroad */}
                      <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100">
                        <div className="font-bold text-sky-900 mb-0.5">
                          🚀 保研深造 & 出国路径
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {u.perspectives.furtherStudy.postgradReality}
                        </p>
                        <p className="text-sky-950 mt-1 leading-relaxed">
                          <span className="font-bold">海外深造：</span>
                          {u.perspectives.furtherStudy.abroadReality}
                        </p>
                      </div>

                      {/* Campus Life & City */}
                      <div className="p-2.5 rounded-xl bg-teal-50/70 border border-teal-100">
                        <div className="font-bold text-teal-900 mb-0.5">
                          🏠 食宿环境 & 城市红利
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {u.perspectives.campusLife.livingCondition}
                        </p>
                        <p className="text-teal-950 mt-1 leading-relaxed">
                          <span className="font-bold">城市机遇：</span>
                          {u.perspectives.campusLife.cityDividend}
                        </p>
                      </div>

                      {/* Gaokao Strategy */}
                      <div className="p-2.5 rounded-xl bg-violet-50/70 border border-violet-100">
                        <div className="font-bold text-violet-900 mb-0.5">
                          🎯 志愿填报性价比
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {u.perspectives.gaokaoStrategy.scoreROI}
                        </p>
                        <p className="text-violet-950 mt-1 leading-relaxed">
                          <span className="font-bold">聪明报法：</span>
                          {u.perspectives.gaokaoStrategy.smartPickTip}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <CompareDecisionScorer
              mode="university"
              provinceCode={provinceCode}
              universities={selectedUnis}
            />
          </div>
        )}

        {/* === CAREER COMPARISON === */}
        {subTab === 'career' && (
          <div className="space-y-6">
            {/* Selector bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {selectedCareers.map((c, idx) => (
                  <span
                    key={c.id}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm"
                    style={{ backgroundColor: CHART_COLORS[idx % 3] }}
                  >
                    {c.name}
                    <button
                      onClick={() =>
                        onChangeCareerIds(
                          compareCareerIds.filter((x) => x !== c.id)
                        )
                      }
                      className="hover:bg-white/20 rounded-full p-0.5"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
                {compareCareerIds.length < 3 && (
                  <div className="inline-flex items-center gap-1">
                    <Plus className="w-4 h-4 text-slate-400" />
                    <select
                      value=""
                      onChange={(e) => addCareer(e.target.value)}
                      className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-amber-400"
                    >
                      <option value="">添加对比职业 (最多3个)...</option>
                      {CAREERS.filter(
                        (c) => !compareCareerIds.includes(c.id)
                      ).map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name} ({c.salaryRangeSummary})
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                  {(
                    [
                      ['low', '普通企打底'],
                      ['median', '行业主流中位'],
                      ['high', '头部前5–10%'],
                    ] as const
                  ).map(([tier, label]) => (
                    <button
                      key={tier}
                      onClick={() => setSalaryTier(tier)}
                      className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                        salaryTier === tier
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
                  <button
                    onClick={() => setTaxMode('gross')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                      taxMode === 'gross'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    税前总包
                  </button>
                  <button
                    onClick={() => setTaxMode('net')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                      taxMode === 'net'
                        ? 'bg-white text-teal-800 shadow-sm'
                        : 'text-slate-600'
                    }`}
                  >
                    {prov.name}税后到手
                  </button>
                </div>
              </div>
            </div>

            {/* Overlaid Salary Curve Chart */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-teal-600" />
                  工作年限 vs 年薪成长曲线同图对比（万元/年 ·{' '}
                  {taxMode === 'gross' ? '税前总包' : `${prov.name}预估税后到手`} ·{' '}
                  {salaryTier === 'median'
                    ? '行业主流中位'
                    : salaryTier === 'high'
                    ? '头部前5–10%'
                    : '普通企打底'}
                  ）
                </h3>
                <span className="text-xs text-slate-400">
                  2025–2026 去泡沫务实校准 · 直观对比起步与天花板
                </span>
              </div>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={overlaidSalaryData}
                    margin={{ top: 12, right: 24, left: 0, bottom: 4 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis
                      dataKey="stage"
                      tick={{ fontSize: 12, fill: '#475569' }}
                    />
                    <YAxis
                      tick={{ fontSize: 12, fill: '#475569' }}
                      unit="万"
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#fff',
                        borderRadius: '12px',
                        borderColor: '#e2e8f0',
                        boxShadow: '0 10px 25px -5px rgba(15,23,42,0.1)',
                        fontSize: '12px',
                      }}
                      formatter={(val: number, name: string) => [
                        `约 ${val} 万/年 (≈${formatMonthlyFromAnnualWan(val)})`,
                        name,
                      ]}
                    />
                    <Legend wrapperStyle={{ fontSize: '12px' }} />
                    {selectedCareers.map((c, idx) => (
                      <Line
                        key={c.id}
                        type="monotone"
                        dataKey={c.id}
                        name={c.name}
                        stroke={CHART_COLORS[idx % 3]}
                        strokeWidth={3}
                        dot={{ r: 5 }}
                        activeDot={{ r: 7 }}
                      />
                    ))}
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Career Side-by-Side Table Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedCareers.map((c, idx) => (
                <div
                  key={c.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft flex flex-col gap-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      onClick={() =>
                        onInspectNode({ type: 'career', id: c.id })
                      }
                      className="text-left"
                    >
                      <span
                        className="inline-block w-3 h-3 rounded-full mr-1.5"
                        style={{ backgroundColor: CHART_COLORS[idx % 3] }}
                      />
                      <span className="text-base font-bold text-slate-900 hover:text-indigo-700">
                        {c.name}
                      </span>
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-0.5 text-xs font-bold rounded bg-amber-100 text-amber-900">
                      {c.salaryRangeSummary}
                    </span>
                    <span className="px-2 py-0.5 text-xs rounded bg-violet-50 text-violet-700 font-medium">
                      AI影响：{c.aiImpact}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {c.summary}
                  </p>
                  {c.marketStats && (
                    <div className="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/70 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-amber-900">
                          📊 从业与岗位体量
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-amber-800 border border-amber-200 font-semibold">
                          {c.marketStats.demandTrendTag}
                        </span>
                      </div>
                      <div className="text-slate-700 leading-snug">
                        {c.marketStats.workforceSize}
                      </div>
                      <div className="text-amber-950 font-medium leading-snug">
                        {c.marketStats.annualOpenings}
                      </div>
                    </div>
                  )}
                  <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-500">工作生活平衡</span>
                      <span className="font-bold text-emerald-700">
                        {c.workLifeBalance} / 5
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">职业稳定性</span>
                      <span className="font-bold text-indigo-700">
                        {c.stability} / 5
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">收入/发展上限</span>
                      <span className="font-bold text-amber-700">
                        {c.ceiling} / 5
                      </span>
                    </div>
                  </div>
                  {c.careerCapital && (
                    <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200/70 space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-indigo-900">
                          🧱 职业资本
                        </span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-indigo-800 border border-indigo-200 font-semibold">
                          {c.careerCapital.verdictTag}
                        </span>
                      </div>
                      <div className="text-[11px] text-slate-700">
                        可迁移 <strong>{c.careerCapital.transferability}/5</strong> · 背书{' '}
                        <strong>{c.careerCapital.credentialPower}/5</strong> · 退路{' '}
                        <strong>{c.careerCapital.optionality}/5</strong>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {c.careerCapital.capitalSummary}
                      </p>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                    <strong className="text-slate-800">前景洞察：</strong>
                    {c.outlook}
                  </div>
                  {c.perspectives && (
                    <div className="space-y-2 text-xs pt-1">
                      <div className="p-2.5 rounded-xl bg-red-50/90 border border-red-200">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-red-900">
                            ⚠️ 职场暗面 / 35岁真相
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-600 text-white font-semibold">
                            {c.perspectives.darkSide.burnoutRisk}
                          </span>
                        </div>
                        <p className="text-slate-800 leading-relaxed">
                          {c.perspectives.darkSide.brutalReality}
                        </p>
                        <p className="text-orange-900 mt-1.5 pt-1.5 border-t border-red-200/70 leading-relaxed">
                          <span className="font-bold">35岁处境：</span>
                          {c.perspectives.darkSide.age35Crisis}
                        </p>
                      </div>
                      <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
                        <div className="font-bold text-indigo-900 mb-0.5">
                          📍 地域与退路
                        </div>
                        <p className="text-slate-700 leading-relaxed">
                          {c.perspectives.lifeBalance.cityLock}
                        </p>
                        <p className="text-teal-900 mt-1 leading-relaxed">
                          <span className="font-bold">转行退路：</span>
                          {c.perspectives.careerLadder.exitOptions}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <CompareDecisionScorer
              mode="career"
              provinceCode={provinceCode}
              careers={selectedCareers}
            />
          </div>
        )}

        {/* === MAJOR COMPARISON === */}
        {subTab === 'major' && (
          <div className="space-y-6">
            {/* Selector bar */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-wrap items-center gap-2">
              {selectedMajors.map((m, idx) => (
                <span
                  key={m.id}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm"
                  style={{ backgroundColor: CHART_COLORS[idx % 3] }}
                >
                  {m.name}
                  <button
                    onClick={() =>
                      onChangeMajorIds(
                        compareMajorIds.filter((x) => x !== m.id)
                      )
                    }
                    className="hover:bg-white/20 rounded-full p-0.5"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
              {compareMajorIds.length < 3 && (
                <div className="inline-flex items-center gap-1">
                  <Plus className="w-4 h-4 text-slate-400" />
                  <select
                    value=""
                    onChange={(e) => addMajor(e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 font-medium text-slate-700 outline-none focus:border-teal-400"
                  >
                    <option value="">添加对比专业 (最多3个)...</option>
                    {MAJORS.filter((m) => !compareMajorIds.includes(m.id)).map(
                      (m) => (
                        <option key={m.id} value={m.id}>
                          {m.name} ({m.discipline} · {m.subjectReq.code})
                        </option>
                      )
                    )}
                  </select>
                </div>
              )}
            </div>

            {/* Major Comparison Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {selectedMajors.map((m, idx) => {
                const avgSal = getMajorAvgMedianSalary(m.id);
                return (
                  <div
                    key={m.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft flex flex-col gap-3.5"
                  >
                    <div>
                      <button
                        onClick={() =>
                          onInspectNode({ type: 'major', id: m.id })
                        }
                        className="text-left"
                      >
                        <span
                          className="inline-block w-3 h-3 rounded-full mr-1.5"
                          style={{ backgroundColor: CHART_COLORS[idx % 3] }}
                        />
                        <span className="text-base font-extrabold text-slate-900 hover:text-teal-700">
                          {m.name}
                        </span>
                      </button>
                      <div className="text-[11px] text-slate-500 mt-0.5">
                        {m.discipline} · {m.degree}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="p-2.5 rounded-xl bg-teal-50/70 border border-teal-100">
                        <div className="text-[10px] text-teal-700">
                          新高考选科要求
                        </div>
                        <div className="font-bold text-teal-900 mt-0.5">
                          {m.subjectReq.code}
                        </div>
                      </div>
                      <div className="p-2.5 rounded-xl bg-purple-50/70 border border-purple-100">
                        <div className="text-[10px] text-purple-700">
                          考研/深造建议
                        </div>
                        <div className="font-bold text-purple-900 mt-0.5">
                          {m.postgradNeed}
                        </div>
                      </div>
                    </div>

                    {m.marketStats && (
                      <div className="p-2.5 rounded-xl bg-teal-50/60 border border-teal-200/70 space-y-1 text-xs">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-teal-900">
                            📊 全国本科年招生
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-teal-800 border border-teal-200 font-semibold">
                            {m.marketStats.trendTag}
                          </span>
                        </div>
                        <div className="text-slate-800 font-medium leading-snug">
                          {m.marketStats.annualEnrollmentSummary}
                        </div>
                        <div className="text-[11px] text-slate-600">
                          {m.marketStats.nationalShare} · {m.marketStats.openingColleges}
                        </div>
                      </div>
                    )}

                    {avgSal && (
                      <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between text-xs">
                        <span className="text-slate-500">对口职业中位薪资</span>
                        <span className="font-bold text-slate-800">
                          应届~{avgSal.fresh}万 → 5年~{avgSal.fiveYear}万 → 10年~
                          {avgSal.tenYear}万
                        </span>
                      </div>
                    )}

                    {m.careerCapital && (
                      <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-200/70 space-y-1 text-xs">
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold text-indigo-900">
                            🧱 职业资本与退路
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-indigo-800 border border-indigo-200 font-semibold">
                            {m.careerCapital.verdictTag}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-700">
                          可迁移 <strong>{m.careerCapital.transferability}/5</strong> · 背书{' '}
                          <strong>{m.careerCapital.credentialPower}/5</strong> · 退路{' '}
                          <strong>{m.careerCapital.optionality}/5</strong>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-snug">
                          {m.careerCapital.capitalSummary}
                        </p>
                      </div>
                    )}

                    {/* Zhang Xuefeng comparison box */}
                    <div className="p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-900">
                          <Quote className="w-3.5 h-3.5 text-amber-600" />
                          张雪峰点评
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-amber-800 border border-amber-200">
                          {m.zhangXuefeng.verdict}
                        </span>
                      </div>
                      <p className="text-xs text-slate-800 leading-relaxed">
                        {m.zhangXuefeng.quoteSummary}
                      </p>
                    </div>

                    {/* Multi-perspective highlights in Compare */}
                    {m.perspectives && (
                      <div className="space-y-2 text-xs">
                        {m.perspectives.realityCheck && (
                          <div className="p-2.5 rounded-xl bg-red-50/90 border border-red-200">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-bold text-red-900">
                                ⚠️ 劝退真相 / 现实冷水
                              </span>
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-600 text-white font-semibold">
                                {m.perspectives.realityCheck.regretRateTag}
                              </span>
                            </div>
                            <p className="text-slate-800 leading-relaxed">
                              {m.perspectives.realityCheck.brutalTruth}
                            </p>
                            <p className="text-red-900/90 mt-1.5 pt-1.5 border-t border-red-200/70 leading-relaxed">
                              <span className="font-bold">慎报人群：</span>
                              {m.perspectives.realityCheck.whoShouldAvoid}
                            </p>
                          </div>
                        )}

                        <div className="p-2.5 rounded-xl bg-violet-50/70 border border-violet-100">
                          <div className="flex items-center justify-between mb-0.5">
                            <span className="font-bold text-violet-900">2035趋势</span>
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white text-violet-800 font-semibold">
                              {m.perspectives.future2035.trendTag}
                            </span>
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {m.perspectives.future2035.summary}
                          </p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-indigo-50/70 border border-indigo-100">
                          <div className="font-bold text-indigo-900 mb-0.5">
                            生活方式：{m.perspectives.lifestyle.payoffCurve} ·{' '}
                            {m.perspectives.lifestyle.interactionType}
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {m.perspectives.lifestyle.fitHint}
                          </p>
                        </div>

                        <div className="p-2.5 rounded-xl bg-sky-50/70 border border-sky-100">
                          <div className="font-bold text-sky-900 mb-0.5">
                            HR 筛简历硬通货
                          </div>
                          <p className="text-slate-700 leading-relaxed">
                            {m.perspectives.hrTruth.resumeKey}
                          </p>
                        </div>

                        {m.perspectives.crossOver[0] && (
                          <div className="p-2.5 rounded-xl bg-fuchsia-50/70 border border-fuchsia-100">
                            <div className="font-bold text-fuchsia-900 mb-0.5">
                              跨界彩蛋：{m.perspectives.crossOver[0].combo}
                            </div>
                            <p className="text-slate-700 leading-relaxed">
                              → {m.perspectives.crossOver[0].role}
                            </p>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="text-xs space-y-1.5">
                      <div className="font-semibold text-emerald-800">
                        核心优势：
                      </div>
                      <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                        {m.pros.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-xs space-y-1.5">
                      <div className="font-semibold text-rose-800">
                        现实痛点：
                      </div>
                      <ul className="list-disc pl-4 text-slate-600 space-y-0.5">
                        {m.cons.map((c, i) => (
                          <li key={i}>{c}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            <CompareDecisionScorer
              mode="major"
              provinceCode={provinceCode}
              majors={selectedMajors}
            />
          </div>
        )}
      </div>
    </div>
  );
};
