import React, { useMemo } from 'react';
import {
  Filter,
  SlidersHorizontal,
  Check,
  Target,
  Sparkles,
} from 'lucide-react';
import {
  GradeStage,
  PathTag,
  ProvinceCode,
  SubjectChoice,
} from '../types/graph';
import { MAJORS } from '../data/majors';
import { isMajorEligibleForSubjects } from '../data/graphEngine';
import {
  estimateProvinceRankFromScore,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import { GRADE_STAGE_MAP } from '../data/gradeStages';

interface FilterToolbarProps {
  provinceCode: ProvinceCode;
  gradeStage: GradeStage;
  chosenSubjects: SubjectChoice[];
  onChangeSubjects: (subjects: SubjectChoice[]) => void;
  selectedPathTag: PathTag | 'ALL';
  onChangePathTag: (tag: PathTag | 'ALL') => void;
  targetScore: number | null;
  onChangeTargetScore: (score: number | null) => void;
  onOpenProvinceGuide: () => void;
}

const ALL_SUBJECTS: SubjectChoice[] = [
  '物理',
  '化学',
  '生物',
  '历史',
  '政治',
  '地理',
];

const SUBJECT_PRESETS: { label: string; subjects: SubjectChoice[] }[] = [
  { label: '不限选科', subjects: [] },
  { label: '物+化+生 (全能理)', subjects: ['物理', '化学', '生物'] },
  { label: '物+化+政 (理+体制)', subjects: ['物理', '化学', '政治'] },
  { label: '物+化+地', subjects: ['物理', '化学', '地理'] },
  { label: '历+政+地 (传统文)', subjects: ['历史', '政治', '地理'] },
];

const PATH_TAGS: (PathTag | 'ALL')[] = [
  'ALL',
  '科技大厂',
  '硬核制造/芯片',
  '体制内/央国企',
  '金融/商业',
  '医疗/健康',
  '科研/学术',
  '专业执业',
  '文创/出海',
];

export const FilterToolbar: React.FC<FilterToolbarProps> = ({
  provinceCode,
  gradeStage,
  chosenSubjects,
  onChangeSubjects,
  selectedPathTag,
  onChangePathTag,
  targetScore,
  onChangeTargetScore,
  onOpenProvinceGuide,
}) => {
  const prov = PROVINCE_MAP[provinceCode];
  const stage = GRADE_STAGE_MAP[gradeStage];
  const is312 = prov.gaokaoMode === '3+1+2';

  const unlockedCount = MAJORS.filter((m) =>
    isMajorEligibleForSubjects(m, chosenSubjects)
  ).length;
  const unlockedPct = Math.round((unlockedCount / MAJORS.length) * 100);

  // Build crisp 6–8 score presets from current province's real anchors
  const scorePresets = useMemo(() => {
    const anchors = prov.scoreAnchors;
    const picks =
      anchors.length <= 8
        ? anchors
        : anchors.filter(
            (_, idx) =>
              idx === 0 ||
              idx === anchors.length - 1 ||
              idx % Math.max(1, Math.floor(anchors.length / 7)) === 0
          );
    return picks.map((a) => ({
      score: a.score,
      label: `${a.score}分（约前${a.rank.toLocaleString()}名）`,
    }));
  }, [prov]);

  const toggleSingleSubject = (sub: SubjectChoice) => {
    if (chosenSubjects.includes(sub)) {
      onChangeSubjects(chosenSubjects.filter((s) => s !== sub));
      return;
    }
    let next = [...chosenSubjects];
    // In 3+1+2 provinces, 物理 and 历史 are mutually exclusive
    if (is312 && sub === '物理') {
      next = next.filter((s) => s !== '历史');
    } else if (is312 && sub === '历史') {
      next = next.filter((s) => s !== '物理');
    }
    if (next.length < 3) {
      onChangeSubjects([...next, sub]);
    } else {
      onChangeSubjects([...next.slice(1), sub]);
    }
  };

  const isSamePreset = (preset: SubjectChoice[]) => {
    if (preset.length !== chosenSubjects.length) return false;
    return preset.every((s) => chosenSubjects.includes(s));
  };

  return (
    <div className="bg-slate-50/90 border-b border-slate-200 px-4 lg:px-6 py-2 flex flex-col gap-2 shrink-0">
      {/* Row 1: Subject Simulator (Hidden in College / Career stage) */}
      {!stage.hideGaokaoInputs ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
              {prov.gaokaoMode} 选科模拟：
            </span>
            {SUBJECT_PRESETS.map((p) => {
              const active = isSamePreset(p.subjects);
              return (
                <button
                  key={p.label}
                  onClick={() => onChangeSubjects(p.subjects)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                    active
                      ? 'bg-teal-600 text-white border-teal-600 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300 hover:text-teal-700'
                  }`}
                >
                  {p.label}
                </button>
              );
            })}

            <span className="text-slate-300 mx-1 hidden md:inline">|</span>

            <div className="hidden md:flex items-center gap-1">
              <span className="text-[11px] text-slate-500">
                {is312 ? '物/历二选一+再选2科：' : '自选(最多3科)：'}
              </span>
              {ALL_SUBJECTS.map((s) => {
                const checked = chosenSubjects.includes(s);
                return (
                  <button
                    key={s}
                    onClick={() => toggleSingleSubject(s)}
                    className={`inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[11px] font-medium border transition ${
                      checked
                        ? 'bg-teal-50 text-teal-800 border-teal-400'
                        : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {checked && <Check className="w-3 h-3 text-teal-600" />}
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Live Unlocked Percentage Indicator */}
          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-500">可报核心专业覆盖率：</span>
            <div className="w-20 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  unlockedPct >= 80
                    ? 'bg-emerald-500'
                    : unlockedPct >= 50
                    ? 'bg-amber-500'
                    : 'bg-rose-500'
                }`}
                style={{ width: `${unlockedPct}%` }}
              />
            </div>
            <span className="font-bold text-slate-800">
              {unlockedCount}/{MAJORS.length} ({unlockedPct}%)
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-2 text-xs bg-teal-50/80 border border-teal-200/80 rounded-xl px-3 py-1.5 text-teal-900">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-teal-600 shrink-0" />
            <span>
              <strong>大学 / 求职模式</strong>：已自动隐藏高考选科与分数压线条，聚焦专业转行路径、职业资本退路与 102 家企业实况（{prov.localHubLabel}基地优先标出）。
            </span>
          </div>
        </div>
      )}

      {/* Row 2: Development Path Tags + Dynamic Province Target Score Simulator */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 min-w-0 max-w-full overflow-x-auto custom-scrollbar pb-0.5">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5 text-indigo-500" />
            发展方向：
          </span>
          {PATH_TAGS.map((tag) => {
            const active = selectedPathTag === tag;
            return (
              <button
                key={tag}
                onClick={() => onChangePathTag(tag)}
                className={`shrink-0 px-2.5 py-0.5 rounded-full text-[11px] font-medium border transition ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:text-indigo-700'
                }`}
              >
                {tag === 'ALL' ? '全部方向' : tag}
              </button>
            );
          })}
        </div>

        {/* Province Score -> 冲/稳/保 Quick Selector */}
        {!stage.hideGaokaoInputs && (
          <div className="flex items-center gap-1.5 shrink-0">
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-800">
              <Target className="w-3.5 h-3.5 text-indigo-600" />
              {prov.name}冲稳保：
            </span>
            <select
              value={targetScore ?? ''}
              onChange={(e) =>
                onChangeTargetScore(
                  e.target.value ? Number(e.target.value) : null
                )
              }
              className={`text-[11px] rounded-lg px-2 py-1 font-semibold border outline-none transition ${
                targetScore
                  ? 'bg-indigo-50 text-indigo-900 border-indigo-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              <option value="">不限分数 (查看全部110校)</option>
              {scorePresets.map((p) => (
                <option key={p.score} value={p.score}>
                  {p.label}
                </option>
              ))}
            </select>
            {targetScore && (
              <span className="hidden lg:inline-block text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                约{prov.name}第
                {estimateProvinceRankFromScore(
                  provinceCode,
                  targetScore
                ).toLocaleString()}
                名
              </span>
            )}
            <button
              onClick={onOpenProvinceGuide}
              className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 ml-0.5"
            >
              {prov.name}攻略
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
