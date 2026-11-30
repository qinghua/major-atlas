import React from 'react';
import { Filter, SlidersHorizontal, Check, Target } from 'lucide-react';
import { PathTag, SubjectChoice } from '../types/graph';
import { MAJORS } from '../data/majors';
import { isMajorEligibleForSubjects } from '../data/graphEngine';
import {
  BEIJING_SCORE_PRESETS,
  estimateBeijingRankFromScore,
} from '../data/beijingGaokaoData';

interface FilterToolbarProps {
  chosenSubjects: SubjectChoice[];
  onChangeSubjects: (subjects: SubjectChoice[]) => void;
  selectedPathTag: PathTag | 'ALL';
  onChangePathTag: (tag: PathTag | 'ALL') => void;
  beijingTargetScore: number | null;
  onChangeBeijingTargetScore: (score: number | null) => void;
  onOpenBeijingGuide: () => void;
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
  chosenSubjects,
  onChangeSubjects,
  selectedPathTag,
  onChangePathTag,
  beijingTargetScore,
  onChangeBeijingTargetScore,
  onOpenBeijingGuide,
}) => {
  const unlockedCount = MAJORS.filter((m) =>
    isMajorEligibleForSubjects(m, chosenSubjects)
  ).length;
  const unlockedPct = Math.round((unlockedCount / MAJORS.length) * 100);

  const toggleSingleSubject = (sub: SubjectChoice) => {
    if (chosenSubjects.includes(sub)) {
      onChangeSubjects(chosenSubjects.filter((s) => s !== sub));
    } else if (chosenSubjects.length < 3) {
      onChangeSubjects([...chosenSubjects, sub]);
    } else {
      // Replace the oldest selection if already 3
      onChangeSubjects([...chosenSubjects.slice(1), sub]);
    }
  };

  const isSamePreset = (preset: SubjectChoice[]) => {
    if (preset.length !== chosenSubjects.length) return false;
    return preset.every((s) => chosenSubjects.includes(s));
  };

  return (
    <div className="bg-slate-50/90 border-b border-slate-200 px-4 lg:px-6 py-2 flex flex-col gap-2 shrink-0">
      {/* Row 1: Grade 10 Subject Simulator */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5 text-teal-600" />
            高一选科模拟：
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
            <span className="text-[11px] text-slate-500">自选(最多3科)：</span>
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

      {/* Row 2: Development Path Tags + Beijing Target Score Simulator */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-0.5">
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

        {/* Beijing Score -> 冲/稳/保 Quick Selector */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-800">
            <Target className="w-3.5 h-3.5 text-indigo-600" />
            北京冲稳保：
          </span>
          <select
            value={beijingTargetScore ?? ''}
            onChange={(e) =>
              onChangeBeijingTargetScore(
                e.target.value ? Number(e.target.value) : null
              )
            }
            className={`text-[11px] rounded-lg px-2 py-1 font-semibold border outline-none transition ${
              beijingTargetScore
                ? 'bg-indigo-50 text-indigo-900 border-indigo-300'
                : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
            }`}
          >
            <option value="">不限分数 (查看全部110校)</option>
            {BEIJING_SCORE_PRESETS.map((p) => (
              <option key={p.score} value={p.score}>
                {p.label}
              </option>
            ))}
          </select>
          {beijingTargetScore && (
            <span className="hidden lg:inline-block text-[10px] font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
              约全市第{estimateBeijingRankFromScore(beijingTargetScore).toLocaleString()}名
            </span>
          )}
          <button
            onClick={onOpenBeijingGuide}
            className="text-[11px] font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2 ml-0.5"
          >
            北京攻略
          </button>
        </div>
      </div>
    </div>
  );
};
