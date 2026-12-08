import React, { useState } from 'react';
import { ArrowRight, Flame, Sparkles, Zap } from 'lucide-react';

interface MusclePreset {
  id: string;
  label: string;
  badge: string;
  moduleRef: number | null;
  ca: number; // mEq/L normal ~9.5 (mg/dL)
  k: number; // mEq/L normal ~4.2
  clConductance: number; // % of normal (normal 100%)
  glycogenolysisOk: boolean;
  sarcolemmaIntact: boolean;
  mechanismHeadline: string;
  clinicalPicture: string;
  takeaway: string;
}

const PRESETS: MusclePreset[] = [
  {
    id: 'normal',
    label: 'Normal Physiology',
    badge: 'Baseline',
    moduleRef: null,
    ca: 9.5,
    k: 4.2,
    clConductance: 100,
    glycogenolysisOk: true,
    sarcolemmaIntact: true,
    mechanismHeadline: 'Stable RMP (~-90 mV), Crisp APs, Full Fuel & Relaxation',
    clinicalPicture: 'High Cl⁻ conductance (~80% of resting conductance) stabilizes the sarcolemma; extracellular Ca²⁺ stabilizes Na⁺ channel threshold; glycogen fuels intense bursts.',
    takeaway: 'Skeletal muscle contraction: T-tubule → DHPR-RyR1 → SR Ca²⁺ → Troponin C → Tropomyosin shift → Pi power stroke → NEW ATP detaches myosin → SERCA relaxes.',
  },
  {
    id: 'hypocalcemia',
    label: 'Hypocalcemia (Chvostek)',
    badge: 'Module 1',
    moduleRef: 1,
    ca: 7.2,
    k: 4.2,
    clConductance: 100,
    glycogenolysisOk: true,
    sarcolemmaIntact: true,
    mechanismHeadline: 'Lowered Na⁺ Threshold → Spontaneous Nerve Firing (Tetany)',
    clinicalPicture: 'Perioral tingling, positive Chvostek & Trousseau signs. Remember: tetany is NEURAL excitability from low extracellular Ca²⁺, NOT intracellular SR Ca²⁺ excess!',
    takeaway: 'Extracellular Ca²⁺ screens negative surface charges on voltage-gated Na⁺ channels. When Ca²⁺ drops, threshold moves closer to RMP → nerves fire spontaneously.',
  },
  {
    id: 'mcardle',
    label: 'McArdle (Glycogen Block)',
    badge: 'Module 2',
    moduleRef: 2,
    ca: 9.5,
    k: 4.2,
    clConductance: 100,
    glycogenolysisOk: false,
    sarcolemmaIntact: false,
    mechanismHeadline: 'Type IIx Sprint ATP Crash → Rigor Contracture + "Second Wind"',
    clinicalPicture: 'Painful cramps <1 min into sprint, dark heme-positive urine without RBCs (myoglobinuria), flat venous lactate + spiking NH₃ on forearm test. Improves at ~10 min.',
    takeaway: 'Myophosphorylase (PYGM) loss blocks muscle glycogenolysis. Without ATP to detach myosin or run SERCA, fibers lock in contracture until blood glucose/FFAs arrive (second wind).',
  },
  {
    id: 'dm1',
    label: 'Myotonia (ClC-1 Loss)',
    badge: 'Module 3',
    moduleRef: 3,
    ca: 9.5,
    k: 4.2,
    clConductance: 20,
    glycogenolysisOk: true,
    sarcolemmaIntact: true,
    mechanismHeadline: 'Lost Cl⁻ Brake → T-Tubule K⁺ Triggers Repetitive After-Discharges',
    clinicalPicture: 'Inability to release grip after shaking hands (myotonia). In DM1, toxic CUG RNA traps MBNL1 → fetal mis-splicing eliminates ClC-1 channels.',
    takeaway: 'Resting Cl⁻ conductance normally buffers T-tubule K⁺ accumulation during repetitive firing. Losing it lets the membrane drift back to threshold and fire on its own!',
  },
  {
    id: 'thpp',
    label: 'Periodic Paralysis (K⁺ Shift)',
    badge: 'Module 4',
    moduleRef: 4,
    ca: 9.5,
    k: 1.9,
    clConductance: 100,
    glycogenolysisOk: true,
    sarcolemmaIntact: true,
    mechanismHeadline: 'Paradoxical Depolarization → Na⁺ Channel Inactivation Block',
    clinicalPicture: 'Acute flaccid paralysis at 3 a.m. after a high-carb meal + exercise in Graves disease. Serum K⁺ 1.9, normal CK (140), low urine K⁺/Cr. Small KCl + nonselective β-blocker rescues safely.',
    takeaway: 'Thyroid hormone + insulin + β2 agonists drive K⁺ INTO cells via Na⁺/K⁺-ATPase while Kir efflux drops → sustained depolarization inactivates Na⁺ channels → flaccid paralysis!',
  },
  {
    id: 'imnm',
    label: 'Anti-HMGCR MAC Necrosis',
    badge: 'Module 5',
    moduleRef: 5,
    ca: 9.5,
    k: 4.2,
    clConductance: 100,
    glycogenolysisOk: true,
    sarcolemmaIntact: false,
    mechanismHeadline: 'C5b-9 Pore Floods Fiber with Ca²⁺ → Calpain Necrosis & CK 9,800',
    clinicalPicture: 'Progressive proximal weakness & dysphagia that WORSENS after stopping atorvastatin. CK 9,800, AST/ALT elevated with NORMAL GGT. Pax7⁺ satellite cells rebuild central-nucleated fibers.',
    takeaway: 'Sarcolemmal breach lets extracellular Ca²⁺ rush in, activating calpain proteases and mitochondrial overload. Normal GGT separates muscle transaminases from liver injury.',
  },
];

export const MuscleMembraneLab: React.FC<{ onJumpToModule?: (id: number) => void }> = ({ onJumpToModule }) => {
  const [presetId, setPresetId] = useState<string>('normal');
  const [ca, setCa] = useState<number>(9.5);
  const [k, setK] = useState<number>(4.2);
  const [clConductance, setClConductance] = useState<number>(100);
  const [glycogenolysisOk, setGlycogenolysisOk] = useState<boolean>(true);
  const [sarcolemmaIntact, setSarcolemmaIntact] = useState<boolean>(true);

  const activePreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];

  const applyPreset = (p: MusclePreset) => {
    setPresetId(p.id);
    setCa(p.ca);
    setK(p.k);
    setClConductance(p.clConductance);
    setGlycogenolysisOk(p.glycogenolysisOk);
    setSarcolemmaIntact(p.sarcolemmaIntact);
  };

  // Compute illustrative physiological readouts
  const isHypocalcemic = ca < 8.2;
  const isHypokalemicShift = k < 2.6;
  const isMyotonic = clConductance < 45;

  // Threshold shifts toward RMP when Ca drops (normal -55 mV -> -72 mV)
  const thresholdMv = Math.round(-55 - (9.5 - ca) * 6.5);
  // In THPP paradoxical depolarization block occurs (~-55 mV sustained depolarization)
  const rmpMv = isHypokalemicShift ? -58 : -90;
  const naInactivated = isHypokalemicShift;

  // Map mV (-100 to +40) to SVG Y (220 down to 30)
  const mvToY = (mv: number) => 220 - ((mv + 100) / 140) * 190;

  const rmpY = mvToY(rmpMv);
  const threshY = mvToY(Math.max(-85, Math.min(-40, thresholdMv)));

  // Build dynamic membrane trace SVG path
  let tracePath = '';
  let traceColor = '#1C7268';
  let traceStatus = 'Normal Single Action Potential & Clean Relaxation';

  if (naInactivated) {
    // Depolarization block: flatline near -58 mV, unable to fire
    tracePath = `M 30 ${rmpY} L 180 ${rmpY} L 210 ${rmpY - 8} L 245 ${rmpY} L 540 ${rmpY}`;
    traceColor = '#2D5B88';
    traceStatus = 'DEPOLARIZATION BLOCK — Na⁺ channels inactivated, no AP can fire (Flaccid Paralysis)';
  } else if (isMyotonic) {
    // Repetitive myotonic after-discharges after stimulus
    const peakY = mvToY(32);
    const driftY = mvToY(-64);
    tracePath = `M 30 ${rmpY} L 110 ${rmpY} L 125 ${threshY} L 140 ${peakY} L 160 ${driftY} L 175 ${peakY + 12} L 195 ${driftY - 2} L 212 ${peakY + 18} L 234 ${driftY} L 252 ${peakY + 26} L 274 ${driftY + 4} L 292 ${peakY + 34} L 318 ${driftY + 10} L 355 ${rmpY - 12} L 540 ${rmpY}`;
    traceColor = '#1F7A70';
    traceStatus = 'MYOTONIA — Unbuffered T-tubule K⁺ drives repetitive after-discharges (Delayed Relaxation)';
  } else if (isHypocalcemic) {
    // Spontaneous hyperexcitable firing (tetany)
    const peakY = mvToY(30);
    tracePath = `M 30 ${rmpY} L 75 ${threshY} L 90 ${peakY} L 115 ${rmpY} L 160 ${threshY} L 175 ${peakY} L 200 ${rmpY} L 260 ${threshY} L 275 ${peakY} L 300 ${rmpY} L 365 ${threshY} L 380 ${peakY} L 405 ${rmpY} L 540 ${rmpY}`;
    traceColor = '#B23A48';
    traceStatus = 'HYPEREXCITABLE TETANY — Lowered Na⁺ threshold triggers spontaneous nerve firing (Chvostek+)';
  } else {
    // Crisp normal AP
    const peakY = mvToY(32);
    const hyperY = mvToY(-95);
    tracePath = `M 30 ${rmpY} L 120 ${rmpY} L 145 ${threshY} L 165 ${peakY} L 195 ${hyperY} L 235 ${rmpY} L 540 ${rmpY}`;
    traceColor = '#1C7268';
    traceStatus = !glycogenolysisOk
      ? 'AP Fires Normally — Failure Is Downstream in Glycolytic ATP Supply (McArdle Contracture)'
      : !sarcolemmaIntact
      ? 'Sarcolemma Breached by C5b-9 MAC — Ca²⁺ Influx Causes Calpain Necrosis & CK Leak'
      : 'Normal Single Action Potential & Clean Relaxation';
  }

  return (
    <div className="space-y-5">
      {/* Preset Bar */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B23A48]">
              Step 1 · Pick a Clinical State or Drag the Ion Sliders
            </p>
            <h3 className="font-serif-clinical text-lg font-semibold text-[#13293D]">
              Muscle Excitability, Membrane Potential & Bioenergetics Simulator
            </h3>
          </div>
          {activePreset.moduleRef && onJumpToModule && (
            <button
              onClick={() => onJumpToModule(activePreset.moduleRef!)}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#13293D]/5 hover:bg-[#13293D]/10 text-[#13293D] transition-colors cursor-pointer"
            >
              Open Module {activePreset.moduleRef} Passage <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => {
            const active = p.id === presetId;
            return (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer text-left ${
                  active
                    ? 'bg-[#13293D] text-white border-[#13293D] shadow-xs'
                    : 'bg-[#FAF8F4] text-[#13293D] border-[#E6E0D4] hover:border-[#13293D]/40'
                }`}
              >
                <span className="block">{p.label}</span>
                <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#556575]'}`}>{p.badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Interactive Membrane Trace + Sliders */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#556575]">
                Live Sarcolemma / Peripheral Nerve Trace
              </span>
              <span className="font-mono-lab text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8F4] border border-[#E6E0D4] text-[#13293D]">
                RMP: {rmpMv} mV · Threshold: {thresholdMv} mV
              </span>
            </div>

            <svg viewBox="0 0 580 250" className="w-full h-auto rounded-xl bg-[#FCFBF8] border border-[#EFEAE0]">
              {/* Grid lines */}
              {[-90, -55, 0, 30].map((mv) => {
                const y = mvToY(mv);
                return (
                  <g key={mv}>
                    <line x1="30" y1={y} x2="555" y2={y} stroke="#E8E2D6" strokeDasharray="3 3" />
                    <text x="6" y={y + 3} fontSize="9" fill="#64748B" fontFamily="monospace">
                      {mv > 0 ? `+${mv}` : mv}
                    </text>
                  </g>
                );
              })}

              {/* Dynamic Threshold Line */}
              <line x1="30" y1={threshY} x2="555" y2={threshY} stroke="#B23A48" strokeWidth="1.5" strokeDasharray="6 4" />
              <text x="550" y={threshY - 5} textAnchor="end" fontSize="9.5" fontWeight="700" fill="#B23A48">
                Na⁺ Threshold ({thresholdMv} mV)
              </text>

              {/* Membrane Trace */}
              <path
                d={tracePath}
                fill="none"
                stroke={traceColor}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Annotations */}
              {naInactivated && (
                <g transform="translate(290, 92)">
                  <rect x="-120" y="-18" width="240" height="36" rx="8" fill="#2D5B88" />
                  <text y="-2" textAnchor="middle" fontSize="10" fontWeight="700" fill="#fff">
                    Voltage-Gated Na⁺ Channels INACTIVATED
                  </text>
                  <text y="11" textAnchor="middle" fontSize="9" fill="#DBEAFE">
                    Sustained depolarization silences muscle (THPP)
                  </text>
                </g>
              )}

              <text x="30" y="242" fontSize="10" fontWeight="600" fill={traceColor}>
                {traceStatus}
              </text>
            </svg>

            {/* Interactive Ion Sliders */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
              <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4]">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-[#13293D]">Serum Ca²⁺</span>
                  <span className={`font-mono-lab font-semibold ${ca < 8.5 ? 'text-[#B23A48]' : 'text-[#1C7268]'}`}>
                    {ca.toFixed(1)} mg/dL
                  </span>
                </div>
                <input
                  type="range"
                  min={6.5}
                  max={10.5}
                  step={0.1}
                  value={ca}
                  onChange={(e) => {
                    setPresetId('custom');
                    setCa(parseFloat(e.target.value));
                  }}
                  className="w-full accent-[#B23A48] cursor-pointer"
                />
                <p className="text-[10px] text-[#556575] mt-1">Low Ca²⁺ lowers Na⁺ threshold → tetany</p>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4]">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-[#13293D]">Serum K⁺ (Shift)</span>
                  <span className={`font-mono-lab font-semibold ${k < 3.5 ? 'text-[#2D5B88]' : 'text-[#1C7268]'}`}>
                    {k.toFixed(1)} mEq/L
                  </span>
                </div>
                <input
                  type="range"
                  min={1.6}
                  max={5.2}
                  step={0.1}
                  value={k}
                  onChange={(e) => {
                    setPresetId('custom');
                    setK(parseFloat(e.target.value));
                  }}
                  className="w-full accent-[#2D5B88] cursor-pointer"
                />
                <p className="text-[10px] text-[#556575] mt-1">Severe K⁺ shift → depolarization block</p>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4]">
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-[#13293D]">Cl⁻ Conductance</span>
                  <span className={`font-mono-lab font-semibold ${clConductance < 50 ? 'text-[#1F7A70]' : 'text-[#1C7268]'}`}>
                    {clConductance}%
                  </span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={100}
                  step={5}
                  value={clConductance}
                  onChange={(e) => {
                    setPresetId('custom');
                    setClConductance(parseInt(e.target.value, 10));
                  }}
                  className="w-full accent-[#1F7A70] cursor-pointer"
                />
                <p className="text-[10px] text-[#556575] mt-1">Low ClC-1 → myotonic after-firing</p>
              </div>
            </div>
          </div>

          {/* Forearm Exercise Test Comparator (Normal vs McArdle) */}
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#556575]">
                Exercise Bioenergetics & Forearm Test Comparator
              </span>
              <button
                onClick={() => setGlycogenolysisOk((v) => !v)}
                className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border cursor-pointer transition-colors ${
                  glycogenolysisOk
                    ? 'bg-[#F0FAF8] text-[#1C7268] border-[#1C7268]/30'
                    : 'bg-[#FEF6E4] text-[#9A6010] border-[#C48723]/40'
                }`}
              >
                {glycogenolysisOk ? 'Myophosphorylase: INTACT (Click to Block)' : 'Myophosphorylase: BLOCKED (McArdle)'}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
              <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4]">
                <div className="font-semibold text-[#13293D] mb-0.5">0–10 sec · Phosphocreatine</div>
                <p className="text-[#556575] text-[11px]">Immediate buffer. Intact in McArdle—pain starts after PCr drains.</p>
              </div>
              <div
                className={`p-3 rounded-xl border ${
                  glycogenolysisOk
                    ? 'bg-[#F0FAF8] border-[#1C7268]/30 text-[#14534C]'
                    : 'bg-[#FDF2F3] border-[#B23A48]/40 text-[#8F2431]'
                }`}
              >
                <div className="font-semibold mb-0.5">
                  10s–2 min · Glycogen (Type IIx)
                </div>
                <p className="text-[11px]">
                  {glycogenolysisOk
                    ? 'Normal: Venous lactate rises 3–5×; ATP keeps myosin detaching.'
                    : 'BLOCKED: Flat venous lactate + HUGE ammonia (NH₃) spike + ATP contracture!'}
                </p>
              </div>
              <div className="p-3 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4]">
                <div className="font-semibold text-[#13293D] mb-0.5">&gt;10 min · Blood Glucose & FFAs</div>
                <p className="text-[#556575] text-[11px]">
                  {glycogenolysisOk
                    ? 'Type I oxidative fibers burn blood glucose & fatty acids smoothly.'
                    : 'SECOND WIND: Vasodilation brings blood glucose (bypasses PYGM!) + FFAs.'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Mechanism Cascade & Takeaway */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-5 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#B23A48]/10 text-[#B23A48] mb-1.5">
                  {presetId === 'custom' ? 'Custom Ion State' : activePreset.badge}
                </span>
                <h4 className="font-serif-clinical text-xl font-bold text-[#13293D]">
                  {presetId === 'custom' ? 'Live Physiological Response' : activePreset.mechanismHeadline}
                </h4>
              </div>
              <Zap className="w-5 h-5 text-[#C48723] shrink-0" />
            </div>

            <p className="text-sm leading-relaxed text-[#334155]">
              {presetId === 'custom' ? traceStatus : activePreset.clinicalPicture}
            </p>

            {/* 5-Link E-C Coupling Chain */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#556575] mb-2">
                Where Does the Chain Break?
              </p>
              <div className="space-y-1.5">
                {[
                  {
                    step: '1. Peripheral Nerve / NMJ',
                    status: isHypocalcemic ? 'fail' : 'ok',
                    detail: isHypocalcemic ? 'Low Ca²⁺ lowers Na⁺ threshold → spontaneous tetany' : 'Normal ACh → nicotinic receptor depolarization',
                  },
                  {
                    step: '2. Sarcolemma Excitability (Na⁺ / Cl⁻ / K⁺)',
                    status: naInactivated || isMyotonic ? 'fail' : 'ok',
                    detail: naInactivated
                      ? 'Depolarization block inactivates Na⁺ channels → flaccid paralysis'
                      : isMyotonic
                      ? 'Low ClC-1 Cl⁻ conductance → repetitive myotonic firing'
                      : 'Stable RMP (~-90 mV) & crisp T-tubule propagation',
                  },
                  {
                    step: '3. Sarcolemmal Integrity (CK / Ca²⁺ Entry)',
                    status: !sarcolemmaIntact ? 'fail' : 'ok',
                    detail: !sarcolemmaIntact
                      ? 'Breach admits Ca²⁺ → calpain necrosis, CK/AST/ALT leak, myoglobinuria'
                      : 'Intact membrane; normal CK (<170–200 U/L)',
                  },
                  {
                    step: '4. Cross-Bridge ATP & Relaxation (SERCA)',
                    status: !glycogenolysisOk ? 'fail' : 'ok',
                    detail: !glycogenolysisOk
                      ? 'ATP crash blocks myosin detachment & SERCA → contracture'
                      : 'ATP detaches myosin; SERCA pumps Ca²⁺ back to SR',
                  },
                ].map((link) => (
                  <div
                    key={link.step}
                    className={`p-2.5 rounded-xl border text-xs ${
                      link.status === 'fail'
                        ? 'bg-[#FDF2F3] border-[#B23A48]/40 text-[#7A1E29]'
                        : 'bg-[#FAF8F4] border-[#E6E0D4] text-[#334155]'
                    }`}
                  >
                    <div className="font-semibold flex items-center justify-between">
                      <span>{link.step}</span>
                      <span className="font-mono-lab text-[10px] uppercase">
                        {link.status === 'fail' ? 'DISRUPTED' : 'INTACT'}
                      </span>
                    </div>
                    <div className="text-[11px] opacity-90 mt-0.5">{link.detail}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#13293D] text-white space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F4D08B]">
                <Sparkles className="w-3.5 h-3.5" /> High-Yield Principle
              </div>
              <p className="text-xs leading-relaxed text-white/90">{activePreset.takeaway}</p>
            </div>
          </div>

          <div className="bg-[#FAF8F4] rounded-2xl border border-[#E6E0D4] p-4">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#13293D] mb-1.5">
              <Flame className="w-4 h-4 text-[#B23A48]" />
              Classic Exam Distinction: Muscle vs. NMJ vs. Nerve
            </div>
            <p className="text-xs text-[#334155] leading-relaxed">
              <strong>Myopathy:</strong> Symmetric proximal, intact sensation/reflexes, high CK.{' '}
              <strong>NMJ (MG):</strong> Fatigable ocular/bulbar/proximal, decremental RNS, normal CK.{' '}
              <strong>Neuropathy:</strong> Distal stocking-glove sensory loss, reduced reflexes.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
