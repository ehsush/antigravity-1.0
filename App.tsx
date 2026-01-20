
import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Divination from './pages/Divination';
import Result from './pages/Result';
import Library from './pages/Library';
import Profile from './pages/Profile';
import { TabKey, LineResult, DetailedAnalysis, LibraryTarget, DivinationContext } from './types';
import { generateInterpretation } from './services/geminiService';
import { calculateHexagrams } from './utils/iching';
import { getHexagramByBinary } from './utils/iching';
import { GlobalProvider, useGlobal } from './context/GlobalContext';
import History from './pages/History';
import Favorites from './pages/Favorites';
import Progress from './pages/Progress';
import Settings from './pages/Settings';
import Help from './pages/Help';
import BookReader from './pages/BookReader';
import { DivinationRecord } from './types';

const App: React.FC = () => {
  const { addToHistory, updateHistoryItem, showToast } = useGlobal();
  const [activeTab, setActiveTab] = useState<TabKey>(TabKey.Home);
  const [divinationResult, setDivinationResult] = useState<{ lines: LineResult[], question: string, recordId?: string } | null>(null);

  // Navigation Params
  const [libraryTarget, setLibraryTarget] = useState<LibraryTarget | null>(null);

  // Divination Context (Reference Hexagram from Library)
  const [divinationContext, setDivinationContext] = useState<DivinationContext | undefined>(undefined);

  const [aiPromise, setAiPromise] = useState<Promise<DetailedAnalysis> | null>(null);

  const handleDivinationProcessingStart = (lines: LineResult[], question: string) => {
    const { primary, relating } = calculateHexagrams(lines);
    // Pass the context to the AI service
    const promise = generateInterpretation(question, primary, relating, lines, divinationContext);
    setAiPromise(promise);
  };

  const handleHistorySelection = (record: DivinationRecord) => {
    setDivinationResult({ lines: record.lines, question: record.question, recordId: record.id });
    if (record.aiInterpretation) {
      setAiPromise(Promise.resolve(record.aiInterpretation));
    } else {
      setAiPromise(null);
    }
    setActiveTab(TabKey.Divination);
  };

  const handleAnalysisComplete = (analysis: DetailedAnalysis) => {
    if (divinationResult?.recordId) {
      updateHistoryItem(divinationResult.recordId, { aiInterpretation: analysis });
    }
  };

  const handleDivinationComplete = (lines: LineResult[], question: string) => {
    const { primary, relating } = calculateHexagrams(lines);
    const newRecord: DivinationRecord = {
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      question,
      lines,
      primaryHexagram: primary,
      relatingHexagram: relating
    };
    addToHistory(newRecord);
    setDivinationResult({ lines, question, recordId: newRecord.id });
  };

  const handleBackToDivination = () => {
    setDivinationResult(null);
    setAiPromise(null);
    // Optionally keep context, or clear it? Let's keep it until manually cleared or new session.
  };

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab);
    if (tab === TabKey.Library) {
      setLibraryTarget(null);
    }
  };

  const handleNavigateToLibrary = (target: LibraryTarget) => {
    setLibraryTarget(target);
    setActiveTab(TabKey.Library);
  };

  const handleAddToContext = (ctx: DivinationContext) => {
    setDivinationContext(ctx);
    setActiveTab(TabKey.Divination);
    // Show a simple toast or alert logic here if needed, 
    // for now the UI transition is the feedback.
  };

  const clearDivinationContext = () => {
    setDivinationContext(undefined);
  }

  const renderContent = () => {
    switch (activeTab) {
      case TabKey.Home:
        return <Home onNavigate={handleTabChange} onNavigateToLibrary={handleNavigateToLibrary} />;
      case TabKey.Divination:
        if (divinationResult) {
          return (
            <Result
              lines={divinationResult.lines}
              question={divinationResult.question}
              onBack={handleBackToDivination}
              aiPromise={aiPromise}
              onNavigateToLibrary={handleNavigateToLibrary}
              recordId={divinationResult.recordId}
              onAnalysisComplete={handleAnalysisComplete}
            />
          );
        }
        return (
          <Divination
            onComplete={handleDivinationComplete}
            onProcessingStart={handleDivinationProcessingStart}
            onBack={() => handleTabChange(TabKey.Home)}
            context={divinationContext} // Pass context to display
            onClearContext={clearDivinationContext}
          />
        );
      case TabKey.Library:
        return <Library initialTarget={libraryTarget} onAddToContext={handleAddToContext} />;
      case TabKey.Profile:
        return <Profile onNavigate={handleTabChange} />;
      case TabKey.History:
        return <History onSelect={handleHistorySelection} onBack={() => handleTabChange(TabKey.Profile)} />;
      case TabKey.Favorites:
        return <Favorites
          onSelectRecord={handleHistorySelection}
          onSelectHexagram={(id) => handleNavigateToLibrary({ hexagramId: id })}
          onBack={() => handleTabChange(TabKey.Profile)}
        />;
      case TabKey.Progress:
        return <Progress onBack={() => handleTabChange(TabKey.Home)} />;
      default:
        return <Home onNavigate={handleTabChange} onNavigateToLibrary={handleNavigateToLibrary} />;
    }
  };

  return (
    <GlobalProvider>
      <Layout activeTab={activeTab} onTabChange={handleTabChange}>
        {renderContent()}
      </Layout>
    </GlobalProvider>
  );
};

export default App;
