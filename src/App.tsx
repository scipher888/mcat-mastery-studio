import React, { useState } from 'react';
import { ArrowLeftRight, BookOpen, Compass, FileText, FlaskConical, Layers, Shuffle } from 'lucide-react';
import rawCurriculum from './data/curriculum.json';
import { AppView, CurriculumData } from './types';
import { useStudyProgress } from './hooks/useStudyProgress';
import { LearnPath } from './components/LearnPath';
import { MechanismLabs } from './components/labs/MechanismLabs';
import { PassageLab } from './components/PassageLab';
import { DifferentialBlitz } from './components/DifferentialBlitz';
import { ReviewAndAnki } from './components/ReviewAndAnki';
import { AboutModal } from './components/AboutModal';
import { SyncModal } from './components/SyncModal';

const curriculum = rawCurriculum as CurriculumData;

export function App() {
  const [view, setView] = useState<AppView>('learn');
  const [activeModuleId, setActiveModuleId] = useState<number>(1);
  const [labInitialTab, setLabInitialTab] = useState<'gut' | 'muscle' | 'immune'>('gut');
  const [showAbout, setShowAbout] = useState(false);
  const [showSync, setShowSync] = useState(false);

  const {
    state: progress,
    answerMicroCheck,
    recordQuestionAttempt,
    clearQuestionAttempt,
    toggleStrikethrough,
    rateFlashcard,
    recordBlitzScore,
    resetProgress,
    importProgress,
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
          <nav className="hidden lg:flex items-center gap-1 bg-white border border-[#E6E0D4] p-1 rounded-xl shadow-2xs">
            {navItems.map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    active ? 'bg-[#13293D] text-white shadow-2xs' : 'text-[#556575] hover:text-[#13293D]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Top Action Controls: Guide & Learning Science + Sync Progress + Mastery % */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => setShowAbout(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FAF6ED] border border-[#E6E0D4] hover:border-[#C48723]/50 text-[#13293D] text-xs font-semibold transition-colors cursor-pointer"
              title="What's inside & evidence-backed learning science"
            >
              <Compass className="w-3.5 h-3.5 text-[#C48723] shrink-0" />
              <span className="hidden sm:inline">Guide & Science</span>
              <span className="sm:hidden">Guide</span>
            </button>

            <button
              onClick={() => setShowSync(true)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#EEF3F7] border border-[#E6E0D4] hover:border-[#2D5B88]/40 text-[#13293D] text-xs font-semibold transition-colors cursor-pointer"
              title="Export or import study progress between Laptop & iPhone"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-[#2D5B88] shrink-0" />
              <span className="hidden sm:inline">Sync</span>
            </button>

            <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-xl bg-white border border-[#E6E0D4]">
              <div className="hidden xl:block w-14 h-1.5 rounded-full bg-[#EFEAE0] overflow-hidden">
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

      {/* Main Content Area (Extra bottom padding on mobile/tablet for bottom nav bar) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 py-5 pb-24 lg:pb-10">
        {view === 'learn' && (
          <LearnPath
            modules={curriculum.modules}
            activeModuleId={activeModuleId}
            onSelectModule={setActiveModuleId}
            progress={progress}
            onAnswerMicroCheck={answerMicroCheck}
            onLaunchPassage={handleJumpToPassage}
            onLaunchLab={handleLaunchLab}
            onOpenGuide={() => setShowAbout(true)}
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
            onOpenSync={() => setShowSync(true)}
          />
        )}
      </main>

      {/* Mobile & Tablet Bottom Navigation Bar (iPhone thumb-friendly!) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#E6E0D4] pb-safe">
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

      {showAbout && (
        <AboutModal
          onClose={() => setShowAbout(false)}
          onNavigate={(v) => {
            setView(v);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {showSync && (
        <SyncModal
          progress={progress}
          onImport={importProgress}
          onClose={() => setShowSync(false)}
        />
      )}
    </div>
  );
}

export default App;
