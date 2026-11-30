import React, { useState } from 'react';
import {
  Quote,
  Cpu,
  MessageSquareHeart,
  Sparkles,
  UserCheck,
  GitMerge,
  HeartHandshake,
  ChevronDown,
  ChevronUp,
  Flame,
  AlertOctagon,
  Compass,
  ShieldAlert,
  Ban,
} from 'lucide-react';
import { Major } from '../types/graph';

interface MajorPerspectivesCardProps {
  major: Major;
}

type PerspectiveTab =
  | 'zxf'
  | 'reality'
  | 'future'
  | 'senior'
  | 'essence'
  | 'hr'
  | 'crossover'
  | 'lifestyle';

const REGRET_STYLES: Record<string, string> = {
  高劝退预警: 'bg-red-600 text-white border-red-700',
  '分化剧烈/易踩坑': 'bg-rose-100 text-rose-800 border-rose-300',
  隐性代价高: 'bg-orange-100 text-orange-900 border-orange-300',
  需理性权衡: 'bg-slate-200 text-slate-800 border-slate-300',
};

const VERDICT_STYLES: Record<string, string> = {
  强烈推荐: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  '推荐（看门槛/匹配度）': 'bg-sky-100 text-sky-800 border-sky-200',
  '谨慎（看家庭/资源）': 'bg-amber-100 text-amber-800 border-amber-200',
  '慎重/避坑提示': 'bg-rose-100 text-rose-800 border-rose-200',
};

const TREND_STYLES: Record<string, string> = {
  长期红利: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  AI重塑升级: 'bg-violet-100 text-violet-800 border-violet-200',
  结构分化: 'bg-amber-100 text-amber-800 border-amber-200',
  周期转型: 'bg-rose-100 text-rose-800 border-rose-200',
};

export const MajorPerspectivesCard: React.FC<MajorPerspectivesCardProps> = ({
  major,
}) => {
  const [activeTab, setActiveTab] = useState<PerspectiveTab>('zxf');
  const [expandAll, setExpandAll] = useState<boolean>(false);

  const p = major.perspectives;

  const tabs: {
    id: PerspectiveTab;
    label: string;
    icon: React.ReactNode;
    activeClass: string;
    inactiveClass?: string;
  }[] = [
    {
      id: 'zxf',
      label: '张雪峰务实',
      icon: <Quote className="w-3 h-3" />,
      activeClass: 'bg-amber-500 text-white border-amber-500',
    },
    {
      id: 'reality',
      label: '劝退真相',
      icon: <ShieldAlert className="w-3 h-3" />,
      activeClass: 'bg-red-600 text-white border-red-600',
      inactiveClass:
        'bg-red-50/80 text-red-700 border-red-200 hover:bg-red-100 hover:border-red-300',
    },
    {
      id: 'future',
      label: '2035趋势',
      icon: <Cpu className="w-3 h-3" />,
      activeClass: 'bg-violet-600 text-white border-violet-600',
    },
    {
      id: 'senior',
      label: '学长去滤镜',
      icon: <MessageSquareHeart className="w-3 h-3" />,
      activeClass: 'bg-rose-500 text-white border-rose-500',
    },
    {
      id: 'essence',
      label: '学科浪漫',
      icon: <Sparkles className="w-3 h-3" />,
      activeClass: 'bg-teal-600 text-white border-teal-600',
    },
    {
      id: 'hr',
      label: 'HR大实话',
      icon: <UserCheck className="w-3 h-3" />,
      activeClass: 'bg-sky-600 text-white border-sky-600',
    },
    {
      id: 'crossover',
      label: '跨界玩法',
      icon: <GitMerge className="w-3 h-3" />,
      activeClass: 'bg-fuchsia-600 text-white border-fuchsia-600',
    },
    {
      id: 'lifestyle',
      label: '生活方式',
      icon: <HeartHandshake className="w-3 h-3" />,
      activeClass: 'bg-indigo-600 text-white border-indigo-600',
    },
  ];

  const renderZhangXuefeng = () => (
    <div className="rounded-xl bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-white border border-amber-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
            <Quote className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              张雪峰观点点评整理
            </div>
            <div className="text-[10px] text-slate-500">
              务实就业回报与避坑视角
            </div>
          </div>
        </div>
        <span
          className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border shrink-0 ${
            VERDICT_STYLES[major.zhangXuefeng.verdict] ??
            'bg-slate-100 text-slate-700'
          }`}
        >
          {major.zhangXuefeng.verdict}
        </span>
      </div>

      <blockquote className="text-xs font-medium text-slate-800 leading-relaxed bg-white/85 rounded-lg p-2.5 border border-amber-100">
        {major.zhangXuefeng.quoteSummary}
      </blockquote>

      <ul className="space-y-1.5">
        {major.zhangXuefeng.keyPoints.map((pt, i) => (
          <li
            key={i}
            className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
          >
            <span className="w-4 h-4 rounded-full bg-amber-200/70 text-amber-900 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
              {i + 1}
            </span>
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  const renderRealityCheck = () => {
    const rc = p?.realityCheck;
    if (!rc) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-red-50/95 via-rose-50/50 to-white border border-red-200/90 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-red-600 text-white flex items-center justify-center shrink-0">
              <ShieldAlert className="w-3.5 h-3.5" />
            </span>
            <div>
              <div className="text-xs font-bold text-red-950">
                劝退真相 & 现实冷水（反面避坑）
              </div>
              <div className="text-[10px] text-red-700/80">
                不打鸡血、不粉饰，看清真实代价再做决定
              </div>
            </div>
          </div>
          <span
            className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
              REGRET_STYLES[rc.regretRateTag] ?? 'bg-red-100 text-red-800'
            }`}
          >
            {rc.regretRateTag}
          </span>
        </div>

        <div className="text-xs font-medium text-slate-800 leading-relaxed bg-white/95 rounded-lg p-2.5 border border-red-200/70">
          {rc.brutalTruth}
        </div>

        <div>
          <div className="text-[11px] font-bold text-red-900 mb-1.5">
            💣 入学/入行后才发现的隐藏暗坑：
          </div>
          <ul className="space-y-1.5">
            {rc.hiddenTraps.map((trap, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
              >
                <span className="w-4 h-4 rounded-full bg-red-100 text-red-700 text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  !
                </span>
                <span>{trap}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-red-950/[0.04] rounded-lg p-2.5 border border-red-200/80 flex items-start gap-2 text-xs leading-relaxed">
          <Ban className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold text-red-900">哪类孩子千万别报：</span>
            <span className="text-slate-800">{rc.whoShouldAvoid}</span>
          </div>
        </div>
      </div>
    );
  };

  const renderFuture = () => {
    if (!p) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-violet-50/90 via-indigo-50/40 to-white border border-violet-200/80 p-3.5 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-lg bg-violet-600 text-white flex items-center justify-center shrink-0">
              <Cpu className="w-3.5 h-3.5" />
            </span>
            <div>
              <div className="text-xs font-bold text-slate-900">
                2035 未来趋势 & AI 浪潮视角
              </div>
              <div className="text-[10px] text-slate-500">
                孩子大学毕业后 10 年的长周期研判
              </div>
            </div>
          </div>
          <span
            className={`px-2 py-0.5 text-[10px] font-semibold rounded-full border shrink-0 ${
              TREND_STYLES[p.future2035.trendTag] ?? 'bg-slate-100 text-slate-700'
            }`}
          >
            {p.future2035.trendTag}
          </span>
        </div>
        <p className="text-xs text-slate-800 leading-relaxed bg-white/85 rounded-lg p-2.5 border border-violet-100">
          {p.future2035.summary}
        </p>
        <div className="text-xs text-violet-900 bg-violet-100/50 rounded-lg p-2.5 leading-relaxed">
          <span className="font-bold">🚀 未来新机会：</span>
          {p.future2035.opportunities}
        </div>
      </div>
    );
  };

  const renderSenior = () => {
    if (!p) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-rose-50/90 via-pink-50/40 to-white border border-rose-200/80 p-3.5 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-rose-500 text-white flex items-center justify-center shrink-0">
            <MessageSquareHeart className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              在读学长“去滤镜”吐槽与真相
            </div>
            <div className="text-[10px] text-slate-500">
              提前云试读大学 4 年真实痛点与高光瞬间
            </div>
          </div>
        </div>
        <div className="space-y-2 text-xs">
          <div className="bg-white/90 rounded-lg p-2.5 border border-rose-100 flex items-start gap-2">
            <AlertOctagon className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-rose-800">挂科拦路虎：</span>
              <span className="text-slate-700 leading-relaxed">
                {p.seniorTruth.hardestCourse}
              </span>
            </div>
          </div>
          <div className="bg-white/90 rounded-lg p-2.5 border border-emerald-100 flex items-start gap-2">
            <Flame className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-emerald-800">最“真香”瞬间：</span>
              <span className="text-slate-700 leading-relaxed">
                {p.seniorTruth.highlightMoment}
              </span>
            </div>
          </div>
          <div className="text-slate-600 leading-relaxed px-1">
            <span className="font-semibold text-slate-800">大学日常画像：</span>
            {p.seniorTruth.dailyReality}
          </div>
        </div>
      </div>
    );
  };

  const renderEssence = () => {
    if (!p) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-teal-50/90 via-emerald-50/40 to-white border border-teal-200/80 p-3.5 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              学科本质与浪漫（为什么人类需要它）
            </div>
            <div className="text-[10px] text-slate-500">
              抬头看星，点燃学习的内驱力与热爱
            </div>
          </div>
        </div>
        <div className="text-sm font-bold text-teal-950 bg-white/90 rounded-lg p-3 border border-teal-100 leading-relaxed">
          “{p.essence.oneLiner}”
        </div>
        <p className="text-xs text-slate-700 leading-relaxed px-0.5">
          {p.essence.whyHumanNeedsIt}
        </p>
      </div>
    );
  };

  const renderHr = () => {
    if (!p) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-sky-50/90 via-blue-50/40 to-white border border-sky-200/80 p-3.5 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
            <UserCheck className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              一线企业 HR / 面试官大实话
            </div>
            <div className="text-[10px] text-slate-500">
              打破“考上好专业就躺赢”幻想，提前看懂真正值钱的硬通货
            </div>
          </div>
        </div>
        <div className="bg-white/90 rounded-lg p-2.5 border border-sky-100 text-xs leading-relaxed">
          <div className="font-bold text-sky-900 mb-0.5">🎯 筛简历真正看什么：</div>
          <div className="text-slate-700">{p.hrTruth.resumeKey}</div>
        </div>
        <div className="text-xs text-slate-700 bg-sky-100/50 rounded-lg p-2.5 leading-relaxed">
          <span className="font-bold text-sky-900">💡 给大学生的提前行动建议：</span>
          {p.hrTruth.advice}
        </div>
      </div>
    );
  };

  const renderCrossOver = () => {
    if (!p) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-fuchsia-50/90 via-purple-50/40 to-white border border-fuchsia-200/80 p-3.5 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-fuchsia-600 text-white flex items-center justify-center shrink-0">
            <GitMerge className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              跨界“隐藏技能树”（打破单行道思维）
            </div>
            <div className="text-[10px] text-slate-500">
              本科只是点亮第一棵技能树，跨界组合往往更具稀缺溢价
            </div>
          </div>
        </div>
        <div className="space-y-2">
          {p.crossOver.map((item, idx) => (
            <div
              key={idx}
              className="bg-white/90 rounded-lg p-2.5 border border-fuchsia-100 space-y-1"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-fuchsia-100 text-fuchsia-800">
                  {item.combo}
                </span>
                <span className="text-xs font-bold text-slate-900">
                  → {item.role}
                </span>
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {item.why}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderLifestyle = () => {
    if (!p) return null;
    return (
      <div className="rounded-xl bg-gradient-to-br from-indigo-50/90 via-slate-50/50 to-white border border-indigo-200/80 p-3.5 space-y-2.5">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <HeartHandshake className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              生活方式 & 性格适配画像
            </div>
            <div className="text-[10px] text-slate-500">
              选专业本质上是选择一种未来十年的生活方式
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-white/90 rounded-lg p-2 border border-indigo-100">
            <div className="text-[10px] text-slate-500">日常打交道重心</div>
            <div className="font-bold text-indigo-900 mt-0.5">
              {p.lifestyle.interactionType}
            </div>
          </div>
          <div className="bg-white/90 rounded-lg p-2 border border-indigo-100">
            <div className="text-[10px] text-slate-500">经济回报节奏</div>
            <div className="font-bold text-emerald-800 mt-0.5">
              {p.lifestyle.payoffCurve}
            </div>
          </div>
        </div>
        <div className="text-xs text-slate-700 bg-white/85 rounded-lg p-2.5 border border-indigo-100 space-y-1 leading-relaxed">
          <div>
            <span className="font-semibold text-slate-900">工作节奏：</span>
            {p.lifestyle.rhythm}
          </div>
          <div>
            <span className="font-semibold text-indigo-900">性格契合提示：</span>
            {p.lifestyle.fitHint}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 space-y-3">
      {/* Header bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
          <Compass className="w-4 h-4 text-indigo-600" />
          八大立体视角看专业（正反面全拆解）
        </div>
        <button
          onClick={() => setExpandAll((v) => !v)}
          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white border border-slate-200 text-slate-600 hover:text-indigo-700 hover:border-indigo-300 transition"
        >
          {expandAll ? (
            <>
              <ChevronUp className="w-3 h-3" /> 收起为标签页
            </>
          ) : (
            <>
              <ChevronDown className="w-3 h-3" /> 展开全部8视角
            </>
          )}
        </button>
      </div>

      {/* Perspective Tabs */}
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

      {/* Active Content or Expanded All */}
      {expandAll ? (
        <div className="space-y-3">
          {renderZhangXuefeng()}
          {renderRealityCheck()}
          {renderFuture()}
          {renderSenior()}
          {renderEssence()}
          {renderHr()}
          {renderCrossOver()}
          {renderLifestyle()}
        </div>
      ) : (
        <div>
          {activeTab === 'zxf' && renderZhangXuefeng()}
          {activeTab === 'reality' && renderRealityCheck()}
          {activeTab === 'future' && renderFuture()}
          {activeTab === 'senior' && renderSenior()}
          {activeTab === 'essence' && renderEssence()}
          {activeTab === 'hr' && renderHr()}
          {activeTab === 'crossover' && renderCrossOver()}
          {activeTab === 'lifestyle' && renderLifestyle()}
        </div>
      )}
    </div>
  );
};
