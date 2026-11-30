import React from 'react';
import {
  Target,
  ExternalLink,
  AlertCircle,
  Award,
  Layers,
} from 'lucide-react';
import { ProvinceCode, University } from '../types/graph';
import { getOfficialScoreLookupUrl } from '../data/beijingGaokaoData';
import {
  classifyProvinceMatchTier,
  estimateProvinceRankFromScore,
  getUniversityProvinceAdmission,
  PROVINCE_MAP,
} from '../data/provinceProfiles';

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

      {/* Official Lookup Links */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px]">
        <span className="text-slate-400">
          历年精准专业分请以官方公布为准：
        </span>
        <div className="flex items-center gap-2">
          <a
            href={getOfficialScoreLookupUrl(university.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-indigo-700 hover:text-indigo-900 underline underline-offset-2"
          >
            阳光高考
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
  );
};
