import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Download,
  Layers,
  RotateCcw,
  Search,
  Sparkles,
  Table2,
} from 'lucide-react';
import { Flashcard, Module, TeachingTable } from '../types';
import { CURATED_FLASHCARDS } from '../data/pedagogy';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface Props {
  modules: Module[];
  teachingTables: TeachingTable[];
  progress: StudyProgressState;
  onRateCard: (cardId: string, rating: 'again' | 'hard' | 'good' | 'easy') => void;
  onJumpToModule: (moduleId: number) => void;
  onResetProgress: () => void;
  onOpenSync: () => void;
}

function escapeAnkiField(text: string): string {
  return text.replace(/\t/g, ' ').replace(/\r?\n/g, '<br>');
}

function downloadTextFile(filename: string, content: string) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export const ReviewAndAnki: React.FC<Props> = ({
  modules,
  teachingTables,
  progress,
  onRateCard,
  onJumpToModule,
  onResetProgress,
  onOpenSync,
}) => {
  const [subTab, setSubTab] = useState<'flashcards' | 'weaklinks' | 'tables'>('flashcards');
  const [systemFilter, setSystemFilter] = useState<'All' | 'Gut' | 'Immune' | 'Muscle' | 'Weak'>('All');
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [tableQuery, setTableQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  // Build Weak-Link diagnostics from question attempts
  const weakQuestionCards = useMemo(() => {
    const items: {
      questionId: string;
      moduleId: number;
      number: number;
      category: 'overconfident_error' | 'missed' | 'lucky_guess';
      stem: string;
      correctAnswer: string;
      rationale: string;
      pearl: string;
      card: Flashcard;
    }[] = [];

    for (const m of modules) {
      for (const q of m.questions) {
        const att = progress.questionAttempts[q.id];
        if (!att) continue;
        let category: 'overconfident_error' | 'missed' | 'lucky_guess' | null = null;
        if (!att.correct && att.confidence === 'confident') category = 'overconfident_error';
        else if (!att.correct) category = 'missed';
        else if (att.correct && att.confidence === 'guess') category = 'lucky_guess';

        if (category) {
          items.push({
            questionId: q.id,
            moduleId: m.id,
            number: q.number,
            category,
            stem: q.stem,
            correctAnswer: `${q.correctAnswer}. ${q.choices[q.correctAnswer]}`,
            rationale: q.rationales[q.correctAnswer],
            pearl: q.clinicalPearl,
            card: {
              id: `weak_${q.id}`,
              moduleId: m.id,
              system: 'Clinical',
              tag: `mcat::weak-link::module${m.id}`,
              front: `[Module ${m.id} · Q${q.number}] ${q.stem}`,
              back: `Answer: ${q.choices[q.correctAnswer]} — Why: ${q.rationales[q.correctAnswer]} | Pearl: ${q.clinicalPearl}`,
            },
          });
        }
      }
    }
    return items;
  }, [modules, progress.questionAttempts]);

  const activeDeck = useMemo(() => {
    if (systemFilter === 'Weak') {
      return weakQuestionCards.map((w) => w.card);
    }
    const base =
      systemFilter === 'All'
        ? [...weakQuestionCards.map((w) => w.card), ...CURATED_FLASHCARDS]
        : CURATED_FLASHCARDS.filter((c) => c.system === systemFilter);

    // Sort due cards first
    const now = Date.now();
    return [...base].sort((a, b) => {
      const sa = progress.cardSchedules[a.id];
      const sb = progress.cardSchedules[b.id];
      const dueA = !sa || sa.dueAt <= now ? 0 : 1;
      const dueB = !sb || sb.dueAt <= now ? 0 : 1;
      return dueA - dueB;
    });
  }, [systemFilter, weakQuestionCards, progress.cardSchedules]);

  const safeIdx = activeDeck.length > 0 ? cardIdx % activeDeck.length : 0;
  const activeCard = activeDeck[safeIdx];

  const handleRate = (rating: 'again' | 'hard' | 'good' | 'easy') => {
    if (!activeCard) return;
    onRateCard(activeCard.id, rating);
    setFlipped(false);
    setCardIdx((i) => (i + 1) % Math.max(1, activeDeck.length));
  };

  // One-Click Anki Exports
  const exportMasterAnki = () => {
    const header = ['#separator:tab', '#html:true', '#tags column:3'];
    const rows: string[] = [];

    // 1. All 40 curated mechanism cards
    for (const c of CURATED_FLASHCARDS) {
      rows.push(
        `${escapeAnkiField(`<b>[${c.system} · Module ${c.moduleId}]</b><br>${c.front}`)}\t${escapeAnkiField(c.back)}\t${c.tag}`
      );
    }
    // 2. All 50 question takeaway cards
    for (const m of modules) {
      for (const q of m.questions) {
        const front = `<b>[MCAT Case ${m.id}: ${m.shortTitle}]</b><br>${q.stem}`;
        const back = `<b>Answer:</b> ${q.choices[q.correctAnswer]}<br><br><b>Mechanism:</b> ${q.rationales[q.correctAnswer]}<br><br><b>Clinical Pearl:</b> ${q.clinicalPearl}`;
        rows.push(`${escapeAnkiField(front)}\t${escapeAnkiField(back)}\tmcat::module${m.id}::passage`);
      }
    }
    downloadTextFile('MCAT_Digestive_Immune_Muscle_Master_Anki.txt', [...header, ...rows].join('\n'));
  };

  const exportWeakLinksAnki = () => {
    const header = ['#separator:tab', '#html:true', '#tags column:3'];
    const source = weakQuestionCards.length > 0 ? weakQuestionCards.map((w) => w.card) : CURATED_FLASHCARDS;
    const rows = source.map(
      (c) => `${escapeAnkiField(c.front)}\t${escapeAnkiField(c.back)}\t${c.tag}`
    );
    downloadTextFile('MCAT_Personal_Weak_Links_Anki.txt', [...header, ...rows].join('\n'));
  };

  const filteredTables = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return teachingTables;
    return teachingTables.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.headers.some((h) => h.toLowerCase().includes(q)) ||
        t.rows.some((r) => r.some((cell) => cell.toLowerCase().includes(q)))
    );
  }, [teachingTables, tableQuery]);

  const totalAnswered = Object.keys(progress.questionAttempts).length;
  const totalCorrect = Object.values(progress.questionAttempts).filter((a) => a.correct).length;
  const reviewedCardsCount = Object.keys(progress.cardSchedules).length;

  return (
    <div className="space-y-5">
      {/* Top Anki Export & Progress Bar */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#1C7268]">
            Spaced Retention · Reference Vault · Anki Pipeline
          </span>
          <h2 className="font-serif-clinical text-xl sm:text-2xl font-bold text-[#13293D]">
            Weak-Link Review, 14 Classic Tables & Anki Export
          </h2>
          <p className="text-xs text-[#556575] mt-0.5">
            Passage accuracy: <strong>{totalCorrect}/{totalAnswered}</strong> · Weak links queued:{' '}
            <strong className="text-[#B23A48]">{weakQuestionCards.length}</strong> · Flashcards studied:{' '}
            <strong>{reviewedCardsCount}</strong>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={onOpenSync}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#EEF3F7] hover:bg-[#E1EBF2] border border-[#2D5B88]/25 text-[#13293D] text-xs font-semibold cursor-pointer"
          >
            <ArrowLeftRight className="w-4 h-4 text-[#2D5B88]" /> Export / Import Progress
          </button>
          <button
            onClick={exportMasterAnki}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-xs font-semibold cursor-pointer shadow-xs"
          >
            <Download className="w-4 h-4 text-[#F4D08B]" /> Export Full {CURATED_FLASHCARDS.length + 50}-Card Anki Deck (.txt)
          </button>
          <button
            onClick={exportWeakLinksAnki}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#FAF8F4] hover:bg-[#EFEAE0] border border-[#E6E0D4] text-[#13293D] text-xs font-semibold cursor-pointer"
          >
            <Download className="w-4 h-4 text-[#B23A48]" /> Export Weak Links ({weakQuestionCards.length || CURATED_FLASHCARDS.length})
          </button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl bg-white border border-[#E6E0D4] p-1 text-xs shadow-2xs">
          <button
            onClick={() => setSubTab('flashcards')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-semibold cursor-pointer transition-colors ${
              subTab === 'flashcards' ? 'bg-[#13293D] text-white' : 'text-[#556575]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Spaced Flashcards ({CURATED_FLASHCARDS.length + weakQuestionCards.length})
          </button>
          <button
            onClick={() => setSubTab('weaklinks')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-semibold cursor-pointer transition-colors ${
              subTab === 'weaklinks' ? 'bg-[#13293D] text-white' : 'text-[#556575]'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" /> Weak-Link Audit ({weakQuestionCards.length})
          </button>
          <button
            onClick={() => setSubTab('tables')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg font-semibold cursor-pointer transition-colors ${
              subTab === 'tables' ? 'bg-[#13293D] text-white' : 'text-[#556575]'
            }`}
          >
            <Table2 className="w-3.5 h-3.5" /> 14 Classic Tables
          </button>
        </div>

        <div className="text-[11px] text-[#556575]">
          In Anki: <strong>File → Import</strong> the downloaded <code>.txt</code> (tags & HTML auto-detected).
        </div>
      </div>

      {/* TAB 1: SPACED FLASHCARDS */}
      {subTab === 'flashcards' && (
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {(['All', 'Gut', 'Immune', 'Muscle', 'Weak'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => {
                    setSystemFilter(f);
                    setCardIdx(0);
                    setFlipped(false);
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                    systemFilter === f
                      ? 'bg-[#13293D] text-white border-[#13293D]'
                      : 'bg-white text-[#556575] border-[#E6E0D4] hover:border-[#13293D]/40'
                  }`}
                >
                  {f === 'Weak' ? `Personal Weak Links (${weakQuestionCards.length})` : f}
                </button>
              ))}
            </div>
            {activeDeck.length > 0 && (
              <span className="font-mono-lab text-xs text-[#556575]">
                Card {safeIdx + 1} / {activeDeck.length}
              </span>
            )}
          </div>

          {!activeCard ? (
            <div className="bg-white rounded-2xl border border-[#E6E0D4] p-8 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#1C7268] mx-auto" />
              <div className="font-serif-clinical text-lg font-bold text-[#13293D]">
                No Weak-Link Cards Flagged Yet!
              </div>
              <p className="text-xs text-[#556575]">
                Answer questions in the Passage Lab — any missed items or low-confidence guesses appear here automatically.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E6E0D4] shadow-xs overflow-hidden">
              <div className="bg-[#FAF8F4] px-5 py-3 border-b border-[#E6E0D4] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono-lab text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#13293D] text-white">
                    Module {activeCard.moduleId}
                  </span>
                  <span className="font-semibold text-[#556575]">{activeCard.system}</span>
                </div>
                <span className="font-mono-lab text-[10px] text-[#64748B]">{activeCard.tag}</span>
              </div>

              <div
                onClick={() => setFlipped((f) => !f)}
                className="p-6 sm:p-8 min-h-[240px] flex flex-col justify-center cursor-pointer select-none"
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#B8781A] mb-2">
                  {flipped ? 'Mechanism Answer' : 'Active Recall Prompt (Tap to Flip)'}
                </div>
                <p className="font-serif-clinical text-lg sm:text-xl leading-relaxed text-[#13293D]">
                  {activeCard.front}
                </p>

                {flipped && (
                  <div className="mt-5 pt-5 border-t border-[#EFEAE0] space-y-2">
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#1C7268]">
                      <Sparkles className="w-3.5 h-3.5" /> High-Yield Answer
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[#1E293B]">{activeCard.back}</p>
                  </div>
                )}
              </div>

              <div className="p-4 bg-[#FAF8F4] border-t border-[#E6E0D4]">
                {!flipped ? (
                  <button
                    onClick={() => setFlipped(true)}
                    className="w-full py-3 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-sm font-semibold cursor-pointer"
                  >
                    Show Answer
                  </button>
                ) : (
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { id: 'again' as const, label: 'Again', sub: '10m', cls: 'bg-[#FDF2F3] text-[#8F2431] border-[#B23A48]/30' },
                      { id: 'hard' as const, label: 'Hard', sub: '12h', cls: 'bg-[#FAF6ED] text-[#8A5A10] border-[#C48723]/30' },
                      { id: 'good' as const, label: 'Good', sub: '1–3d', cls: 'bg-[#EBF8F5] text-[#14534C] border-[#1C7268]/30' },
                      { id: 'easy' as const, label: 'Easy', sub: '4d+', cls: 'bg-[#EEF3F7] text-[#2D5B88] border-[#2D5B88]/30' },
                    ].map((btn) => (
                      <button
                        key={btn.id}
                        onClick={() => handleRate(btn.id)}
                        className={`py-2.5 rounded-xl border text-center cursor-pointer transition-transform active:scale-95 ${btn.cls}`}
                      >
                        <div className="text-xs font-bold">{btn.label}</div>
                        <div className="font-mono-lab text-[10px] opacity-75">{btn.sub}</div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: WEAK-LINK AUDIT */}
      {subTab === 'weaklinks' && (
        <div className="space-y-4">
          {weakQuestionCards.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E6E0D4] p-8 text-center space-y-3">
              <BookMarked className="w-8 h-8 text-[#1C7268] mx-auto" />
              <h3 className="font-serif-clinical text-xl font-bold text-[#13293D]">
                Your Weak-Link Queue Is Clean
              </h3>
              <p className="text-xs sm:text-sm text-[#556575] max-w-md mx-auto">
                As you work through the 50 Passage Lab questions, this dashboard automatically surfaces{' '}
                <strong>High-Confidence Errors</strong> (the biggest MCAT score killers),{' '}
                <strong>Missed Questions</strong>, and <strong>Lucky Guesses</strong>.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {weakQuestionCards.map((w) => {
                const badge =
                  w.category === 'overconfident_error'
                    ? { label: 'High-Confidence Error (Priority #1)', cls: 'bg-[#B23A48] text-white' }
                    : w.category === 'missed'
                    ? { label: 'Missed Question', cls: 'bg-[#FDF2F3] text-[#8F2431] border border-[#B23A48]/30' }
                    : { label: 'Lucky Guess (Verify Mechanism)', cls: 'bg-[#FAF6ED] text-[#8A5A10] border border-[#C48723]/30' };
                return (
                  <div key={w.questionId} className="bg-white rounded-2xl border border-[#E6E0D4] p-4 sm:p-5 space-y-2.5 shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-lab text-xs font-bold text-[#13293D]">
                          Module {w.moduleId} · Q{w.number}
                        </span>
                        <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${badge.cls}`}>
                          {badge.label}
                        </span>
                      </div>
                      <button
                        onClick={() => onJumpToModule(w.moduleId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1C7268] hover:underline cursor-pointer"
                      >
                        Revisit Passage <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="font-serif-clinical text-sm sm:text-base font-semibold text-[#13293D]">{w.stem}</p>
                    <div className="p-3 rounded-xl bg-[#F0FAF8] border border-[#1C7268]/25 text-xs text-[#14534C]">
                      <strong>Correct: </strong> {w.correctAnswer} — {w.rationale}
                    </div>
                    <div className="text-xs text-[#556575]">
                      <strong className="text-[#8A5A10]">Pearl: </strong>
                      {w.pearl}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Reset Study Data Control */}
          <div className="pt-4 border-t border-[#E6E0D4] flex items-center justify-between text-xs text-[#556575]">
            <span>Progress is saved automatically in this browser&apos;s local storage.</span>
            {!confirmReset ? (
              <button
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1 text-[#B23A48] hover:underline font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset All Progress
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <span className="text-[#B23A48] font-semibold">Reset everything?</span>
                <button
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 rounded-lg bg-[#B23A48] text-white font-semibold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 rounded-lg bg-white border border-[#E6E0D4] text-[#13293D] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: SEARCHABLE 14 CLASSIC TEACHING TABLES VAULT */}
      {subTab === 'tables' && (
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={tableQuery}
              onChange={(e) => setTableQuery(e.target.value)}
              placeholder="Search all 14 Classic Teaching Tables (e.g., FcRn, McArdle, hypokalemia, statin, IgA, Crohn)..."
              className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white border border-[#E6E0D4] text-sm text-[#13293D] placeholder:text-[#94A3B8] focus:outline-hidden focus:border-[#13293D]"
            />
          </div>

          <div className="space-y-4">
            {filteredTables.map((tbl) => (
              <div key={tbl.id} className="bg-white rounded-2xl border border-[#E6E0D4] overflow-hidden shadow-xs">
                <div className="bg-[#FAF8F4] px-4 py-3 border-b border-[#E6E0D4] flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-mono-lab text-[10px] font-bold uppercase text-[#1C7268]">
                      Module {tbl.module} · Q{tbl.relatedQuestion}
                    </span>
                    <h4 className="font-serif-clinical text-base font-bold text-[#13293D]">{tbl.title}</h4>
                  </div>
                  <button
                    onClick={() => onJumpToModule(tbl.module)}
                    className="text-xs font-semibold text-[#13293D] hover:underline cursor-pointer"
                  >
                    Open Module {tbl.module} →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#FCFBF8] border-b border-[#EFEAE0] text-[#556575]">
                        {tbl.headers.map((h) => (
                          <th key={h} className="py-2.5 px-3.5 font-semibold whitespace-nowrap">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F2EDE3]">
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="align-top hover:bg-[#FAF8F4]/50">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`py-2.5 px-3.5 leading-relaxed ${
                                cIdx === 0 ? 'font-semibold text-[#13293D] whitespace-nowrap' : 'text-[#334155]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {tbl.footnote && (
                  <div className="px-4 py-2.5 bg-[#FAF8F4] border-t border-[#EFEAE0] text-[11px] text-[#556575]">
                    {tbl.footnote}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
