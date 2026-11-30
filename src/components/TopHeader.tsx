import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  Network,
  Compass,
  Scale,
  BookmarkCheck,
  Search,
  GraduationCap,
  BookOpen,
  Briefcase,
  Building2,
  MapPin,
  Radio,
  X,
  ChevronDown,
  Share2,
  Check,
  Layers,
} from 'lucide-react';
import { UNIVERSITIES } from '../data/universities';
import { MAJORS } from '../data/majors';
import { CAREERS } from '../data/careers';
import { COMPANIES } from '../data/companies';
import {
  GradeStage,
  NodeType,
  ProvinceCode,
  SelectedNode,
} from '../types/graph';
import {
  POPULAR_PROVINCE_CODES,
  PROVINCE_MAP,
  PROVINCE_PROFILES,
} from '../data/provinceProfiles';
import { GRADE_STAGE_LIST, GRADE_STAGE_MAP } from '../data/gradeStages';

export type ActiveTab =
  | 'graph'
  | 'reverse'
  | 'compare'
  | 'beijing'
  | 'signals'
  | 'notebook';

interface TopHeaderProps {
  activeTab: ActiveTab;
  onChangeTab: (tab: ActiveTab) => void;
  onJumpToNode: (node: SelectedNode) => void;
  favoriteCount: number;
  noteCount: number;
  provinceCode: ProvinceCode;
  onChangeProvince: (code: ProvinceCode) => void;
  gradeStage: GradeStage;
  onChangeGradeStage: (stage: GradeStage) => void;
}

interface SearchHit {
  type: NodeType;
  id: string;
  title: string;
  subtitle: string;
}

type SearchScope = 'all' | NodeType;

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  onChangeTab,
  onJumpToNode,
  favoriteCount,
  noteCount,
  provinceCode,
  onChangeProvince,
  gradeStage,
  onChangeGradeStage,
}) => {
  const [query, setQuery] = useState('');
  const [searchScope, setSearchScope] = useState<SearchScope>('all');
  const [scopeOpen, setScopeOpen] = useState(false);
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const profileBoxRef = useRef<HTMLDivElement | null>(null);

  const prov = PROVINCE_MAP[provinceCode];
  const stage = GRADE_STAGE_MAP[gradeStage];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
        setScopeOpen(false);
      }
      if (
        profileBoxRef.current &&
        !profileBoxRef.current.contains(e.target as Node)
      ) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const handleCopyShareLink = () => {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('prov', provinceCode);
      url.searchParams.set('grade', gradeStage);
      navigator.clipboard?.writeText(url.toString());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      // ignore clipboard error
    }
  };

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];

    if (searchScope === 'all' || searchScope === 'university') {
      for (const u of UNIVERSITIES) {
        if (
          u.name.toLowerCase().includes(q) ||
          u.shortName.toLowerCase().includes(q) ||
          u.city.toLowerCase().includes(q) ||
          u.englishName.toLowerCase().includes(q) ||
          u.tags.some((t) => t.toLowerCase().includes(q))
        ) {
          hits.push({
            type: 'university',
            id: u.id,
            title: u.name,
            subtitle: `${u.tiers.slice(0, 2).join('/')} · ${u.city}`,
          });
        }
      }
    }
    if (searchScope === 'all' || searchScope === 'major') {
      for (const m of MAJORS) {
        if (
          m.name.toLowerCase().includes(q) ||
          m.discipline.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q) ||
          m.zhangXuefeng.quoteSummary.toLowerCase().includes(q)
        ) {
          hits.push({
            type: 'major',
            id: m.id,
            title: m.name,
            subtitle: `${m.discipline} · ${m.subjectReq.code} · ${m.zhangXuefeng.verdict}`,
          });
        }
      }
    }
    if (searchScope === 'all' || searchScope === 'career') {
      for (const c of CAREERS) {
        if (
          c.name.toLowerCase().includes(q) ||
          c.englishName.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q)
        ) {
          hits.push({
            type: 'career',
            id: c.id,
            title: c.name,
            subtitle: `${c.category} · ${c.salaryRangeSummary}`,
          });
        }
      }
    }
    if (searchScope === 'all' || searchScope === 'company') {
      for (const co of COMPANIES) {
        if (
          co.name.toLowerCase().includes(q) ||
          co.englishName.toLowerCase().includes(q) ||
          co.country.toLowerCase().includes(q) ||
          co.sector.toLowerCase().includes(q) ||
          co.products.some((p) => p.toLowerCase().includes(q))
        ) {
          hits.push({
            type: 'company',
            id: co.id,
            title: co.name,
            subtitle: `${co.hq} · ${co.sector}`,
          });
        }
      }
    }
    return hits.slice(0, searchScope === 'all' ? 14 : 20);
  }, [query, searchScope]);

  const scopeOptions: {
    id: SearchScope;
    label: string;
    count: number;
    placeholder: string;
    buttonStyle: string;
    icon: React.ReactNode;
  }[] = [
    {
      id: 'all',
      label: '全部',
      count:
        UNIVERSITIES.length +
        MAJORS.length +
        CAREERS.length +
        COMPANIES.length,
      placeholder: '搜索大学 / 专业 / 职业 / 公司...',
      buttonStyle:
        'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border-slate-200',
      icon: <Layers className="w-3.5 h-3.5 text-slate-500" />,
    },
    {
      id: 'university',
      label: '大学',
      count: UNIVERSITIES.length,
      placeholder: `搜索 ${UNIVERSITIES.length} 所高校（校名/城市/985）...`,
      buttonStyle:
        'bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border-indigo-200',
      icon: <GraduationCap className="w-3.5 h-3.5 text-indigo-600" />,
    },
    {
      id: 'major',
      label: '专业',
      count: MAJORS.length,
      placeholder: `搜索 ${MAJORS.length} 个专业（专业名/门类）...`,
      buttonStyle:
        'bg-teal-50 hover:bg-teal-100 text-teal-700 border-teal-200',
      icon: <BookOpen className="w-3.5 h-3.5 text-teal-600" />,
    },
    {
      id: 'career',
      label: '职业',
      count: CAREERS.length,
      placeholder: `搜索 ${CAREERS.length} 个职业方向...`,
      buttonStyle:
        'bg-amber-50 hover:bg-amber-100 text-amber-700 border-amber-200',
      icon: <Briefcase className="w-3.5 h-3.5 text-amber-600" />,
    },
    {
      id: 'company',
      label: '公司',
      count: COMPANIES.length,
      placeholder: `搜索 ${COMPANIES.length} 家企业与机构...`,
      buttonStyle:
        'bg-rose-50 hover:bg-rose-100 text-rose-700 border-rose-200',
      icon: <Building2 className="w-3.5 h-3.5 text-rose-600" />,
    },
  ];

  const activeScopeMeta =
    scopeOptions.find((item) => item.id === searchScope) ?? scopeOptions[0];

  const typeMeta: Record<
    NodeType,
    { label: string; color: string; icon: React.ReactNode }
  > = {
    university: {
      label: '大学',
      color: 'bg-indigo-100 text-indigo-700',
      icon: <GraduationCap className="w-3.5 h-3.5" />,
    },
    major: {
      label: '专业',
      color: 'bg-teal-100 text-teal-700',
      icon: <BookOpen className="w-3.5 h-3.5" />,
    },
    career: {
      label: '职业',
      color: 'bg-amber-100 text-amber-700',
      icon: <Briefcase className="w-3.5 h-3.5" />,
    },
    company: {
      label: '公司',
      color: 'bg-rose-100 text-rose-700',
      icon: <Building2 className="w-3.5 h-3.5" />,
    },
  };

  const navItems: {
    id: ActiveTab;
    label: string;
    icon: React.ReactNode;
    badge?: number;
  }[] = [
    { id: 'graph', label: '全景图谱', icon: <Network className="w-3.5 h-3.5" /> },
    { id: 'reverse', label: '目标倒推', icon: <Compass className="w-3.5 h-3.5" /> },
    { id: 'compare', label: '横向对比', icon: <Scale className="w-3.5 h-3.5" /> },
    { id: 'beijing', label: `${prov.name}攻略`, icon: <MapPin className="w-3.5 h-3.5" /> },
    { id: 'signals', label: '现实风向标', icon: <Radio className="w-3.5 h-3.5" /> },
    {
      id: 'notebook',
      label: '规划笔记',
      icon: <BookmarkCheck className="w-3.5 h-3.5" />,
      badge: favoriteCount + noteCount,
    },
  ];

  return (
    <header className="bg-white border-b border-slate-200 px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 z-30">
      {/* Brand + Global Province/Grade Selector */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-sm">
          <Network className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-extrabold tracking-tight text-slate-900">
              青云梯
            </h1>
            <span className="hidden xl:inline-block text-xs font-semibold text-slate-500">
              · 给中学生的专业·职业全景图谱
            </span>
            {/* Interactive Province & Grade Pill */}
            <div ref={profileBoxRef} className="relative">
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200/90 transition"
                title="点击切换所在省份（覆盖全国31省）与当前学段/年级"
              >
                <MapPin className="w-3 h-3 text-indigo-600" />
                <span>{prov.name}</span>
                <span className="text-indigo-300">·</span>
                <span>{stage.shortLabel}</span>
                <ChevronDown className="w-3 h-3 text-indigo-500" />
              </button>

              {profileOpen && (
                <div className="absolute left-0 mt-2 w-[320px] sm:w-[370px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-4 z-50 space-y-3.5">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-extrabold text-slate-800">
                        1. 切换所在省份（全国 31 省全量深度版）
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 font-semibold">
                        {prov.gaokaoMode} · {prov.volunteeringRule}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {POPULAR_PROVINCE_CODES.map((code) => {
                        const p = PROVINCE_MAP[code];
                        const active = code === provinceCode;
                        return (
                          <button
                            key={code}
                            onClick={() => onChangeProvince(code)}
                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border transition ${
                              active
                                ? 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                            }`}
                          >
                            {p.name}
                          </button>
                        );
                      })}
                    </div>
                    <select
                      value={provinceCode}
                      onChange={(e) =>
                        onChangeProvince(e.target.value as ProvinceCode)
                      }
                      className="w-full px-2.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-800 outline-none focus:border-indigo-400"
                    >
                      {PROVINCE_PROFILES.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.name}（{p.gaokaoMode} · {p.volunteeringRule} · 满分{p.maxScore}）
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2.5 border-t border-slate-100">
                    <div className="text-xs font-extrabold text-slate-800 mb-1.5">
                      2. 切换所处阶段 / 年级（自动调整页面重点）
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {GRADE_STAGE_LIST.map((st) => {
                        const active = st.id === gradeStage;
                        return (
                          <button
                            key={st.id}
                            onClick={() => onChangeGradeStage(st.id)}
                            className={`px-1.5 py-1.5 rounded-lg text-[11px] font-bold border transition text-center ${
                              active
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-teal-300'
                            }`}
                          >
                            {st.shortLabel}
                          </button>
                        );
                      })}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-2 leading-relaxed bg-slate-50 rounded-lg p-2">
                      <strong className="text-slate-700">{stage.label}：</strong>
                      {stage.bannerTip}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={handleCopyShareLink}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                          已复制专属链接！
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          复制「{prov.name}·{stage.shortLabel}」分享链接
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => setProfileOpen(false)}
                      className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-slate-500 hover:bg-slate-100"
                    >
                      完成
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
          <p className="text-[11px] text-slate-500 hidden sm:block">
            {UNIVERSITIES.length}所高校(全39所985·6大视角) · {MAJORS.length}个专业(8大视角) · {CAREERS.length}个职业(6大视角) · {COMPANIES.length}家全球机构
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl max-w-full overflow-x-auto custom-scrollbar">
        {navItems.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                active
                  ? 'bg-white text-indigo-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] bg-indigo-100 text-indigo-700">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Global Search + Scope Switcher */}
      <div
        ref={searchBoxRef}
        className="relative w-full sm:w-72 lg:w-80 flex items-center gap-1.5"
      >
        <div className="relative flex-1 min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onFocus={() => {
              setScopeOpen(false);
              setOpen(true);
            }}
            onChange={(e) => {
              setQuery(e.target.value);
              setScopeOpen(false);
              setOpen(true);
            }}
            placeholder={activeScopeMeta.placeholder}
            className="w-full pl-9 pr-7 py-1.5 text-xs bg-slate-100 focus:bg-white border border-transparent focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 rounded-xl outline-none transition"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              aria-label="清空搜索词"
              className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Scope Selector Button */}
        <button
          type="button"
          onClick={() => {
            setScopeOpen((v) => !v);
            setOpen(false);
          }}
          title="切换搜索范围（默认搜全部，可按大学/专业/职业/公司筛选）"
          className={`shrink-0 inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition whitespace-nowrap ${activeScopeMeta.buttonStyle}`}
        >
          <span>{activeScopeMeta.label}</span>
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform ${
              scopeOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {/* Scope Selector Dropdown */}
        {scopeOpen && (
          <div className="absolute right-0 top-full mt-1.5 w-48 bg-white rounded-2xl shadow-xl border border-slate-200 p-1.5 z-50">
            <div className="px-2.5 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              切换搜索范围
            </div>
            {scopeOptions.map((opt) => {
              const active = opt.id === searchScope;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSearchScope(opt.id);
                    setScopeOpen(false);
                    if (query.trim()) {
                      setOpen(true);
                    } else {
                      searchInputRef.current?.focus();
                    }
                  }}
                  className={`w-full px-2.5 py-2 rounded-xl flex items-center justify-between gap-2 text-xs transition ${
                    active
                      ? 'bg-indigo-50 text-indigo-800 font-bold'
                      : 'text-slate-700 hover:bg-slate-50 font-medium'
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    {opt.icon}
                    <span>{opt.label}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-400 font-normal">
                      {opt.count}
                    </span>
                    {active && <Check className="w-3.5 h-3.5 text-indigo-600" />}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Search Results Dropdown */}
        {open && query.trim() && (
          <div className="absolute right-0 top-full mt-1.5 w-full sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50 max-h-96 overflow-y-auto custom-scrollbar">
            {searchScope !== 'all' && (
              <div className="px-3.5 py-1.5 bg-slate-50 border-b border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <span>
                  仅搜索「<strong className="text-slate-700">{activeScopeMeta.label}</strong>」
                  {results.length > 0 ? ` · ${results.length} 条结果` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchScope('all')}
                  className="text-indigo-600 hover:text-indigo-800 font-semibold"
                >
                  搜全部
                </button>
              </div>
            )}
            {results.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500 space-y-2">
                <div>
                  {searchScope === 'all'
                    ? `未找到与“${query}”相关的节点`
                    : `在「${activeScopeMeta.label}」中未找到与“${query}”相关的节点`}
                </div>
                {searchScope !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setSearchScope('all')}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-semibold transition"
                  >
                    切换为「全部」重新搜索
                  </button>
                )}
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {results.map((hit) => {
                  const meta = typeMeta[hit.type];
                  return (
                    <button
                      key={`${hit.type}-${hit.id}`}
                      onClick={() => {
                        onJumpToNode({ type: hit.type, id: hit.id });
                        setOpen(false);
                        setQuery('');
                      }}
                      className="w-full px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-slate-50 transition text-left"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-800 truncate">
                          {hit.title}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate mt-0.5">
                          {hit.subtitle}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-semibold ${meta.color}`}
                      >
                        {meta.icon}
                        {meta.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
};
