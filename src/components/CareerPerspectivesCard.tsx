import React, { useState } from 'react';
import {
  Clock,
  ShieldAlert,
  TrendingUp,
  Cpu,
  KeyRound,
  MapPin,
  ChevronDown,
  ChevronUp,
  Compass,
  BatteryLow,
  Flame,
  Ban,
  Hourglass,
  Route,
} from 'lucide-react';
import { Career } from '../types/graph';

interface CareerPerspectivesCardProps {
  career: Career;
}

type CareerTab = 'day' | 'dark' | 'ladder' | 'ai' | 'entry' | 'life';

const BURNOUT_STYLES: Record<string, string> = {
  极高强度: 'bg-red-600 text-white border-red-700',
  隐性高压: 'bg-orange-100 text-orange-900 border-orange-300',
  枯燥内耗: 'bg-amber-100 text-amber-900 border-amber-300',
  相对温和: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

export const CareerPerspectivesCard: React.FC<CareerPerspectivesCardProps> = ({
  career,
}) => {
  const [activeTab, setActiveTab] = useState<CareerTab>('day');
  const [expandAll, setExpandAll] = useState<boolean>(false);

  const p = career.perspectives;
  if (!p) return null;

  const tabs: {
    id: CareerTab;
    label: string;
    icon: React.ReactNode;
    activeClass: string;
    inactiveClass?: string;
  }[] = [
    {
      id: 'day',
      label: '真实一天',
      icon: <Clock className="w-3 h-3" />,
      activeClass: 'bg-amber-500 text-white border-amber-500',
    },
    {
      id: 'dark',
      label: '职场暗面',
      icon: <ShieldAlert className="w-3 h-3" />,
      activeClass: 'bg-red-600 text-white border-red-600',
      inactiveClass:
        'bg-red-50/80 text-red-700 border-red-200 hover:bg-red-100 hover:border-red-300',
    },
    {
      id: 'ladder',
      label: '进阶与退路',
      icon: <TrendingUp className="w-3 h-3" />,
      activeClass: 'bg-teal-600 text-white border-teal-600',
    },
    {
      id: 'ai',
      label: 'AI冲击拆解',
      icon: <Cpu className="w-3 h-3" />,
      activeClass: 'bg-violet-600 text-white border-violet-600',
    },
    {
      id: 'entry',
      label: '入行门槛',
      icon: <KeyRound className="w-3 h-3" />,
      activeClass: 'bg-sky-600 text-white border-sky-600',
    },
    {
      id: 'life',
      label: '地域与生活',
      icon: <MapPin className="w-3 h-3" />,
      activeClass: 'bg-indigo-600 text-white border-indigo-600',
    },
  ];

  const renderDay = () => (
    <div className="rounded-xl bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-white border border-amber-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
          <Clock className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            这份职业的真实一天（时间线体验）
          </div>
          <div className="text-[10px] text-slate-500">
            褪去职场剧滤镜，看看每天从早到晚真正在忙什么
          </div>
        </div>
      </div>

      <div className="bg-white/90 rounded-lg p-2.5 border border-amber-100 text-xs text-slate-800 leading-relaxed font-medium">
        {p.dayInLife.schedule}
      </div>

      <div className="space-y-2 text-xs">
        <div className="bg-white/90 rounded-lg p-2.5 border border-rose-100 flex items-start gap-2">
          <BatteryLow className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-rose-800">最耗精力的痛苦：</span>
            <span className="text-slate-700 leading-relaxed">
              {p.dayInLife.energyDrain}
            </span>
          </div>
        </div>
        <div className="bg-white/90 rounded-lg p-2.5 border border-emerald-100 flex items-start gap-2">
          <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-emerald-800">最有爽感的瞬间：</span>
            <span className="text-slate-700 leading-relaxed">
              {p.dayInLife.bestPart}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  const renderDark = () => (
    <div className="rounded-xl bg-gradient-to-br from-red-50/95 via-rose-50/50 to-white border border-red-200/90 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center shrink-0">
            <ShieldAlert className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-red-950">
              职场残酷暗面 & 35岁真实处境
            </div>
            <div className="text-[10px] text-red-700/80">
              过劳、淘汰、背锅与中年危机提前摊开看
            </div>
          </div>
        </div>
        <span
          className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
            BURNOUT_STYLES[p.darkSide.burnoutRisk] ?? 'bg-red-100 text-red-800'
          }`}
        >
          {p.darkSide.burnoutRisk}
        </span>
      </div>

      <div className="text-xs font-medium text-slate-800 leading-relaxed bg-white/95 rounded-lg p-2.5 border border-red-200/70">
        {p.darkSide.brutalReality}
      </div>

      <div className="bg-white/90 rounded-lg p-2.5 border border-orange-200/80 flex items-start gap-2 text-xs leading-relaxed">
        <Hourglass className="w-4 h-4 text-orange-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-orange-900">35岁以后真相：</span>
          <span className="text-slate-700">{p.darkSide.age35Crisis}</span>
        </div>
      </div>

      <div className="bg-red-950/[0.04] rounded-lg p-2.5 border border-red-200/80 flex items-start gap-2 text-xs leading-relaxed">
        <Ban className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-red-900">哪类人千万别干这行：</span>
          <span className="text-slate-800">{p.darkSide.whoShouldAvoid}</span>
        </div>
      </div>
    </div>
  );

  const renderLadder = () => (
    <div className="rounded-xl bg-gradient-to-br from-teal-50/90 via-emerald-50/40 to-white border border-teal-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
          <TrendingUp className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            十年进阶阶梯 & 转行退路 (Exit Options)
          </div>
          <div className="text-[10px] text-slate-500">
            干得顺能爬多高？干腻了还能往哪儿转？
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-teal-100 text-xs">
        <div className="font-bold text-teal-900 mb-1 flex items-center gap-1">
          <Route className="w-3.5 h-3.5" /> 典型晋升路线：
        </div>
        <div className="text-slate-800 font-medium leading-relaxed">
          {p.careerLadder.path}
        </div>
      </div>
      <div className="bg-teal-100/45 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed">
        <span className="font-bold text-teal-900">🚪 常见转型与退路：</span>
        {p.careerLadder.exitOptions}
      </div>
    </div>
  );

  const renderAi = () => (
    <div className="rounded-xl bg-gradient-to-br from-violet-50/90 via-indigo-50/40 to-white border border-violet-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-violet-600 text-white flex items-center justify-center shrink-0">
            <Cpu className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              AI 时代冲击拆解（替代 vs 护城河）
            </div>
            <div className="text-[10px] text-slate-500">
              看清哪些环节会被淘汰、哪些能力越用AI越值钱
            </div>
          </div>
        </div>
        <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-violet-100 text-violet-800 border border-violet-200 shrink-0">
          {career.aiImpact}
        </span>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-rose-100 text-xs leading-relaxed">
        <span className="font-bold text-rose-800">⚠️ 正在被 AI 吃掉的工作：</span>
        <span className="text-slate-700">{p.aiReality.replacedPart}</span>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-emerald-100 text-xs leading-relaxed">
        <span className="font-bold text-emerald-800">🛡️ 人类不可替代的护城河：</span>
        <span className="text-slate-700">{p.aiReality.irreplaceableCore}</span>
      </div>
    </div>
  );

  const renderEntry = () => (
    <div className="rounded-xl bg-gradient-to-br from-sky-50/90 via-blue-50/40 to-white border border-sky-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
          <KeyRound className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            入行硬门槛 & 第一份工实操忠告
          </div>
          <div className="text-[10px] text-slate-500">
            提前看懂学历线、资格证与校招入场券
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-sky-100 text-xs leading-relaxed">
        <div className="font-bold text-sky-900 mb-0.5">🔑 真实硬门槛：</div>
        <div className="text-slate-700">{p.entryTruth.hardGate}</div>
      </div>
      <div className="bg-sky-100/50 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed">
        <span className="font-bold text-sky-900">💡 提前行动建议：</span>
        {p.entryTruth.firstJobTip}
      </div>
    </div>
  );

  const renderLife = () => (
    <div className="rounded-xl bg-gradient-to-br from-indigo-50/90 via-slate-50/50 to-white border border-indigo-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
          <MapPin className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            地域绑定 & 现实生活账本
          </div>
          <div className="text-[10px] text-slate-500">
            必须留在一线还是能回老家？家庭与生活代价如何？
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-indigo-100 text-xs leading-relaxed">
        <div className="font-bold text-indigo-900 mb-0.5">📍 城市地域绑定度：</div>
        <div className="text-slate-700">{p.lifeBalance.cityLock}</div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-indigo-100 text-xs leading-relaxed">
        <div className="font-bold text-slate-900 mb-0.5">⚖️ 真实生活与社会口碑：</div>
        <div className="text-slate-700">{p.lifeBalance.socialReality}</div>
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
          <Compass className="w-4 h-4 text-amber-600" />
          六大立体视角看职业（真实职场全拆解）
        </div>
        <button
          onClick={() => setExpandAll((v) => !v)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white border border-slate-200 text-slate-600 hover:text-amber-700 hover:border-amber-300 transition"
        >
          {expandAll ? (
            <>
              <ChevronUp className="w-3 h-3" /> 收起为标签页
            </>
          ) : (
            <>
              <ChevronDown className="w-3 h-3" /> 展开全部6视角
            </>
          )}
        </button>
      </div>

      {!expandAll && (
        <div className="flex flex-wrap gap-1.5">
          {tabs.map((t) => {
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                  isActive
                    ? `${t.activeClass} shadow-sm`
                    : t.inactiveClass ??
                      'bg-white text-slate-600 border-slate-200 hover:border-slate-300 hover:bg-slate-100'
                }`}
              >
                {t.icon}
                {t.label}
              </button>
            );
          })}
        </div>
      )}

      {expandAll ? (
        <div className="space-y-3">
          {renderDay()}
          {renderDark()}
          {renderLadder()}
          {renderAi()}
          {renderEntry()}
          {renderLife()}
        </div>
      ) : (
        <div>
          {activeTab === 'day' && renderDay()}
          {activeTab === 'dark' && renderDark()}
          {activeTab === 'ladder' && renderLadder()}
          {activeTab === 'ai' && renderAi()}
          {activeTab === 'entry' && renderEntry()}
          {activeTab === 'life' && renderLife()}
        </div>
      )}
    </div>
  );
};
