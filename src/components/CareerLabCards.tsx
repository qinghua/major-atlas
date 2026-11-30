import React from 'react';
import {
  Layers,
  FlaskConical,
  Clock,
  Wallet,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowRightLeft,
} from 'lucide-react';
import {
  CareerCapital,
  CheapTest,
  CheapTestOutcome,
  CheapTestRecord,
} from '../types/graph';

const VERDICT_STYLE: Record<CareerCapital['verdictTag'], string> = {
  高资本跳板: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  硬核专精壁垒: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  稳健保底型: 'bg-sky-100 text-sky-800 border-sky-200',
  路径较窄需谨慎: 'bg-amber-100 text-amber-900 border-amber-200',
};

const ScoreDots: React.FC<{
  label: string;
  value: number;
  hint: string;
  barColor: string;
}> = ({ label, value, hint, barColor }) => (
  <div className="space-y-1">
    <div className="flex items-center justify-between text-[11px]">
      <span className="font-medium text-slate-700">
        {label}
        <span className="text-[10px] text-slate-400 ml-1">({hint})</span>
      </span>
      <span className="font-bold text-slate-800">{value} / 5</span>
    </div>
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <div
          key={n}
          className={`h-1.5 flex-1 rounded-full ${
            n <= value ? barColor : 'bg-slate-200/80'
          }`}
        />
      ))}
    </div>
  </div>
);

export const CareerCapitalCard: React.FC<{
  capital?: CareerCapital;
  subjectLabel?: string;
}> = ({ capital, subjectLabel = '职业资本与可迁移性' }) => {
  if (!capital) return null;

  return (
    <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/60 via-white to-teal-50/40 p-3.5 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
          <Layers className="w-3.5 h-3.5 text-indigo-600" />
          {subjectLabel}
        </div>
        <span
          className={`text-[10px] px-2 py-0.5 rounded-full border font-bold ${
            VERDICT_STYLE[capital.verdictTag]
          }`}
        >
          {capital.verdictTag}
        </span>
      </div>

      <p className="text-xs text-slate-700 leading-relaxed">
        {capital.capitalSummary}
      </p>

      <div className="space-y-2 bg-white/90 rounded-xl p-2.5 border border-slate-200/70">
        <ScoreDots
          label="技能可迁移度"
          hint="跨行业通用"
          value={capital.transferability}
          barColor="bg-teal-500"
        />
        <ScoreDots
          label="履历/资格背书力"
          hint="名校/证照壁垒"
          value={capital.credentialPower}
          barColor="bg-indigo-500"
        />
        <ScoreDots
          label="进退宽度与退路"
          hint="抗行业波动"
          value={capital.optionality}
          barColor="bg-amber-500"
        />
      </div>

      <div>
        <div className="text-[11px] font-semibold text-slate-500 mb-1.5 flex items-center gap-1">
          <ArrowRightLeft className="w-3 h-3 text-teal-600" />
          最现实的顺滑切换 / 退路方向
        </div>
        <div className="flex flex-wrap gap-1.5">
          {capital.bestPivots.map((pivot) => (
            <span
              key={pivot}
              className="px-2 py-0.5 text-[11px] rounded-md bg-white border border-indigo-200/80 text-indigo-900 font-medium"
            >
              {pivot}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const OUTCOME_OPTIONS: {
  key: CheapTestOutcome;
  label: string;
  activeCls: string;
}[] = [
  {
    key: 'todo',
    label: '加入周末试水',
    activeCls: 'bg-indigo-600 text-white border-indigo-600',
  },
  {
    key: 'fit',
    label: '试过·很有感觉',
    activeCls: 'bg-emerald-600 text-white border-emerald-600',
  },
  {
    key: 'meh',
    label: '试过·感觉一般',
    activeCls: 'bg-amber-500 text-white border-amber-500',
  },
  {
    key: 'avoid',
    label: '试过·果断劝退',
    activeCls: 'bg-rose-600 text-white border-rose-600',
  },
];

export const CheapTestCard: React.FC<{
  nodeType: 'major' | 'career';
  nodeId: string;
  test?: CheapTest;
  record?: CheapTestRecord;
  onSetOutcome?: (
    type: 'major' | 'career',
    id: string,
    outcome: CheapTestOutcome | null
  ) => void;
  onSaveReflection?: (
    type: 'major' | 'career',
    id: string,
    reflection: string
  ) => void;
}> = ({
  nodeType,
  nodeId,
  test,
  record,
  onSetOutcome,
  onSaveReflection,
}) => {
  if (!test) return null;

  return (
    <div className="rounded-2xl border border-teal-200/80 bg-gradient-to-br from-teal-50/70 via-white to-emerald-50/40 p-3.5 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-bold text-teal-900">
            <FlaskConical className="w-3.5 h-3.5 text-teal-600" />
            高一低成本试错实验（别空想，先亲测）
          </div>
          <div className="text-sm font-bold text-slate-900 mt-1">
            {test.title}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 text-[11px]">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-teal-200/80 text-teal-800 font-medium">
          <Clock className="w-3 h-3" /> {test.duration}
        </span>
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium">
          <Wallet className="w-3 h-3" /> {test.cost}
        </span>
      </div>

      <ol className="space-y-1.5 bg-white/90 rounded-xl p-2.5 border border-slate-200/70">
        {test.actionSteps.map((step, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
          >
            <span className="w-4 h-4 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <div className="p-2.5 rounded-xl bg-emerald-50/80 border border-emerald-200/70">
          <div className="text-[11px] font-bold text-emerald-800 flex items-center gap-1 mb-0.5">
            <CheckCircle2 className="w-3 h-3 shrink-0" />
            适合信号 (高匹配度)
          </div>
          <p className="text-[11px] text-slate-700 leading-relaxed">
            {test.greenSignal}
          </p>
        </div>
        <div className="p-2.5 rounded-xl bg-rose-50/80 border border-rose-200/70">
          <div className="text-[11px] font-bold text-rose-800 flex items-center gap-1 mb-0.5">
            <AlertTriangle className="w-3 h-3 shrink-0" />
            劝退信号 (谨防滤镜)
          </div>
          <p className="text-[11px] text-slate-700 leading-relaxed">
            {test.redSignal}
          </p>
        </div>
      </div>

      {onSetOutcome && (
        <div className="pt-2 border-t border-teal-200/60 space-y-2">
          <div className="text-[11px] font-semibold text-slate-600 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-teal-600" />
              记录我的试水状态（同步至「规划笔记」）：
            </span>
            {record && (
              <button
                onClick={() => onSetOutcome(nodeType, nodeId, null)}
                className="text-[10px] text-slate-400 hover:text-rose-600 underline"
              >
                清除标记
              </button>
            )}
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {OUTCOME_OPTIONS.map((opt) => {
              const active = record?.outcome === opt.key;
              return (
                <button
                  key={opt.key}
                  onClick={() =>
                    onSetOutcome(nodeType, nodeId, active ? null : opt.key)
                  }
                  className={`px-2 py-1.5 rounded-lg text-[11px] font-semibold border transition ${
                    active
                      ? opt.activeCls
                      : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300 hover:bg-teal-50/40'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {record && onSaveReflection && (
            <input
              type="text"
              value={record.reflection ?? ''}
              onChange={(e) =>
                onSaveReflection(nodeType, nodeId, e.target.value)
              }
              placeholder="一句真实体感记录（如：写通 Python 统计后超有成就感，决定继续深入）..."
              className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white text-[11px] text-slate-700 outline-none focus:border-teal-400"
            />
          )}
        </div>
      )}
    </div>
  );
};
