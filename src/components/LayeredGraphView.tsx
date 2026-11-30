import React, { useMemo, useRef, useEffect, useState, useCallback } from 'react';
import {
  GraduationCap,
  BookOpen,
  Briefcase,
  Building2,
  Sparkles,
  RotateCcw,
  Eye,
  Star,
  AlertCircle,
  PanelRightOpen,
} from 'lucide-react';
import { UNIVERSITIES } from '../data/universities';
import { MAJORS } from '../data/majors';
import { CAREERS } from '../data/careers';
import { COMPANIES } from '../data/companies';
import {
  UNIVERSITY_MAJOR_EDGES,
  MAJOR_CAREER_EDGES,
  CAREER_COMPANY_EDGES,
} from '../data/relations';
import {
  getReachableSubgraph,
  isMajorEligibleForSubjects,
  uniMajorFlagshipSet,
  careerCompanyCoreSet,
  getMajorCareerStrength,
  getEdgeStrengthRank,
  matchesPathScope,
  getNodeTitle,
} from '../data/graphEngine';
import {
  EdgeStrength,
  GradeStage,
  MatchTier,
  NodeType,
  PathScope,
  PathTag,
  ProvinceCode,
  SelectedNode,
  SubjectChoice,
} from '../types/graph';
import {
  classifyProvinceMatchTier,
  companyHasLocalHub,
  estimateProvinceRankFromScore,
  getUniversityProvinceAdmission,
  PROVINCE_MAP,
} from '../data/provinceProfiles';
import { GRADE_STAGE_MAP } from '../data/gradeStages';

interface LayeredGraphViewProps {
  selected: SelectedNode | null;
  onSelectNode: (node: SelectedNode | null) => void;
  onOpenDrawer: () => void;
  drawerOpen: boolean;
  chosenSubjects: SubjectChoice[];
  selectedPathTag: PathTag | 'ALL';
  focusMode: boolean;
  onToggleFocusMode: () => void;
  pathScope: PathScope;
  onChangePathScope: (scope: PathScope) => void;
  provinceCode: ProvinceCode;
  gradeStage: GradeStage;
  targetScore: number | null;
  isFavorite: (type: NodeType, id: string) => boolean;
}

interface CurveLine {
  key: string;
  d: string;
  stroke: string;
  strokeWidth: number;
  opacity: number;
  dashArray?: string;
}

const STRENGTH_BADGE_STYLE: Record<EdgeStrength, string> = {
  主流直通: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
  常见转行: 'bg-sky-100 text-sky-800 border border-sky-200',
  小众跨界: 'bg-amber-100 text-amber-900 border border-amber-200',
};

const ASYMMETRIC_MAJOR_LABEL: Record<EdgeStrength, string> = {
  主流直通: '主力专业',
  常见转行: '常见跨考',
  小众跨界: '小众转入',
};

const VERDICT_DOT: Record<string, { color: string; short: string }> = {
  强烈推荐: { color: 'bg-emerald-500', short: '张雪峰力荐' },
  '推荐（看门槛/匹配度）': { color: 'bg-sky-500', short: '看门槛推荐' },
  '谨慎（看家庭/资源）': { color: 'bg-amber-500', short: '谨慎评估' },
  '慎重/避坑提示': { color: 'bg-rose-500', short: '避坑提示' },
};

const QUICK_STARTS: { label: string; type: NodeType; id: string; color: string }[] = [
  { label: '清华大学', type: 'university', id: 'tsinghua', color: 'indigo' },
  { label: '华北电力大学', type: 'university', id: 'ncepu', color: 'indigo' },
  { label: '计算机科学', type: 'major', id: 'cs', color: 'teal' },
  { label: '电气工程', type: 'major', id: 'electrical', color: 'teal' },
  { label: '临床医学', type: 'major', id: 'clinical-med', color: 'teal' },
  { label: '法学', type: 'major', id: 'law', color: 'teal' },
  { label: 'AI算法工程师', type: 'career', id: 'ai-algo', color: 'amber' },
  { label: '英伟达 NVIDIA', type: 'company', id: 'nvidia', color: 'rose' },
  { label: '国家电网', type: 'company', id: 'state-grid', color: 'rose' },
  { label: '米哈游', type: 'company', id: 'mihoyo', color: 'rose' },
];

const MATCH_TIER_BADGE: Record<MatchTier, string> = {
  冲: 'bg-rose-100 text-rose-800 border border-rose-200',
  稳: 'bg-emerald-100 text-emerald-800 border border-emerald-200',
  保: 'bg-sky-100 text-sky-800 border border-sky-200',
};

const MATCH_TIER_ORDER: Record<MatchTier, number> = { 冲: 1, 稳: 2, 保: 3 };

export const LayeredGraphView: React.FC<LayeredGraphViewProps> = ({
  selected,
  onSelectNode,
  onOpenDrawer,
  drawerOpen,
  chosenSubjects,
  selectedPathTag,
  focusMode,
  onToggleFocusMode,
  pathScope,
  onChangePathScope,
  provinceCode,
  gradeStage,
  targetScore,
  isFavorite,
}) => {
  const [hovered, setHovered] = useState<SelectedNode | null>(null);
  const [uniFilter, setUniFilter] = useState<string>('ALL');
  const [matchFilter, setMatchFilter] = useState<MatchTier | 'ALL'>('ALL');
  const [majorFilter, setMajorFilter] = useState<string>('ALL');
  const [careerFilter, setCareerFilter] = useState<string>('ALL');
  const [companyRegion, setCompanyRegion] = useState<string>('ALL');

  const prov = PROVINCE_MAP[provinceCode];
  const stage = GRADE_STAGE_MAP[gradeStage];

  const studentRank = useMemo(
    () =>
      !stage.hideGaokaoInputs && targetScore
        ? estimateProvinceRankFromScore(provinceCode, targetScore)
        : null,
    [provinceCode, targetScore, stage.hideGaokaoInputs]
  );

  // Reset 冲/稳/保 sub-filter whenever target score or province changes
  useEffect(() => {
    if (!targetScore) setMatchFilter('ALL');
  }, [targetScore, provinceCode]);

  const hScrollRef = useRef<HTMLDivElement | null>(null);
  const colHeaderRefs = useRef<(HTMLDivElement | null)[]>([
    null,
    null,
    null,
    null,
  ]);
  const [activeMobileCol, setActiveMobileCol] = useState<number>(0);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [lines, setLines] = useState<CurveLine[]>([]);
  const [svgSize, setSvgSize] = useState({ width: 0, height: 0 });

  const registerNodeRef = useCallback(
    (key: string) => (el: HTMLButtonElement | null) => {
      if (el) {
        nodeRefs.current.set(key, el);
      } else {
        nodeRefs.current.delete(key);
      }
    },
    []
  );

  // Active node for graph highlighting: selected takes priority; hover previews when nothing selected
  const activeNode = selected ?? hovered;
  const subgraph = useMemo(
    () => getReachableSubgraph(activeNode, pathScope),
    [activeNode, pathScope]
  );
  const selectedSubgraph = useMemo(
    () => getReachableSubgraph(selected, pathScope),
    [selected, pathScope]
  );

  // Filtered lists per column
  const visibleUniversities = useMemo(() => {
    let list = UNIVERSITIES;
    if (uniFilter !== 'ALL') {
      if (uniFilter === 'C9') list = list.filter((u) => u.tiers.includes('C9'));
      else if (uniFilter === '985')
        list = list.filter((u) => u.tiers.includes('985'));
      else if (uniFilter === '211')
        list = list.filter(
          (u) => u.tiers.includes('211') && !u.tiers.includes('985')
        );
      else if (uniFilter === '特色')
        list = list.filter(
          (u) => !u.tiers.includes('985') && !u.tiers.includes('211')
        );
    }
    if (studentRank) {
      if (matchFilter !== 'ALL') {
        list = list.filter(
          (u) =>
            classifyProvinceMatchTier(studentRank, u, provinceCode) ===
            matchFilter
        );
      } else {
        // Keep only universities in the student's 冲/稳/保 band so the simulator feels crisp & actionable
        list = list
          .filter((u) =>
            Boolean(classifyProvinceMatchTier(studentRank, u, provinceCode))
          )
          .sort((a, b) => {
            const ta = classifyProvinceMatchTier(studentRank, a, provinceCode)!;
            const tb = classifyProvinceMatchTier(studentRank, b, provinceCode)!;
            if (ta !== tb) return MATCH_TIER_ORDER[ta] - MATCH_TIER_ORDER[tb];
            return (
              (getUniversityProvinceAdmission(a, provinceCode)?.rankMin ??
                999999) -
              (getUniversityProvinceAdmission(b, provinceCode)?.rankMin ??
                999999)
            );
          });
      }
    }
    if (selected && focusMode && selectedSubgraph) {
      list = list.filter((u) => selectedSubgraph.universities.has(u.id));
      // Sort flagship universities first if a major is selected
      if (selected.type === 'major') {
        list = [...list].sort(
          (a, b) =>
            Number(uniMajorFlagshipSet.has(`${b.id}__${selected.id}`)) -
            Number(uniMajorFlagshipSet.has(`${a.id}__${selected.id}`))
        );
      }
    }
    return list;
  }, [
    uniFilter,
    matchFilter,
    studentRank,
    provinceCode,
    selected,
    focusMode,
    selectedSubgraph,
  ]);

  const visibleMajors = useMemo(() => {
    let list = MAJORS;
    if (majorFilter !== 'ALL') {
      list = list.filter((m) => m.discipline === majorFilter);
    }
    if (selectedPathTag !== 'ALL') {
      list = list.filter((m) => m.pathTags.includes(selectedPathTag));
    }
    if (chosenSubjects.length > 0) {
      list = list.filter((m) => isMajorEligibleForSubjects(m, chosenSubjects));
    }
    if (selected && focusMode && selectedSubgraph) {
      list = list.filter((m) => selectedSubgraph.majors.has(m.id));
      if (selected.type === 'university') {
        list = [...list].sort(
          (a, b) =>
            Number(uniMajorFlagshipSet.has(`${selected.id}__${b.id}`)) -
            Number(uniMajorFlagshipSet.has(`${selected.id}__${a.id}`))
        );
      } else if (selected.type === 'career') {
        list = [...list].sort(
          (a, b) =>
            getEdgeStrengthRank(getMajorCareerStrength(b.id, selected.id)) -
            getEdgeStrengthRank(getMajorCareerStrength(a.id, selected.id))
        );
      }
    }
    return list;
  }, [majorFilter, selectedPathTag, chosenSubjects, selected, focusMode, selectedSubgraph]);

  const visibleCareers = useMemo(() => {
    let list = CAREERS;
    if (careerFilter !== 'ALL') {
      list = list.filter((c) => c.category === careerFilter);
    }
    if (selectedPathTag !== 'ALL') {
      list = list.filter((c) => c.pathTags.includes(selectedPathTag));
    }
    if (selected && focusMode && selectedSubgraph) {
      list = list.filter((c) => selectedSubgraph.careers.has(c.id));
      if (selected.type === 'major') {
        list = [...list].sort(
          (a, b) =>
            getEdgeStrengthRank(getMajorCareerStrength(selected.id, b.id)) -
            getEdgeStrengthRank(getMajorCareerStrength(selected.id, a.id))
        );
      } else if (selected.type === 'company') {
        list = [...list].sort(
          (a, b) =>
            Number(careerCompanyCoreSet.has(`${b.id}__${selected.id}`)) -
            Number(careerCompanyCoreSet.has(`${a.id}__${selected.id}`))
        );
      }
    }
    return list;
  }, [careerFilter, selectedPathTag, selected, focusMode, selectedSubgraph]);

  const visibleCompanies = useMemo(() => {
    let list = COMPANIES;
    if (companyRegion !== 'ALL') {
      list = list.filter((c) => c.region === companyRegion);
    }
    if (selected && focusMode && selectedSubgraph) {
      list = list.filter((c) => selectedSubgraph.companies.has(c.id));
      if (selected.type === 'career') {
        list = [...list].sort(
          (a, b) =>
            Number(careerCompanyCoreSet.has(`${selected.id}__${b.id}`)) -
            Number(careerCompanyCoreSet.has(`${selected.id}__${a.id}`))
        );
      }
    }
    return list;
  }, [companyRegion, selected, focusMode, selectedSubgraph]);

  // Compute SVG Bezier curves connecting visible active cards
  const recomputeLines = useCallback(() => {
    const container = canvasRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    setSvgSize({ width: cRect.width, height: cRect.height });

    if (!activeNode || !subgraph) {
      setLines([]);
      return;
    }

    const newLines: CurveLine[] = [];

    const getAnchor = (key: string, side: 'left' | 'right') => {
      const el = nodeRefs.current.get(key);
      if (!el) return null;
      const r = el.getBoundingClientRect();
      // Skip if completely scrolled out of the canvas container
      if (r.bottom < cRect.top - 10 || r.top > cRect.bottom + 10) return null;
      const y = r.top + r.height / 2 - cRect.top;
      const x = side === 'right' ? r.right - cRect.left : r.left - cRect.left;
      return { x, y };
    };

    const makeCurve = (
      x1: number,
      y1: number,
      x2: number,
      y2: number
    ): string => {
      const dx = Math.max((x2 - x1) * 0.48, 24);
      return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
    };

    // Cap secondary hop edges slightly so rendering stays silky smooth even when 40x20 nodes match
    let countUM = 0;
    let countMC = 0;
    let countCC = 0;
    const MAX_PER_GAP = 140;

    // 1) University -> Major edges
    for (const e of UNIVERSITY_MAJOR_EDGES) {
      if (countUM >= MAX_PER_GAP) break;
      if (
        !subgraph.universities.has(e.universityId) ||
        !subgraph.majors.has(e.majorId)
      ) {
        continue;
      }
      const isDirect =
        (activeNode.type === 'university' &&
          activeNode.id === e.universityId) ||
        (activeNode.type === 'major' && activeNode.id === e.majorId);

      // For indirect 2/3-hop edges, prefer flagship edges to keep visual clarity crisp
      if (!isDirect && !e.isFlagship) continue;

      const p1 = getAnchor(`university:${e.universityId}`, 'right');
      const p2 = getAnchor(`major:${e.majorId}`, 'left');
      if (!p1 || !p2) continue;

      countUM++;
      newLines.push({
        key: `um:${e.universityId}-${e.majorId}`,
        d: makeCurve(p1.x, p1.y, p2.x, p2.y),
        stroke: isDirect
          ? e.isFlagship
            ? '#4f46e5'
            : '#818cf8'
          : '#a5b4fc',
        strokeWidth: isDirect ? (e.isFlagship ? 2.4 : 1.5) : 1.1,
        opacity: isDirect ? (e.isFlagship ? 0.85 : 0.5) : 0.28,
      });
    }

    // 2) Major -> Career edges
    for (const e of MAJOR_CAREER_EDGES) {
      if (countMC >= MAX_PER_GAP) break;
      if (
        !subgraph.majors.has(e.majorId) ||
        !subgraph.careers.has(e.careerId)
      ) {
        continue;
      }
      const isDirect =
        (activeNode.type === 'major' && activeNode.id === e.majorId) ||
        (activeNode.type === 'career' && activeNode.id === e.careerId);

      if (!isDirect && e.strength !== '主流直通') continue;
      if (!matchesPathScope(e.strength, pathScope) && !isDirect) continue;

      const p1 = getAnchor(`major:${e.majorId}`, 'right');
      const p2 = getAnchor(`career:${e.careerId}`, 'left');
      if (!p1 || !p2) continue;

      countMC++;
      const isMainstream = e.strength === '主流直通';
      const isPivot = e.strength === '常见转行';
      newLines.push({
        key: `mc:${e.majorId}-${e.careerId}`,
        d: makeCurve(p1.x, p1.y, p2.x, p2.y),
        stroke: isDirect
          ? isMainstream
            ? '#0d9488'
            : isPivot
            ? '#0284c7'
            : '#d97706'
          : '#2dd4bf',
        strokeWidth: isDirect
          ? isMainstream
            ? 2.6
            : isPivot
            ? 1.7
            : 1.3
          : 1.2,
        opacity: isDirect
          ? isMainstream
            ? 0.9
            : isPivot
            ? 0.65
            : 0.48
          : 0.32,
        dashArray: isMainstream
          ? undefined
          : isPivot
          ? '6 4'
          : '2.5 4.5',
      });
    }

    // 3) Career -> Company edges
    for (const e of CAREER_COMPANY_EDGES) {
      if (countCC >= MAX_PER_GAP) break;
      if (
        !subgraph.careers.has(e.careerId) ||
        !subgraph.companies.has(e.companyId)
      ) {
        continue;
      }
      const isDirect =
        (activeNode.type === 'career' && activeNode.id === e.careerId) ||
        (activeNode.type === 'company' && activeNode.id === e.companyId);

      if (!isDirect && !e.isCoreRole) continue;

      const p1 = getAnchor(`career:${e.careerId}`, 'right');
      const p2 = getAnchor(`company:${e.companyId}`, 'left');
      if (!p1 || !p2) continue;

      countCC++;
      newLines.push({
        key: `cc:${e.careerId}-${e.companyId}`,
        d: makeCurve(p1.x, p1.y, p2.x, p2.y),
        stroke: isDirect ? (e.isCoreRole ? '#e11d48' : '#fb7185') : '#fda4af',
        strokeWidth: isDirect ? (e.isCoreRole ? 2.4 : 1.5) : 1.1,
        opacity: isDirect ? (e.isCoreRole ? 0.85 : 0.52) : 0.3,
      });
    }

    setLines(newLines);
  }, [activeNode, subgraph, pathScope]);

  useEffect(() => {
    const raf = requestAnimationFrame(recomputeLines);
    return () => cancelAnimationFrame(raf);
  }, [
    recomputeLines,
    visibleUniversities,
    visibleMajors,
    visibleCareers,
    visibleCompanies,
    drawerOpen,
  ]);

  useEffect(() => {
    const el = canvasRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      requestAnimationFrame(recomputeLines);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [recomputeLines]);

  const handleColScroll = useCallback(() => {
    requestAnimationFrame(recomputeLines);
  }, [recomputeLines]);

  const handleHorizontalScroll = useCallback(() => {
    const scroller = hScrollRef.current;
    if (!scroller) return;
    const scrollLeft = scroller.scrollLeft;
    const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
    if (scrollLeft <= 16) {
      setActiveMobileCol(0);
      return;
    }
    if (scrollLeft >= maxScroll - 16) {
      setActiveMobileCol(3);
      return;
    }
    const scrollerLeft = scroller.getBoundingClientRect().left;
    let nearest = 0;
    let minDist = Infinity;
    colHeaderRefs.current.forEach((el, idx) => {
      if (!el) return;
      const dist = Math.abs(el.getBoundingClientRect().left - scrollerLeft - 16);
      if (dist < minDist) {
        minDist = dist;
        nearest = idx;
      }
    });
    setActiveMobileCol(nearest);
  }, []);

  const scrollToColumn = useCallback((idx: number) => {
    const scroller = hScrollRef.current;
    const colEl = colHeaderRefs.current[idx];
    if (!scroller || !colEl) return;
    setActiveMobileCol(idx);
    const maxScroll = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    const targetLeft =
      idx === 0
        ? 0
        : idx === 3
        ? maxScroll
        : Math.min(
            maxScroll,
            Math.max(
              0,
              scroller.scrollLeft +
                (colEl.getBoundingClientRect().left -
                  scroller.getBoundingClientRect().left) -
                16
            )
          );
    scroller.scrollTo({
      left: targetLeft,
      behavior: 'smooth',
    });
  }, []);

  const handleCardClick = (type: NodeType, id: string) => {
    if (selected?.type === type && selected?.id === id) {
      onOpenDrawer();
    } else {
      onSelectNode({ type, id });
    }
  };

  return (
    <div className="flex flex-col flex-1 min-h-0 min-w-0 w-full">
      {/* Contextual Status / Quick-Start Strip */}
      <div className="px-4 lg:px-6 py-2.5 bg-white border-b border-slate-200/80 flex flex-wrap items-center justify-between gap-2 shrink-0">
        {selected && selectedSubgraph ? (
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              当前焦点：{getNodeTitle(selected.type, selected.id)}
            </span>
            <span className="text-xs text-slate-600">
              联动路径：
              <strong className="text-indigo-700">
                {selectedSubgraph.universities.size}
              </strong>{' '}
              所高校 ↔{' '}
              <strong className="text-teal-700">
                {selectedSubgraph.majors.size}
              </strong>{' '}
              个专业 ↔{' '}
              <strong className="text-amber-700">
                {selectedSubgraph.careers.size}
              </strong>{' '}
              个职业 ↔{' '}
              <strong className="text-rose-700">
                {selectedSubgraph.companies.size}
              </strong>{' '}
              家公司
            </span>
          </div>
        ) : (
          <div className="flex items-center gap-2 min-w-0 max-w-full overflow-x-auto custom-scrollbar py-0.5">
            <span className="text-xs font-medium text-slate-500 shrink-0 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
              点击任意节点点亮全链路，或试试：
            </span>
            {QUICK_STARTS.map((q) => (
              <button
                key={`${q.type}-${q.id}`}
                onClick={() => onSelectNode({ type: q.type, id: q.id })}
                className="shrink-0 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-transparent hover:border-indigo-200 transition"
              >
                {q.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* 3-tier Mainstream Path Scope Switcher */}
          <div
            className="flex items-center gap-0.5 bg-slate-100 p-0.5 rounded-lg border border-slate-200/80"
            title="控制图谱展示哪些层级的专业-职业关联路径"
          >
            {(
              [
                ['mainstream', '仅看主流'],
                ['standard', '主流+常见转行'],
                ['all', '全部(含跨界)'],
              ] as const
            ).map(([scope, label]) => (
              <button
                key={scope}
                onClick={() => onChangePathScope(scope)}
                className={`px-2 py-1 rounded-md text-[11px] font-semibold transition ${
                  pathScope === scope
                    ? 'bg-white text-teal-800 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Compact Visual Legend */}
          <div className="hidden xl:flex items-center gap-2.5 text-[10px] text-slate-500 px-2 py-1 rounded-lg bg-slate-50 border border-slate-200/70">
            <span className="inline-flex items-center gap-1">
              <span className="w-4 h-0.5 bg-teal-600 rounded-full inline-block" />
              主流直通
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-4 border-t-2 border-dashed border-sky-600 inline-block" />
              常见转行
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="w-4 border-t-2 border-dotted border-amber-600 inline-block" />
              小众跨界
            </span>
          </div>

          {selected && (
            <>
              <button
                onClick={onToggleFocusMode}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition ${
                  focusMode
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
                title="开启后仅显示与当前焦点相连的节点，连线更清晰"
              >
                <Eye className="w-3.5 h-3.5" />
                {focusMode ? '聚焦关联模式' : '全部节点模式'}
              </button>
              {!drawerOpen && (
                <button
                  onClick={onOpenDrawer}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-teal-50 text-teal-800 border border-teal-200 hover:bg-teal-100 transition"
                >
                  <PanelRightOpen className="w-3.5 h-3.5" />
                  查看详情
                </button>
              )}
              <button
                onClick={() => onSelectNode(null)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 hover:bg-slate-200 text-slate-700 transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                重置焦点
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile / Narrow-Screen Quick Column Switcher */}
      <div className="lg:hidden px-3 py-1.5 bg-slate-100/90 border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 overflow-x-auto custom-scrollbar">
          {[
            {
              idx: 0,
              label: '大学',
              count: visibleUniversities.length,
              activeCls: 'bg-indigo-600 text-white border-indigo-600',
            },
            {
              idx: 1,
              label: '专业',
              count: visibleMajors.length,
              activeCls: 'bg-teal-600 text-white border-teal-600',
            },
            {
              idx: 2,
              label: '职业',
              count: visibleCareers.length,
              activeCls: 'bg-amber-600 text-white border-amber-600',
            },
            {
              idx: 3,
              label: '公司',
              count: visibleCompanies.length,
              activeCls: 'bg-rose-600 text-white border-rose-600',
            },
          ].map((tab) => {
            const isActive = activeMobileCol === tab.idx;
            return (
              <button
                key={tab.idx}
                type="button"
                onClick={() => scrollToColumn(tab.idx)}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold border transition ${
                  isActive
                    ? tab.activeCls
                    : 'bg-white text-slate-600 border-slate-200'
                }`}
              >
                {tab.label}
                <span className="ml-0.5 opacity-80">({tab.count})</span>
              </button>
            );
          })}
        </div>
        <span className="text-[10px] text-slate-400 shrink-0 hidden sm:inline">
          ← 左右滑动查看全部 4 栏 →
        </span>
      </div>

      {/* Unified Horizontal Scroll Container (Headers + 4 Columns + SVG Overlay move in lockstep) */}
      <div
        ref={hScrollRef}
        onScroll={handleHorizontalScroll}
        className="w-full min-w-0 flex-1 overflow-x-auto overflow-y-hidden bg-slate-50 custom-scrollbar"
      >
        <div className="min-w-[960px] w-full h-[74dvh] min-h-[460px] md:h-full md:min-h-0 flex flex-col">
          {/* 4-Column Headers + Mini Filters */}
          <div className="grid grid-cols-4 gap-5 lg:gap-9 px-4 lg:px-6 pt-3 pb-2 bg-slate-50 shrink-0">
            {/* Col 1 Header */}
            <div
              ref={(el) => {
                colHeaderRefs.current[0] = el;
              }}
              className="flex flex-col gap-1.5"
            >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-sm font-bold text-indigo-900">
              <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center">
                <GraduationCap className="w-3.5 h-3.5" />
              </span>
              大学
              <span className="text-xs font-normal text-slate-500">
                ({visibleUniversities.length})
              </span>
            </div>
            <div className="flex gap-1">
              {['ALL', 'C9', '985', '211', '特色'].map((t) => (
                <button
                  key={t}
                  onClick={() => setUniFilter(t)}
                  className={`px-1.5 py-0.5 text-[10px] rounded font-medium transition ${
                    uniFilter === t
                      ? 'bg-indigo-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-indigo-50'
                  }`}
                >
                  {t === 'ALL' ? '全部' : t}
                </button>
              ))}
            </div>
          </div>
          {studentRank && (
            <div className="flex items-center gap-1">
              <span className="text-[10px] text-indigo-700 font-semibold mr-0.5">
                {prov.name}
                {targetScore}分:
              </span>
              {(['ALL', '冲', '稳', '保'] as const).map((tier) => (
                <button
                  key={tier}
                  onClick={() => setMatchFilter(tier)}
                  className={`px-1.5 py-0.5 text-[10px] rounded font-bold transition ${
                    matchFilter === tier
                      ? tier === '冲'
                        ? 'bg-rose-600 text-white'
                        : tier === '稳'
                        ? 'bg-emerald-600 text-white'
                        : tier === '保'
                        ? 'bg-sky-600 text-white'
                        : 'bg-indigo-600 text-white'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tier === 'ALL' ? '冲稳保全部' : tier}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Col 2 Header */}
        <div
          ref={(el) => {
            colHeaderRefs.current[1] = el;
          }}
          className="flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-sm font-bold text-teal-900">
              <span className="w-6 h-6 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center">
                <BookOpen className="w-3.5 h-3.5" />
              </span>
              本科专业
              <span className="text-xs font-normal text-slate-500">
                ({visibleMajors.length})
              </span>
            </div>
            <select
              value={majorFilter}
              onChange={(e) => setMajorFilter(e.target.value)}
              className="text-[11px] bg-white border border-slate-200 rounded-md px-1.5 py-0.5 text-slate-700 outline-none focus:border-teal-400"
            >
              <option value="ALL">全部门类</option>
              <option value="工学">工学</option>
              <option value="理学">理学</option>
              <option value="经济学">经济学</option>
              <option value="管理学">管理学</option>
              <option value="医学">医学</option>
              <option value="法学">法学</option>
              <option value="文学">文史哲</option>
              <option value="教育学">教育学</option>
              <option value="艺术学">艺术学</option>
              <option value="农学">农学</option>
            </select>
          </div>
        </div>

        {/* Col 3 Header */}
        <div
          ref={(el) => {
            colHeaderRefs.current[2] = el;
          }}
          className="flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-sm font-bold text-amber-900">
              <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                <Briefcase className="w-3.5 h-3.5" />
              </span>
              职业方向
              <span className="text-xs font-normal text-slate-500">
                ({visibleCareers.length})
              </span>
            </div>
            <select
              value={careerFilter}
              onChange={(e) => setCareerFilter(e.target.value)}
              className="text-[11px] bg-white border border-slate-200 rounded-md px-1.5 py-0.5 text-slate-700 outline-none focus:border-amber-400"
            >
              <option value="ALL">全部分类</option>
              <option value="软件与AI">软件与AI</option>
              <option value="硬件与芯片">硬件与芯片</option>
              <option value="工程与制造">工程与制造</option>
              <option value="金融与商业">金融与商业</option>
              <option value="医疗与生命科学">医疗与生命</option>
              <option value="法律与公共事务">法律与公职</option>
              <option value="内容与设计">内容与设计</option>
              <option value="科研与教育">科研与教育</option>
            </select>
          </div>
        </div>

        {/* Col 4 Header */}
        <div
          ref={(el) => {
            colHeaderRefs.current[3] = el;
          }}
          className="flex flex-col gap-1.5"
        >
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1.5 text-sm font-bold text-rose-900">
              <span className="w-6 h-6 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center">
                <Building2 className="w-3.5 h-3.5" />
              </span>
              全球代表公司
              <span className="text-xs font-normal text-slate-500">
                ({visibleCompanies.length})
              </span>
            </div>
            <select
              value={companyRegion}
              onChange={(e) => setCompanyRegion(e.target.value)}
              className="text-[11px] bg-white border border-slate-200 rounded-md px-1.5 py-0.5 text-slate-700 outline-none focus:border-rose-400"
            >
              <option value="ALL">全球范围</option>
              <option value="中国大陆">中国大陆</option>
              <option value="北美">北美</option>
              <option value="欧洲">欧洲</option>
              <option value="日韩及亚太">日韩及亚太</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main 4-Column Graph Canvas with SVG Overlay */}
      <div
        ref={canvasRef}
        className="relative flex-1 min-h-0 overflow-hidden bg-slate-50"
      >
        {/* Dynamic Bezier SVG Overlay */}
        <svg
          width={svgSize.width}
          height={svgSize.height}
          className="pointer-events-none absolute inset-0 z-10"
        >
          {lines.map((line) => (
            <path
              key={line.key}
              d={line.d}
              fill="none"
              stroke={line.stroke}
              strokeWidth={line.strokeWidth}
              strokeOpacity={line.opacity}
              strokeDasharray={line.dashArray}
              strokeLinecap="round"
            />
          ))}
        </svg>

        <div className="grid grid-cols-4 gap-5 lg:gap-9 px-4 lg:px-6 pb-6 h-full relative z-20">
          {/* Column 1: Universities */}
          <div
            onScroll={handleColScroll}
            className="h-full overflow-y-auto custom-scrollbar pr-1.5 space-y-2 pb-16"
          >
            {visibleUniversities.map((u) => {
              const isSelected =
                selected?.type === 'university' && selected.id === u.id;
              const isHighlighted = subgraph?.universities.has(u.id);
              const isDimmed = Boolean(activeNode && !isHighlighted);
              const isFlagshipForSelectedMajor =
                selected?.type === 'major' &&
                uniMajorFlagshipSet.has(`${u.id}__${selected.id}`);
              const bjMatchTier = studentRank
                ? classifyProvinceMatchTier(studentRank, u, provinceCode)
                : null;

              return (
                <button
                  key={u.id}
                  ref={registerNodeRef(`university:${u.id}`)}
                  onClick={() => handleCardClick('university', u.id)}
                  onMouseEnter={() => {
                    if (!selected) setHovered({ type: 'university', id: u.id });
                  }}
                  onMouseLeave={() => {
                    if (!selected) setHovered(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all duration-150 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-md ring-2 ring-indigo-300'
                      : isHighlighted
                      ? 'bg-white border-indigo-300 shadow-soft hover:border-indigo-500'
                      : isDimmed
                      ? 'bg-white/60 border-slate-200/70 opacity-40 hover:opacity-80'
                      : 'bg-white border-slate-200/90 hover:border-indigo-300 hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`text-sm font-bold truncate ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {u.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {isFavorite('university', u.id) && (
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      )}
                      {bjMatchTier && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-extrabold ${
                            isSelected
                              ? 'bg-white/25 text-white'
                              : MATCH_TIER_BADGE[bjMatchTier]
                          }`}
                        >
                          {bjMatchTier}
                        </span>
                      )}
                      {isFlagshipForSelectedMajor && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          ★王牌
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-1.5">
                    <div className="flex flex-wrap gap-1">
                      {u.tiers.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-indigo-50 text-indigo-700'
                          }`}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`text-[11px] truncate ${
                        isSelected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {u.city}
                    </span>
                  </div>
                </button>
              );
            })}
            {visibleUniversities.length === 0 && (
              <EmptyColHint text="当前筛选下无匹配高校" />
            )}
          </div>

          {/* Column 2: Majors */}
          <div
            onScroll={handleColScroll}
            className="h-full overflow-y-auto custom-scrollbar pr-1.5 space-y-2 pb-16"
          >
            {visibleMajors.map((m) => {
              const isSelected =
                selected?.type === 'major' && selected.id === m.id;
              const isHighlighted = subgraph?.majors.has(m.id);
              const isDimmed = Boolean(activeNode && !isHighlighted);
              const verdictInfo = VERDICT_DOT[m.zhangXuefeng.verdict];
              const isFlagshipForUni =
                selected?.type === 'university' &&
                uniMajorFlagshipSet.has(`${selected.id}__${m.id}`);
              const strengthForCareer =
                selected?.type === 'career'
                  ? getMajorCareerStrength(m.id, selected.id)
                  : undefined;

              return (
                <button
                  key={m.id}
                  ref={registerNodeRef(`major:${m.id}`)}
                  onClick={() => handleCardClick('major', m.id)}
                  onMouseEnter={() => {
                    if (!selected) setHovered({ type: 'major', id: m.id });
                  }}
                  onMouseLeave={() => {
                    if (!selected) setHovered(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all duration-150 ${
                    isSelected
                      ? 'bg-teal-600 text-white border-teal-600 shadow-md ring-2 ring-teal-300'
                      : isHighlighted
                      ? 'bg-white border-teal-300 shadow-soft hover:border-teal-500'
                      : isDimmed
                      ? 'bg-white/60 border-slate-200/70 opacity-40 hover:opacity-80'
                      : 'bg-white border-slate-200/90 hover:border-teal-300 hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`text-sm font-bold truncate ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {m.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {isFavorite('major', m.id) && (
                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      )}
                      {isFlagshipForUni && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          ★王牌
                        </span>
                      )}
                      {strengthForCareer && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : STRENGTH_BADGE_STYLE[strengthForCareer]
                          }`}
                        >
                          {ASYMMETRIC_MAJOR_LABEL[strengthForCareer]}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-1.5">
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-teal-50 text-teal-800'
                      }`}
                    >
                      {m.subjectReq.code}
                    </span>
                    {verdictInfo && (
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] ${
                          isSelected ? 'text-teal-100' : 'text-slate-500'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            isSelected ? 'bg-white' : verdictInfo.color
                          }`}
                        />
                        {verdictInfo.short}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
            {visibleMajors.length === 0 && (
              <EmptyColHint text="当前选科或路径下无匹配专业，请调整顶部筛选" />
            )}
          </div>

          {/* Column 3: Careers */}
          <div
            onScroll={handleColScroll}
            className="h-full overflow-y-auto custom-scrollbar pr-1.5 space-y-2 pb-16"
          >
            {visibleCareers.map((c) => {
              const isSelected =
                selected?.type === 'career' && selected.id === c.id;
              const isHighlighted = subgraph?.careers.has(c.id);
              const isDimmed = Boolean(activeNode && !isHighlighted);
              const mid5yr = c.salaryCurve[2]?.median ?? 0;
              const strengthForMajor =
                selected?.type === 'major'
                  ? getMajorCareerStrength(selected.id, c.id)
                  : undefined;

              return (
                <button
                  key={c.id}
                  ref={registerNodeRef(`career:${c.id}`)}
                  onClick={() => handleCardClick('career', c.id)}
                  onMouseEnter={() => {
                    if (!selected) setHovered({ type: 'career', id: c.id });
                  }}
                  onMouseLeave={() => {
                    if (!selected) setHovered(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all duration-150 ${
                    isSelected
                      ? 'bg-amber-600 text-white border-amber-600 shadow-md ring-2 ring-amber-300'
                      : isHighlighted
                      ? 'bg-white border-amber-300 shadow-soft hover:border-amber-500'
                      : isDimmed
                      ? 'bg-white/60 border-slate-200/70 opacity-40 hover:opacity-80'
                      : 'bg-white border-slate-200/90 hover:border-amber-300 hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`text-sm font-bold leading-snug line-clamp-1 ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {c.name}
                    </span>
                    {isFavorite('career', c.id) && (
                      <Star className="w-3 h-3 fill-amber-300 text-amber-400 shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-1.5">
                    <div className="flex items-center gap-1.5 min-w-0">
                      {strengthForMajor && (
                        <span
                          className={`text-[10px] px-1.5 py-0.5 rounded font-semibold shrink-0 ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : STRENGTH_BADGE_STYLE[strengthForMajor]
                          }`}
                        >
                          {strengthForMajor}
                        </span>
                      )}
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-semibold truncate ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        3-5年中位 ~{mid5yr}万/年
                      </span>
                    </div>
                    <span
                      className={`text-[10px] truncate shrink-0 ${
                        isSelected ? 'text-amber-100' : 'text-slate-500'
                      }`}
                    >
                      {c.category}
                    </span>
                  </div>
                </button>
              );
            })}
            {visibleCareers.length === 0 && (
              <EmptyColHint text="当前筛选下无匹配职业" />
            )}
          </div>

          {/* Column 4: Companies */}
          <div
            onScroll={handleColScroll}
            className="h-full overflow-y-auto custom-scrollbar pr-1.5 space-y-2 pb-16"
          >
            {visibleCompanies.map((co) => {
              const isSelected =
                selected?.type === 'company' && selected.id === co.id;
              const isHighlighted = subgraph?.companies.has(co.id);
              const isDimmed = Boolean(activeNode && !isHighlighted);

              return (
                <button
                  key={co.id}
                  ref={registerNodeRef(`company:${co.id}`)}
                  onClick={() => handleCardClick('company', co.id)}
                  onMouseEnter={() => {
                    if (!selected) setHovered({ type: 'company', id: co.id });
                  }}
                  onMouseLeave={() => {
                    if (!selected) setHovered(null);
                  }}
                  className={`w-full text-left p-3 rounded-xl border transition-all duration-150 ${
                    isSelected
                      ? 'bg-rose-600 text-white border-rose-600 shadow-md ring-2 ring-rose-300'
                      : isHighlighted
                      ? 'bg-white border-rose-300 shadow-soft hover:border-rose-500'
                      : isDimmed
                      ? 'bg-white/60 border-slate-200/70 opacity-40 hover:opacity-80'
                      : 'bg-white border-slate-200/90 hover:border-rose-300 hover:shadow-soft'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`text-sm font-bold truncate ${
                        isSelected ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {co.name}
                    </span>
                    {isFavorite('company', co.id) && (
                      <Star className="w-3 h-3 fill-amber-300 text-amber-400 shrink-0" />
                    )}
                  </div>
                  <div className="flex items-center justify-between gap-1 mt-1.5">
                    <div className="flex items-center gap-1 shrink-0">
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {co.country}
                      </span>
                      {companyHasLocalHub(co, provinceCode) && (
                        <span
                          className={`text-[10px] px-1 py-0.5 rounded font-medium ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-indigo-50 text-indigo-700'
                          }`}
                          title={`在${prov.name}及周边核心城市设有总部、研发或分支机构`}
                        >
                          {prov.localHubLabel}
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-[10px] truncate ${
                        isSelected ? 'text-rose-100' : 'text-slate-500'
                      }`}
                    >
                      {co.sector}
                    </span>
                  </div>
                </button>
              );
            })}
            {visibleCompanies.length === 0 && (
              <EmptyColHint text="当前筛选下无匹配机构" />
            )}
          </div>
        </div>
      </div>
        </div>
      </div>
    </div>
  );
};

const EmptyColHint: React.FC<{ text: string }> = ({ text }) => (
  <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-white/60 text-center text-xs text-slate-500 flex flex-col items-center gap-1.5">
    <AlertCircle className="w-4 h-4 text-slate-400" />
    <span>{text}</span>
  </div>
);
