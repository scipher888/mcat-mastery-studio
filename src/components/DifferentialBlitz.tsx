import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Flame,
  LayoutGrid,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import { DIFFERENTIAL_BLITZ, MASTER_MATRIX } from '../data/pedagogy';

interface Props {
  bestScore: number;
  onRecordScore: (score: number) => void;
  onJumpToModule: (moduleId: number) => void;
}

export const DifferentialBlitz: React.FC<Props> = ({ bestScore, onRecordScore, onJumpToModule }) => {
  const [view, setView] = useState<'blitz' | 'matrix'>('blitz');
  const [orderSeed, setOrderSeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const deck = useMemo(() => {
    const arr = [...DIFFERENTIAL_BLITZ];
    if (orderSeed === 0) return arr;
    // Deterministic Fisher-Yates shuffle on reshuffle
    let s = orderSeed * 9301 + 49297;
    for (let i = arr.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }, [orderSeed]);

  const current = deck[idx];

  const handlePick = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    const isCorrect = optIdx === current.correctIndex;
    if (isCorrect) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (idx + 1 >= deck.length) {
      setFinished(true);
      onRecordScore(score);
    } else {
      setIdx((i) => i + 1);
      setSelected(null);
    }
  };

  const handleRestart = (shuffle: boolean) => {
    if (shuffle) setOrderSeed((s) => s + 1);
    setIdx(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setFinished(false);
  };

  return (
    <div className="space-y-5">
      {/* Header & Mode Switch */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#B23A48]">
            Interleaved Discrimination · Stop Relying on Chapter Headers
          </span>
          <h2 className="font-serif-clinical text-xl sm:text-2xl font-bold text-[#13293D]">
            Cross-Case Differential Blitz & 5-Patient Matrix
          </h2>
        </div>

        <div className="inline-flex rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] p-1 text-xs shrink-0 self-start sm:self-auto">
          <button
            onClick={() => setView('blitz')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              view === 'blitz' ? 'bg-[#13293D] text-white' : 'text-[#556575]'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" /> Differential Blitz ({deck.length})
          </button>
          <button
            onClick={() => setView('matrix')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold transition-all cursor-pointer ${
              view === 'matrix' ? 'bg-[#13293D] text-white' : 'text-[#556575]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" /> 5-Case Master Matrix
          </button>
        </div>
      </div>

      {/* BLITZ MODE */}
      {view === 'blitz' && (
        <div className="max-w-3xl mx-auto">
          {finished ? (
            <div className="bg-white rounded-2xl border border-[#E6E0D4] p-8 text-center space-y-5 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-[#FAF6ED] border border-[#C48723]/30 flex items-center justify-center mx-auto">
                <Trophy className="w-7 h-7 text-[#C48723]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-serif-clinical text-2xl font-bold text-[#13293D]">
                  Blitz Complete: {score} / {deck.length}
                </h3>
                <p className="text-sm text-[#556575]">
                  Personal Best: <strong className="text-[#13293D]">{Math.max(bestScore, score)} / {deck.length}</strong>
                  {' · '}
                  {score >= 10
                    ? 'Sharp cross-case pattern recognition!'
                    : 'Review the 5-Case Master Matrix and reshuffle to cement the discriminators.'}
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2.5">
                <button
                  onClick={() => handleRestart(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#13293D] text-white text-xs font-semibold cursor-pointer"
                >
                  <Shuffle className="w-4 h-4" /> Reshuffle & Play Again
                </button>
                <button
                  onClick={() => setView('matrix')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] text-[#13293D] text-xs font-semibold cursor-pointer"
                >
                  <LayoutGrid className="w-4 h-4" /> Inspect 5-Case Matrix
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-[#E6E0D4] overflow-hidden shadow-xs">
              {/* Top Stats Strip */}
              <div className="bg-[#FAF8F4] px-5 py-3 border-b border-[#E6E0D4] flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex items-center gap-3">
                  <span className="font-mono-lab font-bold text-[#13293D]">
                    Case {idx + 1} / {deck.length}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white border border-[#E6E0D4] text-[11px] font-semibold text-[#556575]">
                    {current.systemTag}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono-lab">
                  <span className="text-[#1C7268] font-semibold">Score: {score}</span>
                  <span className="inline-flex items-center gap-1 text-[#C48723] font-semibold">
                    <Flame className="w-3.5 h-3.5" /> {streak}
                  </span>
                  <button
                    onClick={() => handleRestart(true)}
                    className="text-[#556575] hover:text-[#13293D] cursor-pointer"
                    title="Reshuffle deck"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="h-1 bg-[#EFEAE0]">
                <div
                  className="h-full bg-[#13293D] transition-all duration-300"
                  style={{ width: `${((idx + (selected !== null ? 1 : 0)) / deck.length) * 100}%` }}
                />
              </div>

              <div className="p-5 sm:p-6 space-y-5">
                {/* Clue Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {current.clues.map((c) => (
                    <span
                      key={c}
                      className="font-mono-lab text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-[#FAF6ED] border border-[#E6D5B0] text-[#7D500C]"
                    >
                      {c}
                    </span>
                  ))}
                </div>

                {/* Vignette */}
                <p className="font-serif-clinical text-base sm:text-lg leading-relaxed text-[#13293D]">
                  {current.vignette}
                </p>

                {/* Options */}
                <div className="space-y-2.5">
                  {current.options.map((opt, oIdx) => {
                    const isPicked = selected === oIdx;
                    const isCorrect = oIdx === current.correctIndex;
                    let style = 'bg-white border-[#E6E0D4] hover:border-[#13293D]/50 text-[#13293D]';
                    if (selected !== null) {
                      if (isCorrect) style = 'bg-[#EBF8F5] border-[#1C7268] text-[#10453F] font-medium';
                      else if (isPicked && !isCorrect) style = 'bg-[#FDF2F3] border-[#B23A48] text-[#7A1E29]';
                      else style = 'bg-[#FAF9F6] border-[#E6E0D4] text-[#64748B]';
                    }

                    return (
                      <button
                        key={oIdx}
                        disabled={selected !== null}
                        onClick={() => handlePick(oIdx)}
                        className={`w-full text-left p-3.5 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer disabled:cursor-default flex items-start gap-2.5 ${style}`}
                      >
                        <span className="font-mono-lab text-xs font-bold opacity-70 mt-0.5">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {selected !== null && isCorrect && <CheckCircle2 className="w-4 h-4 text-[#1C7268] shrink-0 mt-0.5" />}
                        {selected !== null && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-[#B23A48] shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {selected !== null && (
                  <div className="p-4 rounded-xl bg-[#13293D] text-white space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#F4D08B]">
                        <Sparkles className="w-3.5 h-3.5" /> Discriminating Mechanism
                      </span>
                      <button
                        onClick={() => onJumpToModule(current.moduleIds[0])}
                        className="text-[11px] underline text-white/80 hover:text-white cursor-pointer"
                      >
                        Review Module {current.moduleIds[0]}
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-white/92">{current.explanation}</p>
                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={handleNext}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F4D08B] hover:bg-[#ECC16E] text-[#13293D] text-xs font-bold cursor-pointer"
                      >
                        {idx + 1 >= deck.length ? 'Finish Blitz' : 'Next Case'} <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5-PATIENT MASTER COMPARISON MATRIX */}
      {view === 'matrix' && (
        <div className="space-y-4">
          {/* Desktop Table */}
          <div className="hidden lg:block bg-white rounded-2xl border border-[#E6E0D4] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#13293D] text-white">
                    <th className="py-3 px-4 font-semibold w-44">Module & Syndrome</th>
                    <th className="py-3 px-4 font-semibold">Gut Mechanism</th>
                    <th className="py-3 px-4 font-semibold">Immune Mechanism</th>
                    <th className="py-3 px-4 font-semibold">Muscle Mechanism</th>
                    <th className="py-3 px-4 font-semibold">Lab Signature</th>
                    <th className="py-3 px-4 font-semibold">Classic MCAT Trap</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFEAE0]">
                  {MASTER_MATRIX.map((row) => (
                    <tr key={row.moduleId} className="hover:bg-[#FAF8F4]/70 align-top">
                      <td className="py-3.5 px-4">
                        <div className="font-mono-lab text-[10px] font-bold text-[#B23A48] uppercase">
                          Module {row.moduleId}
                        </div>
                        <div className="font-serif-clinical font-bold text-sm text-[#13293D] mt-0.5">
                          {row.syndrome}
                        </div>
                        <button
                          onClick={() => onJumpToModule(row.moduleId)}
                          className="mt-2 text-[11px] font-semibold text-[#1C7268] hover:underline cursor-pointer"
                        >
                          Open Passage →
                        </button>
                      </td>
                      <td className="py-3.5 px-4 text-[#334155] leading-relaxed">{row.gutMechanism}</td>
                      <td className="py-3.5 px-4 text-[#334155] leading-relaxed">{row.immuneMechanism}</td>
                      <td className="py-3.5 px-4 text-[#334155] leading-relaxed">{row.muscleMechanism}</td>
                      <td className="py-3.5 px-4 font-mono-lab text-[11px] text-[#13293D] leading-relaxed">
                        {row.hallmarkLabs}
                      </td>
                      <td className="py-3.5 px-4 text-[#8F2431] bg-[#FDF2F3]/50 leading-relaxed">{row.classicTrap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile/Tablet Stacked Cards (Zero horizontal overflow on iPhone!) */}
          <div className="lg:hidden space-y-3">
            {MASTER_MATRIX.map((row) => (
              <div key={row.moduleId} className="bg-white rounded-2xl border border-[#E6E0D4] p-4 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EFEAE0]">
                  <div>
                    <span className="font-mono-lab text-[10px] font-bold uppercase text-[#B23A48]">
                      Module {row.moduleId}
                    </span>
                    <h4 className="font-serif-clinical font-bold text-base text-[#13293D]">{row.syndrome}</h4>
                  </div>
                  <button
                    onClick={() => onJumpToModule(row.moduleId)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] text-[#13293D] cursor-pointer"
                  >
                    Passage →
                  </button>
                </div>
                <div className="space-y-2 text-xs">
                  <div><strong className="text-[#1C7268]">Gut:</strong> {row.gutMechanism}</div>
                  <div><strong className="text-[#6B4E8E]">Immune:</strong> {row.immuneMechanism}</div>
                  <div><strong className="text-[#2D5B88]">Muscle:</strong> {row.muscleMechanism}</div>
                  <div className="p-2.5 rounded-xl bg-[#FAF8F4] font-mono-lab text-[11px] text-[#13293D]">
                    <strong>Labs:</strong> {row.hallmarkLabs}
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#FDF2F3] text-[#8F2431]">
                    <strong>Classic Trap:</strong> {row.classicTrap}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
