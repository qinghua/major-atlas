import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  Star,
  MapPin,
  GraduationCap,
  BookOpen,
  Briefcase,
  Building2,
  Quote,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  Scale,
  ArrowRight,
  Globe2,
  StickyNote,
  TrendingUp,
  Clock,
  Award,
  Layers,
} from 'lucide-react';
import {
  SelectedNode,
  SubjectChoice,
  NodeType,
  EdgeStrength,
  TrendSignal,
  CheapTestOutcome,
  CheapTestRecord,
  ABZSlotKey,
  ProvinceCode,
  GradeStage,
} from '../types/graph';
import {
  companyHasLocalHub,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import { GRADE_STAGE_MAP } from '../data/gradeStages';
import {
  universityMap,
  majorMap,
  careerMap,
  companyMap,
  uniToMajors,
  majorToUnis,
  majorToCareers,
  careerToMajors,
  careerToCompanies,
  companyToCareers,
  uniMajorFlagshipSet,
  careerCompanyCoreSet,
  getMajorCareerStrength,
  getMajorCareerNote,
  getEdgeStrengthRank,
  isMajorEligibleForSubjects,
  getMajorAvgMedianSalary,
} from '../data/graphEngine';
import { SalaryChart } from './SalaryChart';
import { MajorPerspectivesCard } from './MajorPerspectivesCard';
import { CareerPerspectivesCard } from './CareerPerspectivesCard';
import { UniversityPerspectivesCard } from './UniversityPerspectivesCard';
import {
  MajorMarketStatsCard,
  CareerMarketStatsCard,
} from './MarketStatsCard';
import {
  UniAdmissionCard,
  MajorUniScoreLookupBar,
} from './UniAdmissionCard';
import { NodeSignalsCard } from './NodeSignalsCard';
import { CareerCapitalCard, CheapTestCard } from './CareerLabCards';

interface NodeDetailDrawerProps {
  selected: SelectedNode | null;
  onClose: () => void;
  onSelectNode: (node: SelectedNode) => void;
  chosenSubjects: SubjectChoice[];
  provinceCode?: ProvinceCode;
  gradeStage?: GradeStage;
  targetScore?: number | null;
  customSignals?: TrendSignal[];
  onOpenSignalsTab?: () => void;
  isFavorite: (type: NodeType, id: string) => boolean;
  onToggleFavorite: (type: NodeType, id: string) => void;
  noteText: string;
  onSaveNote: (type: NodeType, id: string, text: string) => void;
  onAddCompareUni?: (id: string) => void;
  onAddCompareMajor?: (id: string) => void;
  onAddCompareCareer?: (id: string) => void;
  getCheapTestRecord?: (
    type: 'major' | 'career',
    id: string
  ) => CheapTestRecord | undefined;
  onSetCheapTestOutcome?: (
    type: 'major' | 'career',
    id: string,
    outcome: CheapTestOutcome | null
  ) => void;
  onSaveCheapTestReflection?: (
    type: 'major' | 'career',
    id: string,
    reflection: string
  ) => void;
  isNodeInAbzSlot?: (slotKey: ABZSlotKey, type: NodeType, id: string) => boolean;
  onToggleNodeInAbzSlot?: (
    slotKey: ABZSlotKey,
    type: NodeType,
    id: string
  ) => void;
}

const VERDICT_STYLES: Record<string, string> = {
  强烈推荐: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  '推荐（看门槛/匹配度）': 'bg-sky-100 text-sky-800 border-sky-200',
  '谨慎（看家庭/资源）': 'bg-amber-100 text-amber-800 border-amber-200',
  '慎重/避坑提示': 'bg-rose-100 text-rose-800 border-rose-200',
};

const RatingBar: React.FC<{ label: string; value: number; colorClass: string }> = ({
  label,
  value,
  colorClass,
}) => (
  <div className="flex items-center justify-between gap-3">
    <span className="text-xs text-slate-600 w-24 shrink-0">{label}</span>
    <div className="flex-1 flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          className={`h-2 flex-1 rounded-full ${
            n <= value ? colorClass : 'bg-slate-200'
          }`}
        />
      ))}
    </div>
    <span className="text-xs font-semibold text-slate-700 w-8 text-right">
      {value}/5
    </span>
  </div>
);

export const NodeDetailDrawer: React.FC<NodeDetailDrawerProps> = ({
  selected,
  onClose,
  onSelectNode,
  chosenSubjects,
  provinceCode = 'beijing',
  gradeStage = 'g1',
  targetScore,
  customSignals = [],
  onOpenSignalsTab,
  isFavorite,
  onToggleFavorite,
  noteText,
  onSaveNote,
  onAddCompareUni,
  onAddCompareMajor,
  onAddCompareCareer,
  getCheapTestRecord,
  onSetCheapTestOutcome,
  onSaveCheapTestReflection,
  isNodeInAbzSlot,
  onToggleNodeInAbzSlot,
}) => {
  const [draftNote, setDraftNote] = useState(noteText);
  const [abzMenuOpen, setAbzMenuOpen] = useState(false);
  const [showCheapTestInG3, setShowCheapTestInG3] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const prov = PROVINCE_MAP[provinceCode];
  const stage = GRADE_STAGE_MAP[gradeStage];

  useEffect(() => {
    setDraftNote(noteText);
    setAbzMenuOpen(false);
    setShowCheapTestInG3(false);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [noteText, selected?.type, selected?.id]);

  if (!selected) return null;

  const fav = isFavorite(selected.type, selected.id);

  const headerConfig: Record<
    NodeType,
    { label: string; badgeBg: string; icon: React.ReactNode }
  > = {
    university: {
      label: '中国高校',
      badgeBg: 'bg-indigo-100 text-indigo-700',
      icon: <GraduationCap className="w-4 h-4" />,
    },
    major: {
      label: '本科专业',
      badgeBg: 'bg-teal-100 text-teal-700',
      icon: <BookOpen className="w-4 h-4" />,
    },
    career: {
      label: '职业方向',
      badgeBg: 'bg-amber-100 text-amber-700',
      icon: <Briefcase className="w-4 h-4" />,
    },
    company: {
      label: '全球与国内机构',
      badgeBg: 'bg-rose-100 text-rose-700',
      icon: <Building2 className="w-4 h-4" />,
    },
  };

  const renderUniversity = (id: string) => {
    const u = universityMap.get(id);
    if (!u) return null;
    const majorIds = Array.from(uniToMajors.get(id) ?? []);
    const flagshipMajors = majorIds
      .filter((mid) => uniMajorFlagshipSet.has(`${id}__${mid}`))
      .map((mid) => majorMap.get(mid)!)
      .filter(Boolean);
    const otherMajors = majorIds
      .filter((mid) => !uniMajorFlagshipSet.has(`${id}__${mid}`))
      .map((mid) => majorMap.get(mid)!)
      .filter(Boolean);

    return (
      <div className="space-y-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{u.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">{u.englishName}</p>
            </div>
            {onAddCompareUni && (
              <button
                onClick={() => onAddCompareUni(u.id)}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition"
              >
                <Scale className="w-3.5 h-3.5" />
                加入对比
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {u.tiers.map((t) => (
              <span
                key={t}
                className="px-2 py-0.5 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200/70"
              >
                {t}
              </span>
            ))}
            <span className="px-2 py-0.5 text-xs rounded-md bg-slate-100 text-slate-700 flex items-center gap-1">
              <MapPin className="w-3 h-3" /> {u.city}
            </span>
            <span className="px-2 py-0.5 text-xs rounded-md bg-slate-100 text-slate-700">
              {u.category}类
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] text-slate-500">高考录取位次参考</div>
            <div className="text-sm font-semibold text-slate-800 mt-0.5">
              {u.selectivity}
            </div>
          </div>
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="text-[11px] text-slate-500">保研/深造率参考</div>
            <div className="text-sm font-semibold text-indigo-700 mt-0.5">
              {u.postgradRate}
            </div>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{u.summary}</p>

        {/* Admission Rank, Major Spread & Province Reference (hidden in College stage) */}
        {!stage.hideGaokaoInputs && (
          <UniAdmissionCard
            university={u}
            provinceCode={provinceCode}
            targetScore={targetScore}
            availableMajors={[
              ...flagshipMajors.map((m) => ({
                id: m.id,
                name: m.name,
                isFlagship: true,
              })),
              ...otherMajors.map((m) => ({
                id: m.id,
                name: m.name,
                isFlagship: false,
              })),
            ]}
          />
        )}

        {/* 6-Perspective University Hub */}
        <UniversityPerspectivesCard university={u} />

        {/* Linked Real-world Trend Signals */}
        <NodeSignalsCard
          type="university"
          id={u.id}
          customSignals={customSignals}
          onOpenSignalsTab={onOpenSignalsTab}
        />

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            核心特色与升学优势
          </h3>
          <ul className="space-y-1.5">
            {u.highlights.map((h, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <Sparkles className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            王牌/优势专业 ({flagshipMajors.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {flagshipMajors.map((m) => (
              <button
                key={m.id}
                onClick={() => onSelectNode({ type: 'major', id: m.id })}
                className="px-2.5 py-1 text-xs font-medium rounded-lg bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 transition flex items-center gap-1"
              >
                <span className="text-amber-500">★</span>
                {m.name}
              </button>
            ))}
          </div>
        </div>

        {otherMajors.length > 0 && (
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              其他关联主要专业 ({otherMajors.length})
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {otherMajors.map((m) => (
                <button
                  key={m.id}
                  onClick={() => onSelectNode({ type: 'major', id: m.id })}
                  className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition"
                >
                  {m.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMajor = (id: string) => {
    const m = majorMap.get(id);
    if (!m) return null;
    const eligible = isMajorEligibleForSubjects(m, chosenSubjects);
    const avgSalary = getMajorAvgMedianSalary(id);

    const uniList = Array.from(majorToUnis.get(id) ?? [])
      .map((uid) => ({
        uni: universityMap.get(uid)!,
        isFlagship: uniMajorFlagshipSet.has(`${uid}__${id}`),
      }))
      .filter((x) => Boolean(x.uni))
      .sort((a, b) => Number(b.isFlagship) - Number(a.isFlagship));

    const careerList = Array.from(majorToCareers.get(id) ?? [])
      .map((cid) => ({
        career: careerMap.get(cid)!,
        strength: getMajorCareerStrength(id, cid) ?? ('常见转行' as EdgeStrength),
        note: getMajorCareerNote(id, cid),
      }))
      .filter((x) => Boolean(x.career))
      .sort(
        (a, b) =>
          getEdgeStrengthRank(b.strength) - getEdgeStrengthRank(a.strength)
      );

    const mainstreamCareers = careerList.filter(
      (x) => x.strength === '主流直通'
    );
    const pivotCareers = careerList.filter((x) => x.strength === '常见转行');
    const nicheCareers = careerList.filter((x) => x.strength === '小众跨界');

    return (
      <div className="space-y-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{m.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                专业代码 {m.code} · {m.discipline}门类 · {m.degree}
              </p>
            </div>
            {onAddCompareMajor && (
              <button
                onClick={() => onAddCompareMajor(m.id)}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 transition"
              >
                <Scale className="w-3.5 h-3.5" />
                加入对比
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-teal-50 text-teal-800 border border-teal-200">
              选科：{m.subjectReq.code}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-purple-50 text-purple-800 border border-purple-200">
              深造：{m.postgradNeed}
            </span>
            {m.pathTags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs rounded-md bg-slate-100 text-slate-600"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Grade 10 Subject Compatibility Callout */}
        <div
          className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
            chosenSubjects.length === 0
              ? 'bg-slate-50 border-slate-200 text-slate-700'
              : eligible
              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {chosenSubjects.length > 0 && !eligible ? (
            <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <div>
            <div className="font-semibold">
              {chosenSubjects.length === 0
                ? `新高考选科要求：${m.subjectReq.code}`
                : eligible
                ? `当前模拟选科（${chosenSubjects.join('+')}）满足报考条件`
                : `注意：当前模拟选科（${chosenSubjects.join('+')}）无法报考该专业！需含 ${m.subjectReq.requiredSubjects.join('+')}`}
            </div>
            <div className="opacity-85 mt-0.5">{m.subjectReq.note}</div>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{m.summary}</p>

        {/* 8-Perspective Interactive Hub */}
        <MajorPerspectivesCard major={m} />

        {/* Enrollment Scale, 2019-2025 Trend & Destination Mix */}
        <MajorMarketStatsCard stats={m.marketStats} />

        {/* Linked Real-world Trend Signals */}
        <NodeSignalsCard
          type="major"
          id={m.id}
          customSignals={customSignals}
          onOpenSignalsTab={onOpenSignalsTab}
        />

        {/* Average Career Salary Preview */}
        {avgSalary && (
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
              <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
              对口职业主流年薪成长参考（中位数均值）
            </div>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white rounded-lg p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">应届起步</div>
                <div className="text-sm font-bold text-slate-800">
                  ~{avgSalary.fresh}万
                </div>
              </div>
              <div className="bg-white rounded-lg p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">3-5年</div>
                <div className="text-sm font-bold text-teal-700">
                  ~{avgSalary.fiveYear}万
                </div>
              </div>
              <div className="bg-white rounded-lg p-2 border border-slate-100">
                <div className="text-[11px] text-slate-500">10年+资深</div>
                <div className="text-sm font-bold text-amber-700">
                  ~{avgSalary.tenYear}万
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Career Capital & Transferability (80,000 Hours inspired) */}
        <CareerCapitalCard
          capital={m.careerCapital}
          subjectLabel="专业「职业资本」与可迁移性"
        />

        {/* Grade 10 Weekend Cheap Test (auto-collapsed in Grade 12 cram mode) */}
        {stage.collapseCheapTestByDefault && !showCheapTestInG3 ? (
          <button
            onClick={() => setShowCheapTestInG3(true)}
            className="w-full p-3 rounded-xl border border-dashed border-teal-300 bg-teal-50/40 hover:bg-teal-50 text-xs font-semibold text-teal-800 transition text-left flex items-center justify-between"
          >
            <span>高三志愿模式已默认折叠「周末低成本试错实验」</span>
            <span className="underline">点击展开</span>
          </button>
        ) : (
          <CheapTestCard
            nodeType="major"
            nodeId={m.id}
            test={m.cheapTest}
            record={getCheapTestRecord?.('major', m.id)}
            onSetOutcome={onSetCheapTestOutcome}
            onSaveReflection={onSaveCheapTestReflection}
          />
        )}

        {/* Courses & Traits */}
        <div className="grid grid-cols-1 gap-3">
          <div>
            <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
              大学核心课程
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {m.coreCourses.map((c) => (
                <span
                  key={c}
                  className="px-2 py-0.5 text-xs rounded-md bg-slate-100 text-slate-700"
                >
                  {c}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-100">
              <div className="text-xs font-semibold text-emerald-800 mb-1">
                优势亮点
              </div>
              <ul className="space-y-1 text-xs text-slate-700 list-disc pl-3.5">
                {m.pros.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="p-3 rounded-xl bg-rose-50/60 border border-rose-100">
              <div className="text-xs font-semibold text-rose-800 mb-1">
                现实挑战
              </div>
              <ul className="space-y-1 text-xs text-slate-700 list-disc pl-3.5">
                {m.cons.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Downstream Careers (Grouped by Mainstreamness) */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            毕业可走向的职业 · 按主流程度分层 ({careerList.length})
          </h3>

          {(
            [
              {
                title: '主干道 · 主流直通（本专业大盘核心去向）',
                items: mainstreamCareers,
                badge: '主流直通',
                badgeCls: 'bg-emerald-100 text-emerald-800',
                headerCls: 'text-emerald-800',
                cardHover: 'hover:border-emerald-300 hover:bg-emerald-50/40',
              },
              {
                title: '常规支线 · 常见转行（辅修/实习/读研常见方向）',
                items: pivotCareers,
                badge: '常见转行',
                badgeCls: 'bg-sky-100 text-sky-800',
                headerCls: 'text-sky-800',
                cardHover: 'hover:border-sky-300 hover:bg-sky-50/40',
              },
              {
                title: '小众跨界 · 极少数高门槛路径（非大盘常态，谨防幸存者偏差）',
                items: nicheCareers,
                badge: '小众跨界',
                badgeCls: 'bg-amber-100 text-amber-900',
                headerCls: 'text-amber-800',
                cardHover: 'hover:border-amber-300 hover:bg-amber-50/40',
              },
            ] as const
          ).map(
            (group) =>
              group.items.length > 0 && (
                <div key={group.badge} className="space-y-1.5">
                  <div
                    className={`text-[11px] font-bold ${group.headerCls} flex items-center justify-between`}
                  >
                    <span>{group.title}</span>
                    <span className="opacity-70">{group.items.length}个</span>
                  </div>
                  {group.items.map(({ career, note }) => (
                    <button
                      key={career.id}
                      onClick={() =>
                        onSelectNode({ type: 'career', id: career.id })
                      }
                      className={`w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 ${group.cardHover} transition text-left group`}
                    >
                      <div className="min-w-0 pr-2">
                        <div className="text-xs font-semibold text-slate-800 flex items-center flex-wrap gap-1.5">
                          <span>{career.name}</span>
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${group.badgeCls}`}
                          >
                            {group.badge}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 mt-0.5">
                          年薪参考：{career.salaryRangeSummary}
                        </div>
                        {note && (
                          <div className="text-[11px] text-amber-900 bg-amber-50/80 border border-amber-200/60 rounded-lg px-2 py-1 mt-1.5 leading-snug">
                            门槛提示：{note}
                          </div>
                        )}
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-slate-700 shrink-0" />
                    </button>
                  ))}
                </div>
              )
          )}
        </div>

        {/* Upstream Universities */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            代表开设高校 ({uniList.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {uniList.map(({ uni, isFlagship }) => (
              <button
                key={uni.id}
                onClick={() => onSelectNode({ type: 'university', id: uni.id })}
                className={`px-2.5 py-1 text-xs rounded-lg border transition flex items-center gap-1 ${
                  isFlagship
                    ? 'bg-indigo-50 text-indigo-800 border-indigo-200 font-medium hover:bg-indigo-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-200 hover:bg-indigo-50/40'
                }`}
              >
                {isFlagship && <span className="text-amber-500">★</span>}
                {uni.name}
              </button>
            ))}
          </div>

          {!stage.hideGaokaoInputs && (
            <MajorUniScoreLookupBar
              majorName={m.name}
              provinceCode={provinceCode}
              universities={uniList.map(({ uni, isFlagship }) => ({
                id: uni.id,
                name: uni.name,
                shortName: uni.shortName,
                isFlagship,
              }))}
            />
          )}
        </div>
      </div>
    );
  };

  const renderCareer = (id: string) => {
    const c = careerMap.get(id);
    if (!c) return null;

    const majors = Array.from(careerToMajors.get(id) ?? [])
      .map((mid) => ({
        major: majorMap.get(mid)!,
        strength: getMajorCareerStrength(mid, id) ?? ('常见转行' as EdgeStrength),
        note: getMajorCareerNote(mid, id),
      }))
      .filter((x) => Boolean(x.major))
      .sort(
        (a, b) =>
          getEdgeStrengthRank(b.strength) - getEdgeStrengthRank(a.strength)
      );

    const mainstreamMajors = majors.filter((x) => x.strength === '主流直通');
    const pivotMajors = majors.filter((x) => x.strength === '常见转行');
    const nicheMajors = majors.filter((x) => x.strength === '小众跨界');

    const companies = Array.from(careerToCompanies.get(id) ?? [])
      .map((cid) => ({
        company: companyMap.get(cid)!,
        isCore: careerCompanyCoreSet.has(`${id}__${cid}`),
      }))
      .filter((x) => Boolean(x.company))
      .sort((a, b) => Number(b.isCore) - Number(a.isCore));

    return (
      <div className="space-y-5">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{c.name}</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {c.englishName} · {c.category}
              </p>
            </div>
            {onAddCompareCareer && (
              <button
                onClick={() => onAddCompareCareer(c.id)}
                className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 hover:bg-amber-50 text-slate-700 hover:text-amber-700 transition"
              >
                <Scale className="w-3.5 h-3.5" />
                加入对比
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-amber-100 text-amber-900">
              参考年薪：{c.salaryRangeSummary}
            </span>
            <span className="px-2.5 py-0.5 text-xs font-medium rounded-md bg-violet-50 text-violet-800 border border-violet-200">
              AI时代影响：{c.aiImpact}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{c.summary}</p>

        {/* Salary vs Experience Interactive Chart */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
          <h3 className="text-xs font-bold text-slate-800 mb-3 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-teal-600" />
            工作经验与年薪成长曲线（万元/年）
          </h3>
          <SalaryChart data={c.salaryCurve} provinceCode={provinceCode} />
        </div>

        {/* Workforce Scale, Openings & 2019-2025 Demand Trend */}
        <CareerMarketStatsCard stats={c.marketStats} />

        {/* Linked Real-world Trend Signals */}
        <NodeSignalsCard
          type="career"
          id={c.id}
          customSignals={customSignals}
          onOpenSignalsTab={onOpenSignalsTab}
        />

        {/* 6-Perspective Career Hub */}
        <CareerPerspectivesCard career={c} />

        {/* Career Dimension Bars */}
        <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-2.5">
          <RatingBar
            label="工作生活平衡"
            value={c.workLifeBalance}
            colorClass="bg-emerald-500"
          />
          <RatingBar
            label="职业稳定性"
            value={c.stability}
            colorClass="bg-indigo-500"
          />
          <RatingBar
            label="收入/发展上限"
            value={c.ceiling}
            colorClass="bg-amber-500"
          />
        </div>

        {/* Career Capital & Transferability */}
        <CareerCapitalCard
          capital={c.careerCapital}
          subjectLabel="职业资本（可迁移度 / 退路宽度）"
        />

        {/* Grade 10 Weekend Cheap Test (auto-collapsed in Grade 12 cram mode) */}
        {stage.collapseCheapTestByDefault && !showCheapTestInG3 ? (
          <button
            onClick={() => setShowCheapTestInG3(true)}
            className="w-full p-3 rounded-xl border border-dashed border-teal-300 bg-teal-50/40 hover:bg-teal-50 text-xs font-semibold text-teal-800 transition text-left flex items-center justify-between"
          >
            <span>高三志愿模式已默认折叠「周末低成本试错实验」</span>
            <span className="underline">点击展开</span>
          </button>
        ) : (
          <CheapTestCard
            nodeType="career"
            nodeId={c.id}
            test={c.cheapTest}
            record={getCheapTestRecord?.('career', c.id)}
            onSetOutcome={onSetCheapTestOutcome}
            onSaveReflection={onSaveCheapTestReflection}
          />
        )}

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
            日常在做什么？
          </h3>
          <ul className="space-y-1 text-xs text-slate-700 list-disc pl-4">
            {c.dailyWork.map((w, i) => (
              <li key={i}>{w}</li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
            核心竞争力与技能
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {c.coreSkills.map((s) => (
              <span
                key={s}
                className="px-2.5 py-1 text-xs rounded-lg bg-amber-50 text-amber-900 border border-amber-200/70"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-xs text-slate-700 leading-relaxed">
          <span className="font-semibold text-indigo-900">未来趋势洞察：</span>
          {c.outlook}
        </div>

        {/* Upstream Majors (Asymmetric 3-tier grouping) */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            可以学哪些专业进入该职业 ({majors.length})
          </h3>
          {(
            [
              {
                label: '主力招录专业（首选主航道）',
                items: mainstreamMajors,
                chipCls:
                  'bg-emerald-50 text-emerald-900 border-emerald-200 font-semibold hover:bg-emerald-100',
                dotCls: 'bg-emerald-500',
              },
              {
                label: '常见跨考 / 辅修来源专业',
                items: pivotMajors,
                chipCls:
                  'bg-sky-50 text-sky-900 border-sky-200 font-medium hover:bg-sky-100',
                dotCls: 'bg-sky-500',
              },
              {
                label: '极少数名校跨界转入（不建议为此目标专门报考）',
                items: nicheMajors,
                chipCls:
                  'bg-amber-50/80 text-amber-900 border-amber-200 hover:bg-amber-100',
                dotCls: 'bg-amber-500',
              },
            ] as const
          ).map(
            (group) =>
              group.items.length > 0 && (
                <div key={group.label} className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-slate-600 flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${group.dotCls}`} />
                    {group.label}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map(({ major, note }) => (
                      <button
                        key={major.id}
                        onClick={() =>
                          onSelectNode({ type: 'major', id: major.id })
                        }
                        title={note ?? `${major.name} (${major.subjectReq.code})`}
                        className={`px-2.5 py-1 text-xs rounded-lg border transition flex items-center gap-1 ${group.chipCls}`}
                      >
                        {major.name}
                        <span className="text-[10px] opacity-70">
                          ({major.subjectReq.code})
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )
          )}
        </div>

        {/* Downstream Companies */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            全球招聘该职业的代表机构 ({companies.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {companies.map(({ company, isCore }) => (
              <button
                key={company.id}
                onClick={() =>
                  onSelectNode({ type: 'company', id: company.id })
                }
                className={`px-2.5 py-1 text-xs rounded-lg border transition flex items-center gap-1 ${
                  isCore
                    ? 'bg-rose-50 text-rose-800 border-rose-200 font-medium hover:bg-rose-100'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-rose-50/40'
                }`}
              >
                {company.name}
                <span className="text-[10px] opacity-70">· {company.country}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const renderCompany = (id: string) => {
    const co = companyMap.get(id);
    if (!co) return null;

    const careers = Array.from(companyToCareers.get(id) ?? [])
      .map((cid) => ({
        career: careerMap.get(cid)!,
        isCore: careerCompanyCoreSet.has(`${cid}__${id}`),
      }))
      .filter((x) => Boolean(x.career))
      .sort((a, b) => Number(b.isCore) - Number(a.isCore));

    // Also compute top upstream majors feeding into this company (weighted by mainstreamness)
    const majorCount = new Map<string, number>();
    careers.forEach(({ career, isCore }) => {
      const base = isCore ? 2 : 1;
      (careerToMajors.get(career.id) ?? new Set()).forEach((mid) => {
        const strength = getMajorCareerStrength(mid, career.id);
        const weight =
          strength === '主流直通' ? 3 : strength === '常见转行' ? 1.5 : 0.3;
        majorCount.set(mid, (majorCount.get(mid) ?? 0) + base * weight);
      });
    });
    const topMajors = Array.from(majorCount.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 10)
      .map(([mid]) => majorMap.get(mid)!)
      .filter(Boolean);

    const hasLocalHub = companyHasLocalHub(co, provinceCode);

    return (
      <div className="space-y-5">
        <div>
          <h2 className="text-xl font-bold text-slate-900">{co.name}</h2>
          <p className="text-xs text-slate-500 mt-0.5">{co.englishName}</p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            <span className="px-2.5 py-0.5 text-xs font-semibold rounded-md bg-rose-50 text-rose-800 border border-rose-200 flex items-center gap-1">
              <Globe2 className="w-3 h-3" /> {co.hq}
            </span>
            {hasLocalHub && (
              <span className="px-2 py-0.5 text-xs font-semibold rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {prov.localHubLabel}有基地
              </span>
            )}
            <span className="px-2 py-0.5 text-xs rounded-md bg-slate-100 text-slate-700">
              {co.sector}
            </span>
            <span className="px-2 py-0.5 text-xs rounded-md bg-amber-50 text-amber-800 border border-amber-200/70">
              {co.cultureTag}
            </span>
          </div>
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">{co.summary}</p>

        <div>
          <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
            代表产品 / 核心业务
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {co.products.map((p) => (
              <span
                key={p}
                className="px-2.5 py-1 text-xs rounded-lg bg-slate-100 text-slate-800"
              >
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* Rich Company Reality Profile */}
        {co.profile ? (
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800">
                <Building2 className="w-3.5 h-3.5 text-rose-600" />
                企业实况档案 · 去滤镜速览
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 font-medium">
                {co.companyType}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[11px] font-semibold text-slate-500 mb-0.5 flex items-center gap-1">
                  <Building2 className="w-3 h-3 text-slate-400" /> 成立年份与体量
                </div>
                <div className="text-slate-800 leading-relaxed">
                  {co.profile.foundedAndScale}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[11px] font-semibold text-slate-500 mb-0.5 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-indigo-500" /> 中国及北京研发 / 岗位分布
                </div>
                <div className="text-slate-800 leading-relaxed">
                  {co.profile.chinaHubs}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
                <div className="text-[11px] font-semibold text-slate-500 mb-0.5 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-500" /> 真实工作节奏与 WLB
                </div>
                <div className="text-slate-800 leading-relaxed">
                  {co.profile.workRhythm}
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-rose-50/70 border border-rose-200/70">
                <div className="text-[11px] font-semibold text-rose-900 mb-0.5 flex items-center gap-1">
                  <Award className="w-3 h-3 text-rose-600" /> 校招硬门槛与偏好
                </div>
                <div className="text-slate-800 leading-relaxed">
                  {co.profile.campusBar}
                </div>
                <div className="text-[11px] text-rose-800/90 mt-1 pt-1 border-t border-rose-200/50">
                  专业画像：{co.hiringPreference}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
                <div className="text-xs font-semibold text-emerald-800 mb-1.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  真实亮点
                </div>
                <ul className="space-y-1 text-[11px] text-slate-700 leading-relaxed list-disc pl-3.5">
                  {co.profile.realPros.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70">
                <div className="text-xs font-semibold text-rose-800 mb-1.5 flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  真实槽点 / 避坑
                </div>
                <ul className="space-y-1 text-[11px] text-slate-700 leading-relaxed list-disc pl-3.5">
                  {co.profile.realCons.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-100 text-xs text-slate-800 leading-relaxed">
            <div className="font-semibold text-rose-900 mb-0.5">
              人才偏好与校招画像
            </div>
            {co.hiringPreference}
          </div>
        )}

        {/* Linked Real-world Trend Signals */}
        <NodeSignalsCard
          type="company"
          id={co.id}
          customSignals={customSignals}
          onOpenSignalsTab={onOpenSignalsTab}
        />

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            核心招聘职业 ({careers.length})
          </h3>
          <div className="space-y-1.5">
            {careers.map(({ career, isCore }) => (
              <button
                key={career.id}
                onClick={() => onSelectNode({ type: 'career', id: career.id })}
                className="w-full flex items-center justify-between p-2.5 rounded-xl border border-slate-200 hover:border-amber-300 hover:bg-amber-50/50 transition text-left group"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-800 group-hover:text-amber-900 flex items-center gap-1.5">
                    {career.name}
                    {isCore && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-100 text-rose-700">
                        核心岗位
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    参考年薪：{career.salaryRangeSummary}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-amber-600 shrink-0" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
            想进这家公司，最推荐关注的专业
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {topMajors.map((m) => (
              <button
                key={m.id}
                onClick={() => onSelectNode({ type: 'major', id: m.id })}
                className="px-2.5 py-1 text-xs rounded-lg bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 transition"
              >
                {m.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  };

  const cfg = headerConfig[selected.type];

  return (
    <aside className="fixed inset-0 md:absolute md:inset-y-0 md:left-auto md:right-0 z-40 w-full sm:w-[430px] lg:w-[450px] bg-white border-l border-slate-200 shadow-2xl flex flex-col">
      {/* Drawer Header */}
      <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50/80 shrink-0">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${cfg.badgeBg}`}
          >
            {cfg.icon}
            {cfg.label}
          </span>
        </div>
        <div className="flex items-center gap-1.5 relative">
          {onToggleNodeInAbzSlot && isNodeInAbzSlot && (() => {
            const inA = isNodeInAbzSlot('planA', selected.type, selected.id);
            const inB = isNodeInAbzSlot('planB', selected.type, selected.id);
            const inZ = isNodeInAbzSlot('planZ', selected.type, selected.id);
            const activeSlots = [inA && 'A', inB && 'B', inZ && 'Z'].filter(
              Boolean
            );
            return (
              <div className="relative">
                <button
                  onClick={() => setAbzMenuOpen((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                    activeSlots.length > 0
                      ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                  title="放入我的 A/B/Z 弹性规划画布"
                >
                  <Layers className="w-3.5 h-3.5" />
                  {activeSlots.length > 0
                    ? `已在 ${activeSlots.join('/')}`
                    : '加入A/B/Z'}
                </button>
                {abzMenuOpen && (
                  <div className="absolute right-0 mt-1.5 w-44 rounded-xl bg-white border border-slate-200 shadow-xl p-1.5 z-50 space-y-1">
                    {(
                      [
                        ['planA', 'Plan A · 冲刺理想线', inA],
                        ['planB', 'Plan B · 高迁移备选', inB],
                        ['planZ', 'Plan Z · 稳妥兜底网', inZ],
                      ] as const
                    ).map(([slotKey, label, active]) => (
                      <button
                        key={slotKey}
                        onClick={() =>
                          onToggleNodeInAbzSlot(
                            slotKey,
                            selected.type,
                            selected.id
                          )
                        }
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-[11px] font-semibold flex items-center justify-between transition ${
                          active
                            ? 'bg-indigo-50 text-indigo-800'
                            : 'text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span>{label}</span>
                        {active && <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" />}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
          <button
            onClick={() => onToggleFavorite(selected.type, selected.id)}
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
              fav
                ? 'bg-amber-50 text-amber-700 border-amber-300'
                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
            title={fav ? '取消收藏' : '加入我的收藏'}
          >
            <Star className={`w-3.5 h-3.5 ${fav ? 'fill-amber-400 text-amber-500' : ''}`} />
            {fav ? '已收藏' : '收藏'}
          </button>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
            aria-label="关闭详情"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto custom-scrollbar p-5 space-y-6"
      >
        {selected.type === 'university' && renderUniversity(selected.id)}
        {selected.type === 'major' && renderMajor(selected.id)}
        {selected.type === 'career' && renderCareer(selected.id)}
        {selected.type === 'company' && renderCompany(selected.id)}

        {/* Personal Note Box */}
        <div className="pt-4 border-t border-slate-200">
          <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-2">
            <StickyNote className="w-3.5 h-3.5 text-indigo-500" />
            我的{stage.shortLabel}探索笔记（自动保存在本地浏览器）
          </label>
          <textarea
            value={draftNote}
            onChange={(e) => {
              setDraftNote(e.target.value);
              onSaveNote(selected.type, selected.id, e.target.value);
            }}
            rows={3}
            placeholder="写下你的想法、疑问或感兴趣的原因，比如：这个专业需要物理+化学，我要重点巩固物理..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none p-3 text-xs text-slate-700 leading-relaxed resize-none transition"
          />
        </div>
      </div>
    </aside>
  );
};
