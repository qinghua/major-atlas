import React, { useState, useMemo } from 'react';
import {
  MapPin,
  Target,
  Sparkles,
  AlertTriangle,
  Calendar,
  ExternalLink,
  CheckCircle2,
  ArrowRight,
  Award,
  Layers,
} from 'lucide-react';
import {
  MatchTier,
  ProvinceCode,
  SelectedNode,
  SubjectChoice,
} from '../types/graph';
import { BeijingGuideView } from './BeijingGuideView';
import { UNIVERSITIES } from '../data/universities';
import {
  classifyProvinceMatchTier,
  estimateProvinceRankFromScore,
  formatProvincePct,
  getUniversityProvinceAdmission,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import {
  FUJIAN_2025_LINES,
  FUJIAN_CHANNELS,
  FUJIAN_COMBO_COMPARE,
  FUJIAN_PROVINCIAL_SCHOOLS,
  FUJIAN_TIMELINE,
  FUJIAN_TRAPS,
} from '../data/fujianGaokaoData';

interface ProvinceGuideViewProps {
  provinceCode: ProvinceCode;
  targetScore: number | null;
  onChangeTargetScore: (score: number | null) => void;
  onApplySubjectsAndJump: (subjects: SubjectChoice[]) => void;
  onApplyScoreAndJump: (score: number) => void;
  onInspectNode: (node: SelectedNode) => void;
}

const MATCH_STYLE: Record<MatchTier, string> = {
  冲: 'bg-rose-50 border-rose-200 text-rose-900',
  稳: 'bg-emerald-50 border-emerald-200 text-emerald-900',
  保: 'bg-sky-50 border-sky-200 text-sky-900',
};

const MATCH_BADGE: Record<MatchTier, string> = {
  冲: 'bg-rose-600 text-white',
  稳: 'bg-emerald-600 text-white',
  保: 'bg-sky-600 text-white',
};

export const ProvinceGuideView: React.FC<ProvinceGuideViewProps> = ({
  provinceCode,
  targetScore,
  onChangeTargetScore,
  onApplySubjectsAndJump,
  onApplyScoreAndJump,
  onInspectNode,
}) => {
  // Keep Beijing's full rich curated guide 100% intact
  if (provinceCode === 'beijing') {
    return (
      <BeijingGuideView
        beijingTargetScore={targetScore}
        onChangeBeijingTargetScore={onChangeTargetScore}
        onApplySubjectsAndJump={onApplySubjectsAndJump}
        onApplyScoreAndJump={onApplyScoreAndJump}
        onInspectNode={onInspectNode}
      />
    );
  }

  return (
    <DynamicProvinceGuideInner
      key={provinceCode}
      provinceCode={provinceCode}
      targetScore={targetScore}
      onChangeTargetScore={onChangeTargetScore}
      onApplySubjectsAndJump={onApplySubjectsAndJump}
      onApplyScoreAndJump={onApplyScoreAndJump}
      onInspectNode={onInspectNode}
    />
  );
};

const DynamicProvinceGuideInner: React.FC<ProvinceGuideViewProps> = ({
  provinceCode,
  targetScore,
  onChangeTargetScore,
  onApplySubjectsAndJump,
  onApplyScoreAndJump,
  onInspectNode,
}) => {
  const prov = PROVINCE_MAP[provinceCode];
  const isFujian = provinceCode === 'fujian';

  const defaultSliderScore = useMemo(() => {
    if (targetScore) return targetScore;
    if (isFujian) return 620;
    const mid = Math.round((prov.scoreAnchors[0].score + prov.specialLine) / 2);
    return mid;
  }, [targetScore, isFujian, prov]);

  const [simScore, setSimScore] = useState<number>(defaultSliderScore);

  const estRank = useMemo(
    () => estimateProvinceRankFromScore(provinceCode, simScore),
    [provinceCode, simScore]
  );
  const estPct = formatProvincePct(provinceCode, estRank);

  const groupedUnis = useMemo(() => {
    const groups: Record<MatchTier, typeof UNIVERSITIES> = {
      冲: [],
      稳: [],
      保: [],
    };
    for (const u of UNIVERSITIES) {
      const tier = classifyProvinceMatchTier(estRank, u, provinceCode);
      if (tier) groups[tier].push(u);
    }
    (['冲', '稳', '保'] as const).forEach((t) => {
      groups[t].sort((a, b) => {
        const aLocal = a.province === prov.name ? 0 : 1;
        const bLocal = b.province === prov.name ? 0 : 1;
        if (aLocal !== bLocal) return aLocal - bLocal;
        const ra =
          getUniversityProvinceAdmission(a, provinceCode)?.rankMin ?? 999999;
        const rb =
          getUniversityProvinceAdmission(b, provinceCode)?.rankMin ?? 999999;
        return ra - rb;
      });
    });
    return groups;
  }, [estRank, provinceCode, prov.name]);

  const quickButtons = useMemo(() => {
    if (isFujian) return [670, 650, 640, 620, 600, 580, 550];
    const anchors = prov.scoreAnchors;
    return anchors
      .filter(
        (_, i) =>
          i === 0 ||
          i === anchors.length - 1 ||
          i % Math.max(1, Math.floor(anchors.length / 6)) === 0
      )
      .slice(0, 7)
      .map((a) => a.score);
  }, [isFujian, prov]);

  const sliderMin = prov.undergradLine;
  const sliderMax = Math.min(prov.maxScore, prov.scoreAnchors[0].score + 12);

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Header */}
        <div className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-teal-800 rounded-2xl p-6 text-white shadow-soft">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20 text-xs font-bold">
                <MapPin className="w-3.5 h-3.5 text-amber-300" />
                {prov.name}新高考全景攻略 · {prov.gaokaoMode} · {prov.volunteeringRule}
                {isFujian && ' · 2025 福建教育考试院核验深度版'}
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight">
                {prov.name}考生与家长升学规划实战指南
              </h2>
              <p className="text-xs sm:text-sm text-indigo-100 leading-relaxed">
                {isFujian
                  ? `基于 2025 福建省教育考试院官方公布物理组一分一段（实考约 19.2 万人，特控线 520 / 本科线 441，历史组特控 531 / 本科 450）及 25 所核心名校核验投档位次，串联 40 个「院校专业组」平行志愿策略与东南沿海产业就业红利。`
                  : `${prov.name}实行「${prov.gaokaoMode}」新高考（满分 ${prov.maxScore} 分，${prov.parallelSlots}，投档模式：${prov.volunteeringRule}）。下方支持实时换算本省位次与 110 校冲/稳/保估算，并直达${prov.examAuthorityName}与阳光高考官方核验。`}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={prov.examAuthorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-indigo-900 hover:bg-indigo-50 transition shadow-sm"
              >
                {prov.examAuthorityName}官网
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href="https://gaokao.chsi.com.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white/15 hover:bg-white/25 text-white border border-white/25 transition"
              >
                教育部阳光高考
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Province Rule Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-5">
            <div className="bg-white/10 rounded-xl p-3 border border-white/15">
              <div className="text-[11px] text-indigo-200">高考模式 / 满分</div>
              <div className="text-sm font-extrabold mt-0.5">
                {prov.gaokaoMode} · {prov.maxScore}分
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/15">
              <div className="text-[11px] text-indigo-200">本科投档与志愿数</div>
              <div className="text-sm font-extrabold mt-0.5">
                {prov.parallelSlots}
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/15">
              <div className="text-[11px] text-indigo-200">
                2025 物理/综合特控线
              </div>
              <div className="text-sm font-extrabold mt-0.5 text-amber-300">
                {prov.specialLine}分
                {isFujian && (
                  <span className="text-[10px] font-normal text-indigo-100 ml-1">
                    (前54,409名)
                  </span>
                )}
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/15">
              <div className="text-[11px] text-indigo-200">
                2025 物理/综合本科线
              </div>
              <div className="text-sm font-extrabold mt-0.5">
                {prov.undergradLine}分
                {prov.historySpecialLine && (
                  <span className="text-[10px] font-normal text-indigo-200 ml-1">
                    · 历史特控{prov.historySpecialLine}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* === Interactive Score-to-Rank & 冲/稳/保 Radar === */}
        <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Target className="w-4 h-4 text-indigo-600" />
                {prov.name}实时分数换算位次 & 110 校「冲 / 稳 / 保」雷达
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                拖动滑块或点击分数档，实时估算{prov.name}
                {prov.gaokaoMode === '3+1+2' ? '物理组' : '综合'}
                位次（本省高校已优先置顶标星）。
              </p>
            </div>
            <button
              onClick={() => {
                onChangeTargetScore(simScore);
                onApplyScoreAndJump(simScore);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
            >
              带着 {simScore} 分回「全景图谱」筛选大学
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200/70 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-black text-indigo-700">
                  {simScore}
                  <span className="text-sm font-bold text-indigo-500 ml-0.5">
                    分
                  </span>
                </span>
                <span className="text-xs font-bold text-slate-700">
                  约{prov.name}第{' '}
                  <strong className="text-indigo-900 text-sm">
                    {estRank.toLocaleString()}
                  </strong>{' '}
                  名（{estPct}）
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {quickButtons.map((s) => (
                  <button
                    key={s}
                    onClick={() => {
                      setSimScore(s);
                      onChangeTargetScore(s);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                      simScore === s
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                    }`}
                  >
                    {s}分
                  </button>
                ))}
              </div>
            </div>

            <input
              type="range"
              min={sliderMin}
              max={sliderMax}
              step={1}
              value={simScore}
              onChange={(e) => {
                const v = Number(e.target.value);
                setSimScore(v);
                onChangeTargetScore(v);
              }}
              className="w-full accent-indigo-600 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-medium">
              <span>本科线 {prov.undergradLine}分</span>
              <span>特控线 {prov.specialLine}分</span>
              <span>顶尖冲刺 {sliderMax}分</span>
            </div>
          </div>

          {/* 3-Column 冲 / 稳 / 保 Results */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {(['冲', '稳', '保'] as const).map((tier) => {
              const list = groupedUnis[tier];
              const tierLabel =
                tier === '冲'
                  ? '冲一冲（够一够有希望 / 边缘捡漏）'
                  : tier === '稳'
                  ? '稳一稳（主战区 · 最匹配位次）'
                  : '保一保（高把握托底 · 可冲王牌专业）';
              return (
                <div
                  key={tier}
                  className={`rounded-2xl border p-4 space-y-2.5 ${MATCH_STYLE[tier]}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-xs font-extrabold ${MATCH_BADGE[tier]}`}
                      >
                        {tier}
                      </span>
                      <span className="text-xs font-bold">{tierLabel}</span>
                    </div>
                    <span className="text-xs font-bold opacity-80">
                      {list.length}所
                    </span>
                  </div>

                  {list.length === 0 ? (
                    <div className="text-xs opacity-70 py-6 text-center bg-white/60 rounded-xl">
                      当前分数档无直接落入该区间的库内高校
                    </div>
                  ) : (
                    <div className="space-y-1.5 max-h-80 overflow-y-auto custom-scrollbar pr-1">
                      {list.slice(0, 18).map((u) => {
                        const adm = getUniversityProvinceAdmission(
                          u,
                          provinceCode
                        );
                        const isLocal = u.province === prov.name;
                        return (
                          <button
                            key={u.id}
                            onClick={() =>
                              onInspectNode({ type: 'university', id: u.id })
                            }
                            className="w-full text-left p-2.5 rounded-xl bg-white/95 hover:bg-white border border-slate-200/80 hover:border-indigo-300 transition shadow-xs"
                          >
                            <div className="flex items-center justify-between gap-1.5">
                              <span className="text-xs font-bold text-slate-900 truncate">
                                {isLocal && (
                                  <span className="text-amber-500 mr-1">★</span>
                                )}
                                {u.name}
                              </span>
                              <span className="text-[10px] text-slate-500 shrink-0">
                                {u.city}
                              </span>
                            </div>
                            {adm && (
                              <div className="flex items-center justify-between gap-1 mt-1 text-[10px]">
                                <span className="font-semibold text-indigo-800">
                                  {adm.scoreRef}
                                </span>
                                <span className="text-slate-500">
                                  {adm.verified ? '核验' : '估算'} ·{' '}
                                  {adm.rankMin.toLocaleString()}–
                                  {adm.rankMax.toLocaleString()}名
                                </span>
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* === FUJIAN DEEP EXCLUSIVE SECTIONS === */}
        {isFujian ? (
          <>
            {/* Fujian Provincial Schools Reference Table */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-teal-600" />
                    福建省内重点高校 2025 物理组实测梯队速查（含省属主力校）
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    除库内已完整收录的厦门大学、福州大学外，同步附上福建家庭高频保底的 4 所省属核心本科 2025 物理组参考线。
                  </p>
                </div>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                  2025 福建物理特控线 {FUJIAN_2025_LINES.physics.specialLine} 分 · 本科线{' '}
                  {FUJIAN_2025_LINES.physics.undergradLine} 分
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {FUJIAN_PROVINCIAL_SCHOOLS.map((sc) => (
                  <div
                    key={sc.name}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-sm font-extrabold text-slate-900">
                        {sc.name}
                      </div>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 font-semibold shrink-0">
                        {sc.city}
                      </span>
                    </div>
                    <div className="text-xs font-bold text-teal-800 bg-teal-50 border border-teal-100 rounded-lg px-2.5 py-1.5">
                      2025参考：{sc.score2025}（{sc.rank2025}）
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {sc.highlight}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Fujian 3+1+2 Combo Compare */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-indigo-600" />
                  福建 3+1+2 选科赋分深度 PK（一键同步回图谱测覆盖率）
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  福建物理/历史按原始分计入，再选 2 科按 30–100 等级赋分；点击组合可直接去「全景图谱」实测可报专业。
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {FUJIAN_COMBO_COMPARE.map((c) => {
                  const subjArr: SubjectChoice[] = c.combo.includes('历')
                    ? ['历史', '政治', '地理']
                    : c.combo.includes('生')
                    ? ['物理', '化学', '生物']
                    : c.combo.includes('地')
                    ? ['物理', '化学', '地理']
                    : ['物理', '化学', '政治'];
                  return (
                    <div
                      key={c.combo}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-black text-indigo-900">
                            {c.combo}
                          </span>
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 font-bold">
                            {c.coverage}
                          </span>
                        </div>
                        <button
                          onClick={() => onApplySubjectsAndJump(subjArr)}
                          className="text-[11px] font-bold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-0.5"
                        >
                          在图谱模拟 <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                      <p className="text-xs text-emerald-800 leading-relaxed">
                        <strong>优势：</strong>
                        {c.pros}
                      </p>
                      <p className="text-xs text-rose-800 leading-relaxed">
                        <strong>注意：</strong>
                        {c.cons}
                      </p>
                      <p className="text-[11px] text-slate-600 pt-1 border-t border-slate-200/70">
                        <strong>最适合：</strong>
                        {c.bestFor}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Fujian 4 Exclusive Channels + 4 Traps */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  福建考生专属 4 大升学与产业红利
                </h3>
                <div className="space-y-2.5">
                  {FUJIAN_CHANNELS.map((ch) => (
                    <div
                      key={ch.title}
                      className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200/70 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-600 text-white font-bold">
                          {ch.tag}
                        </span>
                        <span className="text-xs font-extrabold text-slate-900">
                          {ch.title}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {ch.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600" />
                  福建志愿填报最容易踩的 4 个暗雷
                </h3>
                <div className="space-y-2.5">
                  {FUJIAN_TRAPS.map((t) => (
                    <div
                      key={t.title}
                      className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-200/70 space-y-1"
                    >
                      <div className="text-xs font-extrabold text-rose-900">
                        {t.title}
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {t.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Fujian 36-Month Timeline */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-600" />
                福建高中三年关键规划时间轴
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {FUJIAN_TIMELINE.map((item) => (
                  <div
                    key={item.stage}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
                  >
                    <div className="text-xs font-extrabold text-indigo-900">
                      {item.stage}
                    </div>
                    <div className="text-[11px] font-semibold text-teal-700">
                      节点：{item.timing}
                    </div>
                    <ul className="space-y-1.5 text-xs text-slate-700 leading-relaxed">
                      {item.actions.map((act, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{act}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* === UNIVERSAL 29-PROVINCE HIGHLIGHTS & TRAPS === */
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                {prov.name}高考核心规则与本地升学亮点
              </h3>
              <ul className="space-y-2.5">
                {prov.keyHighlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/70 text-xs text-slate-800 leading-relaxed flex items-start gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3">
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                {prov.name}志愿填报与选科避坑提醒
              </h3>
              <ul className="space-y-2.5">
                {prov.traps.map((item, idx) => (
                  <li
                    key={idx}
                    className="p-3 rounded-xl bg-rose-50/60 border border-rose-200/70 text-xs text-slate-800 leading-relaxed flex items-start gap-2"
                  >
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-[11px] text-slate-600 leading-relaxed">
                说明：本省 110 校估算基于全国物理类排位模型结合本省考生体量与本省高校招生保护系数换算；最终志愿填报请务必以{' '}
                <a
                  href={prov.examAuthorityUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-indigo-700 font-semibold underline"
                >
                  {prov.examAuthorityName}
                </a>{' '}
                当年公布的一分一段表与招生计划为准。
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
