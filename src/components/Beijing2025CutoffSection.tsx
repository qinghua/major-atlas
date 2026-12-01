import React, { useMemo, useState } from 'react';
import {
  Table2,
  Search,
  X,
  ChevronDown,
  ChevronUp,
  ExternalLink,
} from 'lucide-react';
import {
  AdmissionGroupRow,
  BEIJING_2025_CUTOFF_LIST,
} from '../data/beijing2025Cutoffs';
import { BEIJING_2026_CUTOFF_LIST } from '../data/beijing2026Cutoffs';
import { universityMap } from '../data/graphEngine';
import { getUniversityAdmissionPortal } from '../data/universityAdmissionPortals';
import { SelectedNode } from '../types/graph';

interface Beijing2025CutoffSectionProps {
  targetScore: number | null;
  onInspectNode: (node: SelectedNode) => void;
}

type YearMode = 2026 | 2025;
type RegionFilter = 'ALL' | 'BEIJING' | 'OUTSIDE';
type SubjectFilter = 'ALL' | '物+化' | '不限' | '物理' | '史政';
type TagFilter = 'ALL' | '普通主干' | '中外合办' | '提前批' | '医学';

export const Beijing2025CutoffSection: React.FC<
  Beijing2025CutoffSectionProps
> = ({ targetScore, onInspectNode }) => {
  const [yearMode, setYearMode] = useState<YearMode>(2026);
  const [keyword, setKeyword] = useState('');
  const [regionFilter, setRegionFilter] = useState<RegionFilter>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('ALL');
  const [tagFilter, setTagFilter] = useState<TagFilter>('ALL');
  const [onlyNearTarget, setOnlyNearTarget] = useState(false);
  const [expandedUniId, setExpandedUniId] = useState<string | null>(null);

  const activeList =
    yearMode === 2026 ? BEIJING_2026_CUTOFF_LIST : BEIJING_2025_CUTOFF_LIST;

  const flatRows = useMemo(() => {
    const q = keyword.trim().toLowerCase();
    const list: {
      uniId: string;
      uniName: string;
      shortName: string;
      city: string;
      isLocal: boolean;
      tiers: string[];
      granularity: string;
      hasMajorCutoffs: boolean;
      majorCutoffCount: number;
      group: AdmissionGroupRow;
    }[] = [];

    for (const rec of activeList) {
      const uni = universityMap.get(rec.universityId);
      if (!uni) continue;
      const isLocal = uni.city.includes('北京');
      if (regionFilter === 'BEIJING' && !isLocal) continue;
      if (regionFilter === 'OUTSIDE' && isLocal) continue;

      for (const g of rec.groups) {
        if (subjectFilter !== 'ALL') {
          if (subjectFilter === '物+化' && !g.subjectReq.includes('物+化'))
            continue;
          if (subjectFilter === '不限' && !g.subjectReq.includes('不限'))
            continue;
          if (
            subjectFilter === '物理' &&
            !(g.subjectReq === '物理' || g.subjectReq.includes('物理 /'))
          )
            continue;
          if (
            subjectFilter === '史政' &&
            !/(历史|政治|政\+史|政\/史)/.test(g.subjectReq)
          )
            continue;
        }
        if (tagFilter !== 'ALL') {
          if (
            tagFilter === '普通主干' &&
            !(g.tag === '普通' || g.tag === '王牌/实验班')
          )
            continue;
          if (tagFilter === '中外合办' && g.tag !== '中外合办') continue;
          if (tagFilter === '提前批' && g.tag !== '提前批') continue;
          if (tagFilter === '医学' && g.tag !== '医学') continue;
        }
        if (onlyNearTarget && targetScore) {
          if (Math.abs(g.minScore - targetScore) > 20) continue;
        }
        if (q) {
          const hay =
            `${uni.name} ${uni.shortName} ${uni.city} ${g.groupCode} ${g.subjectReq} ${g.includedMajors} ${g.tag ?? ''}`.toLowerCase();
          if (!hay.includes(q)) continue;
        }
        list.push({
          uniId: uni.id,
          uniName: uni.name,
          shortName: uni.shortName,
          city: uni.city,
          isLocal,
          tiers: uni.tiers,
          granularity: rec.granularity,
          hasMajorCutoffs: Boolean(rec.majorCutoffs?.length),
          majorCutoffCount: rec.majorCutoffs?.length ?? 0,
          group: g,
        });
      }
    }

    return list.sort((a, b) => b.group.minScore - a.group.minScore);
  }, [
    activeList,
    keyword,
    regionFilter,
    subjectFilter,
    tagFilter,
    onlyNearTarget,
    targetScore,
  ]);

  const totalGroups = useMemo(
    () => activeList.reduce((sum, r) => sum + r.groups.length, 0),
    [activeList]
  );

  const count2026Unis = BEIJING_2026_CUTOFF_LIST.length;
  const count2025Unis = BEIJING_2025_CUTOFF_LIST.length;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-soft space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <Table2 className="w-4 h-4 text-emerald-600" />
            二、2026 / 2025 年全国重点高校在京专业组实录分数总表
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            {yearMode === 2026 ? (
              <>
                当前查看 <strong>2026 年全量官方实录</strong>（来源：bjeea.cn 2026-07-20 投档线，覆盖图谱全部{' '}
                <strong>{count2026Unis} 所高校</strong>：京内 31 校 + 京外 79 校，共{' '}
                <strong>{totalGroups} 个专业组</strong>；上科大/南科大走综评、西湖大学未在京统招）；可一键切换「2025 全量」对比两年变化。
              </>
            ) : (
              <>
                当前查看 <strong>2025 年全量官方实录</strong>（覆盖图谱全部{' '}
                <strong>{count2025Unis} 所高校</strong>：京内 31 校 + 京外 79 校，共{' '}
                <strong>{totalGroups} 个专业组</strong>，含部分已公开分专业实录分）。
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center rounded-xl bg-slate-100 p-1 border border-slate-200">
            <button
              type="button"
              onClick={() => {
                setYearMode(2026);
                setExpandedUniId(null);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition ${
                yearMode === 2026
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2026 最新 ({count2026Unis}校)
            </button>
            <button
              type="button"
              onClick={() => {
                setYearMode(2025);
                setExpandedUniId(null);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-extrabold transition ${
                yearMode === 2025
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              2025 全量 ({count2025Unis}校)
            </button>
          </div>

          <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
            命中 {flatRows.length} 个专业组
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-2 bg-slate-50 p-3 rounded-xl border border-slate-200/80">
        {/* Region Switcher */}
        <div className="flex items-center gap-1 bg-white p-0.5 rounded-lg border border-slate-200">
          {(
            [
              ['ALL', yearMode === 2026 ? `全部 ${count2026Unis} 校` : `全部 ${count2025Unis} 校`],
              ['BEIJING', '京内 31 校'],
              ['OUTSIDE', yearMode === 2026 ? `京外 ${count2026Unis - 31} 校` : '京外 79 校'],
            ] as const
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setRegionFilter(id)}
              className={`px-2 py-1 rounded-md text-[11px] font-bold transition ${
                regionFilter === id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="搜高校 / 城市 / 专业（如 上海、北邮、计算机、临床、中外合办）..."
            className="w-full pl-8 pr-7 py-1.5 text-xs bg-white border border-slate-200 rounded-lg outline-none focus:border-indigo-400"
          />
          {keyword && (
            <button
              type="button"
              onClick={() => setKeyword('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {(['ALL', '物+化', '不限', '物理', '史政'] as const).map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSubjectFilter(sub)}
              className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${
                subjectFilter === sub
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300'
              }`}
            >
              {sub === 'ALL' ? '全部选科' : sub}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {(['ALL', '普通主干', '中外合办', '提前批', '医学'] as const).map(
            (tg) => (
              <button
                key={tg}
                type="button"
                onClick={() => setTagFilter(tg)}
                className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  tagFilter === tg
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-teal-300'
                }`}
              >
                {tg === 'ALL' ? '全部类型' : tg}
              </button>
            )
          )}
        </div>

        {targetScore && (
          <button
            type="button"
            onClick={() => setOnlyNearTarget((v) => !v)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
              onlyNearTarget
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-50'
            }`}
          >
            只看 {targetScore}分 ±20分
          </button>
        )}
      </div>

      {/* Table */}
      <div className="border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto max-h-[500px] overflow-y-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[740px]">
            <thead className="bg-slate-100/95 sticky top-0 z-10 text-[11px] text-slate-600 font-bold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">高校</th>
                <th className="py-2.5 px-2.5">专业组 / 选科</th>
                <th className="py-2.5 px-2.5">
                  {yearMode} 最低分 / 市排名
                </th>
                <th className="py-2.5 px-3">包含核心专业方向</th>
                <th className="py-2.5 px-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {flatRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="py-8 text-center text-slate-400 text-xs"
                  >
                    当前筛选条件下无匹配专业组，可清空搜索词或切换年份查看。
                  </td>
                </tr>
              ) : (
                flatRows.map((row, idx) => {
                  const rec = activeList.find(
                    (r) => r.universityId === row.uniId
                  );
                  const portal = getUniversityAdmissionPortal(
                    row.uniId,
                    row.uniName
                  );
                  const rowKey = `${yearMode}-${row.uniId}-${row.group.groupCode}-${idx}`;
                  const isExpanded = expandedUniId === rowKey;
                  const diff =
                    targetScore !== null
                      ? targetScore - row.group.minScore
                      : null;

                  return (
                    <React.Fragment key={rowKey}>
                      <tr className="hover:bg-indigo-50/30 transition">
                        <td className="py-2.5 px-3 align-top">
                          <button
                            type="button"
                            onClick={() =>
                              onInspectNode({
                                type: 'university',
                                id: row.uniId,
                              })
                            }
                            className="font-bold text-indigo-900 hover:text-indigo-600 hover:underline text-left"
                          >
                            {row.uniName}
                          </button>
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            <span
                              className={`text-[10px] px-1 py-0.2 rounded font-semibold ${
                                row.isLocal
                                  ? 'bg-indigo-50 text-indigo-700'
                                  : 'bg-slate-100 text-slate-500'
                              }`}
                            >
                              {row.isLocal ? '京内' : row.city}
                            </span>
                            {row.tiers.slice(0, 1).map((t) => (
                              <span
                                key={t}
                                className="text-[10px] px-1 py-0.2 rounded bg-slate-100 text-slate-500"
                              >
                                {t}
                              </span>
                            ))}
                            {row.hasMajorCutoffs && (
                              <span className="text-[10px] px-1 py-0.2 rounded bg-teal-50 text-teal-700 font-semibold">
                                含分专业真分
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5 align-top whitespace-nowrap">
                          <div className="font-bold text-slate-800">
                            {row.group.groupCode}
                          </div>
                          <div className="flex flex-wrap gap-1 mt-0.5">
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold">
                              {row.group.subjectReq}
                            </span>
                            {row.group.tag && row.group.tag !== '普通' && (
                              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 font-semibold">
                                {row.group.tag}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-2.5 align-top whitespace-nowrap">
                          <div className="flex items-baseline gap-1.5">
                            <span className="text-sm font-extrabold text-slate-900">
                              {row.group.minScore}
                              <span className="text-[10px] font-normal text-slate-500 ml-0.5">
                                分
                              </span>
                            </span>
                            {diff !== null && (
                              <span
                                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                  diff >= 5
                                    ? 'bg-emerald-50 text-emerald-700'
                                    : diff >= -5
                                    ? 'bg-amber-50 text-amber-800'
                                    : 'bg-rose-50 text-rose-700'
                                }`}
                              >
                                {diff >= 0 ? `+${diff}` : diff}
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-500 mt-0.5">
                            {row.group.minRank
                              ? `北京第 ${row.group.minRank.toLocaleString()} 名`
                              : row.group.batch}
                            {row.group.avgScore
                              ? ` · 均${row.group.avgScore}`
                              : row.group.maxScore
                              ? ` · 最高${row.group.maxScore}`
                              : ''}
                          </div>
                        </td>
                        <td className="py-2.5 px-3 align-top text-[11px] text-slate-600 leading-relaxed max-w-xs">
                          {row.group.includedMajors}
                        </td>
                        <td className="py-2.5 px-3 align-top text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {row.hasMajorCutoffs && (
                              <button
                                type="button"
                                onClick={() =>
                                  setExpandedUniId(isExpanded ? null : rowKey)
                                }
                                className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-bold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 transition"
                              >
                                分专业
                                {isExpanded ? (
                                  <ChevronUp className="w-3 h-3" />
                                ) : (
                                  <ChevronDown className="w-3 h-3" />
                                )}
                              </button>
                            )}
                            <a
                              href={portal.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md text-[10px] font-semibold bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 transition"
                              title={`打开${row.uniName}本科招生网`}
                            >
                              招生网
                              <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                        </td>
                      </tr>

                      {isExpanded && rec?.majorCutoffs && (
                        <tr className="bg-teal-50/40">
                          <td colSpan={5} className="px-4 py-2.5">
                            <div className="text-[11px] font-bold text-teal-900 mb-1.5">
                              {row.uniName} · {yearMode} 年已公开代表分专业实录分（北京）
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                              {rec.majorCutoffs.map((mc, mIdx) => (
                                <div
                                  key={`${mc.majorName}-${mIdx}`}
                                  className="p-2 rounded-lg bg-white border border-teal-200/80 flex items-center justify-between gap-2 text-[11px]"
                                >
                                  <div className="min-w-0">
                                    <div className="font-bold text-slate-800 truncate">
                                      {mc.majorName}
                                    </div>
                                    <div className="text-[10px] text-slate-500">
                                      {mc.subjectReq}
                                      {mc.note ? ` · ${mc.note}` : ''}
                                    </div>
                                  </div>
                                  <div className="shrink-0 text-right font-extrabold text-teal-800">
                                    {mc.minScore
                                      ? `${mc.minScore}分`
                                      : mc.avgScore
                                      ? `均${mc.avgScore}分`
                                      : ''}
                                    {mc.maxScore && (
                                      <div className="text-[10px] font-normal text-slate-400">
                                        最高{mc.maxScore}
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </td>
                        </tr>
                      )}
                    </React.Fragment>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-slate-400 leading-relaxed">
        数据口径：北京教育考试院（bjeea.cn）2026 年 7 月及 2025 年官方本科普通批/提前批投档线与高校官方本科招生网公开统计。正式填报志愿请务必结合当年北京教育考试院《招生专业目录》核对专业组代码。
      </p>
    </div>
  );
};
