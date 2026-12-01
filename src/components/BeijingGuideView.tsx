import React, { useMemo } from 'react';
import {
  MapPin,
  Target,
  SlidersHorizontal,
  AlertTriangle,
  Sparkles,
  Calendar,
  ExternalLink,
  ArrowRight,
  GraduationCap,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { UNIVERSITIES } from '../data/universities';
import {
  BEIJING_LINES,
  BEIJING_SCORE_PRESETS,
  BEIJING_SCIENCE_COMBOS,
  BEIJING_SPECIAL_CHANNELS,
  BEIJING_GROUP_TRAPS,
  BEIJING_36M_TIMELINE,
  estimateBeijingRankFromScore,
  formatBeijingPct,
  classifyBeijingMatchTier,
} from '../data/beijingGaokaoData';
import { SelectedNode, SubjectChoice, University } from '../types/graph';
import { Beijing2025CutoffSection } from './Beijing2025CutoffSection';

interface BeijingGuideViewProps {
  beijingTargetScore: number | null;
  onChangeBeijingTargetScore: (score: number | null) => void;
  onApplySubjectsAndJump: (subjects: SubjectChoice[]) => void;
  onApplyScoreAndJump: (score: number) => void;
  onInspectNode: (node: SelectedNode) => void;
}

const COMBO_SUBJECTS_MAP: Record<string, SubjectChoice[]> = {
  '物理 + 化学 + 生物': ['物理', '化学', '生物'],
  '物理 + 化学 + 地理': ['物理', '化学', '地理'],
  '物理 + 化学 + 政治': ['物理', '化学', '政治'],
};

export const BeijingGuideView: React.FC<BeijingGuideViewProps> = ({
  beijingTargetScore,
  onChangeBeijingTargetScore,
  onApplySubjectsAndJump,
  onApplyScoreAndJump,
  onInspectNode,
}) => {
  const activeScore = beijingTargetScore ?? 645;
  const estRank = useMemo(
    () => estimateBeijingRankFromScore(activeScore),
    [activeScore]
  );
  const estPct = useMemo(() => formatBeijingPct(estRank), [estRank]);
  const aboveSpecial = activeScore - BEIJING_LINES.year2025.specialLine;

  const groupedUnis = useMemo(() => {
    const reach: University[] = [];
    const match: University[] = [];
    const safety: University[] = [];

    for (const u of UNIVERSITIES) {
      const tier = classifyBeijingMatchTier(estRank, u);
      if (tier === '冲') reach.push(u);
      else if (tier === '稳') match.push(u);
      else if (tier === '保') safety.push(u);
    }

    // Prioritize Beijing local schools first inside each tier, then rank proximity
    const sortForBeijing = (a: University, b: University) => {
      const aLocal = a.city.includes('北京') ? 1 : 0;
      const bLocal = b.city.includes('北京') ? 1 : 0;
      if (aLocal !== bLocal) return bLocal - aLocal;
      const aVer = a.admission?.beijingVerified ? 1 : 0;
      const bVer = b.admission?.beijingVerified ? 1 : 0;
      if (aVer !== bVer) return bVer - aVer;
      return (
        (a.admission?.beijingRankMin ?? 99999) -
        (b.admission?.beijingRankMin ?? 99999)
      );
    };

    return {
      reach: reach.sort(sortForBeijing).slice(0, 24),
      match: match.sort(sortForBeijing).slice(0, 30),
      safety: safety.sort(sortForBeijing).slice(0, 24),
    };
  }, [estRank]);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Banner */}
        <div className="rounded-2xl bg-gradient-to-r from-indigo-700 via-indigo-600 to-teal-600 text-white p-5 lg:p-6 shadow-md">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                北京新高考（3+3 · 750分制 · 院校专业组）专属规划台
              </div>
              <h2 className="text-xl lg:text-2xl font-extrabold tracking-tight">
                北京偏理科考生 · 位次换算、冲稳保雷达与升学红利攻略
              </h2>
              <p className="text-xs lg:text-sm text-indigo-100 leading-relaxed">
                基于北京教育考试院（bjeea.cn）2025–2026 官方一分一段与核心院校专业组投档线（2026 实考约 7.12 万人 · 特控线 521 分 · 本科线 429 分；2025 实考约 6.54 万人 · 特控线 519 分），帮北京考生家庭把抽象分数变成清晰的位次坐标与行动路线。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href="https://www.bjeea.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-indigo-800 hover:bg-indigo-50 text-xs font-bold shadow-sm transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                北京教育考试院官网
              </a>
              <a
                href="https://gaokao.chsi.com.cn/sch/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold border border-white/25 transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                阳光高考院校库
              </a>
            </div>
          </div>
        </div>

        {/* Section 1: Interactive Beijing Score-to-Rank & 冲稳保 Radar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-600" />
                一、北京 2025 一分一段换算器 &「冲 / 稳 / 保」实时高校雷达
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                拖动滑块或点击预设分档，立即查看对应北京市位次以及全库 110 所高校中的冲/稳/保梯队（点击任意高校可直接看 6 大视角与校内专业分差）
              </p>
            </div>
            <button
              onClick={() => onApplyScoreAndJump(activeScore)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
            >
              带着 {activeScore} 分回图谱点亮 冲/稳/保
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Score Slider + Metrics */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center bg-slate-50 rounded-2xl p-4 border border-slate-200/80">
            <div className="lg:col-span-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-700">
                  模拟北京高考折合总分（750分制）：
                </span>
                <span className="text-2xl font-black text-indigo-700">
                  {activeScore} <span className="text-xs font-semibold text-slate-500">分</span>
                </span>
              </div>
              <input
                type="range"
                min={520}
                max={705}
                step={1}
                value={activeScore}
                onChange={(e) =>
                  onChangeBeijingTargetScore(Number(e.target.value))
                }
                className="w-full accent-indigo-600 cursor-pointer"
              />
              <div className="flex flex-wrap gap-1.5">
                {BEIJING_SCORE_PRESETS.map((p) => (
                  <button
                    key={p.score}
                    onClick={() => onChangeBeijingTargetScore(p.score)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                      activeScore === p.score
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-3 gap-2 text-center">
              <div className="p-3 rounded-xl bg-white border border-indigo-200">
                <div className="text-[10px] text-slate-500">2025预估全市位次</div>
                <div className="text-base font-extrabold text-indigo-700 mt-1">
                  第 {estRank.toLocaleString()} 名
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-teal-200">
                <div className="text-[10px] text-slate-500">约占全市实考</div>
                <div className="text-base font-extrabold text-teal-700 mt-1">
                  {estPct}
                </div>
              </div>
              <div className="p-3 rounded-xl bg-white border border-amber-200">
                <div className="text-[10px] text-slate-500">超25特控线(519)</div>
                <div className="text-base font-extrabold text-amber-700 mt-1">
                  +{aboveSpecial} 分
                </div>
              </div>
            </div>
          </div>

          {/* 3-column Reach / Match / Safety University Lists */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(
              [
                {
                  tier: '冲一冲（高二高三提分目标）',
                  badge: '冲',
                  items: groupedUnis.reach,
                  border: 'border-rose-200',
                  headerBg: 'bg-rose-50 text-rose-900',
                  pill: 'bg-rose-600 text-white',
                },
                {
                  tier: '稳一稳（当前位次精准匹配）',
                  badge: '稳',
                  items: groupedUnis.match,
                  border: 'border-emerald-200',
                  headerBg: 'bg-emerald-50 text-emerald-900',
                  pill: 'bg-emerald-600 text-white',
                },
                {
                  tier: '保一保（稳妥托底优先选好专业）',
                  badge: '保',
                  items: groupedUnis.safety,
                  border: 'border-sky-200',
                  headerBg: 'bg-sky-50 text-sky-900',
                  pill: 'bg-sky-600 text-white',
                },
              ] as const
            ).map((col) => (
              <div
                key={col.badge}
                className={`rounded-2xl border ${col.border} bg-white overflow-hidden flex flex-col`}
              >
                <div
                  className={`px-3.5 py-2.5 flex items-center justify-between text-xs font-extrabold ${col.headerBg}`}
                >
                  <span>{col.tier}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${col.pill}`}>
                    {col.items.length} 所
                  </span>
                </div>
                <div className="p-2.5 space-y-2 max-h-[340px] overflow-y-auto custom-scrollbar">
                  {col.items.length === 0 ? (
                    <div className="text-xs text-slate-400 text-center py-6">
                      当前分数段无该档高校（可调整上方滑块）
                    </div>
                  ) : (
                    col.items.map((u) => (
                      <button
                        key={u.id}
                        onClick={() =>
                          onInspectNode({ type: 'university', id: u.id })
                        }
                        className="w-full text-left p-2.5 rounded-xl border border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/40 transition"
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-bold text-slate-900 flex items-center gap-1 truncate">
                            <GraduationCap className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                            {u.name}
                          </span>
                          <span className="text-[10px] text-slate-500 shrink-0">
                            {u.city}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1 mt-1">
                          {u.city.includes('北京') && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-indigo-100 text-indigo-800 font-bold">
                              京内校
                            </span>
                          )}
                          {u.tiers.slice(0, 2).map((t) => (
                            <span
                              key={t}
                              className="text-[10px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-600"
                            >
                              {t}
                            </span>
                          ))}
                          {u.admission?.beijingVerified && (
                            <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-50 text-emerald-700 font-semibold">
                              24-25核验
                            </span>
                          )}
                        </div>
                        {u.admission && (
                          <div className="text-[11px] text-slate-600 mt-1 flex items-center justify-between gap-1">
                            <span className="truncate font-medium text-indigo-900">
                              {u.admission.beijingScoreRef}
                            </span>
                            <span className="text-[10px] text-amber-700 shrink-0">
                              分差{u.admission.majorSpread}
                            </span>
                          </div>
                        )}
                      </button>
                    ))
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: 2025 Real Beijing Cutoffs for All 31 Beijing Universities */}
        <Beijing2025CutoffSection
          targetScore={activeScore}
          onInspectNode={onInspectNode}
        />

        {/* Section 3: Beijing 3+3 Science Subject Combos */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-teal-600" />
              三、北京理科生「3+3 选科赋分」三大主流组合深度 PK
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              2024年起新高考全面实行“物+化捆绑”，北京偏理科生真正需要纠结的往往是第 3 科选「生物」「地理」还是「政治」
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {BEIJING_SCIENCE_COMBOS.map((item) => (
              <div
                key={item.combo}
                className="rounded-2xl border border-slate-200 p-4 flex flex-col justify-between gap-3 bg-slate-50/50"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-base font-extrabold text-slate-900">
                      {item.combo}
                    </div>
                  </div>
                  <div className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900">
                    {item.tag}
                  </div>
                  <div className="text-xs font-semibold text-indigo-800 bg-indigo-50/70 rounded-xl px-3 py-2 border border-indigo-100">
                    {item.coverage}
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-slate-900">北京赋分实情：</strong>
                    {item.beijingReality}
                  </p>
                  <div className="space-y-1 text-xs">
                    {item.pros.map((p, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-emerald-900">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{p}</span>
                      </div>
                    ))}
                    {item.cons.map((c, i) => (
                      <div key={i} className="flex items-start gap-1.5 text-rose-900">
                        <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0 mt-0.5" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-700 bg-white rounded-xl p-2.5 border border-slate-200">
                    <strong className="text-slate-900">最适合谁：</strong>
                    {item.bestFor}
                  </div>
                </div>
                <button
                  onClick={() =>
                    onApplySubjectsAndJump(COMBO_SUBJECTS_MAP[item.combo] ?? [])
                  }
                  className="w-full py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold transition"
                >
                  在图谱中模拟「{item.combo}」
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Beijing Special Channels + Group Traps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Special Channels */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-500" />
              四、北京考生独有升学红利通道（建议尽早提前了解！）
            </h3>
            <div className="space-y-3">
              {BEIJING_SPECIAL_CHANNELS.map((ch) => (
                <div
                  key={ch.title}
                  className="p-3.5 rounded-xl bg-amber-50/50 border border-amber-200/70 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-extrabold text-slate-900">
                      {ch.title}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      {ch.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {ch.summary}
                  </p>
                  <p className="text-xs text-indigo-900 bg-white/80 rounded-lg px-2.5 py-1.5 border border-amber-200/60 leading-relaxed">
                    <strong>家长实操建议：</strong>
                    {ch.tip}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Beijing Group Traps + 36M Timeline */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-red-200 p-5 shadow-soft space-y-3">
              <h3 className="text-base font-extrabold text-red-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                五、北京「院校专业组」志愿 4 大经典避坑
              </h3>
              <div className="space-y-2.5">
                {BEIJING_GROUP_TRAPS.map((trap) => (
                  <div
                    key={trap.title}
                    className="p-3 rounded-xl bg-red-50/70 border border-red-200/70 text-xs space-y-1"
                  >
                    <div className="font-bold text-red-950">{trap.title}</div>
                    <p className="text-slate-700 leading-relaxed">{trap.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                六、北京理科生 36 个月（高一→高三）关键时间轴
              </h3>
              <div className="space-y-3">
                {BEIJING_36M_TIMELINE.map((t, idx) => (
                  <div
                    key={t.stage}
                    className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-extrabold text-indigo-900">
                        {idx + 1}. {t.stage}
                      </span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                        {t.focus}
                      </span>
                    </div>
                    <ul className="list-disc pl-4 space-y-1 text-slate-700 leading-relaxed">
                      {t.actions.map((a, i) => (
                        <li key={i}>{a}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
