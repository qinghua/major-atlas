import React, { useEffect, useState } from 'react';
import {
  Target,
  ExternalLink,
  AlertCircle,
  Award,
  Layers,
  Search,
  Building,
} from 'lucide-react';
import { ProvinceCode, University } from '../types/graph';
import { getOfficialScoreLookupUrl } from '../data/beijingGaokaoData';
import {
  classifyProvinceMatchTier,
  estimateProvinceRankFromScore,
  getUniversityProvinceAdmission,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import {
  getMajorScoreSearchUrl,
  getUniversityAdmissionPortal,
  ScoreQueryYear,
} from '../data/universityAdmissionPortals';

const MATCH_BADGE = {
  冲: 'bg-rose-100 text-rose-800 border-rose-300',
  稳: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  保: 'bg-sky-100 text-sky-800 border-sky-300',
};

export interface AvailableMajorOption {
  id: string;
  name: string;
  isFlagship?: boolean;
}

export const UniAdmissionCard: React.FC<{
  university: University;
  provinceCode?: ProvinceCode;
  targetScore?: number | null;
  availableMajors?: AvailableMajorOption[];
}> = ({
  university,
  provinceCode = 'beijing',
  targetScore,
  availableMajors = [],
}) => {
  const [selectedMajorName, setSelectedMajorName] = useState<string>('');
  const [queryYear, setQueryYear] = useState<ScoreQueryYear>('2025');

  useEffect(() => {
    setSelectedMajorName('');
  }, [university.id]);

  const adm = university.admission;
  const provAdm = getUniversityProvinceAdmission(university, provinceCode);
  if (!adm || !provAdm) return null;

  const prov = PROVINCE_MAP[provinceCode];
  const portal = getUniversityAdmissionPortal(university.id, university.name);
  const studentRank = targetScore
    ? estimateProvinceRankFromScore(provinceCode, targetScore)
    : null;
  const matchTier = studentRank
    ? classifyProvinceMatchTier(studentRank, university, provinceCode)
    : null;

  const searchUrl = getMajorScoreSearchUrl({
    provinceName: prov.name,
    universityName: university.name,
    majorName: selectedMajorName || undefined,
    year: queryYear,
  });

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

      {/* Plan A: Official Major-Level Score Direct Launcher (2025 / 2026) */}
      <div className="p-3 rounded-xl bg-white border border-indigo-200/90 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
            <Building className="w-3.5 h-3.5 text-indigo-600" />
            查该校分专业历年录取分（官方直达）
          </div>
          <div className="inline-flex items-center rounded-lg bg-slate-100 p-0.5 border border-slate-200/80">
            {(['2025', '2026'] as const).map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setQueryYear(yr)}
                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
                  queryYear === yr
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {yr}年
              </button>
            ))}
          </div>
        </div>

        {/* Major Picker */}
        {availableMajors.length > 0 && (
          <div className="flex items-center gap-2">
            <label className="text-[11px] font-medium text-slate-500 shrink-0">
              指定专业：
            </label>
            <select
              value={selectedMajorName}
              onChange={(e) => setSelectedMajorName(e.target.value)}
              className="flex-1 min-w-0 text-xs bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-800 outline-none focus:border-indigo-400"
            >
              <option value="">全部专业（查全校分专业录取表）</option>
              {availableMajors.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.isFlagship ? `★ ${m.name}（王牌）` : m.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap gap-2">
          <a
            href={portal.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition"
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
            href={searchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-[155px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 transition"
          >
            <Search className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">
              直查 {prov.name}·{selectedMajorName || '各专业'} {queryYear}分
            </span>
            <ExternalLink className="w-3 h-3 shrink-0" />
          </a>
        </div>

        {/* Honest Year Note & Official Backup Portals */}
        <p className="text-[11px] text-slate-500 leading-relaxed">
          {queryYear === '2025' ? (
            <>
              <strong>2025 年真分已公布</strong>：进入本科招生网「历年分数 /
              录取查询」按「{prov.name}」筛选即可查看各专业最低分与位次。
              {portal.note ? ` ${portal.note}。` : ''}
            </>
          ) : (
            <>
              <strong>2026 年分专业实际录取线</strong>将于 2026 年 8–9
              月高考集中录取结束后由本科招生网与{prov.name}
              考试院正式发布，当前建议结合 2025 年位次定位。
            </>
          )}
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-100 text-[11px]">
          <span className="text-slate-400">其他权威官方入口：</span>
          <div className="flex items-center gap-3">
            <a
              href={getOfficialScoreLookupUrl(university.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2"
            >
              阳光高考官方档案
              <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href={prov.examAuthorityUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-teal-700 hover:text-teal-900 underline underline-offset-2"
            >
              {prov.examAuthorityName}
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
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
 * 专业详情抽屉内的「查该专业在目标高校的历年分专业真分」直达栏
 */
export const MajorUniScoreLookupBar: React.FC<{
  majorName: string;
  provinceCode: ProvinceCode;
  universities: MajorUniOption[];
}> = ({ majorName, provinceCode, universities }) => {
  const [selectedUniId, setSelectedUniId] = useState<string>(
    universities[0]?.id ?? ''
  );
  const [queryYear, setQueryYear] = useState<ScoreQueryYear>('2025');

  useEffect(() => {
    setSelectedUniId(universities[0]?.id ?? '');
  }, [majorName, universities]);

  if (universities.length === 0) return null;

  const prov = PROVINCE_MAP[provinceCode];
  const chosenUni =
    universities.find((u) => u.id === selectedUniId) ?? universities[0];
  const portal = getUniversityAdmissionPortal(chosenUni.id, chosenUni.name);
  const searchUrl = getMajorScoreSearchUrl({
    provinceName: prov.name,
    universityName: chosenUni.name,
    majorName,
    year: queryYear,
  });

  return (
    <div className="mt-3 p-3 rounded-xl bg-gradient-to-br from-indigo-50/60 via-white to-teal-50/40 border border-indigo-200/80 space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
          <Search className="w-3.5 h-3.5 text-indigo-600" />
          查「{majorName}」在目标校的{prov.name}历年专业分
        </span>
        <div className="inline-flex items-center rounded-lg bg-white p-0.5 border border-slate-200">
          {(['2025', '2026'] as const).map((yr) => (
            <button
              key={yr}
              type="button"
              onClick={() => setQueryYear(yr)}
              className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
                queryYear === yr
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {yr}年
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <label className="text-[11px] font-medium text-slate-500 shrink-0">
          目标高校：
        </label>
        <select
          value={chosenUni.id}
          onChange={(e) => setSelectedUniId(e.target.value)}
          className="flex-1 min-w-0 text-xs bg-white border border-slate-200 rounded-lg px-2 py-1 text-slate-800 outline-none focus:border-indigo-400"
        >
          {universities.map((u) => (
            <option key={u.id} value={u.id}>
              {u.isFlagship ? `★ ${u.name}（王牌）` : u.name}
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-wrap gap-2">
        <a
          href={portal.url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition"
        >
          <span>{chosenUni.shortName}本科招生网</span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
        <a
          href={searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[155px] inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold bg-teal-50 hover:bg-teal-100 text-teal-800 border border-teal-200 transition"
        >
          <Search className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            直查 {prov.name}·{chosenUni.shortName} {queryYear}分
          </span>
          <ExternalLink className="w-3 h-3 shrink-0" />
        </a>
      </div>

      <p className="text-[10px] text-slate-500 leading-relaxed">
        {queryYear === '2025'
          ? `2025 年分专业真分已由各校本科招生网与${prov.examAuthorityName}公布；也可点击上方高校卡片查看该校校内分差预警。`
          : `2026 年分专业实际录取线将于 2026 年 8–9 月高考录取结束后更新，届时点击本科招生网即可第一时间查看。`}
      </p>
    </div>
  );
};
