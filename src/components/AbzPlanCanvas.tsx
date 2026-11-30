import React, { useState } from 'react';
import {
  Rocket,
  GitBranch,
  ShieldCheck,
  GraduationCap,
  BookOpen,
  Briefcase,
  Building2,
  Plus,
  X,
  Sparkles,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import {
  ABZPlan,
  ABZSlot,
  ABZSlotKey,
  NodeType,
  SelectedNode,
} from '../types/graph';
import { ABZ_PRESETS, ABZPreset } from '../hooks/useStudyNotebook';
import { UNIVERSITIES } from '../data/universities';
import { MAJORS } from '../data/majors';
import { CAREERS } from '../data/careers';
import { COMPANIES } from '../data/companies';
import { getNodeTitle } from '../data/graphEngine';

interface AbzPlanCanvasProps {
  plan: ABZPlan;
  favorites: string[];
  onUpdateSlot: (slotKey: ABZSlotKey, patch: Partial<ABZSlot>) => void;
  onToggleNode: (slotKey: ABZSlotKey, type: NodeType, id: string) => void;
  onApplyPreset: (preset: ABZPreset) => void;
  onResetPlan: () => void;
  onInspectNode: (node: SelectedNode) => void;
}

const SLOT_META: {
  key: ABZSlotKey;
  badge: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  headerBg: string;
  borderCls: string;
  badgeCls: string;
  placeholderHeadline: string;
  placeholderTrigger: string;
}[] = [
  {
    key: 'planA',
    badge: 'Plan A',
    title: '冲刺理想线',
    subtitle: '当前最想搏一搏的上限目标',
    icon: <Rocket className="w-4 h-4 text-indigo-600" />,
    headerBg: 'bg-indigo-50/80 border-b border-indigo-100',
    borderCls: 'border-indigo-200',
    badgeCls: 'bg-indigo-600 text-white',
    placeholderHeadline: '如：冲刺清北/华五 + 计算机 / AI 算法',
    placeholderTrigger:
      '写下核心假设：需要达成什么成绩/试错结果才继续押注 Plan A？',
  },
  {
    key: 'planB',
    badge: 'Plan B',
    title: '高迁移备选线',
    subtitle: '相邻赛道、可顺滑切换的务实方案',
    icon: <GitBranch className="w-4 h-4 text-teal-600" />,
    headerBg: 'bg-teal-50/80 border-b border-teal-100',
    borderCls: 'border-teal-200',
    badgeCls: 'bg-teal-600 text-white',
    placeholderHeadline: '如：北航/北理/北邮 + 电子信息 / 芯片 / 自动化',
    placeholderTrigger:
      '写下切换条件：若 Plan A 分数波动或行业风向变化，何时无缝转 Plan B？',
  },
  {
    key: 'planZ',
    badge: 'Plan Z',
    title: '稳妥兜底安全网',
    subtitle: '最坏情况下也能安稳体面托底的底牌',
    icon: <ShieldCheck className="w-4 h-4 text-slate-700" />,
    headerBg: 'bg-slate-100/90 border-b border-slate-200',
    borderCls: 'border-slate-300',
    badgeCls: 'bg-slate-700 text-white',
    placeholderHeadline: '如：北京本地 211 / 电气能源央企 / 财税法务体制',
    placeholderTrigger:
      '写下兜底底线：哪怕考试失常或大厂周期下行，靠什么稳住体面生活？',
  },
];

const NODE_GROUP_META: {
  type: NodeType;
  field: keyof Pick<
    ABZSlot,
    'universityIds' | 'majorIds' | 'careerIds' | 'companyIds'
  >;
  label: string;
  icon: React.ReactNode;
  chipCls: string;
}[] = [
  {
    type: 'university',
    field: 'universityIds',
    label: '目标高校',
    icon: <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />,
    chipCls: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  },
  {
    type: 'major',
    field: 'majorIds',
    label: '目标专业',
    icon: <BookOpen className="w-3.5 h-3.5 text-teal-600" />,
    chipCls: 'bg-teal-50 text-teal-800 border-teal-200',
  },
  {
    type: 'career',
    field: 'careerIds',
    label: '目标职业',
    icon: <Briefcase className="w-3.5 h-3.5 text-amber-600" />,
    chipCls: 'bg-amber-50 text-amber-900 border-amber-200',
  },
  {
    type: 'company',
    field: 'companyIds',
    label: '代表机构',
    icon: <Building2 className="w-3.5 h-3.5 text-rose-600" />,
    chipCls: 'bg-rose-50 text-rose-800 border-rose-200',
  },
];

function getAllOptionsByType(type: NodeType): { id: string; name: string }[] {
  if (type === 'university')
    return UNIVERSITIES.map((u) => ({ id: u.id, name: `${u.name} (${u.city})` }));
  if (type === 'major')
    return MAJORS.map((m) => ({ id: m.id, name: `${m.name} [${m.subjectReq.code}]` }));
  if (type === 'career')
    return CAREERS.map((c) => ({ id: c.id, name: c.name }));
  return COMPANIES.map((co) => ({ id: co.id, name: co.name }));
}

export const AbzPlanCanvas: React.FC<AbzPlanCanvasProps> = ({
  plan,
  favorites,
  onUpdateSlot,
  onToggleNode,
  onApplyPreset,
  onResetPlan,
  onInspectNode,
}) => {
  const [addingTarget, setAddingTarget] = useState<{
    slotKey: ABZSlotKey;
    type: NodeType;
  } | null>(null);

  const isEmpty =
    !plan.planA.headline &&
    !plan.planB.headline &&
    !plan.planZ.headline &&
    plan.planA.universityIds.length +
      plan.planA.majorIds.length +
      plan.planB.universityIds.length +
      plan.planB.majorIds.length +
      plan.planZ.universityIds.length +
      plan.planZ.majorIds.length ===
      0;

  const isPlanZEmpty =
    !plan.planZ.headline &&
    plan.planZ.universityIds.length +
      plan.planZ.majorIds.length +
      plan.planZ.careerIds.length +
      plan.planZ.companyIds.length ===
      0;

  return (
    <div className="space-y-5">
      {/* Intro & Presets */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 text-[11px] font-bold mb-1.5">
              <Sparkles className="w-3 h-3" />
              借鉴 80,000 Hours · 抗不确定性弹性升学画布
            </div>
            <h3 className="text-base font-extrabold text-slate-900">
              别用一条“死规划”赌未来：同时备好 A / B / Z 三条线
            </h3>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed max-w-3xl">
              从中学升学到步入职场跨度多年，成绩会波动、行业会冷暖交替。同时写清{' '}
              <strong className="text-indigo-700">Plan A（冲刺上限）</strong>、
              <strong className="text-teal-700">Plan B（顺滑备选）</strong> 和{' '}
              <strong className="text-slate-800">Plan Z（安全兜底）</strong>
              ，浏览图谱时在任意详情页右上角点「加入 A/B/Z」即可随时往里放，也能随 JSON 一键备份。
            </p>
          </div>
          {!isEmpty && (
            <button
              onClick={onResetPlan}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-500 hover:text-rose-600 hover:bg-rose-50 border border-slate-200 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              清空重写
            </button>
          )}
        </div>

        {/* One-click templates */}
        <div className="pt-3 border-t border-slate-100">
          <div className="text-[11px] font-semibold text-slate-500 mb-2">
            不知道怎么下手？一键套用参考范例（套用后可自由修改每一项）：
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {ABZ_PRESETS.map((preset) => (
              <button
                key={preset.id}
                onClick={() => onApplyPreset(preset)}
                className="text-left p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition group"
              >
                <div className="text-xs font-bold text-slate-900 group-hover:text-indigo-700">
                  {preset.name}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                  {preset.desc}
                </div>
              </button>
            ))}
          </div>
        </div>

        {!isEmpty && isPlanZEmpty && (
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>
              提示：你的 <strong>Plan Z（安全兜底网）</strong> 还是空的！把兜底底牌先想清楚，冲刺 Plan A 时反而最不焦虑。
            </span>
          </div>
        )}
      </div>

      {/* 3-Column A / B / Z Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {SLOT_META.map((meta) => {
          const slot = plan[meta.key];
          return (
            <div
              key={meta.key}
              className={`bg-white rounded-2xl border ${meta.borderCls} shadow-soft flex flex-col overflow-hidden`}
            >
              {/* Header */}
              <div className={`px-4 py-3.5 ${meta.headerBg}`}>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-extrabold ${meta.badgeCls}`}
                    >
                      {meta.badge}
                    </span>
                    <span className="text-sm font-bold text-slate-900">
                      {meta.title}
                    </span>
                  </div>
                  {meta.icon}
                </div>
                <p className="text-[11px] text-slate-600 mt-1">
                  {meta.subtitle}
                </p>
              </div>

              {/* Body */}
              <div className="p-4 space-y-4 flex-1 flex flex-col">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    一句话方向定位
                  </label>
                  <input
                    type="text"
                    value={slot.headline}
                    onChange={(e) =>
                      onUpdateSlot(meta.key, { headline: e.target.value })
                    }
                    placeholder={meta.placeholderHeadline}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none text-xs font-semibold text-slate-800 transition"
                  />
                </div>

                {/* 4 Entity Buckets */}
                <div className="space-y-3 flex-1">
                  {NODE_GROUP_META.map((grp) => {
                    const ids = slot[grp.field];
                    const isPickerOpen =
                      addingTarget?.slotKey === meta.key &&
                      addingTarget?.type === grp.type;
                    const allOptions = isPickerOpen
                      ? getAllOptionsByType(grp.type).filter(
                          (o) => !ids.includes(o.id)
                        )
                      : [];
                    const favIds = new Set(
                      favorites
                        .filter((f) => f.startsWith(`${grp.type}:`))
                        .map((f) => f.slice(grp.type.length + 1))
                    );
                    const favOpts = allOptions.filter((o) => favIds.has(o.id));
                    const otherOpts = allOptions.filter((o) => !favIds.has(o.id));

                    return (
                      <div key={grp.type} className="space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold text-slate-600 flex items-center gap-1">
                            {grp.icon}
                            {grp.label}
                          </span>
                          <button
                            onClick={() =>
                              setAddingTarget(
                                isPickerOpen
                                  ? null
                                  : { slotKey: meta.key, type: grp.type }
                              )
                            }
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
                          >
                            <Plus className="w-3 h-3" />
                            添加
                          </button>
                        </div>

                        {isPickerOpen && (
                          <select
                            autoFocus
                            defaultValue=""
                            onChange={(e) => {
                              if (e.target.value) {
                                onToggleNode(meta.key, grp.type, e.target.value);
                                setAddingTarget(null);
                              }
                            }}
                            onBlur={() => setAddingTarget(null)}
                            className="w-full px-2.5 py-1.5 rounded-lg border border-indigo-300 bg-white text-xs text-slate-700 outline-none"
                          >
                            <option value="">
                              选择要加入 {meta.badge} 的{grp.label}...
                            </option>
                            {favOpts.length > 0 && (
                              <optgroup label="★ 我收藏的">
                                {favOpts.map((o) => (
                                  <option key={o.id} value={o.id}>
                                    ★ {o.name}
                                  </option>
                                ))}
                              </optgroup>
                            )}
                            <optgroup label={`全部${grp.label}`}>
                              {otherOpts.map((o) => (
                                <option key={o.id} value={o.id}>
                                  {o.name}
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        )}

                        {ids.length === 0 ? (
                          <div className="text-[11px] text-slate-400 italic px-2 py-1 rounded-lg bg-slate-50/70 border border-dashed border-slate-200">
                            暂未添加{grp.label}
                          </div>
                        ) : (
                          <div className="flex flex-wrap gap-1.5">
                            {ids.map((id) => (
                              <span
                                key={id}
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-medium border ${grp.chipCls}`}
                              >
                                <button
                                  onClick={() =>
                                    onInspectNode({ type: grp.type, id })
                                  }
                                  className="hover:underline text-left"
                                >
                                  {getNodeTitle(grp.type, id)}
                                </button>
                                <button
                                  onClick={() =>
                                    onToggleNode(meta.key, grp.type, id)
                                  }
                                  className="opacity-60 hover:opacity-100"
                                  title="移出该方案"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Trigger / Validation Note */}
                <div className="pt-2 border-t border-slate-100">
                  <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                    关键假设 / 触发切换条件
                  </label>
                  <textarea
                    rows={3}
                    value={slot.triggerNote}
                    onChange={(e) =>
                      onUpdateSlot(meta.key, { triggerNote: e.target.value })
                    }
                    placeholder={meta.placeholderTrigger}
                    className="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none text-[11px] text-slate-700 leading-relaxed resize-none transition"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
