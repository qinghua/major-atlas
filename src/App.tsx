import React, { useState, useCallback } from 'react';
import { TopHeader, ActiveTab } from './components/TopHeader';
import { FilterToolbar } from './components/FilterToolbar';
import { LayeredGraphView } from './components/LayeredGraphView';
import { ReversePathView } from './components/ReversePathView';
import { CompareView, CompareSubTab } from './components/CompareView';
import { BeijingGuideView } from './components/BeijingGuideView';
import { TrendSignalsView } from './components/TrendSignalsView';
import { NotebookView } from './components/NotebookView';
import { NodeDetailDrawer } from './components/NodeDetailDrawer';
import { useStudyNotebook } from './hooks/useStudyNotebook';
import { PathScope, PathTag, SelectedNode, SubjectChoice } from './types/graph';

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('graph');
  const [selected, setSelected] = useState<SelectedNode | null>(null);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);

  const [chosenSubjects, setChosenSubjects] = useState<SubjectChoice[]>([]);
  const [selectedPathTag, setSelectedPathTag] = useState<PathTag | 'ALL'>('ALL');
  const [focusMode, setFocusMode] = useState<boolean>(true);
  const [pathScope, setPathScope] = useState<PathScope>('all');
  const [beijingTargetScore, setBeijingTargetScore] = useState<number | null>(
    null
  );

  // Sensible eye-opening defaults for high schooler comparison
  const [compareSubTab, setCompareSubTab] = useState<CompareSubTab>('university');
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
    setBeijingTargetScore(score);
    setActiveTab('graph');
    setDrawerOpen(false);
  }, []);

  return (
    <div className="h-screen flex flex-col overflow-hidden bg-slate-50">
      <TopHeader
        activeTab={activeTab}
        onChangeTab={handleChangeTab}
        onJumpToNode={handleJumpToGraph}
        favoriteCount={notebook.favorites.length}
        noteCount={Object.keys(notebook.notes).length}
      />

      <div className="relative flex-1 flex flex-col min-h-0 overflow-hidden">
        {activeTab === 'graph' && (
          <FilterToolbar
            chosenSubjects={chosenSubjects}
            onChangeSubjects={setChosenSubjects}
            selectedPathTag={selectedPathTag}
            onChangePathTag={setSelectedPathTag}
            beijingTargetScore={beijingTargetScore}
            onChangeBeijingTargetScore={setBeijingTargetScore}
            onOpenBeijingGuide={() => handleChangeTab('beijing')}
          />
        )}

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
            beijingTargetScore={beijingTargetScore}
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
            onInspectNode={handleSelectNode}
          />
        )}

        {activeTab === 'beijing' && (
          <BeijingGuideView
            beijingTargetScore={beijingTargetScore}
            onChangeBeijingTargetScore={setBeijingTargetScore}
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
            beijingTargetScore={beijingTargetScore}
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
