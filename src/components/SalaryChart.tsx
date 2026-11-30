import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { ProvinceCode, SalaryPoint } from '../types/graph';
import {
  estimateAfterTaxWan,
  formatMonthlyFromAnnualWan,
} from '../utils/salaryCalc';
import { PROVINCE_MAP } from '../data/provinceProfiles';

interface SalaryChartProps {
  data: SalaryPoint[];
  height?: number;
  provinceCode?: ProvinceCode;
}

export const SalaryChart: React.FC<SalaryChartProps> = ({
  data,
  height = 225,
  provinceCode = 'beijing',
}) => {
  const [taxMode, setTaxMode] = useState<'gross' | 'net'>('gross');
  const prov = PROVINCE_MAP[provinceCode];

  const displayData = useMemo(() => {
    if (taxMode === 'gross') return data;
    return data.map((pt) => ({
      ...pt,
      low: estimateAfterTaxWan(pt.low, prov.annualSocialCapYuan),
      median: estimateAfterTaxWan(pt.median, prov.annualSocialCapYuan),
      high: estimateAfterTaxWan(pt.high, prov.annualSocialCapYuan),
    }));
  }, [data, taxMode, prov.annualSocialCapYuan]);

  const freshMed = displayData[0]?.median ?? 0;
  const mid5Med = displayData[2]?.median ?? 0;
  const tenMed = displayData[4]?.median ?? 0;

  return (
    <div className="w-full space-y-2.5">
      {/* Pre-tax vs Beijing After-tax Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-semibold text-slate-600">
          {taxMode === 'gross'
            ? '当前口径：2025–2026 税前年薪总包'
            : `当前口径：按${prov.name}五险一金上限+个税后现金到手`}
        </span>
        <div className="flex items-center gap-0.5 bg-slate-200/80 p-0.5 rounded-lg">
          <button
            onClick={() => setTaxMode('gross')}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
              taxMode === 'gross'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            税前总包
          </button>
          <button
            onClick={() => setTaxMode('net')}
            className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition ${
              taxMode === 'net'
                ? 'bg-white text-teal-800 shadow-sm'
                : 'text-slate-600'
            }`}
          >
            {prov.name}税后到手
          </button>
        </div>
      </div>

      {/* Quick Monthly-Pay Reality Strip */}
      <div className="grid grid-cols-3 gap-1.5 text-center">
        {[
          { label: '应届中位', val: freshMed, cls: 'text-slate-800' },
          { label: '3-5年中位', val: mid5Med, cls: 'text-teal-700' },
          { label: '10年+中位', val: tenMed, cls: 'text-amber-700' },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white rounded-lg px-2 py-1.5 border border-slate-200/80"
          >
            <div className="text-[10px] text-slate-500">{item.label}</div>
            <div className={`text-xs font-extrabold ${item.cls}`}>
              ~{item.val}万/年
            </div>
            <div className="text-[10px] text-slate-500">
              ≈ {formatMonthlyFromAnnualWan(item.val)}
            </div>
          </div>
        ))}
      </div>

      <div style={{ width: '100%', height }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={displayData}
            margin={{ top: 10, right: 12, left: -14, bottom: 0 }}
          >
            <defs>
              <linearGradient id="gradHigh" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.28} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradMedian" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0d9488" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#0d9488" stopOpacity={0.04} />
              </linearGradient>
              <linearGradient id="gradLow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#64748b" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#64748b" stopOpacity={0.01} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#e2e8f0"
              vertical={false}
            />
            <XAxis
              dataKey="stage"
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={{ stroke: '#cbd5e1' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fill: '#64748b' }}
              axisLine={false}
              tickLine={false}
              unit="万"
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                borderColor: '#e2e8f0',
                borderRadius: '10px',
                boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.12)',
                fontSize: '12px',
              }}
              formatter={(value: number, name: string) => [
                `约 ${value} 万/年 (≈${formatMonthlyFromAnnualWan(value)})`,
                name,
              ]}
            />
            <Legend
              wrapperStyle={{ fontSize: '11px', paddingTop: '6px' }}
              iconType="circle"
            />
            <Area
              type="monotone"
              dataKey="high"
              name="头部前5–10%"
              stroke="#d97706"
              strokeWidth={2}
              fill="url(#gradHigh)"
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="median"
              name="行业主流中位"
              stroke="#0d9488"
              strokeWidth={2.5}
              fill="url(#gradMedian)"
              activeDot={{ r: 5 }}
            />
            <Area
              type="monotone"
              dataKey="low"
              name="普通企/二三线"
              stroke="#64748b"
              strokeWidth={1.6}
              strokeDasharray="4 4"
              fill="url(#gradLow)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <p className="text-[10px] text-slate-400 leading-relaxed">
        口径说明：参考北京市人社局企业薪酬调查中位数、国家统计局分行业平均工资及 2025–2026 公开招聘区间务实校准（已挤出 2021 巅峰泡沫）；“头部前5–10%”仅代表顶级大厂/稀缺专家，绝非平均水平。北京税后口径按五险一金个人约 22.5%（含封顶）与 7 级累进个税估算（双边公积金仍归个人账户）。
      </p>
    </div>
  );
};
