import React, { useState } from 'react';
import {
  Sparkles,
  ShieldAlert,
  Briefcase,
  GraduationCap,
  MapPin,
  Target,
  ChevronDown,
  ChevronUp,
  Compass,
  ArrowLeftRight,
  Ban,
  Globe2,
  Users,
} from 'lucide-react';
import { University } from '../types/graph';

interface UniversityPerspectivesCardProps {
  university: University;
}

type UniTab = 'vibe' | 'dark' | 'career' | 'study' | 'life' | 'strategy';

const ATMO_STYLES: Record<string, string> = {
  极致硬核卷: 'bg-indigo-600 text-white border-indigo-700',
  自由通识风: 'bg-teal-100 text-teal-800 border-teal-200',
  务实就业向: 'bg-amber-100 text-amber-900 border-amber-200',
  科研象牙塔: 'bg-violet-100 text-violet-800 border-violet-200',
  松弛宜居派: 'bg-emerald-100 text-emerald-800 border-emerald-200',
};

const WARN_STYLES: Record<string, string> = {
  '分流/内卷高压': 'bg-red-600 text-white border-red-700',
  '硬件/区位短板': 'bg-orange-100 text-orange-900 border-orange-300',
  '学费/政策暗雷': 'bg-rose-600 text-white border-rose-700',
  学科冷热悬殊: 'bg-amber-100 text-amber-900 border-amber-300',
};

export const UniversityPerspectivesCard: React.FC<
  UniversityPerspectivesCardProps
> = ({ university }) => {
  const [activeTab, setActiveTab] = useState<UniTab>('vibe');
  const [expandAll, setExpandAll] = useState<boolean>(false);

  const p = university.perspectives;
  if (!p) return null;

  const tabs: {
    id: UniTab;
    label: string;
    icon: React.ReactNode;
    activeClass: string;
    inactiveClass?: string;
  }[] = [
    {
      id: 'vibe',
      label: '学风与转专业',
      icon: <Sparkles className="w-3 h-3" />,
      activeClass: 'bg-indigo-600 text-white border-indigo-600',
    },
    {
      id: 'dark',
      label: '吐槽与避坑',
      icon: <ShieldAlert className="w-3 h-3" />,
      activeClass: 'bg-red-600 text-white border-red-600',
      inactiveClass:
        'bg-red-50/80 text-red-700 border-red-200 hover:bg-red-100 hover:border-red-300',
    },
    {
      id: 'career',
      label: '校招与校友',
      icon: <Briefcase className="w-3 h-3" />,
      activeClass: 'bg-teal-600 text-white border-teal-600',
    },
    {
      id: 'study',
      label: '保研与出国',
      icon: <GraduationCap className="w-3 h-3" />,
      activeClass: 'bg-violet-600 text-white border-violet-600',
    },
    {
      id: 'life',
      label: '生活与城市',
      icon: <MapPin className="w-3 h-3" />,
      activeClass: 'bg-amber-500 text-white border-amber-500',
    },
    {
      id: 'strategy',
      label: '志愿策略',
      icon: <Target className="w-3 h-3" />,
      activeClass: 'bg-sky-600 text-white border-sky-600',
    },
  ];

  const renderVibe = () => (
    <div className="rounded-xl bg-gradient-to-br from-indigo-50/90 via-slate-50/40 to-white border border-indigo-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <Sparkles className="w-3.5 h-3.5" />
          </span>
          <div>
            <div className="text-xs font-bold text-slate-900">
              真实校园学风 & 转专业真相
            </div>
            <div className="text-[10px] text-slate-500">
              褪去招生宣传册滤镜，看懂大学四年氛围与纠错空间
            </div>
          </div>
        </div>
        <span
          className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
            ATMO_STYLES[p.vibe.atmosphereTag] ?? 'bg-indigo-100 text-indigo-800'
          }`}
        >
          {p.vibe.atmosphereTag}
        </span>
      </div>

      <p className="text-xs text-slate-800 leading-relaxed bg-white/90 rounded-lg p-2.5 border border-indigo-100">
        {p.vibe.dailyVibe}
      </p>

      <div className="bg-white/90 rounded-lg p-2.5 border border-teal-100 flex items-start gap-2 text-xs leading-relaxed">
        <ArrowLeftRight className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-teal-900">转专业 / 分流真相：</span>
          <span className="text-slate-700">{p.vibe.transferPolicy}</span>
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
              在校生真实吐槽 & 填报避坑指南
            </div>
            <div className="text-[10px] text-red-700/80">
              偏远校区、老宿舍、大类暗雷、留美限制提前摊开看
            </div>
          </div>
        </div>
        <span
          className={`px-2 py-0.5 text-[10px] font-bold rounded-full border shrink-0 ${
            WARN_STYLES[p.darkSide.warningTag] ?? 'bg-red-100 text-red-800'
          }`}
        >
          {p.darkSide.warningTag}
        </span>
      </div>

      <div className="text-xs font-medium text-slate-800 leading-relaxed bg-white/95 rounded-lg p-2.5 border border-red-200/70">
        {p.darkSide.brutalComplaints}
      </div>

      <div>
        <div className="text-[11px] font-bold text-red-900 mb-1.5">
          💣 志愿填报前必须查清的隐藏暗坑：
        </div>
        <ul className="space-y-1.5">
          {p.darkSide.hiddenTraps.map((trap, i) => (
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
          <span className="font-bold text-red-900">哪类孩子慎报这所学校：</span>
          <span className="text-slate-800">{p.darkSide.whoShouldAvoid}</span>
        </div>
      </div>
    </div>
  );

  const renderCareer = () => (
    <div className="rounded-xl bg-gradient-to-br from-teal-50/90 via-emerald-50/40 to-white border border-teal-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
          <Briefcase className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            校招雇主认可度 & 校友圈实力
          </div>
          <div className="text-[10px] text-slate-500">
            哪些头部大厂、央企与行业圈子最买这块牌子的账
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-teal-100 text-xs leading-relaxed">
        <div className="font-bold text-teal-900 mb-0.5">💼 雇主与招聘梯队：</div>
        <div className="text-slate-700">{p.careerPower.employerTier}</div>
      </div>
      <div className="bg-teal-100/45 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed flex items-start gap-2">
        <Users className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-teal-900">校友圈护城河：</span>
          {p.careerPower.alumniAdvantage}
        </div>
      </div>
    </div>
  );

  const renderStudy = () => (
    <div className="rounded-xl bg-gradient-to-br from-violet-50/90 via-purple-50/40 to-white border border-violet-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-violet-600 text-white flex items-center justify-center shrink-0">
          <GraduationCap className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            保研、考研与出国留学真相
          </div>
          <div className="text-[10px] text-slate-500">
            保研含金量、国内深造与海外名校/签证真实情况
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-violet-100 text-xs leading-relaxed">
        <div className="font-bold text-violet-900 mb-0.5">🎓 国内保研与读研：</div>
        <div className="text-slate-700">{p.furtherStudy.postgradReality}</div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-indigo-100 text-xs leading-relaxed flex items-start gap-2">
        <Globe2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-indigo-900">海外留学与签证提醒：</span>
          <span className="text-slate-700">{p.furtherStudy.abroadReality}</span>
        </div>
      </div>
    </div>
  );

  const renderLife = () => (
    <div className="rounded-xl bg-gradient-to-br from-amber-50/90 via-orange-50/40 to-white border border-amber-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-amber-500 text-white flex items-center justify-center shrink-0">
          <MapPin className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            宿舍食堂气候 & 城市实习红利
          </div>
          <div className="text-[10px] text-slate-500">
            选大学也是选一座生活四年的城市
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-amber-100 text-xs leading-relaxed">
        <div className="font-bold text-amber-900 mb-0.5">🍜 吃住与校园体验：</div>
        <div className="text-slate-700">{p.campusLife.livingCondition}</div>
      </div>
      <div className="bg-amber-100/45 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed">
        <span className="font-bold text-amber-900">🌆 城市隐藏红利：</span>
        {p.campusLife.cityDividend}
      </div>
    </div>
  );

  const renderStrategy = () => (
    <div className="rounded-xl bg-gradient-to-br from-sky-50/90 via-blue-50/40 to-white border border-sky-200/80 p-3.5 space-y-2.5">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-lg bg-sky-600 text-white flex items-center justify-center shrink-0">
          <Target className="w-3.5 h-3.5" />
        </span>
        <div>
          <div className="text-xs font-bold text-slate-900">
            高考志愿策略 & 分数性价比定位
          </div>
          <div className="text-[10px] text-slate-500">
            分数有没有溢价？怎么选专业组最划算？
          </div>
        </div>
      </div>
      <div className="bg-white/90 rounded-lg p-2.5 border border-sky-100 text-xs leading-relaxed">
        <div className="font-bold text-sky-900 mb-0.5">📊 分数性价比评估：</div>
        <div className="text-slate-700">{p.gaokaoStrategy.scoreROI}</div>
      </div>
      <div className="bg-sky-100/50 rounded-lg p-2.5 text-xs text-slate-700 leading-relaxed">
        <span className="font-bold text-sky-900">🎯 最划算填报打法：</span>
        {p.gaokaoStrategy.smartPickTip}
      </div>
    </div>
  );

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs font-extrabold text-slate-800">
          <Compass className="w-4 h-4 text-indigo-600" />
          六大立体视角看大学（真实就读与避坑）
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
          {renderVibe()}
          {renderDark()}
          {renderCareer()}
          {renderStudy()}
          {renderLife()}
          {renderStrategy()}
        </div>
      ) : (
        <div>
          {activeTab === 'vibe' && renderVibe()}
          {activeTab === 'dark' && renderDark()}
          {activeTab === 'career' && renderCareer()}
          {activeTab === 'study' && renderStudy()}
          {activeTab === 'life' && renderLife()}
          {activeTab === 'strategy' && renderStrategy()}
        </div>
      )}
    </div>
  );
};
