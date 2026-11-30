import React, { useState, useCallback, useEffect } from 'react';
import { TopHeader, ActiveTab } from './components/TopHeader';
import { FilterToolbar } from './components/FilterToolbar';
import { LayeredGraphView } from './components/LayeredGraphView';
import { ReversePathView } from './components/ReversePathView';
import { CompareView, CompareSubTab } from './components/CompareView';
import { ProvinceGuideView } from './components/ProvinceGuideView';
import { TrendSignalsView } from './components/TrendSignalsView';
import { NotebookView } from './components/NotebookView';
import { NodeDetailDrawer } from './components/NodeDetailDrawer';
import { useStudyNotebook } from './hooks/useStudyNotebook';
import {
  GradeStage,
  PathScope,
  PathTag,
  ProvinceCode,
  SelectedNode,
  SubjectChoice,
} from './types/graph';
import { isValidProvinceCode } from './data/provinceProfiles';
import { GRADE_STAGE_MAP } from './data/gradeStages';

const STORAGE_KEY_PROFILE = 'gaokao_atlas_profile_v1';

function isValidGradeStage(val: string | null): val is GradeStage {
  return Boolean(val && val in GRADE_STAGE_MAP);
}

function loadInitialProfile(): {
  provinceCode: ProvinceCode;
  gradeStage: GradeStage;
} {
  let provinceCode: ProvinceCode = 'beijing';
  let gradeStage: GradeStage = 'g1';

  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROFILE);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (isValidProvinceCode(parsed?.provinceCode)) {
        provinceCode = parsed.provinceCode;
      }
      if (isValidGradeStage(parsed?.gradeStage)) {
        gradeStage = parsed.gradeStage;
      }
    }
  } catch {
    // ignore storage errors
  }

  // URL params (?prov=fujian&grade=g3) override localStorage for frictionless sharing
  try {
    const params = new URLSearchParams(window.location.search);
    const urlProv = params.get('prov');
    const urlGrade = params.get('grade');
    if (isValidProvinceCode(urlProv)) provinceCode = urlProv;
    if (isValidGradeStage(urlGrade)) gradeStage = urlGrade;
  } catch {
    // ignore URL errors
  }

  return { provinceCode, gradeStage };
}

export function App() {
  const initialProfile = loadInitialProfile();
  const [provinceCode, setProvinceCode] = useState<ProvinceCode>(
    initialProfile.provinceCode
  );
  const [gradeStage, setGradeStage] = useState<GradeStage>(
    initialProfile.gradeStage
  );

  const [activeTab, setActiveTab] = useState<ActiveTab>('graph');
  const [selected, setSelected] = useState<SelectedNode | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const [chosenSubjects, setChosenSubjects] = useState<SubjectChoice[]>([]);
  const [selectedPathTag, setSelectedPathTag] = useState<PathTag | 'ALL'>('ALL');
  const [focusMode, setFocusMode] = useState<boolean>(true);
  const [pathScope, setPathScope] = useState<PathScope>('all');
  const [targetScore, setTargetScore] = useState<number | null>(null);

  const [compareSubTab, setCompareSubTab] = useState<CompareSubTab>(
    GRADE_STAGE_MAP[initialProfile.gradeStage].defaultCompareSubTab
  );
  const [compareUniIds, setCompareUniIds] = useState<string[]>([
    'sjtu',
    'zju',
    'ustc',
  ]);
  const [compareMajorIds, setCompareMajorIds] = useState<string[]>([
    'cs',
    'electrical',
    'clinical-med',
  ]);
  const [compareCareerIds, setCompareCareerIds] = useState<string[]>([
    'ai-algo',
    'power-grid-eng',
    'physician',
  ]);

  const notebook = useStudyNotebook();

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY_PROFILE,
        JSON.stringify({ provinceCode, gradeStage })
      );
    } catch {
      // ignore storage errors
    }
  }, [provinceCode, gradeStage]);

  const handleChangeProvince = useCallback((code: ProvinceCode) => {
    setProvinceCode(code);
    // Clear score filter when switching provinces (scales & lines differ across 31 provinces)
    setTargetScore(null);
  }, []);

  const handleChangeGradeStage = useCallback((stage: GradeStage) => {
    setGradeStage(stage);
    setCompareSubTab(GRADE_STAGE_MAP[stage].defaultCompareSubTab);
  }, []);

  const handleSelectNode = useCallback((node: SelectedNode | null) => {
    setSelected(node);
    setDrawerOpen(Boolean(node));
  }, []);

  const handleJumpToGraph = useCallback((node: SelectedNode) => {
    setActiveTab('graph');
    setSelected(node);
    setDrawerOpen(true);
  }, []);

  const handleAddCompareUni = useCallback((id: string) => {
    setCompareUniIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
    setCompareSubTab('university');
    setActiveTab('compare');
    setDrawerOpen(false);
  }, []);

  const handleAddCompareMajor = useCallback((id: string) => {
    setCompareMajorIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
    setCompareSubTab('major');
    setActiveTab('compare');
    setDrawerOpen(false);
  }, []);

  const handleAddCompareCareer = useCallback((id: string) => {
    setCompareCareerIds((prev) => {
      if (prev.includes(id)) return prev;
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
    setCompareSubTab('career');
    setActiveTab('compare');
    setDrawerOpen(false);
  }, []);

  const handleChangeTab = useCallback((tab: ActiveTab) => {
    setActiveTab(tab);
    setDrawerOpen(false);
  }, []);

  const handleApplySubjectsAndJump = useCallback((subjects: SubjectChoice[]) => {
    setChosenSubjects(subjects);
    setActiveTab('graph');
    setDrawerOpen(false);
  }, []);

  const handleApplyScoreAndJump = useCallback((score: number) => {
    setTargetScore(score);
    setActiveTab('graph');
    setDrawerOpen(false);
  }, []);

  return (
    <div className="min-h-[100dvh] md:h-screen w-full flex flex-col overflow-x-hidden md:overflow-hidden bg-slate-50">
      <TopHeader
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        onJumpToNode={handleJumpToGraph}
        favoriteCount={notebook.favorites.length}
        noteCount={Object.keys(notebook.notes).length}
        provinceCode={provinceCode}
        onChangeProvince={handleChangeProvince}
        gradeStage={gradeStage}
        onChangeGradeStage={handleChangeGradeStage}
      />

      {activeTab === 'graph' && (
        <FilterToolbar
          provinceCode={provinceCode}
          gradeStage={gradeStage}
          chosenSubjects={chosenSubjects}
          onChangeSubjects={setChosenSubjects}
          selectedPathTag={selectedPathTag}
          onChangePathTag={setSelectedPathTag}
          targetScore={targetScore}
          onChangeTargetScore={setTargetScore}
          onOpenProvinceGuide={() => handleChangeTab('beijing')}
        />
      )}

      <div className="flex-1 flex min-w-0 relative md:overflow-hidden">
        {activeTab === 'graph' && (
          <LayeredGraphView
            selected={selected}
            onSelectNode={handleSelectNode}
            onOpenDrawer={() => setDrawerOpen(true)}
            drawerOpen={drawerOpen}
            chosenSubjects={chosenSubjects}
            selectedPathTag={selectedPathTag}
            focusMode={focusMode}
            onToggleFocusMode={() => setFocusMode((v) => !v)}
            pathScope={pathScope}
            onChangePathScope={setPathScope}
            provinceCode={provinceCode}
            gradeStage={gradeStage}
            targetScore={targetScore}
            isFavorite={notebook.isFavorite}
          />
        )}

        {activeTab === 'reverse' && (
          <ReversePathView
            chosenSubjects={chosenSubjects}
            onInspectNode={handleSelectNode}
            onJumpToGraph={handleJumpToGraph}
          />
        )}

        {activeTab === 'compare' && (
          <CompareView
            subTab={compareSubTab}
            onChangeSubTab={setCompareSubTab}
            compareUniIds={compareUniIds}
            onChangeUniIds={setCompareUniIds}
            compareMajorIds={compareMajorIds}
            onChangeMajorIds={setCompareMajorIds}
            compareCareerIds={compareCareerIds}
            onChangeCareerIds={setCompareCareerIds}
            provinceCode={provinceCode}
            gradeStage={gradeStage}
            targetScore={targetScore}
            abzPlan={notebook.abzPlan}
            onInspectNode={handleSelectNode}
          />
        )}

        {activeTab === 'beijing' && (
          <ProvinceGuideView
            provinceCode={provinceCode}
            targetScore={targetScore}
            onChangeTargetScore={setTargetScore}
            onApplySubjectsAndJump={handleApplySubjectsAndJump}
            onApplyScoreAndJump={handleApplyScoreAndJump}
            onInspectNode={handleSelectNode}
          />
        )}

        {activeTab === 'signals' && (
          <TrendSignalsView
            customSignals={notebook.customSignals}
            onAddCustomSignal={notebook.addCustomSignal}
            onDeleteCustomSignal={notebook.deleteCustomSignal}
            onInspectNode={handleSelectNode}
          />
        )}

        {activeTab === 'notebook' && (
          <NotebookView
            gradeStage={gradeStage}
            favorites={notebook.favorites}
            notes={notebook.notes}
            cheapTests={notebook.cheapTests}
            abzPlan={notebook.abzPlan}
            onToggleFavorite={notebook.toggleFavorite}
            onSetCheapTestOutcome={notebook.setCheapTestOutcome}
            onUpdateAbzSlot={notebook.updateAbzSlot}
            onToggleNodeInAbzSlot={notebook.toggleNodeInAbzSlot}
            onApplyAbzPreset={notebook.applyAbzPreset}
            onResetAbzPlan={notebook.resetAbzPlan}
            onInspectNode={handleSelectNode}
            onExportBackup={notebook.exportBackup}
            onImportBackup={notebook.importBackup}
          />
        )}

        {drawerOpen && selected && (
          <NodeDetailDrawer
            selected={selected}
            onClose={() => setDrawerOpen(false)}
            onSelectNode={handleSelectNode}
            chosenSubjects={chosenSubjects}
            provinceCode={provinceCode}
            gradeStage={gradeStage}
            targetScore={targetScore}
            customSignals={notebook.customSignals}
            onOpenSignalsTab={() => handleChangeTab('signals')}
            isFavorite={notebook.isFavorite}
            onToggleFavorite={notebook.toggleFavorite}
            noteText={notebook.getNote(selected.type, selected.id)}
            onSaveNote={notebook.saveNote}
            onAddCompareUni={handleAddCompareUni}
            onAddCompareMajor={handleAddCompareMajor}
            onAddCompareCareer={handleAddCompareCareer}
            getCheapTestRecord={notebook.getCheapTestRecord}
            onSetCheapTestOutcome={notebook.setCheapTestOutcome}
            onSaveCheapTestReflection={notebook.saveCheapTestReflection}
            isNodeInAbzSlot={notebook.isNodeInAbzSlot}
            onToggleNodeInAbzSlot={notebook.toggleNodeInAbzSlot}
          />
        )}
      </div>
    </div>
  );
}

export default App;
