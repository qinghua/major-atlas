import React, { useState, useMemo } from 'react';
import {
  Sliders,
  ChevronDown,
  ChevronUp,
  Trophy,
  Users,
  Sparkles,
} from 'lucide-react';
import {
  Career,
  Major,
  ProvinceCode,
  University,
} from '../types/graph';
import { getMajorAvgMedianSalary } from '../data/graphEngine';
import { PROVINCE_MAP } from '../data/provinceProfiles';

type ScorerMode = 'university' | 'major' | 'career';

interface CompareDecisionScorerProps {
  mode: ScorerMode;
  provinceCode: ProvinceCode;
  universities?: University[];
  majors?: Major[];
  careers?: Career[];
}

interface DimensionWeights {
  fit: number; // 个人兴趣与匹配度
  capital: number; // 职业资本 / 平台退路
  upside: number; // 收入与成长上限
  balance: number; // 作息稳定性 / 就读舒适度
  local: number; // 本省地域便利度
}

const DEFAULT_KID_WEIGHTS: DimensionWeights = {
  fit: 5,
  capital: 3,
  upside: 4,
  balance: 3,
  local: 2,
};

const DEFAULT_PARENT_WEIGHTS: DimensionWeights = {
  fit: 3,
  capital: 5,
  upside: 4,
  balance: 5,
  local: 4,
};

const DIM_META: { key: keyof DimensionWeights; label: string }[] = [
  { key: 'fit', label: '个人兴趣与匹配度' },
  { key: 'capital', label: '职业资本 / 平台退路' },
  { key: 'upside', label: '收入与成长上限' },
  { key: 'balance', label: '作息与稳定性' },
  { key: 'local', label: '地域与本省便利度' },
];

interface OptionScores {
  id: string;
  name: string;
  capital: number; // 1-5
  upside: number; // 1-5
  balance: number; // 1-5
  local: number; // 1-5
}

function clampScore(v: number): number {
  return Math.max(1, Math.min(5, Math.round(v * 10) / 10));
}

export const CompareDecisionScorer: React.FC<CompareDecisionScorerProps> = ({
  mode,
  provinceCode,
  universities = [],
  majors = [],
  careers = [],
}) => {
  const [expanded, setExpanded] = useState(false);
  const [activePerspective, setActivePerspective] = useState<'kid' | 'parent'>(
    'kid'
  );
  const [kidWeights, setKidWeights] =
    useState<DimensionWeights>(DEFAULT_KID_WEIGHTS);
  const [parentWeights, setParentWeights] = useState<DimensionWeights>(
    DEFAULT_PARENT_WEIGHTS
  );
  // Personal fit rating per option ID (1-5)
  const [fitRatings, setFitRatings] = useState<Record<string, number>>({});

  const prov = PROVINCE_MAP[provinceCode];

  const options = useMemo<OptionScores[]>(() => {
    if (mode === 'university') {
      return universities.map((u) => {
        const isC9 = u.tiers.includes('C9');
        const is985 = u.tiers.includes('985');
        const is211 = u.tiers.includes('211');
        const capital = isC9 ? 5 : is985 ? 4.5 : is211 ? 3.8 : 3.4;
        const postgradNum =
          Number(u.postgradRate.match(/\d+/)?.[0] ?? 20);
        const upside = clampScore(2.5 + postgradNum / 20);
        const vibe = u.perspectives?.vibe.atmosphereTag;
        const balance =
          vibe === '松弛宜居派' || vibe === '自由通识风'
            ? 4.4
            : vibe === '务实就业向'
            ? 3.8
            : 3.1;
        const isSameProv = u.province === prov.name;
        const isTier1City = ['北京', '上海', '深圳', '广州', '杭州', '南京'].includes(
          u.city
        );
        const local = isSameProv ? 5 : isTier1City ? 4 : 3;
        return { id: u.id, name: u.name, capital, upside, balance, local };
      });
    }

    if (mode === 'major') {
      return majors.map((m) => {
        const cc = m.careerCapital;
        const capital = cc
          ? clampScore(
              (cc.transferability + cc.credentialPower + cc.optionality) / 3
            )
          : 3.5;
        const avgSal = getMajorAvgMedianSalary(m.id);
        const upside = avgSal
          ? clampScore(2 + avgSal.fiveYear / 12)
          : 3.5;
        const regret = m.perspectives?.realityCheck?.regretRateTag;
        const balance =
          regret === '高劝退预警'
            ? 2.4
            : regret === '隐性代价高'
            ? 2.8
            : regret === '分化剧烈/易踩坑'
            ? 3.3
            : 4.1;
        const local = m.pathTags.includes('体制内/央国企') || m.pathTags.includes('医疗/健康')
          ? 4.5
          : m.pathTags.includes('科技大厂') || m.pathTags.includes('金融/商业')
          ? ['北京', '上海', '广东', '浙江', '江苏', '福建', '四川', '湖北'].includes(
              prov.name
            )
            ? 4.4
            : 3.2
          : 3.8;
        return { id: m.id, name: m.name, capital, upside, balance, local };
      });
    }

    return careers.map((c) => {
      const cc = c.careerCapital;
      const capital = cc
        ? clampScore(
            (cc.transferability + cc.credentialPower + cc.optionality) / 3
          )
        : 3.5;
      const upside = c.ceiling;
      const balance = clampScore((c.workLifeBalance + c.stability) / 2);
      const local =
        c.pathTags.includes('体制内/央国企') || c.pathTags.includes('医疗/健康')
          ? 4.6
          : ['北京', '上海', '广东', '浙江', '江苏', '福建'].includes(prov.name)
          ? 4.3
          : 3.2;
      return { id: c.id, name: c.name, capital, upside, balance, local };
    });
  }, [mode, universities, majors, careers, prov.name]);

  if (options.length < 2) return null;

  const computeTotal = (opt: OptionScores, w: DimensionWeights): number => {
    const fit = fitRatings[opt.id] ?? 3;
    const sumW = Math.max(1, w.fit + w.capital + w.upside + w.balance + w.local);
    const weighted =
      fit * w.fit +
      opt.capital * w.capital +
      opt.upside * w.upside +
      opt.balance * w.balance +
      opt.local * w.local;
    return Math.round((weighted / (sumW * 5)) * 100);
  };

  const results = options.map((opt) => ({
    ...opt,
    kidScore: computeTotal(opt, kidWeights),
    parentScore: computeTotal(opt, parentWeights),
  }));

  const kidBest = [...results].sort((a, b) => b.kidScore - a.kidScore)[0];
  const parentBest = [...results].sort(
    (a, b) => b.parentScore - a.parentScore
  )[0];

  // Find biggest weight divergence between kid and parent
  const biggestDiff = DIM_META.map((d) => ({
    ...d,
    diff: Math.abs(kidWeights[d.key] - parentWeights[d.key]),
    kidVal: kidWeights[d.key],
    parentVal: parentWeights[d.key],
  })).sort((a, b) => b.diff - a.diff)[0];

  const activeWeights =
    activePerspective === 'kid' ? kidWeights : parentWeights;
  const setActiveWeight = (key: keyof DimensionWeights, val: number) => {
    if (activePerspective === 'kid') {
      setKidWeights((prev) => ({ ...prev, [key]: val }));
    } else {
      setParentWeights((prev) => ({ ...prev, [key]: val }));
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-indigo-200/90 shadow-soft overflow-hidden">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full px-5 py-4 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-indigo-50/80 via-white to-teal-50/70 hover:from-indigo-50 transition text-left"
      >
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <Sliders className="w-4 h-4" />
          </span>
          <div>
            <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              亲子加权决策打分器（借鉴 80,000 Hours 理性拍板法）
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-100 text-teal-800 font-bold">
                孩子 vs 家长双视角
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              客观数据看完仍纠结？调一调你们各自最看重的权重，一眼看清分歧在哪、谁最匹配。
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700">
          {expanded ? '收起打分器' : '展开加权拍板'}
          {expanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </span>
      </button>

      {expanded && (
        <div className="p-5 border-t border-slate-100 space-y-5">
          {/* Step 1: Rate Personal Fit per option */}
          <div className="space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              第 1 步：给当前对比项打个「个人真实兴趣 / 匹配度」主观分（其余 4 项已按图谱真实数据自动评分）
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
              {options.map((opt) => {
                const curr = fitRatings[opt.id] ?? 3;
                return (
                  <div
                    key={opt.id}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col gap-2"
                  >
                    <span className="text-xs font-bold text-slate-800 truncate">
                      {opt.name}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((n) => (
                        <button
                          key={n}
                          onClick={() =>
                            setFitRatings((prev) => ({ ...prev, [opt.id]: n }))
                          }
                          className={`flex-1 h-7 rounded-lg text-[11px] font-bold transition ${
                            curr === n
                              ? 'bg-teal-600 text-white shadow-xs'
                              : 'bg-white text-slate-600 border border-slate-200 hover:border-teal-300'
                          }`}
                        >
                          {n}分
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step 2: Kid vs Parent Weight Sliders */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="p-4 rounded-xl bg-slate-50/80 border border-slate-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-indigo-600" />
                  第 2 步：调整各自看重的权重（1=不太在意，5=极其看重）
                </span>
                <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200">
                  <button
                    onClick={() => setActivePerspective('kid')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                      activePerspective === 'kid'
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-600'
                    }`}
                  >
                    孩子权重
                  </button>
                  <button
                    onClick={() => setActivePerspective('parent')}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition ${
                      activePerspective === 'parent'
                        ? 'bg-amber-600 text-white'
                        : 'text-slate-600'
                    }`}
                  >
                    家长权重
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {DIM_META.map((d) => (
                  <div key={d.key} className="space-y-0.5">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-700 font-medium">
                        {d.label}
                      </span>
                      <span className="font-bold text-slate-900">
                        权重 {activeWeights[d.key]}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={activeWeights[d.key]}
                      onChange={(e) =>
                        setActiveWeight(d.key, Number(e.target.value))
                      }
                      className="w-full accent-indigo-600 cursor-pointer h-1.5"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Results & Divergence Radar */}
            <div className="p-4 rounded-xl bg-gradient-to-br from-indigo-50/60 to-amber-50/40 border border-indigo-200/70 space-y-3 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  综合加权得分结果（满分 100）
                </div>
                {results.map((r) => (
                  <div
                    key={r.id}
                    className="p-2.5 rounded-xl bg-white border border-slate-200/80 space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900">{r.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-bold text-indigo-700">
                          孩子 {r.kidScore}分
                        </span>
                        <span className="text-slate-300">|</span>
                        <span className="text-[11px] font-bold text-amber-700">
                          家长 {r.parentScore}分
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5">
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 rounded-full transition-all"
                          style={{ width: `${r.kidScore}%` }}
                        />
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className="h-full bg-amber-500 rounded-full transition-all"
                          style={{ width: `${r.parentScore}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-xl bg-white/90 border border-indigo-200 text-xs text-slate-700 leading-relaxed space-y-1">
                <div>
                  <strong>沟通雷达：</strong>
                  {kidBest.id === parentBest.id ? (
                    <span className="text-emerald-700 font-semibold">
                      恭喜！孩子与家长视角的第一推荐一致——均指向「{kidBest.name}」。
                    </span>
                  ) : (
                    <span>
                      孩子视角偏向 <strong className="text-indigo-700">{kidBest.name}</strong>，家长视角偏向{' '}
                      <strong className="text-amber-700">{parentBest.name}</strong>。
                    </span>
                  )}
                </div>
                {biggestDiff.diff >= 2 && (
                  <div className="text-[11px] text-slate-600">
                    最大分歧点在于「<strong>{biggestDiff.label}</strong>」（孩子权重 {biggestDiff.kidVal} vs 家长权重 {biggestDiff.parentVal}）——建议把讨论聚焦在这一个维度，而不是笼统争论哪个更好。
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
