import React from 'react';
import {
  BookOpen,
  Brain,
  CheckCircle2,
  Compass,
  FileText,
  FlaskConical,
  Layers,
  Shuffle,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { AppView } from '../types';

interface Props {
  onClose: () => void;
  onNavigate: (view: AppView) => void;
}

const INSIDE_ITEMS: {
  view: AppView;
  title: string;
  badge: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    view: 'learn',
    title: '1. First-Pass Path (5 Modules · 25 Concepts)',
    badge: 'Start Here',
    desc: 'Bite-sized Teaching Briefs covering the 3-system clinical spine (Celiac/Polymyositis, Crohn/McArdle, DM1/SIBO, Graves/THPP, Anti-HMGCR IMNM), with tap-to-define glossary terms and 25 immediate Mental-Model Micro-Checks.',
    icon: <BookOpen className="w-4 h-4 text-[#1C7268]" />,
  },
  {
    view: 'labs',
    title: '2. Interactive Mechanism Labs (3 Simulators)',
    badge: 'Visual Models',
    desc: 'Hands-on SVG labs for GI Regional Absorption & Drugs, Muscle Excitability & Ion Channels (live Ca²⁺, K⁺, and Cl⁻ sliders + McArdle forearm comparator), and the 5-Case Immune/Autoimmune Cascade Mapper.',
    icon: <FlaskConical className="w-4 h-4 text-[#B23A48]" />,
  },
  {
    view: 'passage',
    title: '3. AAMC-Style Passage Lab (50 Questions)',
    badge: 'Guided or Timed',
    desc: 'All 5 clinical passages with auto-flagged labs and zoomable figures. Features First-Pass Core Principle nudges, strikethrough elimination, confidence tagging, full 200-rationale Distractor Autopsies, Clinical Pearls, and Passage Syntheses.',
    icon: <FileText className="w-4 h-4 text-[#2D5B88]" />,
  },
  {
    view: 'blitz',
    title: '4. Cross-Case Differential Blitz & 5-Case Matrix',
    badge: 'Interleaving',
    desc: 'A master side-by-side matrix comparing all 5 syndromes plus a reshufflable 12-case rapid discrimination quiz that mixes patients and classic exam mimics together.',
    icon: <Shuffle className="w-4 h-4 text-[#C48723]" />,
  },
  {
    view: 'review',
    title: '5. Weak-Link Queue, 14 Classic Tables & Anki Export',
    badge: 'Retention',
    desc: 'Automatically flags High-Confidence Errors and Lucky Guesses, pairs them with 36 spaced-repetition flashcards, a searchable vault of all 14 Classic Teaching Tables, and 1-click Anki (.txt) export.',
    icon: <Layers className="w-4 h-4 text-[#6B4E8E]" />,
  },
];

const EVIDENCE_LEVERS = [
  {
    title: '1. Active Retrieval Over Passive Reading',
    science: 'Testing Effect (Roediger & Karpicke)',
    why: 'Re-reading notes or watching passive lectures produces an "illusion of competence." Placing a 1-question Mental-Model Check immediately after every brief section forces your brain to retrieve and apply the mechanism while encoding it.',
  },
  {
    title: '2. Dual Coding & Manipulable Mental Models',
    science: 'Multimedia Learning & Mental Simulation (Paivio / Mayer)',
    why: 'MCAT B/B tests cause-and-effect cascades, not isolated facts. Manipulating transporters, drugs, and Ca²⁺/K⁺/Cl⁻ ion sliders builds durable visual-spatial models so you can deduce unfamiliar questions from first principles.',
  },
  {
    title: '3. Metacognitive Calibration & Distractor Autopsies',
    science: 'Hypercorrection Effect & Error-Driven Learning',
    why: 'High-confidence errors are the biggest silent MCAT score killers—and lucky guesses hide fragile gaps. Tagging confidence before revealing all 4 right/wrong rationales exposes exact misconception links and turns every distractor into a teaching rep.',
  },
  {
    title: '4. Interleaved Cross-Case Discrimination',
    science: 'Desirable Difficulties (Bjork & Bjork)',
    why: 'Studying one chapter at a time lets you guess answers from the chapter title. All 5 modules share the same Gut + Immune + Muscle intersection, so the Differential Blitz shuffles them together to train true test-day pattern recognition.',
  },
  {
    title: '5. Spaced Repetition on Personal Weak Links',
    science: 'Spacing Effect (Ebbinghaus / SM-2)',
    why: 'Cramming fades within days. Missed questions, lucky guesses, and high-yield transporter/channel cards flow directly into spaced review inside the app—and export cleanly into Anki so mastery sticks through exam day.',
  },
];

export const AboutModal: React.FC<Props> = ({ onClose, onNavigate }) => {
  return (
    <div
      className="fixed inset-0 z-50 bg-[#13293D]/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-[#F9F7F2] w-full sm:max-w-3xl rounded-t-3xl sm:rounded-2xl border border-[#E6E0D4] shadow-2xl max-h-[90vh] overflow-y-auto clinical-scroll"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="sticky top-0 z-10 bg-white px-5 sm:px-6 py-4 border-b border-[#E6E0D4] flex items-center justify-between gap-3 rounded-t-3xl sm:rounded-t-2xl">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#13293D] text-[#F4D08B] flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif-clinical text-lg sm:text-xl font-bold text-[#13293D] leading-tight">
                Studio Guide & Learning Science
              </h3>
              <p className="text-[11px] text-[#556575]">
                What&apos;s inside this app & the evidence-backed strategies driving fast MCAT mastery
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-[#FAF8F4] text-[#556575] cursor-pointer"
            aria-label="Close guide"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-6">
          {/* Recommended First-Pass Workflow Strip */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-[#13293D] to-[#1D3E5C] text-white space-y-2">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F4D08B]">
              <Target className="w-3.5 h-3.5" /> Recommended First-Pass Routine (Per Module · ~30–40 min)
            </div>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              <strong>1) Primer</strong> (read 5 bite-sized sections + pass the 5 micro-checks) →{' '}
              <strong>2) Simulator</strong> (test the broken transporter/channel/immune link visually) →{' '}
              <strong>3) Passage Lab</strong> (complete 10 questions in First-Pass Guided Mode & read all 4 rationales) →{' '}
              <strong>4) Blitz & Anki</strong> (shuffle across cases once you&apos;ve finished 2+ modules).
            </p>
          </div>

          {/* Section 1: What's Inside */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#C48723]" />
              <h4 className="font-serif-clinical text-lg font-bold text-[#13293D]">
                What&apos;s Inside the Mastery Studio
              </h4>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {INSIDE_ITEMS.map((item) => (
                <button
                  key={item.view}
                  onClick={() => {
                    onNavigate(item.view);
                    onClose();
                  }}
                  className="text-left p-3.5 rounded-xl bg-white border border-[#E6E0D4] hover:border-[#13293D]/45 transition-all cursor-pointer flex items-start gap-3"
                >
                  <div className="p-2 rounded-xl bg-[#FAF8F4] border border-[#EFEAE0] shrink-0 mt-0.5">
                    {item.icon}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm text-[#13293D]">{item.title}</span>
                      <span className="font-mono-lab text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#FAF6ED] border border-[#E6D5B0] text-[#8A5A10]">
                        {item.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#475569] leading-relaxed mt-1">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Section 2: Evidence-Backed Learning Levers */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#1C7268]" />
              <h4 className="font-serif-clinical text-lg font-bold text-[#13293D]">
                5 Evidence-Backed Learning Levers Built Into This App
              </h4>
            </div>
            <p className="text-xs text-[#556575] leading-relaxed">
              Every feature prioritizes <strong>substantive mechanistic mastery</strong> over passive consumption or cosmetic engagement:
            </p>
            <div className="space-y-2.5">
              {EVIDENCE_LEVERS.map((lever) => (
                <div key={lever.title} className="p-4 rounded-xl bg-white border border-[#E6E0D4] space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#13293D] flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 text-[#1C7268] shrink-0" />
                      {lever.title}
                    </span>
                    <span className="font-mono-lab text-[10px] font-semibold text-[#2D5B88] bg-[#EEF3F7] px-2 py-0.5 rounded-full">
                      {lever.science}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#334155] pl-5.5">{lever.why}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Footer CTA */}
          <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#E6E0D4]">
            <span className="text-[11px] text-[#556575]">
              All progress saves locally in your browser—use <strong>Sync</strong> in the top bar to move between Laptop & iPhone.
            </span>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#13293D] hover:bg-[#1D3E5C] text-white text-xs font-semibold cursor-pointer shrink-0"
            >
              Back to Studying
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
