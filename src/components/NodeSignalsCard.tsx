import React from 'react';
import {
  Radio,
  ExternalLink,
  AlertTriangle,
  TrendingUp,
  Shuffle,
  Calendar,
  ArrowRight,
  Bookmark,
} from 'lucide-react';
import { NodeType, SignalSentiment, TrendSignal } from '../types/graph';
import { getSignalsForNode } from '../data/trendSignals';

const SENTIMENT_META: Record<
  SignalSentiment,
  { badge: string; border: string; icon: React.ReactNode }
> = {
  '风险/收缩警示': {
    badge: 'bg-rose-100 text-rose-800 border-rose-200',
    border: 'border-rose-200/80 bg-rose-50/35',
    icon: <AlertTriangle className="w-3 h-3 text-rose-600" />,
  },
  '红利/扩张信号': {
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    border: 'border-emerald-200/80 bg-emerald-50/35',
    icon: <TrendingUp className="w-3 h-3 text-emerald-600" />,
  },
  '规则/结构剧变': {
    badge: 'bg-amber-100 text-amber-900 border-amber-200',
    border: 'border-amber-200/80 bg-amber-50/35',
    icon: <Shuffle className="w-3 h-3 text-amber-600" />,
  },
};

export const NodeSignalsCard: React.FC<{
  type: NodeType;
  id: string;
  customSignals: TrendSignal[];
  onOpenSignalsTab?: () => void;
}> = ({ type, id, customSignals, onOpenSignalsTab }) => {
  const signals = getSignalsForNode(type, id, customSignals);

  if (signals.length === 0) return null;

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3 shadow-sm">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-900">
          <Radio className="w-4 h-4 text-rose-600" />
          关联现实风向标 · 按时间倒序 ({signals.length})
        </div>
        {onOpenSignalsTab && (
          <button
            onClick={onOpenSignalsTab}
            className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-indigo-700 hover:text-indigo-900"
          >
            全部动态 / 贴剪报
            <ArrowRight className="w-3 h-3" />
          </button>
        )}
      </div>

      <div className="space-y-2.5">
        {signals.map((sig) => {
          const meta = SENTIMENT_META[sig.sentiment];
          return (
            <div
              key={sig.id}
              className={`rounded-xl border p-3 space-y-1.5 text-xs ${meta.border}`}
            >
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white text-slate-700 border border-slate-200">
                    <Calendar className="w-2.5 h-2.5 text-slate-400" />
                    {sig.date}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${meta.badge}`}
                  >
                    {meta.icon}
                    {sig.sentiment}
                  </span>
                  {sig.isCustom && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800">
                      <Bookmark className="w-2.5 h-2.5" />
                      家长剪报
                    </span>
                  )}
                </div>
                {sig.sourceUrl && (
                  <a
                    href={sig.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-0.5 text-[10px] text-indigo-700 hover:underline"
                  >
                    原文
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>

              <div className="font-bold text-slate-900 leading-snug">
                {sig.title}
              </div>

              <p className="text-[11px] text-slate-700 leading-relaxed">
                {sig.factSummary}
              </p>

              <div className="text-[11px] text-indigo-950 bg-white/85 rounded-lg px-2.5 py-1.5 border border-slate-200/80 leading-relaxed">
                <span className="font-bold text-indigo-700">升学与生涯启示：</span>
                {sig.takeawayForGrade10}
              </div>

              <div className="text-[10px] text-slate-400">
                来源：{sig.source}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
