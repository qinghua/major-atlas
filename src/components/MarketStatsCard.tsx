import React from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from 'recharts';
import { Users, BarChart3, PieChart, TrendingUp, Briefcase } from 'lucide-react';
import { MajorMarketStats, CareerMarketStats } from '../types/graph';

const formatEnrollment = (count: number): string => {
  if (count >= 10000) {
    return `${(count / 10000).toFixed(count >= 100000 ? 1 : 2).replace(/\.0$/, '')}万人`;
  }
  return `${count.toLocaleString()}人`;
};

const formatYAxisEnroll = (val: number): string => {
  if (val >= 10000) return `${(val / 10000).toFixed(1).replace(/\.0$/, '')}万`;
  if (val >= 1000) return `${(val / 1000).toFixed(1).replace(/\.0$/, '')}千`;
  return `${val}`;
};

const MAJOR_TREND_BADGE: Record<MajorMarketStats['trendTag'], string> = {
  扩招明显: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  高位稳健: 'bg-sky-100 text-sky-800 border-sky-200',
  小众稳定: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  缩招调整: 'bg-rose-100 text-rose-800 border-rose-200',
};

const DEST_COLORS: Record<
  MajorMarketStats['destinationMix'][number]['category'],
  { bar: string; dot: string }
> = {
  mainstream: { bar: 'bg-emerald-500', dot: 'bg-emerald-500' },
  pivot: { bar: 'bg-sky-500', dot: 'bg-sky-500' },
  niche: { bar: 'bg-amber-500', dot: 'bg-amber-500' },
  other: { bar: 'bg-slate-300', dot: 'bg-slate-400' },
};

export const MajorMarketStatsCard: React.FC<{ stats?: MajorMarketStats }> = ({
  stats,
}) => {
  if (!stats) return null;

  const first = stats.enrollmentTrend[0]?.count ?? 1;
  const last = stats.enrollmentTrend[stats.enrollmentTrend.length - 1]?.count ?? first;
  const pctChange = Math.round(((last - first) / Math.max(first, 1)) * 100);
  const changeLabel = `${pctChange >= 0 ? '+' : ''}${pctChange}%`;

  return (
    <div className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-white via-teal-50/30 to-slate-50 p-4 space-y-3.5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
          <BarChart3 className="w-4 h-4 text-teal-600" />
          招生体量、历年趋势与毕业真实去向
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
            MAJOR_TREND_BADGE[stats.trendTag]
          }`}
        >
          {stats.trendTag} ({changeLabel})
        </span>
      </div>

      {/* Key metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
          <div className="text-[10px] text-slate-500 flex items-center gap-1">
            <Users className="w-3 h-3 text-teal-600" />
            全国本科年招生
          </div>
          <div className="font-bold text-slate-900 mt-0.5 leading-snug">
            {stats.annualEnrollmentSummary}
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
          <div className="text-[10px] text-slate-500">全国本科招生占比</div>
          <div className="font-bold text-teal-800 mt-0.5 leading-snug">
            {stats.nationalShare}
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80">
          <div className="text-[10px] text-slate-500">高校布点规模</div>
          <div className="font-bold text-slate-800 mt-0.5 leading-snug">
            {stats.openingColleges}
          </div>
        </div>
      </div>

      {/* 2019-2025 Enrollment Trend Bar Chart */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-700">
            2019–2025 全国本科招生量级趋势（参考估算）
          </span>
          <span className="text-[10px] text-slate-400">人/年</span>
        </div>
        <div className="w-full h-36">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={stats.enrollmentTrend}
              margin={{ top: 6, right: 8, left: -10, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11, fill: '#475569' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tickFormatter={formatYAxisEnroll}
                tick={{ fontSize: 10, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  borderRadius: '10px',
                  borderColor: '#e2e8f0',
                  fontSize: '11px',
                }}
                formatter={(val: number) => [formatEnrollment(val), '估算年招生']}
              />
              <Bar
                dataKey="count"
                fill={stats.trendTag === '缩招调整' ? '#e11d48' : '#0d9488'}
                radius={[6, 6, 0, 0]}
                maxBarSize={36}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed mt-2">
          {stats.trendNote}
        </p>
      </div>

      {/* Graduation Destination Mix Stacked Bar */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <span className="text-[11px] font-bold text-slate-800 flex items-center gap-1 shrink-0">
            <PieChart className="w-3.5 h-3.5 text-emerald-600" />
            毕业真实去向结构（参考比例）
          </span>
          <span className="text-[10px] text-slate-400">
            绿=主流 · 蓝=转行 · 橙=跨界
          </span>
        </div>

        {/* Stacked bar */}
        <div className="w-full h-3.5 rounded-full overflow-hidden flex bg-slate-100">
          {stats.destinationMix.map((slice, idx) => (
            <div
              key={idx}
              style={{ width: `${slice.pct}%` }}
              className={`${DEST_COLORS[slice.category].bar} h-full border-r border-white/60 last:border-r-0`}
              title={`${slice.label}: 约${slice.pct}%`}
            />
          ))}
        </div>

        {/* Legend list (full-width rows so Chinese labels never truncate inside 450px drawer) */}
        <div className="space-y-1 pt-0.5">
          {stats.destinationMix.map((slice, idx) => (
            <div
              key={idx}
              className="flex items-center justify-between gap-2 text-[11px] px-2.5 py-1 rounded-lg bg-slate-50"
            >
              <span className="flex items-center gap-1.5 text-slate-700 min-w-0">
                <span
                  className={`w-2 h-2 rounded-full shrink-0 ${
                    DEST_COLORS[slice.category].dot
                  }`}
                />
                <span>{slice.label}</span>
              </span>
              <span className="font-bold text-slate-900 shrink-0">
                ~{slice.pct}%
              </span>
            </div>
          ))}
        </div>
      </div>

      <p className="text-[10px] text-slate-400 leading-snug">
        注：以上招生量级、历年趋势与去向比例为基于教育部布点与高校就业质量报告综合估算的宏观参考，帮助建立供需体感；具体志愿填报请以当年各省考试院公布计划为准。
      </p>
    </div>
  );
};

const CAREER_DEMAND_BADGE: Record<CareerMarketStats['demandTrendTag'], string> = {
  爆发增长: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  稳健扩张: 'bg-sky-100 text-sky-800 border-sky-200',
  高位分化: 'bg-amber-100 text-amber-800 border-amber-200',
  周期收缩: 'bg-rose-100 text-rose-800 border-rose-200',
};

export const CareerMarketStatsCard: React.FC<{ stats?: CareerMarketStats }> = ({
  stats,
}) => {
  if (!stats) return null;

  const lastIdx =
    stats.demandTrend[stats.demandTrend.length - 1]?.index ?? 100;
  const delta = lastIdx - 100;
  const deltaLabel = `较2019年 ${delta >= 0 ? '+' : ''}${delta}%`;
  const strokeColor =
    stats.demandTrendTag === '周期收缩'
      ? '#e11d48'
      : stats.demandTrendTag === '高位分化'
      ? '#d97706'
      : '#0d9488';

  return (
    <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-br from-white via-amber-50/30 to-slate-50 p-4 space-y-3.5 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
          <Briefcase className="w-4 h-4 text-amber-600" />
          从业人数、岗位体量与 2019–2025 需求趋势
        </div>
        <span
          className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
            CAREER_DEMAND_BADGE[stats.demandTrendTag]
          }`}
        >
          {stats.demandTrendTag} ({deltaLabel})
        </span>
      </div>

      {/* Key metrics */}
      <div className="space-y-2 text-xs">
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-start justify-between gap-2">
          <span className="text-slate-500 shrink-0">全国从业规模</span>
          <span className="font-bold text-slate-900 text-right">
            {stats.workforceSize}
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-start justify-between gap-2">
          <span className="text-slate-500 shrink-0">年岗位招聘池</span>
          <span className="font-bold text-amber-900 text-right">
            {stats.annualOpenings}
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-slate-200/80 flex items-start justify-between gap-2">
          <span className="text-slate-500 shrink-0">竞争烈度画像</span>
          <span className="font-semibold text-slate-800 text-right">
            {stats.competitionRatio}
          </span>
        </div>
      </div>

      {/* 2019-2025 Demand Index Area Chart */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
            2019–2025 招聘岗位热度指数（以2019年=100）
          </span>
        </div>
        <div className="w-full h-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={stats.demandTrend}
              margin={{ top: 8, right: 12, left: -16, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="year"
                tick={{ fontSize: 11, fill: '#475569' }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 10, fill: '#64748b' }}
                axisLine={false}
                tickLine={false}
              />
              <ReferenceLine
                y={100}
                stroke="#94a3b8"
                strokeDasharray="3 3"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  borderRadius: '10px',
                  borderColor: '#e2e8f0',
                  fontSize: '11px',
                }}
                formatter={(val: number) => [
                  `${val} (${val >= 100 ? '+' : ''}${val - 100}%)`,
                  '相对2019年需求指数',
                ]}
              />
              <Area
                type="monotone"
                dataKey="index"
                stroke={strokeColor}
                fill={strokeColor}
                fillOpacity={0.14}
                strokeWidth={2.5}
                dot={{ r: 4, fill: strokeColor }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="text-[11px] text-slate-600 leading-relaxed mt-2">
          {stats.trendNote}
        </p>
      </div>

      <p className="text-[10px] text-slate-400 leading-snug">
        注：从业规模与招聘热度指数为基于行业白皮书与公开招聘趋势估算的量级参考，帮助区分“百万级大盘”与“数千人袖珍精英池”。
      </p>
    </div>
  );
};
