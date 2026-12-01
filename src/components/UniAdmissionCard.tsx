import React, { useEffect, useState } from 'react';
import {
  Target,
  ExternalLink,
  AlertCircle,
  Award,
  Layers,
  Building,
  Table2,
} from 'lucide-react';
import { ProvinceCode, University } from '../types/graph';
import { getOfficialScoreLookupUrl } from '../data/beijingGaokaoData';
import {
  classifyProvinceMatchTier,
  estimateProvinceRankFromScore,
  getUniversityProvinceAdmission,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import { getUniversityAdmissionPortal } from '../data/universityAdmissionPortals';
import {
  AdmissionGroupRow,
  getUniversityCutoffsByProvince,
} from '../data/beijing2025Cutoffs';

const MATCH_BADGE = {
  冲: 'bg-rose-100 text-rose-800 border-rose-300',
  稳: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  保: 'bg-sky-100 text-sky-800 border-sky-300',
};

const GROUP_TAG_STYLE: Record<NonNullable<AdmissionGroupRow['tag']>, string> = {
  普通: 'bg-slate-100 text-slate-600',
  '王牌/实验班': 'bg-indigo-100 text-indigo-800',
  中外合办: 'bg-violet-100 text-violet-800',
  医学: 'bg-teal-100 text-teal-800',
  提前批: 'bg-amber-100 text-amber-900',
};

function renderScoreDiffBadge(targetScore: number, minScore: number) {
  const diff = targetScore - minScore;
  if (diff >= 5) {
    return (
      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
        高于线 +{diff}
      </span>
    );
  }
  if (diff >= -5) {
    return (
      <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
        {diff >= 0 ? `压线 +${diff}` : `可冲 ${diff}`}
      </span>
    );
  }
  return (
    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
      差 {Math.abs(diff)} 分
    </span>
  );
}

export const UniAdmissionCard: React.FC<{
  university: University;
  provinceCode?: ProvinceCode;
  targetScore?: number | null;
}> = ({ university, provinceCode = 'beijing', targetScore }) => {
  const cutoffs = getUniversityCutoffsByProvince(university.id, provinceCode);
  const [selectedYear, setSelectedYear] = useState<2026 | 2025>(
    cutoffs.year2026 ? 2026 : 2025
  );
  const [tableTab, setTableTab] = useState<'groups' | 'majors'>('groups');

  useEffect(() => {
    setSelectedYear(cutoffs.year2026 ? 2026 : 2025);
    setTableTab('groups');
  }, [university.id, provinceCode, cutoffs.year2026]);

  const adm = university.admission;
  const provAdm = getUniversityProvinceAdmission(university, provinceCode);
  if (!adm || !provAdm) return null;

  const prov = PROVINCE_MAP[provinceCode];
  const portal = getUniversityAdmissionPortal(university.id, university.name);
  const activeCutoff =
    selectedYear === 2026
      ? cutoffs.year2026 ?? cutoffs.year2025
      : cutoffs.year2025 ?? cutoffs.year2026;
  const hasMajorCutoffs = Boolean(
    activeCutoff?.majorCutoffs && activeCutoff.majorCutoffs.length > 0
  );

  const studentRank = targetScore
    ? estimateProvinceRankFromScore(provinceCode, targetScore)
    : null;
  const matchTier = studentRank
    ? classifyProvinceMatchTier(studentRank, university, provinceCode)
    : null;

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/30 to-slate-50 p-4 space-y-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
          <Target className="w-4 h-4 text-indigo-600" />
          录取排位区间、校内分差与{prov.name}参考
        </div>
        <div className="flex items-center gap-1.5">
          {matchTier && targetScore && (
            <span
              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${MATCH_BADGE[matchTier]}`}
            >
              按{prov.name}
              {targetScore}分：{matchTier}一{matchTier}
            </span>
          )}
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
              provAdm.verified
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            {provAdm.verifiedLabel}
          </span>
        </div>
      </div>

      {/* Rank & Score Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
          <div className="text-[10px] text-slate-500 flex items-center gap-1">
            <Award className="w-3 h-3 text-indigo-500" />
            全国物理类常见排位
          </div>
          <div className="font-bold text-slate-900 mt-0.5">
            {adm.nationalPctRange}
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-indigo-200/80">
          <div className="text-[10px] text-indigo-700 font-semibold">
            {prov.name}
            {prov.gaokaoMode === '3+1+2' ? '物理组' : '物化组'}参考分 & 位次
          </div>
          <div className="font-bold text-indigo-950 mt-0.5 leading-snug">
            {provAdm.scoreRef}
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            约{prov.name} {provAdm.rankMin.toLocaleString()}–
            {provAdm.rankMax.toLocaleString()} 名
          </div>
        </div>
      </div>

      {/* === 2026 / 2025 Verified Beijing Admission Group & Major Cutoff Table === */}
      {activeCutoff && (
        <div className="rounded-xl bg-white border border-emerald-200/90 overflow-hidden shadow-xs">
          <div className="px-3 py-2.5 bg-emerald-50/70 border-b border-emerald-200/70 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Table2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span className="text-xs font-extrabold text-emerald-950">
                {activeCutoff.year} 年{prov.name}实录分数明细
              </span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-600 text-white">
                {activeCutoff.granularity}
              </span>
            </div>

            {cutoffs.year2026 && cutoffs.year2025 ? (
              <div className="inline-flex items-center rounded-lg bg-white p-0.5 border border-emerald-200">
                {([2026, 2025] as const).map((yr) => (
                  <button
                    key={yr}
                    type="button"
                    onClick={() => {
                      setSelectedYear(yr);
                      setTableTab('groups');
                    }}
                    className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold transition ${
                      activeCutoff.year === yr
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-600 hover:text-emerald-800'
                    }`}
                  >
                    {yr}实录
                  </button>
                ))}
              </div>
            ) : (
              <a
                href={prov.examAuthorityUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-white text-indigo-700 hover:text-indigo-900 border border-indigo-200 transition"
                title={`前往${prov.examAuthorityName}核对 2026 最新投档表`}
              >
                2026线见考试院
                <ExternalLink className="w-2.5 h-2.5" />
              </a>
            )}
          </div>

          {activeCutoff.highlightNote && (
            <div className="px-3 py-2 text-[11px] text-slate-700 bg-slate-50/80 border-b border-slate-100 leading-relaxed">
              {activeCutoff.highlightNote}
            </div>
          )}

          {hasMajorCutoffs && (
            <div className="px-3 pt-2 pb-1 flex items-center gap-1.5 bg-white">
              <button
                type="button"
                onClick={() => setTableTab('groups')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  tableTab === 'groups'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                院校专业组线 ({activeCutoff.groups.length})
              </button>
              <button
                type="button"
                onClick={() => setTableTab('majors')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
                  tableTab === 'majors'
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                已公开分专业真分 ({activeCutoff.majorCutoffs!.length})
              </button>
            </div>
          )}

          {tableTab === 'groups' ? (
            activeCutoff.groups.length === 0 ? (
              <div className="px-3 py-3 text-[11px] text-slate-600 leading-relaxed">
                该校 {activeCutoff.year} 年在北京未设常规普通批投档线（如采取 631 综合评价或仅在部分试点省份招生），具体录取口径请见上方说明与官网本科招生网。
              </div>
            ) : (
              <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto custom-scrollbar">
                {activeCutoff.groups.map((g, idx) => (
                  <div
                    key={`${g.groupCode}-${idx}`}
                    className="px-3 py-2 flex items-start justify-between gap-2.5 hover:bg-slate-50/70 transition"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-xs font-extrabold text-slate-900">
                          {g.groupCode}
                        </span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-100">
                          {g.subjectReq}
                        </span>
                        {g.tag && (
                          <span
                            className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${GROUP_TAG_STYLE[g.tag]}`}
                          >
                            {g.tag}
                          </span>
                        )}
                        {g.batch !== '本科普通批' && (
                          <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                            {g.batch}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-600 leading-snug">
                        {g.includedMajors}
                      </p>
                    </div>

                    <div className="shrink-0 text-right space-y-0.5">
                      <div className="text-sm font-extrabold text-indigo-950 leading-none">
                        {g.minScore}
                        <span className="text-[10px] font-semibold text-slate-500 ml-0.5">
                          分
                        </span>
                      </div>
                      {g.minRank && (
                        <div className="text-[10px] text-slate-500">
                          第 {g.minRank.toLocaleString()} 名
                        </div>
                      )}
                      {(g.avgScore || g.maxScore) && (
                        <div className="text-[10px] text-slate-400">
                          {g.avgScore ? `均 ${g.avgScore}` : ''}
                          {g.avgScore && g.maxScore ? ' · ' : ''}
                          {g.maxScore ? `最高 ${g.maxScore}` : ''}
                        </div>
                      )}
                      {targetScore && (
                        <div className="pt-0.5">
                          {renderScoreDiffBadge(targetScore, g.minScore)}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div className="divide-y divide-slate-100 max-h-72 overflow-y-auto custom-scrollbar">
              {activeCutoff.majorCutoffs!.map((m, idx) => {
                const refScore = m.minScore ?? m.avgScore;
                return (
                  <div
                    key={`${m.majorName}-${idx}`}
                    className="px-3 py-2 flex items-start justify-between gap-2.5 hover:bg-slate-50/70 transition"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1">
                        <span className="text-xs font-extrabold text-slate-900">
                          {m.majorName}
                        </span>
                        <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-100">
                          {m.subjectReq}
                        </span>
                      </div>
                      {m.note && (
                        <p className="text-[11px] text-slate-500 leading-snug">
                          {m.note}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0 text-right space-y-0.5">
                      {m.minScore ? (
                        <div className="text-sm font-extrabold text-teal-900 leading-none">
                          {m.minScore}
                          <span className="text-[10px] font-semibold text-slate-500 ml-0.5">
                            分起
                          </span>
                        </div>
                      ) : m.avgScore ? (
                        <div className="text-sm font-extrabold text-teal-900 leading-none">
                          均{m.avgScore}
                          <span className="text-[10px] font-semibold text-slate-500 ml-0.5">
                            分
                          </span>
                        </div>
                      ) : null}
                      {m.minRank && (
                        <div className="text-[10px] text-slate-500">
                          第 {m.minRank.toLocaleString()} 名
                        </div>
                      )}
                      {m.maxScore && (
                        <div className="text-[10px] text-slate-400">
                          最高 {m.maxScore} 分
                        </div>
                      )}
                      {targetScore && refScore && (
                        <div className="pt-0.5">
                          {renderScoreDiffBadge(targetScore, refScore)}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-500 flex flex-wrap items-center justify-between gap-1">
            <span>来源：{activeCutoff.sourceLabel}</span>
            <span>正式志愿填报请以考试院目录为准</span>
          </div>
        </div>
      )}

      {/* Intra-school Major Spread Warning */}
      <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-amber-900 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            校内热门 vs 最低专业分差预警
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-amber-900 border border-amber-200">
            {adm.majorSpread}
          </span>
        </div>
        <p className="text-slate-700 leading-relaxed">{adm.majorSpreadNote}</p>
      </div>

      {/* Province Volunteering Group Note */}
      <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs">
        <div className="font-semibold text-slate-700 flex items-center gap-1 mb-0.5">
          <Layers className="w-3.5 h-3.5 text-indigo-500" />
          {prov.name}「{prov.volunteeringRule}」选科与投档提示
        </div>
        <p className="text-slate-600 leading-relaxed">{provAdm.groupNote}</p>
      </div>

      {/* Pure Official Admission Portals (.edu.cn / chsi.com.cn / Provincial Exam Authority) */}
      <div className="p-3 rounded-xl bg-white border border-indigo-200/90 space-y-2">
        <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
          <Building className="w-3.5 h-3.5 text-indigo-600" />
          官方本科招生网与考试院核对入口
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
          >
            <span>{university.shortName}本科招生网</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>

          {portal.secondaryUrl && (
            <a
              href={portal.secondaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 transition"
            >
              <span>{portal.secondaryLabel ?? '分校区招生网'}</span>
              <ExternalLink className="w-3 h-3 shrink-0" />
            </a>
          )}

          <a
            href={getOfficialScoreLookupUrl(university.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
          >
            <span>教育部阳光高考</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>

          <a
            href={prov.examAuthorityUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 transition"
          >
            <span>{prov.examAuthorityName}</span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
        </div>

        <p className="text-[11px] text-slate-500 leading-relaxed">
          以上均为官方域名入口。进入「{university.shortName}本科招生网」的
          <strong>历年分数 / 录取查询</strong>栏目，按「{prov.name}
          」筛选即可查阅 2026 / 2025 及往年各专业完整录取明细。
          {portal.note ? ` ${portal.note}。` : ''}
        </p>
      </div>
    </div>
  );
};

export interface MajorUniOption {
  id: string;
  name: string;
  shortName: string;
  isFlagship?: boolean;
}

/**
 * 专业详情抽屉内的「直达目标高校官方本科招生网」栏
 */
export const MajorUniScoreLookupBar: React.FC<{
  majorName: string;
  provinceCode: ProvinceCode;
  universities: MajorUniOption[];
}> = ({ majorName, provinceCode, universities }) => {
  const [selectedUniId, setSelectedUniId] = useState<string>(
    universities[0]?.id ?? ''
  );

  useEffect(() => {
    setSelectedUniId(universities[0]?.id ?? '');
  }, [majorName, universities]);

  if (universities.length === 0) return null;

  const prov = PROVINCE_MAP[provinceCode];
  const chosenUni =
    universities.find((u) => u.id === selectedUniId) ?? universities[0];
  const portal = getUniversityAdmissionPortal(chosenUni.id, chosenUni.name);
  const cutoffs = getUniversityCutoffsByProvince(chosenUni.id, provinceCode);
  const latestCutoff = cutoffs.year2026 ?? cutoffs.year2025;

  return (
    <div className="mt-3 p-3 rounded-xl bg-gradient-to-br from-indigo-50/60 via-white to-slate-50 border border-indigo-200/80 space-y-2">
      <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
        <Building className="w-3.5 h-3.5 text-indigo-600" />
        查看目标高校「{majorName}」{prov.name}历年实录分与官网
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <select
          value={chosenUni.id}
          onChange={(e) => setSelectedUniId(e.target.value)}
          className="flex-1 min-w-[160px] text-xs bg-white border border-slate-200 rounded-lg px-2 py-1.5 text-slate-800 outline-none focus:border-indigo-400"
        >
          {universities.map((u) => (
            <option key={u.id} value={u.id}>
              {u.isFlagship ? `★ ${u.name}（王牌）` : u.name}
            </option>
          ))}
        </select>

        <a
          href={portal.url}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition"
        >
          <span>{chosenUni.shortName}本科招生网</span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>

        <a
          href={getOfficialScoreLookupUrl(chosenUni.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition"
        >
          <span>阳光高考</span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
      </div>

      {latestCutoff && latestCutoff.groups.length > 0 && (
        <div className="p-2 rounded-lg bg-emerald-50/70 border border-emerald-200/80 text-[11px] text-emerald-950 space-y-1">
          <div className="font-bold">
            {latestCutoff.year} {prov.name}实录参考（{chosenUni.shortName}）：
          </div>
          <div className="flex flex-wrap gap-1.5">
            {latestCutoff.groups.slice(0, 4).map((g, i) => (
              <span
                key={`${g.groupCode}-${i}`}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white border border-emerald-200 text-[10px] font-semibold text-slate-800"
              >
                <span className="text-indigo-700">{g.groupCode}</span>
                <span className="text-slate-400">({g.subjectReq})</span>
                <strong className="text-emerald-800">{g.minScore}分</strong>
              </span>
            ))}
          </div>
          <div className="text-[10px] text-emerald-800/80">
            点击上方「{chosenUni.name}」标签可切换 2026 / 2025 实录明细表。
          </div>
        </div>
      )}

      {(!latestCutoff || latestCutoff.groups.length === 0) && (
        <p className="text-[10px] text-slate-500 leading-relaxed">
          {latestCutoff?.highlightNote
            ? latestCutoff.highlightNote
            : `进入官网「历年分数」后筛选「${prov.name}」与「${majorName}」即可查看 2026 / 2025 及往年官方实录分。`}
        </p>
      )}
    </div>
  );
};
