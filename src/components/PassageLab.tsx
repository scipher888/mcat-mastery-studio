import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  FileText,
  Lightbulb,
  Maximize2,
  RotateCcw,
  Sparkles,
  Stethoscope,
  X,
  XCircle,
} from 'lucide-react';
import { ChoiceLetter, ConfidenceLevel, Module, PassageFigure, TeachingTable } from '../types';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface Props {
  modules: Module[];
  teachingTables: TeachingTable[];
  activeModuleId: number;
  onSelectModule: (id: number) => void;
  progress: StudyProgressState;
  onRecordAttempt: (
    questionId: string,
    selected: ChoiceLetter,
    correct: boolean,
    confidence: ConfidenceLevel,
    usedNudge: boolean
  ) => void;
  onClearAttempt: (questionId: string) => void;
  onToggleStrike: (questionId: string, letter: ChoiceLetter) => void;
}

const CHOICES: ChoiceLetter[] = ['A', 'B', 'C', 'D'];

export const PassageLab: React.FC<Props> = ({
  modules,
  teachingTables,
  activeModuleId,
  onSelectModule,
  progress,
  onRecordAttempt,
  onClearAttempt,
  onToggleStrike,
}) => {
  const mod = modules.find((m) => m.id === activeModuleId) || modules[0];
  const [qIdx, setQIdx] = useState(0);
  const [mobilePane, setMobilePane] = useState<'passage' | 'question'>('passage');
  const [mode, setMode] = useState<'guided' | 'timed'>('guided');
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  // Per-question interaction state
  const [pendingChoice, setPendingChoice] = useState<ChoiceLetter | null>(null);
  const [confidence, setConfidence] = useState<ConfidenceLevel>('unsure');
  const [nudgeVisible, setNudgeVisible] = useState(false);
  const [zoomFigure, setZoomFigure] = useState<PassageFigure | null>(null);
  const [showSynthesis, setShowSynthesis] = useState(false);

  const question = mod.questions[qIdx] || mod.questions[0];
  const attempt = progress.questionAttempts[question.id];
  const struck = progress.strikethroughs[question.id] || [];

  // Reset per-question ephemeral state when question changes
  useEffect(() => {
    setPendingChoice(null);
    setConfidence('unsure');
    setNudgeVisible(false);
  }, [question.id]);

  // Reset qIdx when switching module
  useEffect(() => {
    setQIdx(0);
    setShowSynthesis(false);
  }, [mod.id]);

  // Countdown timer in Timed Exam Mode
  useEffect(() => {
    if (mode !== 'timed' || !timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode, timerRunning]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSubmit = () => {
    if (!pendingChoice) return;
    onRecordAttempt(
      question.id,
      pendingChoice,
      pendingChoice === question.correctAnswer,
      confidence,
      nudgeVisible
    );
  };

  const moduleAnsweredCount = mod.questions.filter((q) => progress.questionAttempts[q.id]).length;
  const moduleCorrectCount = mod.questions.filter((q) => progress.questionAttempts[q.id]?.correct).length;

  const linkedTables = teachingTables.filter((t) => question.teachingTableIds.includes(t.id));

  // Pick a relevant Core Principle for the progressive "Nudge" hint
  const nudgePrinciple = mod.corePrinciples[qIdx % mod.corePrinciples.length];

  return (
    <div className="space-y-4">
      {/* Top Control Bar: Module Selector + Guided/Timed Toggle + Synthesis */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-3 sm:p-4 shadow-xs flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {modules.map((m) => {
            const active = m.id === mod.id;
            const done = m.questions.filter((q) => progress.questionAttempts[q.id]).length;
            const shortPill = ['Celiac', 'Crohn', 'DM1', 'Graves', 'HMGCR'][m.id - 1] || `M${m.id}`;
            return (
              <button
                key={m.id}
                onClick={() => onSelectModule(m.id)}
                className={`shrink-0 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#13293D] text-white border-[#13293D]'
                    : 'bg-[#FAF8F4] text-[#334155] border-[#E6E0D4] hover:border-[#13293D]/40'
                }`}
              >
                P{m.id} · {shortPill}
                <span className={`ml-1.5 font-mono-lab text-[10px] ${active ? 'text-[#F4D08B]' : 'text-[#556575]'}`}>
                  {done}/10
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Guided vs Timed Toggle */}
          <div className="inline-flex rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-0.5 text-xs">
            <button
              onClick={() => {
                setMode('guided');
                setTimerRunning(false);
              }}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                mode === 'guided' ? 'bg-white text-[#13293D] shadow-2xs' : 'text-[#556575]'
              }`}
            >
              First-Pass Guided
            </button>
            <button
              onClick={() => {
                setMode('timed');
                setTimerRunning(true);
              }}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer ${
                mode === 'timed' ? 'bg-[#13293D] text-white' : 'text-[#556575]'
              }`}
            >
              Timed Exam
            </button>
          </div>

          {mode === 'timed' && (
            <button
              onClick={() => setTimerRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 font-mono-lab text-xs font-semibold px-2.5 py-1.5 rounded-xl bg-[#FDF2F3] border border-[#B23A48]/30 text-[#8F2431] cursor-pointer"
              title="Tap to pause/resume timer"
            >
              <Clock className="w-3.5 h-3.5" /> {formatTime(secondsLeft)}
            </button>
          )}

          <button
            onClick={() => setShowSynthesis((s) => !s)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
              showSynthesis
                ? 'bg-[#1C7268] text-white border-[#1C7268]'
                : 'bg-[#F0FAF8] text-[#14534C] border-[#1C7268]/30 hover:bg-[#E1F4F0]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            {showSynthesis ? 'Hide Synthesis' : `Synthesis & Pearls (${moduleCorrectCount}/${moduleAnsweredCount})`}
          </button>
        </div>
      </div>

      {/* Optional Passage Synthesis & 8 High-Yield Summary Pearls Drawer */}
      {showSynthesis && (
        <div className="bg-gradient-to-br from-[#FAF6ED] to-white rounded-2xl border border-[#C48723]/40 p-5 space-y-4 shadow-xs">
          <div className="flex items-start justify-between gap-3">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#B8781A]">
                Module {mod.id} Big-Picture Integration
              </span>
              <h3 className="font-serif-clinical text-xl font-bold text-[#13293D]">{mod.title}</h3>
            </div>
            <button
              onClick={() => setShowSynthesis(false)}
              className="p-1.5 rounded-lg hover:bg-black/5 text-[#556575] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="font-serif-clinical text-sm sm:text-base leading-relaxed text-[#1E293B]">
            {mod.passageSynthesis}
          </p>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#13293D] mb-2">
              8 High-Yield Summary Pearls
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {mod.summaryPearls.map((pearl, i) => (
                <div
                  key={i}
                  className="p-2.5 rounded-xl bg-white border border-[#E6E0D4] text-xs leading-relaxed text-[#334155] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#1C7268] shrink-0 mt-0.5" />
                  <span>{pearl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sticky Segmented Switcher (iPhone-first ergonomy!) */}
      <div className="lg:hidden sticky top-14 z-20 bg-[#F9F7F2]/95 backdrop-blur-sm py-1.5">
        <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#EAE4D7] border border-[#DDD5C5]">
          <button
            onClick={() => setMobilePane('passage')}
            className={`py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              mobilePane === 'passage' ? 'bg-white text-[#13293D] shadow-xs' : 'text-[#556575]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" /> Passage, Labs & Figs
          </button>
          <button
            onClick={() => setMobilePane('question')}
            className={`py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              mobilePane === 'question' ? 'bg-[#13293D] text-white shadow-xs' : 'text-[#556575]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Question {qIdx + 1} of 10
          </button>
        </div>
      </div>

      {/* Main Split-Screen Container (Desktop 50/50 · iPhone Tabbed) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* LEFT PANE: Clinical Passage + Highlighted Lab Table + Click-to-Zoom Figures */}
        <div
          className={`${
            mobilePane === 'passage' ? 'block' : 'hidden'
          } lg:block lg:col-span-6 bg-white rounded-2xl border border-[#E6E0D4] shadow-xs lg:max-h-[calc(100vh-12.5rem)] lg:overflow-y-auto clinical-scroll`}
        >
          <div className="p-5 sm:p-6 space-y-5">
            <div className="border-b border-[#EFEAE0] pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono-lab text-[11px] font-bold uppercase tracking-wider text-[#B23A48]">
                  MCAT Passage #{mod.id} · B/B Foundations
                </span>
                <span className="text-[11px] text-[#556575]">{mod.patientTag}</span>
              </div>
              <h3 className="font-serif-clinical text-xl font-bold text-[#13293D] mt-1">{mod.title}</h3>
            </div>

            {/* Clinical Vignette Paragraphs */}
            <div className="space-y-3.5 font-serif-clinical text-[15.5px] sm:text-base leading-[1.78] text-[#1E293B]">
              {mod.passage.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* Table 1: Clinical Labs with Auto-Flagging */}
            <div className="rounded-xl border border-[#E6E0D4] overflow-hidden">
              <div className="bg-[#FAF8F4] px-3.5 py-2 border-b border-[#E6E0D4] flex items-center justify-between">
                <span className="text-xs font-bold text-[#13293D]">{mod.passage.tableTitle}</span>
                <span className="text-[10px] text-[#556575]">Abnormal values flagged</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#FCFBF8] border-b border-[#EFEAE0] text-[11px] text-[#556575]">
                      <th className="py-2 px-3 font-semibold">Test</th>
                      <th className="py-2 px-3 font-semibold">Patient</th>
                      <th className="py-2 px-3 font-semibold">Reference</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F2EDE3]">
                    {mod.passage.labs.map((row, idx) => {
                      const flagStyle =
                        row.flag === 'high'
                          ? 'text-[#B23A48] font-bold'
                          : row.flag === 'low'
                          ? 'text-[#2D5B88] font-bold'
                          : row.flag === 'abnormal'
                          ? 'text-[#B23A48] font-bold'
                          : 'text-[#13293D]';
                      return (
                        <tr key={idx} className={row.flag !== 'normal' && row.flag !== 'info' ? 'bg-[#FDFBF8]' : ''}>
                          <td className="py-2 px-3 font-medium text-[#13293D]">{row.test}</td>
                          <td className={`py-2 px-3 font-mono-lab ${flagStyle}`}>
                            {row.patient}
                            {row.flag === 'high' && <span className="ml-1 text-[10px]">↑</span>}
                            {row.flag === 'low' && <span className="ml-1 text-[10px]">↓</span>}
                          </td>
                          <td className="py-2 px-3 font-mono-lab text-[#64748B]">{row.reference}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Figures 1 & 2 (Tap to Zoom) */}
            <div className="space-y-4">
              {mod.passage.figures.map((fig) => (
                <figure key={fig.id} className="rounded-xl border border-[#E6E0D4] bg-white overflow-hidden">
                  <div className="relative group bg-white p-2">
                    <img
                      src={fig.src}
                      alt={`${fig.label}: ${fig.caption}`}
                      className="w-full h-auto rounded-lg cursor-zoom-in"
                      onClick={() => setZoomFigure(fig)}
                    />
                    <button
                      onClick={() => setZoomFigure(fig)}
                      className="absolute top-3 right-3 p-1.5 rounded-lg bg-[#13293D]/80 text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Expand figure"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <figcaption className="px-3.5 py-2.5 bg-[#FAF8F4] border-t border-[#EFEAE0] text-xs leading-relaxed text-[#334155]">
                    <strong className="text-[#13293D]">{fig.label}. </strong>
                    {fig.caption}
                  </figcaption>
                </figure>
              ))}
            </div>

            {/* Mobile CTA to jump straight to question */}
            <div className="lg:hidden pt-2">
              <button
                onClick={() => setMobilePane('question')}
                className="w-full py-3 rounded-xl bg-[#13293D] text-white text-xs font-semibold cursor-pointer"
              >
                Answer Question {qIdx + 1} of 10 →
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT PANE: Question + Strikethrough Elimination + Confidence + Distractor Autopsy */}
        <div
          className={`${
            mobilePane === 'question' ? 'block' : 'hidden'
          } lg:block lg:col-span-6 bg-white rounded-2xl border border-[#E6E0D4] shadow-xs lg:max-h-[calc(100vh-12.5rem)] lg:overflow-y-auto clinical-scroll`}
        >
          <div className="p-5 sm:p-6 space-y-5">
            {/* 10-Question Number Strip */}
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
              <div className="flex items-center gap-1.5 flex-wrap">
                {mod.questions.map((q, idx) => {
                  const att = progress.questionAttempts[q.id];
                  const active = idx === qIdx;
                  let pill = 'bg-[#FAF8F4] text-[#556575] border-[#E6E0D4]';
                  if (active) pill = 'bg-[#13293D] text-white border-[#13293D] ring-2 ring-[#13293D]/20';
                  else if (att?.correct) pill = 'bg-[#E8F7F4] text-[#14534C] border-[#1C7268]/40';
                  else if (att && !att.correct) pill = 'bg-[#FDF2F3] text-[#8F2431] border-[#B23A48]/40';

                  return (
                    <button
                      key={q.id}
                      onClick={() => setQIdx(idx)}
                      className={`w-8 h-8 rounded-lg border font-mono-lab text-xs font-bold transition-all cursor-pointer ${pill}`}
                    >
                      {q.number}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono-lab text-xs font-semibold text-[#556575] shrink-0">
                Q{question.number}/10
              </span>
            </div>

            {/* Question Stem */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#556575]">
                  Select Best Answer · Right-click or tap ✕ to strike out
                </span>
                {mode === 'guided' && !attempt && (
                  <button
                    onClick={() => setNudgeVisible((v) => !v)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8781A] hover:text-[#8A5A10] cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" /> {nudgeVisible ? 'Hide Nudge' : 'Nudge Me'}
                  </button>
                )}
              </div>
              <h4 className="font-serif-clinical text-base sm:text-[17px] font-semibold leading-relaxed text-[#13293D]">
                {question.number}. {question.stem}
              </h4>
            </div>

            {/* Progressive Core-Principle Nudge (First-Pass Scaffolding) */}
            {nudgeVisible && !attempt && (
              <div className="p-3.5 rounded-xl bg-[#FAF6ED] border border-[#C48723]/40 text-xs text-[#6E4509] leading-relaxed">
                <strong>First-Pass Nudge (Core Principle): </strong>
                {nudgePrinciple}
              </div>
            )}

            {/* 4 Choices with Strikethrough Elimination */}
            <div className="space-y-2.5">
              {CHOICES.map((letter) => {
                const isStruck = struck.includes(letter);
                const isSelected = attempt ? attempt.selected === letter : pendingChoice === letter;
                const isCorrect = letter === question.correctAnswer;

                let cardStyle = 'bg-white border-[#E6E0D4] hover:border-[#13293D]/50 text-[#13293D]';
                if (attempt) {
                  if (isCorrect) {
                    cardStyle = 'bg-[#EBF8F5] border-[#1C7268] text-[#10453F] ring-1 ring-[#1C7268]/30';
                  } else if (isSelected && !isCorrect) {
                    cardStyle = 'bg-[#FDF2F3] border-[#B23A48] text-[#7A1E29]';
                  } else {
                    cardStyle = 'bg-[#FAF9F6] border-[#E6E0D4] text-[#64748B]';
                  }
                } else if (isSelected) {
                  cardStyle = 'bg-[#13293D]/6 border-[#13293D] text-[#13293D] ring-1 ring-[#13293D]/25';
                }

                return (
                  <div
                    key={letter}
                    onContextMenu={(e) => {
                      if (!attempt) {
                        e.preventDefault();
                        onToggleStrike(question.id, letter);
                      }
                    }}
                    className={`rounded-xl border transition-all flex items-stretch ${cardStyle}`}
                  >
                    <button
                      type="button"
                      disabled={Boolean(attempt)}
                      onClick={() => setPendingChoice(letter)}
                      className="flex-1 text-left p-3.5 flex items-start gap-3 cursor-pointer disabled:cursor-default"
                    >
                      <span
                        className={`w-6 h-6 rounded-full font-mono-lab text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                          attempt && isCorrect
                            ? 'bg-[#1C7268] text-white'
                            : attempt && isSelected && !isCorrect
                            ? 'bg-[#B23A48] text-white'
                            : isSelected
                            ? 'bg-[#13293D] text-white'
                            : 'bg-[#FAF8F4] border border-[#DDD5C5] text-[#13293D]'
                        }`}
                      >
                        {letter}
                      </span>
                      <span
                        className={`text-xs sm:text-sm leading-relaxed ${
                          isStruck && !attempt ? 'line-through opacity-45' : ''
                        }`}
                      >
                        {question.choices[letter]}
                      </span>
                    </button>

                    {!attempt && (
                      <button
                        type="button"
                        onClick={() => onToggleStrike(question.id, letter)}
                        className={`px-2.5 border-l border-[#EFEAE0] text-xs font-mono-lab transition-colors cursor-pointer ${
                          isStruck ? 'text-[#B23A48] bg-[#FDF2F3]' : 'text-[#94A3B8] hover:text-[#13293D]'
                        }`}
                        title="Eliminate / strike through choice"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Confidence Rating + Submit Bar (Before Answer) */}
            {!attempt && (
              <div className="p-4 rounded-2xl bg-[#FAF8F4] border border-[#E6E0D4] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#13293D]">
                    How confident are you? <span className="text-[#556575] font-normal">(Flags lucky guesses & overconfident traps)</span>
                  </span>
                  <div className="inline-flex gap-1.5">
                    {(
                      [
                        { id: 'guess', label: 'Guess' },
                        { id: 'unsure', label: '50/50' },
                        { id: 'confident', label: 'Confident' },
                      ] as { id: ConfidenceLevel; label: string }[]
                    ).map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setConfidence(c.id)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          confidence === c.id
                            ? 'bg-[#13293D] text-white border-[#13293D]'
                            : 'bg-white text-[#556575] border-[#E6E0D4] hover:border-[#13293D]/40'
                        }`}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  disabled={!pendingChoice}
                  onClick={handleSubmit}
                  className="w-full py-3 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] disabled:opacity-40 text-white text-sm font-semibold transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  {pendingChoice ? `Lock In Choice ${pendingChoice} & Run Distractor Autopsy` : 'Select a Choice Above'}
                </button>
              </div>
            )}

            {/* FULL DISTRACTOR AUTOPSY (After Submitting) */}
            {attempt && (
              <div className="space-y-4 pt-2 border-t border-[#EFEAE0]">
                {/* Outcome Banner */}
                <div
                  className={`p-4 rounded-2xl border flex items-center justify-between gap-3 ${
                    attempt.correct
                      ? 'bg-[#EBF8F5] border-[#1C7268]/40 text-[#10453F]'
                      : 'bg-[#FDF2F3] border-[#B23A48]/40 text-[#7A1E29]'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {attempt.correct ? (
                      <CheckCircle2 className="w-5 h-5 text-[#1C7268] shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#B23A48] shrink-0" />
                    )}
                    <div>
                      <div className="text-sm font-bold">
                        {attempt.correct
                          ? `Correct! Answer is ${question.correctAnswer}`
                          : `You chose ${attempt.selected} — Correct answer is ${question.correctAnswer}`}
                      </div>
                      <div className="text-xs opacity-85">
                        Confidence tagged: <strong>{attempt.confidence}</strong>
                        {!attempt.correct && attempt.confidence === 'confident' && ' · High-priority misconception queued for review!'}
                        {attempt.correct && attempt.confidence === 'guess' && ' · Lucky guess queued in Weak-Link Review!'}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => onClearAttempt(question.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-white/80 hover:bg-white border border-black/10 cursor-pointer shrink-0"
                    title="Reset and retry this question"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retry
                  </button>
                </div>

                {/* Choice-by-Choice Distractor Autopsy */}
                <div className="space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#13293D]">
                    <Eye className="w-4 h-4 text-[#1C7268]" /> Why Each Choice Is Right or Wrong
                  </div>
                  {CHOICES.map((letter) => {
                    const isCorr = letter === question.correctAnswer;
                    return (
                      <div
                        key={letter}
                        className={`p-3 rounded-xl border text-xs leading-relaxed ${
                          isCorr
                            ? 'bg-[#F0FAF8] border-[#1C7268]/35 text-[#10453F]'
                            : 'bg-[#FAF9F6] border-[#E6E0D4] text-[#334155]'
                        }`}
                      >
                        <span className={`font-mono-lab font-bold mr-1.5 ${isCorr ? 'text-[#1C7268]' : 'text-[#B23A48]'}`}>
                          {letter} ({isCorr ? 'Correct' : 'Trap'}):
                        </span>
                        {question.rationales[letter]}
                      </div>
                    );
                  })}
                </div>

                {/* Clinical Implication & Clinical Pearl */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3.5 rounded-xl bg-[#EEF3F7] border border-[#2D5B88]/25 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#2D5B88]">
                      <Stethoscope className="w-3.5 h-3.5" /> Clinical Implication
                    </div>
                    <p className="text-xs leading-relaxed text-[#1E293B]">{question.clinicalImplication}</p>
                  </div>
                  <div className="p-3.5 rounded-xl bg-[#FAF6ED] border border-[#C48723]/35 space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9A6010]">
                      <AlertCircle className="w-3.5 h-3.5" /> Clinical Pearl
                    </div>
                    <p className="text-xs leading-relaxed text-[#1E293B]">{question.clinicalPearl}</p>
                  </div>
                </div>

                {/* Linked Classic Teaching Table(s) right inside the autopsy! */}
                {linkedTables.map((tbl) => (
                  <div key={tbl.id} className="rounded-xl border border-[#13293D]/20 overflow-hidden">
                    <div className="bg-[#13293D] text-white px-3.5 py-2 text-xs font-bold">
                      Classic Teaching Table · {tbl.title}
                    </div>
                    <div className="overflow-x-auto bg-white">
                      <table className="w-full text-left border-collapse text-[11.5px]">
                        <thead>
                          <tr className="bg-[#FAF8F4] border-b border-[#E6E0D4] text-[#556575]">
                            {tbl.headers.map((h) => (
                              <th key={h} className="py-2 px-3 font-semibold">{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[#F2EDE3]">
                          {tbl.rows.map((r, rIdx) => (
                            <tr key={rIdx}>
                              {r.map((cell, cIdx) => (
                                <td key={cIdx} className={`py-2 px-3 align-top ${cIdx === 0 ? 'font-semibold text-[#13293D]' : 'text-[#334155]'}`}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {tbl.footnote && (
                      <div className="px-3.5 py-2 bg-[#FAF8F4] border-t border-[#E6E0D4] text-[11px] text-[#556575]">
                        {tbl.footnote}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Question Prev / Next Footer */}
            <div className="flex items-center justify-between pt-3 border-t border-[#EFEAE0]">
              <button
                disabled={qIdx === 0}
                onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#E6E0D4] text-xs font-semibold text-[#13293D] disabled:opacity-40 hover:bg-[#FAF8F4] cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" /> Prev Q
              </button>

              {qIdx < mod.questions.length - 1 ? (
                <button
                  onClick={() => setQIdx((i) => i + 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-xs font-semibold cursor-pointer"
                >
                  Next Question <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => setShowSynthesis(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C7268] hover:bg-[#155951] text-white text-xs font-semibold cursor-pointer"
                >
                  <Sparkles className="w-4 h-4" /> Open Passage Synthesis
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Full-Screen Figure Zoom Lightbox (Great on both iPhone & Laptop!) */}
      {zoomFigure && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
          onClick={() => setZoomFigure(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-4 sm:p-6 space-y-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-sm text-[#13293D]">{zoomFigure.label}</span>
              <button
                onClick={() => setZoomFigure(null)}
                className="p-1.5 rounded-lg bg-[#FAF8F4] hover:bg-[#EFEAE0] text-[#13293D] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img src={zoomFigure.src} alt={zoomFigure.caption} className="w-full h-auto rounded-lg" />
            <p className="text-xs sm:text-sm text-[#334155] leading-relaxed">{zoomFigure.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
};
