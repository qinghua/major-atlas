import React, { useState, useMemo } from 'react';
import {
  Radio,
  Plus,
  X,
  Calendar,
  AlertTriangle,
  TrendingUp,
  Shuffle,
  ArrowUpDown,
  ExternalLink,
  Trash2,
  Bookmark,
  BookOpen,
  Briefcase,
  GraduationCap,
  Building2,
} from 'lucide-react';
import { MAJORS } from '../data/majors';
import { CAREERS } from '../data/careers';
import { getAllTrendSignals } from '../data/trendSignals';
import { getNodeTitle } from '../data/graphEngine';
import {
  SelectedNode,
  SignalSentiment,
  TrendSignal,
} from '../types/graph';

interface TrendSignalsViewProps {
  customSignals: TrendSignal[];
  onAddCustomSignal: (signal: Omit<TrendSignal, 'id' | 'isCustom'>) => void;
  onDeleteCustomSignal: (id: string) => void;
  onInspectNode: (node: SelectedNode) => void;
}

const SENTIMENT_STYLE: Record<
  SignalSentiment,
  { badge: string; dot: string; cardBorder: string; icon: React.ReactNode }
> = {
  '风险/收缩警示': {
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    dot: 'bg-rose-500 ring-rose-100',
    cardBorder: 'border-rose-200/80',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />,
  },
  '红利/扩张信号': {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-500 ring-emerald-100',
    cardBorder: 'border-emerald-200/80',
    icon: <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />,
  },
  '规则/结构剧变': {
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    dot: 'bg-amber-500 ring-amber-100',
    cardBorder: 'border-amber-200/80',
    icon: <Shuffle className="w-3.5 h-3.5 text-amber-600" />,
  },
};

export const TrendSignalsView: React.FC<TrendSignalsViewProps> = ({
  customSignals,
  onAddCustomSignal,
  onDeleteCustomSignal,
  onInspectNode,
}) => {
  const [sentimentFilter, setSentimentFilter] = useState<
    SignalSentiment | 'ALL' | 'CUSTOM'
  >('ALL');
  const [majorFilter, setMajorFilter] = useState<string>('ALL');
  const [careerFilter, setCareerFilter] = useState<string>('ALL');
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');
  const [showAddForm, setShowAddForm] = useState<boolean>(false);

  // Parent clipping form state
  const [formDate, setFormDate] = useState<string>(
    new Date().toISOString().slice(0, 7)
  );
  const [formTitle, setFormTitle] = useState<string>('');
  const [formSentiment, setFormSentiment] =
    useState<SignalSentiment>('规则/结构剧变');
  const [formFact, setFormFact] = useState<string>('');
  const [formTakeaway, setFormTakeaway] = useState<string>('');
  const [formSource, setFormSource] = useState<string>('家长自采剪报');
  const [formUrl, setFormUrl] = useState<string>('');
  const [formMajorIds, setFormMajorIds] = useState<string[]>([]);
  const [formCareerIds, setFormCareerIds] = useState<string[]>([]);

  const allSignals = useMemo(
    () => getAllTrendSignals(customSignals, sortOrder),
    [customSignals, sortOrder]
  );

  const filteredSignals = useMemo(() => {
    return allSignals.filter((s) => {
      if (sentimentFilter === 'CUSTOM' && !s.isCustom) return false;
      if (
        sentimentFilter !== 'ALL' &&
        sentimentFilter !== 'CUSTOM' &&
        s.sentiment !== sentimentFilter
      ) {
        return false;
      }
      if (majorFilter !== 'ALL' && !s.majorIds.includes(majorFilter)) {
        return false;
      }
      if (careerFilter !== 'ALL' && !s.careerIds.includes(careerFilter)) {
        return false;
      }
      return true;
    });
  }, [allSignals, sentimentFilter, majorFilter, careerFilter]);

  const handleSubmitClip = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formFact.trim()) return;
    onAddCustomSignal({
      date: formDate || new Date().toISOString().slice(0, 7),
      title: formTitle.trim(),
      sentiment: formSentiment,
      factSummary: formFact.trim(),
      takeawayForGrade10:
        formTakeaway.trim() || '结合孩子兴趣与目标路线，持续观察该趋势演进。',
      source: formSource.trim() || '家长自采剪报',
      sourceUrl: formUrl.trim() || undefined,
      majorIds: formMajorIds,
      careerIds: formCareerIds,
    });
    setFormTitle('');
    setFormFact('');
    setFormTakeaway('');
    setFormUrl('');
    setFormMajorIds([]);
    setFormCareerIds([]);
    setShowAddForm(false);
  };

  return (
    <div className="flex-1 overflow-y-auto custom-scrollbar bg-slate-50 p-4 lg:p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-bold mb-1.5">
                <Radio className="w-3.5 h-3.5" />
                现实风向标 · 全球升学与行业标志性动态
              </div>
              <h2 className="text-xl font-extrabold text-slate-900">
                把真实世界正在发生的剧变，精准锚定到每个专业与职业（全覆盖 84 专业 & 68 职业）
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                按时间轴呈现 2023–2026 年影响未来十年的标志性事件（附事实纠偏与规划启示），点击任意节点标签直达图谱详情；您也可以随时「+ 贴一条家长剪报」保存到本地！
              </p>
            </div>

            <button
              onClick={() => setShowAddForm((v) => !v)}
              className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm transition"
            >
              {showAddForm ? (
                <>
                  <X className="w-3.5 h-3.5" />
                  收起剪报表单
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" />
                  贴一条家长剪报
                </>
              )}
            </button>
          </div>

          {/* Filter & Sort Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['ALL', `全部动态 (${allSignals.length})`],
                  ['风险/收缩警示', '风险/收缩警示'],
                  ['红利/扩张信号', '红利/扩张信号'],
                  ['规则/结构剧变', '规则/结构剧变'],
                  ['CUSTOM', `我的剪报 (${customSignals.length})`],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSentimentFilter(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                    sentimentFilter === key
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <select
                value={majorFilter}
                onChange={(e) => setMajorFilter(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 outline-none focus:border-teal-400"
              >
                <option value="ALL">按专业筛选 (全部84专业)</option>
                {MAJORS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name}
                  </option>
                ))}
              </select>

              <select
                value={careerFilter}
                onChange={(e) => setCareerFilter(e.target.value)}
                className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-medium text-slate-700 outline-none focus:border-amber-400"
              >
                <option value="ALL">按职业筛选 (全部68职业)</option>
                {CAREERS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>

              <button
                onClick={() =>
                  setSortOrder((o) => (o === 'desc' ? 'asc' : 'desc'))
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
              >
                <ArrowUpDown className="w-3.5 h-3.5 text-indigo-600" />
                {sortOrder === 'desc' ? '时间倒序 (最新优先)' : '时间正序 (由早到新)'}
              </button>
            </div>
          </div>
        </div>

        {/* Inline Parent News Clipping Form */}
        {showAddForm && (
          <form
            onSubmit={handleSubmitClip}
            className="bg-white rounded-2xl border-2 border-indigo-200 p-5 shadow-md space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-indigo-950 flex items-center gap-1.5">
                <Bookmark className="w-4 h-4 text-indigo-600" />
                贴一条家长剪报（自动挂载到对应专业/职业详情页，并随 JSON 备份一起导出）
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  发生年月 *
                </label>
                <input
                  type="month"
                  value={formDate}
                  onChange={(e) => setFormDate(e.target.value)}
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  信号类型 *
                </label>
                <select
                  value={formSentiment}
                  onChange={(e) =>
                    setFormSentiment(e.target.value as SignalSentiment)
                  }
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none"
                >
                  <option value="风险/收缩警示">风险/收缩警示</option>
                  <option value="红利/扩张信号">红利/扩张信号</option>
                  <option value="规则/结构剧变">规则/结构剧变</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  新闻/事件标题 *
                </label>
                <input
                  type="text"
                  value={formTitle}
                  onChange={(e) => setFormTitle(e.target.value)}
                  placeholder="例如：某顶尖高校新增脑机接口本科实验班..."
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  客观事实与要点 *
                </label>
                <textarea
                  rows={2}
                  value={formFact}
                  onChange={(e) => setFormFact(e.target.value)}
                  placeholder="简要记录真实事实（去标题党）..."
                  required
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  想和孩子聊的启示
                </label>
                <textarea
                  rows={2}
                  value={formTakeaway}
                  onChange={(e) => setFormTakeaway(e.target.value)}
                  placeholder="这条消息对我们选科、升学或长远职业规划有什么参考？"
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-400 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  关联专业（可添加多个）
                </label>
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  {formMajorIds.map((mid) => (
                    <span
                      key={mid}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-teal-100 text-teal-900 font-semibold"
                    >
                      {getNodeTitle('major', mid)}
                      <button
                        type="button"
                        onClick={() =>
                          setFormMajorIds((prev) =>
                            prev.filter((x) => x !== mid)
                          )
                        }
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <select
                  value=""
                  onChange={(e) => {
                    if (e.target.value && !formMajorIds.includes(e.target.value)) {
                      setFormMajorIds((prev) => [...prev, e.target.value]);
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 outline-none"
                >
                  <option value="">+ 选择关联专业...</option>
                  {MAJORS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  关联职业（可添加多个）
                </label>
                <div className="flex flex-wrap gap-1.5 mb-1.5">
                  {formCareerIds.map((cid) => (
                    <span
                      key={cid}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 font-semibold"
                    >
                      {getNodeTitle('career', cid)}
                      <button
                        type="button"
                        onClick={() =>
                          setFormCareerIds((prev) =>
                            prev.filter((x) => x !== cid)
                          )
                        }
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
                <select
                  value=""
                  onChange={(e) => {
                    if (
                      e.target.value &&
                      !formCareerIds.includes(e.target.value)
                    ) {
                      setFormCareerIds((prev) => [...prev, e.target.value]);
                    }
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 outline-none"
                >
                  <option value="">+ 选择关联职业...</option>
                  {CAREERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  信息来源
                </label>
                <input
                  type="text"
                  value={formSource}
                  onChange={(e) => setFormSource(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 outline-none"
                />
              </div>
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  原文链接（选填）
                </label>
                <input
                  type="url"
                  value={formUrl}
                  onChange={(e) => setFormUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 outline-none"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                取消
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm"
              >
                保存并挂载到图谱
              </button>
            </div>
          </form>
        )}

        {/* Chronological Vertical Timeline */}
        {filteredSignals.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-sm text-slate-500">
            当前筛选条件下暂无匹配动态，可切换上方筛选或点击右上角「贴一条家长剪报」。
          </div>
        ) : (
          <div className="relative pl-6 sm:pl-8 space-y-4 before:content-[''] before:absolute before:left-2.5 sm:before:left-3.5 before:top-3 before:bottom-3 before:w-0.5 before:bg-slate-200">
            {filteredSignals.map((sig) => {
              const st = SENTIMENT_STYLE[sig.sentiment];
              return (
                <div key={sig.id} className="relative">
                  {/* Timeline node dot */}
                  <span
                    className={`absolute -left-[22px] sm:-left-[26px] top-5 w-3.5 h-3.5 rounded-full ring-4 ${st.dot}`}
                  />

                  <div
                    className={`bg-white rounded-2xl border ${st.cardBorder} p-4 lg:p-5 shadow-soft space-y-3`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-900 text-white text-xs font-extrabold">
                          <Calendar className="w-3 h-3 text-slate-300" />
                          {sig.date}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${st.badge}`}
                        >
                          {st.icon}
                          {sig.sentiment}
                        </span>
                        {sig.isCustom && (
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800">
                            <Bookmark className="w-3 h-3" />
                            家长自采剪报
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2 text-xs">
                        <span className="text-slate-400">{sig.source}</span>
                        {sig.sourceUrl && (
                          <a
                            href={sig.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-indigo-700 font-semibold hover:underline"
                          >
                            原文
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {sig.isCustom && (
                          <button
                            onClick={() => onDeleteCustomSignal(sig.id)}
                            className="text-slate-400 hover:text-rose-600 p-1"
                            title="删除这条自定义剪报"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                      {sig.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {sig.factSummary}
                    </p>

                    <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
                      <span className="font-extrabold text-indigo-700">
                        💡 给学生与家长的规划启示：
                      </span>
                      {sig.takeawayForGrade10}
                    </div>

                    {/* Clickable Linked Graph Nodes */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {sig.majorIds.map((mid) => (
                        <button
                          key={`m-${mid}`}
                          onClick={() =>
                            onInspectNode({ type: 'major', id: mid })
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-teal-50 text-teal-800 border border-teal-200/80 hover:bg-teal-100 transition"
                        >
                          <BookOpen className="w-3 h-3" />
                          {getNodeTitle('major', mid)}
                        </button>
                      ))}
                      {sig.careerIds.map((cid) => (
                        <button
                          key={`c-${cid}`}
                          onClick={() =>
                            onInspectNode({ type: 'career', id: cid })
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-900 border border-amber-200/80 hover:bg-amber-100 transition"
                        >
                          <Briefcase className="w-3 h-3" />
                          {getNodeTitle('career', cid)}
                        </button>
                      ))}
                      {(sig.universityIds ?? []).map((uid) => (
                        <button
                          key={`u-${uid}`}
                          onClick={() =>
                            onInspectNode({ type: 'university', id: uid })
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200/80 hover:bg-indigo-100 transition"
                        >
                          <GraduationCap className="w-3 h-3" />
                          {getNodeTitle('university', uid)}
                        </button>
                      ))}
                      {(sig.companyIds ?? []).map((coid) => (
                        <button
                          key={`co-${coid}`}
                          onClick={() =>
                            onInspectNode({ type: 'company', id: coid })
                          }
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-800 border border-rose-200/80 hover:bg-rose-100 transition"
                        >
                          <Building2 className="w-3 h-3" />
                          {getNodeTitle('company', coid)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
