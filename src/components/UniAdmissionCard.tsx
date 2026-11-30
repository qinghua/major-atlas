import React from 'react';
import {
  Target,
  ExternalLink,
  AlertCircle,
  Award,
  Layers,
} from 'lucide-react';
import { University } from '../types/graph';
import {
  classifyBeijingMatchTier,
  estimateBeijingRankFromScore,
  getOfficialScoreLookupUrl,
} from '../data/beijingGaokaoData';

const MATCH_BADGE = {
  冲: 'bg-rose-100 text-rose-800 border-rose-300',
  稳: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  保: 'bg-sky-100 text-sky-800 border-sky-300',
};

export const UniAdmissionCard: React.FC<{
  university: University;
  beijingTargetScore?: number | null;
}> = ({ university, beijingTargetScore }) => {
  const adm = university.admission;
  if (!adm) return null;

  const studentRank = beijingTargetScore
    ? estimateBeijingRankFromScore(beijingTargetScore)
    : null;
  const matchTier = studentRank
    ? classifyBeijingMatchTier(studentRank, university)
    : null;

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-white via-indigo-50/30 to-slate-50 p-4 space-y-3 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
          <Target className="w-4 h-4 text-indigo-600" />
          录取排位区间、校内分差与北京参考
        </div>
        <div className="flex items-center gap-1.5">
          {matchTier && beijingTargetScore && (
            <span
              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${MATCH_BADGE[matchTier]}`}
            >
              按北京{beijingTargetScore}分：{matchTier}一{matchTier}
            </span>
          )}
          <span
            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
              adm.beijingVerified
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : 'bg-slate-100 text-slate-600 border-slate-200'
            }`}
          >
            {adm.beijingVerified ? '北京24-25线核验' : '梯队估算参考'}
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
            北京物化组参考分 & 位次
          </div>
          <div className="font-bold text-indigo-950 mt-0.5 leading-snug">
            {adm.beijingScoreRef}
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            约北京市 {adm.beijingRankMin.toLocaleString()}–
            {adm.beijingRankMax.toLocaleString()} 名
          </div>
        </div>
      </div>

      {/* Intra-school Major Spread Warning */}
      <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs space-y-1">
        <div className="flex items-center justify-between gap-2">
          <span className="font-bold text-amber-950 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            校内热门 vs 最低投档专业分差
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-white text-amber-900 border border-amber-200 shrink-0">
            {adm.majorSpread}
          </span>
        </div>
        <p className="text-slate-700 leading-relaxed">{adm.majorSpreadNote}</p>
      </div>

      {/* Beijing Group Strategy Note */}
      <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 text-xs">
        <div className="font-bold text-slate-800 flex items-center gap-1 mb-0.5">
          <Layers className="w-3.5 h-3.5 text-teal-600" />
          北京「院校专业组」选科与志愿提醒
        </div>
        <p className="text-slate-600 leading-relaxed">{adm.beijingGroupNote}</p>
      </div>

      {/* Authoritative Official Lookup Buttons */}
      <div className="flex flex-wrap items-center gap-2 pt-0.5">
        <a
          href={getOfficialScoreLookupUrl(university.name)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-indigo-600 hover:bg-indigo-700 text-white transition shadow-sm"
        >
          <ExternalLink className="w-3 h-3" />
          阳光高考查精确分专业线
        </a>
        <a
          href="https://www.bjeea.cn/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 transition"
        >
          <ExternalLink className="w-3 h-3 text-slate-500" />
          北京教育考试院
        </a>
      </div>

      <p className="text-[10px] text-slate-400 leading-snug">
        注：各年试题难易会导致绝对分波动 10–25 分，高一规划请优先盯紧“全省/全市位次”，正式报志愿务必以北京教育考试院当年《招生专业目录》为准。
      </p>
    </div>
  );
};
