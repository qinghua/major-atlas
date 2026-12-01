import React, { useEffect, useState } from 'react';
import {
  Target,
  ExternalLink,
  AlertCircle,
  Award,
  Layers,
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
import { getUniversityAdmissionPortal } from '../data/universityAdmissionPortals';

const MATCH_BADGE = {
  冲: 'bg-rose-100 text-rose-800 border-rose-300',
  稳: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  保: 'bg-sky-100 text-sky-800 border-sky-300',
};

export const UniAdmissionCard: React.FC<{
  university: University;
  provinceCode?: ProvinceCode;
  targetScore?: number | null;
}> = ({ university, provinceCode = 'beijing', targetScore }) => {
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

      {/* Pure Official Admission Portals (.edu.cn / chsi.com.cn / Provincial Exam Authority) */}
      <div className="p-3 rounded-xl bg-white border border-indigo-200/90 space-y-2">
        <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
          <Building className="w-3.5 h-3.5 text-indigo-600" />
          官方分专业历年录取分查询入口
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
          」筛选即可查阅 2025 年及往年各专业实际录取分（2026
          年分专业线将于 2026 年 8–9 月录取结束后发布）。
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

  return (
    <div className="mt-3 p-3 rounded-xl bg-gradient-to-br from-indigo-50/60 via-white to-slate-50 border border-indigo-200/80 space-y-2">
      <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
        <Building className="w-3.5 h-3.5 text-indigo-600" />
        去目标高校官方招生网查「{majorName}」分省真分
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

      <p className="text-[10px] text-slate-500 leading-relaxed">
        进入官网「历年分数」后筛选「{prov.name}」与「{majorName}」即可查看
        2025 及往年官方实录分（2026 年分专业线将于 8–9 月录取结束后更新）。
      </p>
    </div>
  );
};
