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
} from 'lucide-react';
import { UNIVERSITIES } from '../data/universities';
import { MAJORS } from '../data/majors';
import { CAREERS } from '../data/careers';
import { COMPANIES } from '../data/companies';
import { NodeType, SelectedNode } from '../types/graph';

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
}

interface SearchHit {
  type: NodeType;
  id: string;
  title: string;
  subtitle: string;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  activeTab,
  onChangeTab,
  onJumpToNode,
  favoriteCount,
  noteCount,
}) => {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const results = useMemo<SearchHit[]>(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const hits: SearchHit[] = [];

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
    return hits.slice(0, 14);
  }, [query]);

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
    { id: 'beijing', label: '北京攻略', icon: <MapPin className="w-3.5 h-3.5" /> },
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
      {/* Brand */}
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 via-teal-600 to-emerald-500 text-white flex items-center justify-center shadow-sm">
          <Network className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-base font-extrabold tracking-tight text-slate-900">
              未来路径图谱
            </h1>
            <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80">
              高一升学与生涯全景指南
            </span>
          </div>
          <p className="text-[11px] text-slate-500 hidden sm:block">
            {UNIVERSITIES.length}所高校(全39所985·6大视角) · {MAJORS.length}个专业(8大视角) · {CAREERS.length}个职业(6大视角) · {COMPANIES.length}家全球机构
          </p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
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

      {/* Global Search */}
      <div ref={searchBoxRef} className="relative w-full sm:w-64 lg:w-72">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          placeholder="搜索大学 / 专业 / 职业 / 公司..."
          className="w-full pl-9 pr-8 py-1.5 text-xs bg-slate-100 focus:bg-white border border-transparent focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 rounded-xl outline-none transition"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}

        {open && query.trim() && (
          <div className="absolute right-0 mt-1.5 w-full sm:w-80 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50 max-h-96 overflow-y-auto custom-scrollbar">
            {results.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                未找到与“{query}”相关的节点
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
