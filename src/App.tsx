import React, { useState } from 'react';
import { BookOpen, FileText, FlaskConical, Layers, Shuffle } from 'lucide-react';
import rawCurriculum from './data/curriculum.json';
import { AppView, CurriculumData } from './types';
import { useStudyProgress } from './hooks/useStudyProgress';
import { LearnPath } from './components/LearnPath';
import { MechanismLabs } from './components/labs/MechanismLabs';
import { PassageLab } from './components/PassageLab';
import { DifferentialBlitz } from './components/DifferentialBlitz';
import { ReviewAndAnki } from './components/ReviewAndAnki';

const curriculum = rawCurriculum as CurriculumData;

export function App() {
  const [view, setView] = useState<AppView>('learn');
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [labInitialTab, setLabInitialTab] = useState<'gut' | 'muscle' | 'immune'>('gut');

  const {
    state: progress,
    answerMicroCheck,
    recordQuestionAttempt,
    clearQuestionAttempt,
    toggleStrikethrough,
    rateFlashcard,
    recordBlitzScore,
    resetProgress,
  } = useStudyProgress();

  const totalQsAnswered = Object.keys(progress.questionAttempts).length;
  const totalMicroChecks = Object.keys(progress.microCheckAnswers).length;
  const overallPct = Math.round(((totalQsAnswered + totalMicroChecks) / (50 + 25)) * 100);

  const navItems: { id: AppView; label: string; shortLabel: string; icon: React.ReactNode }[] = [
    { id: 'learn', label: 'First-Pass Path', shortLabel: 'Learn', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'labs', label: 'Mechanism Labs', shortLabel: 'Labs', icon: <FlaskConical className="w-4 h-4" /> },
    { id: 'passage', label: 'Passage Lab (50Q)', shortLabel: 'Passages', icon: <FileText className="w-4 h-4" /> },
    { id: 'blitz', label: 'Differential Blitz', shortLabel: 'Blitz', icon: <Shuffle className="w-4 h-4" /> },
    { id: 'review', label: 'Review & Anki', shortLabel: 'Review', icon: <Layers className="w-4 h-4" /> },
  ];

  const handleJumpToPassage = (moduleId: number) => {
    setActiveModuleId(moduleId);
    setView('passage');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLaunchLab = (tab: 'gut' | 'muscle' | 'immune') => {
    setLabInitialTab(tab);
    setView('labs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#13293D]">
      {/* Persistent Top Header */}
      <header className="sticky top-0 z-30 bg-[#F9F7F2]/92 backdrop-blur-md border-b border-[#E6E0D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          {/* Brand */}
          <button
            onClick={() => setView('learn')}
            className="flex items-center gap-2.5 text-left cursor-pointer min-w-0"
          >
            <div className="w-8 h-8 rounded-xl bg-[#13293D] text-[#F4D08B] font-serif-clinical font-bold text-base flex items-center justify-center shrink-0 shadow-2xs">
              M
            </div>
            <div className="min-w-0">
              <div className="font-serif-clinical font-bold text-sm sm:text-base leading-tight text-[#13293D] truncate">
                MCAT Mastery Studio
              </div>
              <div className="text-[10px] sm:text-[11px] text-[#556575] truncate">
                Digestive · Immune · Musculoskeletal
              </div>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-white border border-[#E6E0D4] p-1 rounded-xl shadow-2xs">
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active ? 'bg-[#13293D] text-white shadow-2xs' : 'text-[#556575] hover:text-[#13293D]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Mastery Progress Pill */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-white border border-[#E6E0D4]">
              <div className="w-14 sm:w-20 h-1.5 rounded-full bg-[#EFEAE0] overflow-hidden">
                <div
                  className="h-full bg-[#1C7268] rounded-full transition-all duration-300"
                  style={{ width: `${Math.max(4, overallPct)}%` }}
                />
              </div>
              <span className="font-mono-lab text-[11px] font-bold text-[#13293D]">{overallPct}%</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area (Extra bottom padding on mobile for thumb nav bar) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-5 pb-24 md:pb-10">
        {view === 'learn' && (
          <LearnPath
            modules={curriculum.modules}
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            progress={progress}
            onAnswerMicroCheck={answerMicroCheck}
            onLaunchPassage={handleJumpToPassage}
            onLaunchLab={handleLaunchLab}
          />
        )}

        {view === 'labs' && (
          <MechanismLabs initialTab={labInitialTab} onJumpToModule={handleJumpToPassage} />
        )}

        {view === 'passage' && (
          <PassageLab
            modules={curriculum.modules}
            teachingTables={curriculum.teachingTables}
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            progress={progress}
            onRecordAttempt={recordQuestionAttempt}
            onClearAttempt={clearQuestionAttempt}
            onToggleStrike={toggleStrikethrough}
          />
        )}

        {view === 'blitz' && (
          <DifferentialBlitz
            bestScore={progress.blitzBestScore}
            onRecordScore={recordBlitzScore}
            onJumpToModule={handleJumpToPassage}
          />
        )}

        {view === 'review' && (
          <ReviewAndAnki
            modules={curriculum.modules}
            teachingTables={curriculum.teachingTables}
            progress={progress}
            onRateCard={rateFlashcard}
            onJumpToModule={handleJumpToPassage}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (iPhone thumb-friendly!) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E6E0D4] pb-safe">
        <div className="grid grid-cols-5 px-1 pt-1.5">
          {navItems.map((item) => {
            const active = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors cursor-pointer ${
                  active ? 'text-[#13293D]' : 'text-[#7A8794]'
                }`}
              >
                <div
                  className={`p-1.5 rounded-xl mb-0.5 transition-colors ${
                    active ? 'bg-[#13293D] text-[#F4D08B]' : ''
                  }`}
                >
                  {item.icon}
                </div>
                <span className={`text-[10px] font-semibold ${active ? 'text-[#13293D]' : 'text-[#64748B]'}`}>
                  {item.shortLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
