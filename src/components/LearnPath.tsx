import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  FlaskConical,
  HelpCircle,
  Info,
  Lightbulb,
  Sparkles,
  X,
} from 'lucide-react';
import { Module } from '../types';
import { GLOSSARY_TERMS, MICRO_CHECKS } from '../data/pedagogy';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface Props {
  modules: Module[];
  activeModuleId: number;
  onSelectModule: (id: number) => void;
  progress: StudyProgressState;
  onAnswerMicroCheck: (moduleId: number, sectionId: string, selectedIndex: number, correct: boolean) => void;
  onLaunchPassage: (moduleId: number) => void;
  onLaunchLab: (tab: 'gut' | 'muscle' | 'immune') => void;
  onOpenGuide: () => void;
}

const SECTION_META: Record<string, { label: string; labTab: 'gut' | 'muscle' | 'immune'; color: string }> = {
  absorption: { label: '1. Gut Absorption', labTab: 'gut', color: '#1C7268' },
  immune: { label: '2. Immune Responses', labTab: 'immune', color: '#2D5B88' },
  autoimmune: { label: '3. Autoimmune Failure', labTab: 'immune', color: '#6B4E8E' },
  muscle: { label: '4. Muscle Physiology', labTab: 'muscle', color: '#C48723' },
  myopathy: { label: '5. Primary Myopathy', labTab: 'muscle', color: '#B23A48' },
};

/**
 * Highlights glossary terms in prose and makes them clickable/tappable for first-pass learners.
 */
function renderInteractiveText(text: string, onPickTerm: (term: string) => void) {
  const keys = Object.keys(GLOSSARY_TERMS).sort((a, b) => b.length - a.length);
  const escaped = keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const regex = new RegExp(`\\b(${escaped.join('|')})\\b`, 'gi');

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const matchedText = match[0];
    const canonical = keys.find((k) => k.toLowerCase() === matchedText.toLowerCase()) || matchedText;
    parts.push(
      <button
        key={`${canonical}_${idx++}`}
        type="button"
        onClick={() => onPickTerm(canonical)}
        className="inline px-1 py-0.5 mx-0.5 rounded-md bg-[#13293D]/8 hover:bg-[#13293D]/16 text-[#13293D] font-semibold underline decoration-dotted decoration-[#13293D]/50 underline-offset-2 transition-colors cursor-pointer"
        title="Tap for quick definition"
      >
        {matchedText}
      </button>
    );
    lastIndex = match.index + matchedText.length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export const LearnPath: React.FC<Props> = ({
  modules,
  activeModuleId,
  onSelectModule,
  progress,
  onAnswerMicroCheck,
  onLaunchPassage,
  onLaunchLab,
  onOpenGuide,
}) => {
  const [sectionIdx, setSectionIdx] = useState(0);
  const [activeTerm, setActiveTerm] = useState<string | null>(null);

  const mod = modules.find((m) => m.id === activeModuleId) || modules[0];
  const section = mod.briefSections[sectionIdx] || mod.briefSections[0];
  const microCheck = useMemo(
    () => MICRO_CHECKS.find((mc) => mc.moduleId === mod.id && mc.sectionId === section.id),
    [mod.id, section.id]
  );

  const mcKey = `${mod.id}_${section.id}`;
  const mcResult = progress.microCheckAnswers[mcKey];

  const handleSwitchModule = (id: number) => {
    onSelectModule(id);
    setSectionIdx(0);
    setActiveTerm(null);
  };

  return (
    <div className="space-y-6">
      {/* First-Pass Welcome Banner */}
      <div className="bg-gradient-to-br from-[#13293D] to-[#1D3E5C] text-white rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F4D08B]">
              <Sparkles className="w-3.5 h-3.5" /> First-Pass Guided Learning Spine
            </div>
            <h2 className="font-serif-clinical text-2xl sm:text-3xl font-bold tracking-tight">
              Master 3 Systems Through 5 Integrated Clinical Cases
            </h2>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Every module walks the exact same 3-system loop—<strong>Gut Absorption → Immune/Autoimmune → Muscle</strong>.
              Read each bite-sized concept, tap highlighted terms for instant definitions, pass the 1-question mental-model check, explore the simulator, then tackle the 10-question passage.{' '}
              <button
                onClick={onOpenGuide}
                className="inline underline decoration-[#F4D08B]/70 underline-offset-2 text-[#F4D08B] hover:text-white font-semibold cursor-pointer"
              >
                What&apos;s inside &amp; learning science →
              </button>
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              onClick={() => onLaunchLab('gut')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <FlaskConical className="w-4 h-4 text-[#F4D08B]" /> Open Simulators
            </button>
            <button
              onClick={() => onLaunchPassage(mod.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F4D08B] hover:bg-[#ECC16E] text-[#13293D] text-xs font-bold transition-colors cursor-pointer"
            >
              Start Passage #{mod.id} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* 5-Module Spine Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {modules.map((m) => {
          const isSelected = m.id === mod.id;
          const briefDone = m.briefSections.filter((s) => progress.microCheckAnswers[`${m.id}_${s.id}`]).length;
          const qsDone = m.questions.filter((q) => progress.questionAttempts[q.id]).length;
          const qsCorrect = m.questions.filter((q) => progress.questionAttempts[q.id]?.correct).length;

          return (
            <button
              key={m.id}
              onClick={() => handleSwitchModule(m.id)}
              className={`group p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'bg-white border-[#13293D] ring-2 ring-[#13293D]/12 shadow-sm'
                  : 'bg-white/75 border-[#E6E0D4] hover:bg-white hover:border-[#13293D]/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className="font-mono-lab text-[10px] font-bold uppercase px-2 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: m.accentColor }}
                  >
                    Module {m.id}
                  </span>
                  {briefDone === 5 && qsDone === 10 && (
                    <CheckCircle2 className="w-4 h-4 text-[#1C7268]" />
                  )}
                </div>
                <div className="font-serif-clinical font-bold text-sm text-[#13293D] leading-snug">
                  {m.shortTitle}
                </div>
                <p className="text-[11px] text-[#556575] mt-1 line-clamp-2">{m.patientTag}</p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-[#EFEAE0] flex items-center justify-between text-[11px] font-mono-lab">
                <span className="text-[#556575]">Primer {briefDone}/5</span>
                <span className={qsDone > 0 ? 'text-[#1C7268] font-semibold' : 'text-[#556575]'}>
                  Q {qsDone}/10{qsDone > 0 ? ` (${qsCorrect}✓)` : ''}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Module Guided Primer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left/Main: Interactive Concept Card + Active Micro-Check */}
        <div className="lg:col-span-8 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E6E0D4] overflow-hidden shadow-xs">
            {/* Step Progress Tabs */}
            <div className="bg-[#FAF8F4] border-b border-[#E6E0D4] px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#556575]">
                    Teaching Brief #{mod.id} · Interactive First-Pass Walkthrough
                  </span>
                  <h3 className="font-serif-clinical text-lg font-bold text-[#13293D]">{mod.title}</h3>
                </div>
                <span className="text-[11px] text-[#556575] inline-flex items-center gap-1">
                  <Info className="w-3.5 h-3.5" /> Tap dotted terms for glossary
                </span>
              </div>

              <div className="flex gap-1.5 overflow-x-auto pb-1">
                {mod.briefSections.map((s, idx) => {
                  const answered = progress.microCheckAnswers[`${mod.id}_${s.id}`];
                  const active = idx === sectionIdx;
                  const meta = SECTION_META[s.id];
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSectionIdx(idx);
                        setActiveTerm(null);
                      }}
                      className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#13293D] text-white border-[#13293D]'
                          : answered?.correct
                          ? 'bg-[#F0FAF8] text-[#14534C] border-[#1C7268]/30'
                          : 'bg-white text-[#334155] border-[#E6E0D4] hover:border-[#13293D]/40'
                      }`}
                    >
                      {answered?.correct && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                      <span>{meta?.label || s.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Concept Prose Body */}
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: SECTION_META[section.id]?.color || '#13293D' }}
                  />
                  <h4 className="font-serif-clinical text-xl font-bold text-[#13293D]">{section.title}</h4>
                </div>
                <button
                  onClick={() => onLaunchLab(SECTION_META[section.id]?.labTab || 'gut')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-[#FAF8F4] hover:bg-[#EFEAE0] border border-[#E6E0D4] text-[#13293D] transition-colors cursor-pointer"
                >
                  <FlaskConical className="w-3.5 h-3.5 text-[#1C7268]" /> Visualize in Simulator
                </button>
              </div>

              <p className="font-serif-clinical text-base sm:text-[17px] leading-[1.8] text-[#1E293B]">
                {renderInteractiveText(section.content, setActiveTerm)}
              </p>

              {/* Inline Glossary Callout when a term is tapped */}
              {activeTerm && GLOSSARY_TERMS[activeTerm] && (
                <div className="p-4 rounded-xl bg-[#FAF6ED] border border-[#C48723]/40 flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-lab text-xs font-bold text-[#13293D]">{activeTerm}</span>
                      <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full bg-white border border-[#E6E0D4] text-[#556575]">
                        {GLOSSARY_TERMS[activeTerm].system}
                      </span>
                    </div>
                    <div className="text-xs font-semibold text-[#8A5A10]">{GLOSSARY_TERMS[activeTerm].short}</div>
                    <p className="text-xs leading-relaxed text-[#334155]">{GLOSSARY_TERMS[activeTerm].detail}</p>
                  </div>
                  <button
                    onClick={() => setActiveTerm(null)}
                    className="p-1 rounded-lg hover:bg-black/5 text-[#556575] cursor-pointer"
                    aria-label="Close definition"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* Active Recall Micro-Check */}
              {microCheck && (
                <div className="p-4 sm:p-5 rounded-2xl bg-[#FAF8F4] border border-[#E6E0D4] space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#13293D]">
                      <HelpCircle className="w-4 h-4 text-[#C48723]" />
                      Check Your Mental Model (Active Encoding)
                    </span>
                    {mcResult && (
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          mcResult.correct
                            ? 'bg-[#E6F6F3] text-[#14534C]'
                            : 'bg-[#FDF2F3] text-[#8F2431]'
                        }`}
                      >
                        {mcResult.correct ? 'Locked In ✓' : 'Review Mechanism'}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-medium text-[#13293D] leading-relaxed">{microCheck.prompt}</p>

                  <div className="space-y-2">
                    {microCheck.options.map((opt, idx) => {
                      const picked = mcResult?.selectedIndex === idx;
                      const isCorrectOpt = idx === microCheck.correctIndex;
                      let style = 'bg-white border-[#E6E0D4] hover:border-[#13293D]/50 text-[#13293D]';
                      if (mcResult) {
                        if (isCorrectOpt) {
                          style = 'bg-[#EBF8F5] border-[#1C7268] text-[#10453F] font-medium';
                        } else if (picked && !isCorrectOpt) {
                          style = 'bg-[#FDF2F3] border-[#B23A48] text-[#7A1E29]';
                        } else {
                          style = 'bg-white/60 border-[#E6E0D4] text-[#64748B]';
                        }
                      }

                      return (
                        <button
                          key={idx}
                          onClick={() => onAnswerMicroCheck(mod.id, section.id, idx, idx === microCheck.correctIndex)}
                          className={`w-full text-left p-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer flex items-start gap-2.5 ${style}`}
                        >
                          <span className="font-mono-lab text-xs font-bold opacity-70 mt-0.5">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {mcResult && (
                    <div className="p-3.5 rounded-xl bg-white border border-[#E6E0D4] text-xs leading-relaxed text-[#334155]">
                      <strong className="text-[#13293D]">Why: </strong>
                      {microCheck.explanation}
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Navigation */}
              <div className="flex items-center justify-between pt-2 border-t border-[#EFEAE0]">
                <button
                  disabled={sectionIdx === 0}
                  onClick={() => {
                    setSectionIdx((i) => Math.max(0, i - 1));
                    setActiveTerm(null);
                  }}
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#E6E0D4] text-[#13293D] disabled:opacity-40 hover:bg-[#FAF8F4] cursor-pointer disabled:cursor-not-allowed"
                >
                  Previous Concept
                </button>

                {sectionIdx < mod.briefSections.length - 1 ? (
                  <button
                    onClick={() => {
                      setSectionIdx((i) => i + 1);
                      setActiveTerm(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-xs font-semibold cursor-pointer"
                  >
                    Next Concept <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => onLaunchPassage(mod.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1C7268] hover:bg-[#155951] text-white text-xs font-semibold cursor-pointer shadow-xs"
                  >
                    Enter Module {mod.id} Passage Lab <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Sidebar: 4 Core Principles + 3-System Lens */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-5 shadow-xs space-y-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8781A]">
              <Lightbulb className="w-4 h-4" /> 4 Core Principles to Carry Into Passage #{mod.id}
            </div>
            <ol className="space-y-2.5">
              {mod.corePrinciples.map((cp, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1E293B]">
                  <span className="font-mono-lab text-[11px] font-bold w-5 h-5 rounded-full bg-[#FAF6ED] border border-[#E6D5B0] text-[#8A5A10] flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{cp}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-[#FAF8F4] rounded-2xl border border-[#E6E0D4] p-5 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#13293D]">
              <BookOpen className="w-4 h-4 text-[#1C7268]" /> Module {mod.id} System Map
            </div>
            <div className="space-y-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white border border-[#E6E0D4]">
                <span className="text-[10px] font-bold uppercase text-[#1C7268]">Digestive Lens</span>
                <div className="font-medium text-[#13293D] mt-0.5">{mod.gutFocus}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#E6E0D4]">
                <span className="text-[10px] font-bold uppercase text-[#6B4E8E]">Immune Lens</span>
                <div className="font-medium text-[#13293D] mt-0.5">{mod.immuneFocus}</div>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-[#E6E0D4]">
                <span className="text-[10px] font-bold uppercase text-[#B23A48]">Muscle Lens</span>
                <div className="font-medium text-[#13293D] mt-0.5">{mod.muscleFocus}</div>
              </div>
            </div>
            <button
              onClick={() => onLaunchPassage(mod.id)}
              className="w-full mt-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Go to 10-Question Passage Lab <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
