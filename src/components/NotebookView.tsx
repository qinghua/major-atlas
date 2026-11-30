import React, { useRef, useState } from 'react';
import {
  Star,
  StickyNote,
  Download,
  Upload,
  GraduationCap,
  BookOpen,
  Briefcase,
  Building2,
  Trash2,
  ArrowUpRight,
  Layers,
  FlaskConical,
  CheckCircle2,
  Clock,
  Sparkles,
} from 'lucide-react';
import {
  ABZPlan,
  ABZSlot,
  ABZSlotKey,
  CheapTestOutcome,
  CheapTestRecord,
  GradeStage,
  NodeType,
  SelectedNode,
  UserNote,
} from '../types/graph';
import { ABZPreset, parseNodeKey } from '../hooks/useStudyNotebook';
import { careerMap, getNodeTitle, majorMap } from '../data/graphEngine';
import { GRADE_STAGE_MAP } from '../data/gradeStages';
import { AbzPlanCanvas } from './AbzPlanCanvas';

interface NotebookViewProps {
  gradeStage?: GradeStage;
  favorites: string[];
  notes: Record<string, UserNote>;
  cheapTests: Record<string, CheapTestRecord>;
  abzPlan: ABZPlan;
  onToggleFavorite: (type: NodeType, id: string) => void;
  onSetCheapTestOutcome: (
    type: 'major' | 'career',
    id: string,
    outcome: CheapTestOutcome | null
  ) => void;
  onUpdateAbzSlot: (slotKey: ABZSlotKey, patch: Partial<ABZSlot>) => void;
  onToggleNodeInAbzSlot: (slotKey: ABZSlotKey, type: NodeType, id: string) => void;
  onApplyAbzPreset: (preset: ABZPreset) => void;
  onResetAbzPlan: () => void;
  onInspectNode: (node: SelectedNode) => void;
  onExportBackup: () => void;
  onImportBackup: (json: string) => boolean;
}

const TYPE_META: Record<
  NodeType,
  { label: string; bg: string; icon: React.ReactNode }
> = {
  university: {
    label: '大学',
    bg: 'bg-indigo-100 text-indigo-700',
    icon: <GraduationCap className="w-3.5 h-3.5" />,
  },
  major: {
    label: '专业',
    bg: 'bg-teal-100 text-teal-700',
    icon: <BookOpen className="w-3.5 h-3.5" />,
  },
  career: {
    label: '职业',
    bg: 'bg-amber-100 text-amber-700',
    icon: <Briefcase className="w-3.5 h-3.5" />,
  },
  company: {
    label: '公司',
    bg: 'bg-rose-100 text-rose-700',
    icon: <Building2 className="w-3.5 h-3.5" />,
  },
};

const OUTCOME_BADGE: Record<
  CheapTestOutcome,
  { label: string; cls: string }
> = {
  todo: { label: '待周末试水', cls: 'bg-indigo-100 text-indigo-800' },
  fit: { label: '试过·很有感觉', cls: 'bg-emerald-100 text-emerald-800' },
  meh: { label: '试过·感觉一般', cls: 'bg-amber-100 text-amber-800' },
  avoid: { label: '试过·果断劝退', cls: 'bg-rose-100 text-rose-800' },
};

const STARTER_CHEAP_TESTS: { type: 'major' | 'career'; id: string }[] = [
  { type: 'major', id: 'cs' },
  { type: 'major', id: 'ee-info' },
  { type: 'major', id: 'math' },
  { type: 'major', id: 'clinical-med' },
  { type: 'major', id: 'fin-eng' },
  { type: 'major', id: 'law' },
  { type: 'career', id: 'ai-algo' },
  { type: 'career', id: 'ic-design' },
  { type: 'career', id: 'mgmt-consulting' },
];

export const NotebookView: React.FC<NotebookViewProps> = ({
  gradeStage = 'g1',
  favorites,
  notes,
  cheapTests,
  abzPlan,
  onToggleFavorite,
  onSetCheapTestOutcome,
  onUpdateAbzSlot,
  onToggleNodeInAbzSlot,
  onApplyAbzPreset,
  onResetAbzPlan,
  onInspectNode,
  onExportBackup,
  onImportBackup,
}) => {
  const stage = GRADE_STAGE_MAP[gradeStage];
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [activeSubTab, setActiveSubTab] = useState<'abz' | 'tests' | 'favs'>(
    'abz'
  );

  const parsedFavs = favorites
    .map((k) => ({ key: k, parsed: parseNodeKey(k) }))
    .filter(
      (x): x is { key: string; parsed: { type: NodeType; id: string } } =>
        Boolean(x.parsed)
    );

  const noteEntries = Object.values(notes)
    .map((n) => ({ ...n, parsed: parseNodeKey(n.nodeKey) }))
    .filter(
      (x): x is UserNote & { parsed: { type: NodeType; id: string } } =>
        Boolean(x.parsed)
    )
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const testEntries = Object.values(cheapTests)
    .map((rec) => {
      const parsed = parseNodeKey(rec.nodeKey);
      if (!parsed || (parsed.type !== 'major' && parsed.type !== 'career')) {
        return null;
      }
      const test =
        parsed.type === 'major'
          ? majorMap.get(parsed.id)?.cheapTest
          : careerMap.get(parsed.id)?.cheapTest;
      if (!test) return null;
      return {
        ...rec,
        type: parsed.type as 'major' | 'career',
        id: parsed.id,
        test,
      };
    })
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportBackup(String(reader.result ?? ''));
      setImportMsg(
        ok
          ? '导入成功！A/B/Z 规划、试错记录、收藏与笔记已全部同步恢复。'
          : '导入失败，请确认是有效的 JSON 备份文件。'
      );
      setTimeout(() => setImportMsg(null), 4000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-6xl mx-auto space-y-5">
        {/* Top Action Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">
              {stage.shortLabel}规划工作台 · A/B/Z 画布 · 低成本试错 · 收藏笔记
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              所有规划与试错记录均自动保存在本地浏览器，支持一键导出 JSON 文件在电脑/平板间同步备份。
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onExportBackup}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
            >
              <Download className="w-3.5 h-3.5" />
              导出全部备份 (JSON)
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
            >
              <Upload className="w-3.5 h-3.5" />
              导入备份
            </button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>
        </div>

        {/* Sub-tab Switcher */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              {
                id: 'abz' as const,
                label: 'A / B / Z 弹性规划画布',
                icon: <Layers className="w-4 h-4" />,
                badge:
                  abzPlan.planA.majorIds.length +
                  abzPlan.planB.majorIds.length +
                  abzPlan.planZ.majorIds.length,
              },
              {
                id: 'tests' as const,
                label: '低成本试错实验室',
                icon: <FlaskConical className="w-4 h-4" />,
                badge: testEntries.length,
              },
              {
                id: 'favs' as const,
                label: '收藏清单与探索笔记',
                icon: <Star className="w-4 h-4" />,
                badge: parsedFavs.length + noteEntries.length,
              },
            ] as const
          ).map((tab) => {
            const active = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border transition ${
                  active
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tab.badge > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {importMsg && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-800">
            {importMsg}
          </div>
        )}

        {/* === SUB-TAB 1: A / B / Z CANVAS === */}
        {activeSubTab === 'abz' && (
          <AbzPlanCanvas
            plan={abzPlan}
            favorites={favorites}
            onUpdateSlot={onUpdateAbzSlot}
            onToggleNode={onToggleNodeInAbzSlot}
            onApplyPreset={onApplyAbzPreset}
            onResetPlan={onResetAbzPlan}
            onInspectNode={onInspectNode}
          />
        )}

        {/* === SUB-TAB 2: CHEAP TESTS LAB === */}
        {activeSubTab === 'tests' && (
          <div className="space-y-5">
            <div className="bg-white rounded-2xl border border-teal-200 p-5 shadow-soft space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 text-[11px] font-bold">
                <FlaskConical className="w-3 h-3" />
                借鉴 80,000 Hours · Cheap Tests（低成本试错法）
              </div>
              <h3 className="text-base font-extrabold text-slate-900">
                别靠空想猜“我适不适合”，用 1 个周末花 0–50 元亲手验证！
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                图谱里<strong>全部 84 个本科专业 + 68 个职业方向</strong>都已内置了低成本周末试水任务。点击任意专业或职业进入详情页，即可将其「加入周末试水」或标记「试过·很有感觉 / 果断劝退」，记录会自动汇总在这里。
              </p>
            </div>

            {/* User's Tracked Cheap Tests */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-teal-600" />
                我的周末试水记录 ({testEntries.length})
              </h3>
              {testEntries.length === 0 ? (
                <div className="py-8 px-4 text-center text-xs text-slate-500 border border-dashed border-slate-200 rounded-xl space-y-2">
                  <p>
                    还没有加入任何周末试错实验～可以从下方精选热门方向开始，点进去看看试水任务并点击「加入周末试水」！
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {testEntries.map((item) => {
                    const meta = TYPE_META[item.type];
                    const badge = OUTCOME_BADGE[item.outcome];
                    return (
                      <div
                        key={item.nodeKey}
                        className="p-4 rounded-xl border border-slate-200 hover:border-teal-300 bg-slate-50/50 space-y-2 transition"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <button
                            onClick={() =>
                              onInspectNode({ type: item.type, id: item.id })
                            }
                            className="text-left group"
                          >
                            <div className="flex items-center gap-1.5 mb-1">
                              <span
                                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${meta.bg}`}
                              >
                                {meta.icon}
                                {meta.label}
                              </span>
                              <span
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${badge.cls}`}
                              >
                                {badge.label}
                              </span>
                            </div>
                            <div className="text-sm font-bold text-slate-900 group-hover:text-teal-700 flex items-center gap-1">
                              {getNodeTitle(item.type, item.id)}
                              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                            </div>
                          </button>
                          <button
                            onClick={() =>
                              onSetCheapTestOutcome(item.type, item.id, null)
                            }
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                            title="移除该试错记录"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <div className="text-xs font-semibold text-teal-900 bg-teal-50/70 border border-teal-100 rounded-lg px-2.5 py-1.5">
                          实验任务：{item.test.title}
                        </div>
                        <div className="text-[11px] text-slate-500 flex items-center gap-2">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {item.test.duration}
                          </span>
                          <span>· {item.test.cost}</span>
                        </div>
                        {item.reflection && (
                          <p className="text-xs text-slate-700 bg-white rounded-lg p-2 border border-slate-200/80">
                            我的体感：{item.reflection}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Starter Curated Cheap Tests for Grade 10 */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                推荐寒暑假 / 周末优先体验的 9 个经典试水实验
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {STARTER_CHEAP_TESTS.map((item) => {
                  const test =
                    item.type === 'major'
                      ? majorMap.get(item.id)?.cheapTest
                      : careerMap.get(item.id)?.cheapTest;
                  if (!test) return null;
                  const meta = TYPE_META[item.type];
                  const rec = cheapTests[`${item.type}:${item.id}`];
                  return (
                    <button
                      key={`${item.type}:${item.id}`}
                      onClick={() => onInspectNode(item)}
                      className="text-left p-3.5 rounded-xl border border-slate-200 hover:border-teal-400 hover:bg-teal-50/30 transition space-y-1.5 group"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${meta.bg}`}
                        >
                          {meta.icon}
                          {getNodeTitle(item.type, item.id)}
                        </span>
                        {rec && (
                          <span
                            className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                              OUTCOME_BADGE[rec.outcome].cls
                            }`}
                          >
                            {OUTCOME_BADGE[rec.outcome].label}
                          </span>
                        )}
                      </div>
                      <div className="text-xs font-bold text-slate-900 group-hover:text-teal-800 leading-snug">
                        {test.title}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {test.duration} · {test.cost}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* === SUB-TAB 3: FAVORITES & NOTES === */}
        {activeSubTab === 'favs' && (
          <div className="space-y-5">
            {/* Favorites Section */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />
                已收藏的大学 / 专业 / 职业 / 公司 ({parsedFavs.length})
              </h3>
              {parsedFavs.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                  还没有收藏任何节点哦～在图谱中点击任意大学、专业、职业或公司，点击右上角“收藏”即可加入心愿清单！
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {parsedFavs.map(({ key, parsed }) => {
                    const meta = TYPE_META[parsed.type];
                    return (
                      <div
                        key={key}
                        className="p-3.5 rounded-xl border border-slate-200 hover:border-indigo-300 bg-slate-50/50 flex items-center justify-between gap-2 transition"
                      >
                        <button
                          onClick={() => onInspectNode(parsed)}
                          className="text-left min-w-0 flex-1"
                        >
                          <span
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold mb-1 ${meta.bg}`}
                          >
                            {meta.icon}
                            {meta.label}
                          </span>
                          <div className="text-sm font-bold text-slate-900 truncate flex items-center gap-1">
                            {getNodeTitle(parsed.type, parsed.id)}
                            <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          </div>
                        </button>
                        <button
                          onClick={() => onToggleFavorite(parsed.type, parsed.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="移出收藏"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>

            {/* Notes Section */}
            <section className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 mb-4">
                <StickyNote className="w-4 h-4 text-indigo-600" />
                个人探索笔记 ({noteEntries.length})
              </h3>
              {noteEntries.length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl">
                  还没有写过笔记～点击任意节点的详情抽屉底部即可随手记下你的思考与选科心得。
                </div>
              ) : (
                <div className="space-y-3">
                  {noteEntries.map((item) => {
                    const meta = TYPE_META[item.parsed.type];
                    return (
                      <button
                        key={item.nodeKey}
                        onClick={() => onInspectNode(item.parsed)}
                        className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/20 transition"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${meta.bg}`}
                            >
                              {meta.icon}
                              {meta.label}
                            </span>
                            <span className="text-sm font-bold text-slate-900">
                              {getNodeTitle(item.parsed.type, item.parsed.id)}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">
                            更新于 {new Date(item.updatedAt).toLocaleString('zh-CN')}
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-wrap">
                          {item.note}
                        </p>
                      </button>
                    );
                  })}
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
