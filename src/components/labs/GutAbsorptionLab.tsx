import React, { useState } from 'react';
import { Activity, AlertTriangle, ArrowRight, CheckCircle2, Pill, Sparkles } from 'lucide-react';

type SegmentId = 'duodenum' | 'jejunum' | 'ileum' | 'colon';

interface Scenario {
  id: string;
  label: string;
  badge: string;
  moduleRef: number | null;
  focusSegment: SegmentId;
  summary: string;
  blockedTransporters: string[];
  hyperactiveTransporters: string[];
  villiHealth: 'normal' | 'flattened' | 'resected' | 'stasis' | 'fast';
  labFingerprint: { metric: string; value: string; status: 'normal' | 'high' | 'low' | 'alert' }[];
  mechanismTakeaway: string;
}

const SEGMENTS: { id: SegmentId; name: string; primaryRole: string; keyTransporters: string[] }[] = [
  {
    id: 'duodenum',
    name: 'Duodenum',
    primaryRole: 'Non-heme Iron (DMT1), Calcium, & Pancreatic/Bile Mixing',
    keyTransporters: ['DMT1 (Fe²⁺)', 'TRPV6 (Ca²⁺)', 'SGLT1', 'NPC1L1'],
  },
  {
    id: 'jejunum',
    name: 'Jejunum',
    primaryRole: 'Bulk Monosaccharides, Peptides, Folate, Lipids & Cholesterol',
    keyTransporters: ['SGLT1 / GLUT5 → GLUT2', 'PepT1', 'NPC1L1 / ABCG5-G8', 'MTP → Chylomicrons'],
  },
  {
    id: 'ileum',
    name: 'Terminal Ileum',
    primaryRole: 'EXCLUSIVE site for Vitamin B12 (Cubilin) & 95% Bile Salt Recycling (ASBT)',
    keyTransporters: ['ASBT (Bile Salts)', 'Cubilin (IF–B12)'],
  },
  {
    id: 'colon',
    name: 'Colon',
    primaryRole: 'Water/Na⁺ reclamation (ENaC), K⁺ SECRETION (BK), & CFTR Cl⁻ secretion',
    keyTransporters: ['ENaC (Na⁺, Aldo)', 'BK (K⁺ Secretion)', 'CFTR (Cl⁻ Secretion)'],
  },
];

const SCENARIOS: Scenario[] = [
  {
    id: 'normal',
    label: 'Normal Physiology',
    badge: 'Baseline',
    moduleRef: null,
    focusSegment: 'jejunum',
    summary: 'Circular folds, villi, and microvilli amplify absorptive surface area ~600×. Fasting MMC sweeps every ~90 min keep the small bowel nearly sterile.',
    blockedTransporters: [],
    hyperactiveTransporters: [],
    villiHealth: 'normal',
    labFingerprint: [
      { metric: 'D-Xylose (5h)', value: '> 4.0 g', status: 'normal' },
      { metric: 'MCV / Ferritin', value: '88 fL / Normal', status: 'normal' },
      { metric: 'B12 / Folate', value: 'Normal / Normal', status: 'normal' },
      { metric: '72h Fecal Fat', value: '< 7 g/day', status: 'normal' },
    ],
    mechanismTakeaway: 'Structure predicts function: proximal gut absorbs Fe/Ca/folate/sugars; terminal ileum exclusively reclaims B12 & bile salts; colon reclaims water & secretes K⁺.',
  },
  {
    id: 'celiac',
    label: 'Celiac Villous Atrophy',
    badge: 'Module 1',
    moduleRef: 1,
    focusSegment: 'duodenum',
    summary: 'tTG deamidates gliadin → HLA-DQ2/DQ8 CD4⁺ Th1 & cytotoxic IELs flatten duodenal/proximal jejunal villi, cutting surface area to ~15–20%.',
    blockedTransporters: ['DMT1', 'Ca2+', 'SGLT1', 'GLUT5', 'D-xylose'],
    hyperactiveTransporters: [],
    villiHealth: 'flattened',
    labFingerprint: [
      { metric: 'MCV / Ferritin', value: '72 fL / 6 (Low)', status: 'low' },
      { metric: 'Total Ca²⁺ / Vit D', value: '7.4 / 9 (Low)', status: 'low' },
      { metric: 'PTH', value: '142 (2° High)', status: 'high' },
      { metric: 'D-Xylose (5h)', value: '2.1 g (Abnormal)', status: 'low' },
    ],
    mechanismTakeaway: 'Abnormal D-xylose proves MUCOSAL surface-area loss (pancreatic insufficiency has normal D-xylose). Duodenal injury causes iron & calcium deficiency early.',
  },
  {
    id: 'ileal_short',
    label: 'Ileal Resection (<100 cm)',
    badge: 'Module 2',
    moduleRef: 2,
    focusSegment: 'ileum',
    summary: 'Loss of terminal ileum removes ASBT and cubilin. Liver still compensates bile pool, but spilled bile acids irritate the colon and open CFTR Cl⁻ channels.',
    blockedTransporters: ['ASBT', 'Cubilin'],
    hyperactiveTransporters: ['CFTR'],
    villiHealth: 'resected',
    labFingerprint: [
      { metric: 'SeHCAT Bile Ret.', value: 'Low (Lost)', status: 'low' },
      { metric: 'B12 / MMA / Hcy', value: 'Low / High / High', status: 'alert' },
      { metric: 'MCV / Folate', value: '112 fL / Normal', status: 'high' },
      { metric: 'Stool Pattern', value: 'Secretory Bile Diarrhea', status: 'alert' },
    ],
    mechanismTakeaway: '<100 cm resected = bile acid diarrhea (treat with cholestyramine). Loss of cubilin causes B12 deficiency with BOTH elevated MMA & homocysteine.',
  },
  {
    id: 'ileal_long',
    label: 'Ileal Resection (>100 cm)',
    badge: 'Module 2',
    moduleRef: 2,
    focusSegment: 'ileum',
    summary: 'Extensive ileal loss overwhelms hepatic bile synthesis. Luminal bile salt pool collapses → micelles fail to form → severe fat & vitamin A/D/E/K malabsorption.',
    blockedTransporters: ['ASBT', 'Cubilin', 'Micelles'],
    hyperactiveTransporters: [],
    villiHealth: 'resected',
    labFingerprint: [
      { metric: '72h Fecal Fat', value: 'Markedly High', status: 'high' },
      { metric: 'Vitamins A, D, E, K', value: 'Deficient', status: 'low' },
      { metric: 'B12 / MMA', value: 'Low / High', status: 'alert' },
      { metric: 'Cholestyramine?', value: 'AVOID (worsens fat loss)', status: 'alert' },
    ],
    mechanismTakeaway: 'Crucial threshold: >100 cm ileal resection depletes the bile pool so fat emulsification fails (steatorrhea). Adding a bile acid sequestrant worsens steatorrhea!',
  },
  {
    id: 'sibo',
    label: 'SIBO (Failed Fasting MMC)',
    badge: 'Module 3',
    moduleRef: 3,
    focusSegment: 'jejunum',
    summary: 'Smooth muscle dysmotility (e.g., DM1) weakens motilin-driven migrating motor complexes. Bacteria colonize the small bowel, consume B12, synthesize folate, and ferment glucose early.',
    blockedTransporters: ['Cubilin', 'MMC'],
    hyperactiveTransporters: [],
    villiHealth: 'stasis',
    labFingerprint: [
      { metric: 'Glucose H₂ Breath', value: 'Early Spike (<90 min)', status: 'high' },
      { metric: 'Serum Vitamin B12', value: '160 (Low)', status: 'low' },
      { metric: 'Serum Folate', value: '26 (HIGH!)', status: 'high' },
      { metric: 'Primary Driver', value: 'Motility Stasis', status: 'alert' },
    ],
    mechanismTakeaway: 'SIBO signature: LOW B12 + HIGH folate (enteric bacteria consume B12 and synthesize folate!) + early (<90 min) breath hydrogen peak on glucose testing.',
  },
  {
    id: 'ors',
    label: 'Oral Rehydration Solution',
    badge: 'Modules 3 & 4',
    moduleRef: 4,
    focusSegment: 'jejunum',
    summary: 'Even when secretory diarrhea hyperactivates crypt CFTR Cl⁻ secretion, villus SGLT1 remains intact. Pairing glucose + Na⁺ drives osmotic water rescue.',
    blockedTransporters: [],
    hyperactiveTransporters: ['SGLT1', 'CFTR'],
    villiHealth: 'normal',
    labFingerprint: [
      { metric: 'SGLT1 Flux', value: '2 Na⁺ + 1 Glucose IN', status: 'normal' },
      { metric: 'Basolateral Engine', value: 'Na⁺/K⁺-ATPase', status: 'normal' },
      { metric: 'Net Water Movement', value: 'Absorbed Osmotically', status: 'normal' },
      { metric: 'Clinical Result', value: 'Rehydration Despite CFTR', status: 'normal' },
    ],
    mechanismTakeaway: 'Secondary active transport in action: SGLT1 relies on the basolateral Na⁺/K⁺-ATPase gradient, pulling Na⁺ and water into enterocytes even during active secretory diarrhea.',
  },
  {
    id: 'ezetimibe',
    label: 'Ezetimibe (NPC1L1 Block)',
    badge: 'Module 5',
    moduleRef: 5,
    focusSegment: 'jejunum',
    summary: 'Selectively blocks brush-border NPC1L1 cholesterol import (~50% reduction in intestinal cholesterol uptake) without depleting bile micelles or causing myopathy.',
    blockedTransporters: ['NPC1L1'],
    hyperactiveTransporters: [],
    villiHealth: 'normal',
    labFingerprint: [
      { metric: 'Serum LDL', value: '-15% to -25%', status: 'normal' },
      { metric: 'Vitamins A, D, E, K', value: 'Preserved', status: 'normal' },
      { metric: 'Hepatic LDL-R', value: 'Upregulated (SREBP-2)', status: 'normal' },
      { metric: 'Muscle CK Risk', value: 'Minimal (Statin-free)', status: 'normal' },
    ],
    mechanismTakeaway: 'Cholesterol balance = absorption (NPC1L1) + synthesis (HMGCR) + clearance (LDL-R). Ezetimibe + PCSK9 inhibitor reaches LDL goal safely in anti-HMGCR myopathy!',
  },
  {
    id: 'orlistat_seq',
    label: 'Orlistat / Sequestrants',
    badge: 'Module 5',
    moduleRef: 5,
    focusSegment: 'jejunum',
    summary: 'Orlistat inhibits pancreatic lipase; bile acid sequestrants bind luminal bile salts to block ASBT recycling. Both impair micelle cargo delivery.',
    blockedTransporters: ['Micelles', 'ASBT'],
    hyperactiveTransporters: [],
    villiHealth: 'normal',
    labFingerprint: [
      { metric: 'Vitamins A, D, E, K', value: 'Risk of Deficiency', status: 'low' },
      { metric: 'Serum LDL (Seq.)', value: '-15% to -20%', status: 'normal' },
      { metric: 'GI Side Effect', value: 'Steatorrhea / Bloating', status: 'alert' },
      { metric: 'Enterohepatic Loop', value: 'Interrupted', status: 'alert' },
    ],
    mechanismTakeaway: 'Fat-soluble vitamins (A, D, E, K) ride the exact same bile-salt micelles as fatty acids & cholesterol—so blocking lipase or depleting bile acids risks ADEK deficiency.',
  },
];

export const GutAbsorptionLab: React.FC<{ onJumpToModule?: (id: number) => void }> = ({ onJumpToModule }) => {
  const [selectedSegment, setSelectedSegment] = useState<SegmentId>('duodenum');
  const [scenarioId, setScenarioId] = useState<string>('normal');

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
  const segment = SEGMENTS.find((s) => s.id === selectedSegment) || SEGMENTS[0];

  const handleSelectScenario = (sc: Scenario) => {
    setScenarioId(sc.id);
    setSelectedSegment(sc.focusSegment);
  };

  const isBlocked = (key: string) => scenario.blockedTransporters.includes(key);
  const isBoosted = (key: string) => scenario.hyperactiveTransporters.includes(key);

  const transporterColor = (key: string, defaultColor: string) => {
    if (isBlocked(key)) return '#B23A48';
    if (isBoosted(key)) return '#1C7268';
    return defaultColor;
  };

  return (
    <div className="space-y-5">
      {/* Perturbation Scenario Strip */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1C7268]">
              Step 1 · Choose a Physiological or Clinical State
            </p>
            <h3 className="font-serif-clinical text-lg font-semibold text-[#13293D]">
              GI Regional Absorption & Drug Perturbation Lab
            </h3>
          </div>
          {scenario.moduleRef && onJumpToModule && (
            <button
              onClick={() => onJumpToModule(scenario.moduleRef!)}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#13293D]/5 hover:bg-[#13293D]/10 text-[#13293D] transition-colors cursor-pointer"
            >
              Open Module {scenario.moduleRef} Passage <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {SCENARIOS.map((sc) => {
            const active = sc.id === scenarioId;
            return (
              <button
                key={sc.id}
                onClick={() => handleSelectScenario(sc)}
                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all cursor-pointer text-left ${
                  active
                    ? 'bg-[#13293D] text-white border-[#13293D] shadow-xs'
                    : 'bg-[#FAF8F4] text-[#13293D] border-[#E6E0D4] hover:border-[#13293D]/40'
                }`}
              >
                <span className="block">{sc.label}</span>
                <span className={`text-[10px] ${active ? 'text-white/75' : 'text-[#556575]'}`}>{sc.badge}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Column Visual Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Regional Tract Map + Interactive Enterocyte SVG */}
        <div className="lg:col-span-7 space-y-4">
          {/* Regional Segment Tabs */}
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#556575] mb-3">
              Regional Specialization — Tap a Bowel Segment
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SEGMENTS.map((seg, idx) => {
                const isSelected = seg.id === selectedSegment;
                const isAffected = scenario.focusSegment === seg.id && scenario.id !== 'normal';
                return (
                  <button
                    key={seg.id}
                    onClick={() => setSelectedSegment(seg.id)}
                    className={`relative p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#13293D] text-white border-[#13293D]'
                        : isAffected
                        ? 'bg-[#FDF2F3] text-[#13293D] border-[#B23A48]/50'
                        : 'bg-[#FAF8F4] text-[#13293D] border-[#E6E0D4] hover:border-[#13293D]/40'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className={`font-mono-lab text-[10px] ${isSelected ? 'text-white/70' : 'text-[#556575]'}`}>
                        0{idx + 1}
                      </span>
                      {isAffected && (
                        <span className="w-2 h-2 rounded-full bg-[#B23A48] ring-2 ring-white" title="Primary site affected" />
                      )}
                    </div>
                    <div className="font-semibold text-sm">{seg.name}</div>
                  </button>
                );
              })}
            </div>
            <div className="mt-3 p-3 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4]/80 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs text-[#13293D]">
                <span className="font-semibold">{segment.name}:</span> {segment.primaryRole}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {segment.keyTransporters.map((t) => (
                  <span
                    key={t}
                    className="font-mono-lab text-[10px] px-2 py-0.5 rounded-md bg-white border border-[#E6E0D4] text-[#13293D]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Enterocyte SVG Diagram */}
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#556575]">
                Live Enterocyte & Lumen Schematic ({segment.name})
              </span>
              <div className="flex items-center gap-3 text-[11px]">
                <span className="inline-flex items-center gap-1 text-[#1C7268]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#1C7268]" /> Active
                </span>
                <span className="inline-flex items-center gap-1 text-[#B23A48]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#B23A48]" /> Blocked / Lost
                </span>
              </div>
            </div>

            <svg viewBox="0 0 680 340" className="w-full h-auto rounded-xl bg-[#FCFBF8] border border-[#EFEAE0]">
              {/* Lumen zone */}
              <rect x="0" y="0" width="680" height="84" fill="#F5F1E8" />
              <text x="16" y="22" fontSize="11" fontWeight="700" fill="#556575" letterSpacing="0.06em">
                INTESTINAL LUMEN {scenario.villiHealth === 'stasis' ? '· BACTERIAL OVERGROWTH (SIBO)' : ''}
              </text>

              {/* Bacteria dots when SIBO */}
              {scenario.villiHealth === 'stasis' && (
                <g>
                  {[120, 195, 280, 355, 445, 535, 595].map((x, idx) => (
                    <g key={x} transform={`translate(${x}, ${46 + (idx % 2) * 14})`}>
                      <ellipse rx="11" ry="5" fill="#B23A48" opacity="0.82" />
                      <text y="3" textAnchor="middle" fontSize="7" fill="#fff" fontWeight="700">H₂</text>
                    </g>
                  ))}
                  <text x="664" y="22" textAnchor="end" fontSize="10" fontWeight="600" fill="#B23A48">
                    Weak MMC → Early H₂ + Eats B12 + Makes Folate
                  </text>
                </g>
              )}

              {/* Micelle illustration */}
              {selectedSegment !== 'colon' && (
                <g transform="translate(520, 48)">
                  <circle
                    r="26"
                    fill={isBlocked('Micelles') ? '#FDECEE' : '#FEF6E4'}
                    stroke={isBlocked('Micelles') ? '#B23A48' : '#C48723'}
                    strokeWidth="2"
                    strokeDasharray={isBlocked('Micelles') ? '4 3' : undefined}
                  />
                  <text y="-3" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={isBlocked('Micelles') ? '#B23A48' : '#8A5A10'}>
                    Micelle
                  </text>
                  <text y="9" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#556575">
                    FA + ADEK
                  </text>
                </g>
              )}

              {/* Enterocyte apical brush border — changes shape based on villiHealth */}
              {scenario.villiHealth === 'flattened' ? (
                <rect x="40" y="84" width="600" height="170" rx="8" fill="#FFFFFF" stroke="#B23A48" strokeWidth="2.5" />
              ) : scenario.villiHealth === 'resected' && selectedSegment === 'ileum' ? (
                <g>
                  <rect x="40" y="84" width="600" height="170" rx="10" fill="#FDF2F3" stroke="#B23A48" strokeWidth="2" strokeDasharray="8 5" />
                  <text x="340" y="176" textAnchor="middle" fontSize="15" fontWeight="700" fill="#B23A48">
                    TERMINAL ILEUM RESECTED — ASBT & CUBILIN ABSENT
                  </text>
                  <text x="340" y="198" textAnchor="middle" fontSize="11" fill="#7A2731">
                    Unreclaimed bile salts spill into Colon → trigger CFTR Cl⁻ secretory diarrhea; B12 unabsorbed
                  </text>
                </g>
              ) : (
                <g>
                  {/* Brush border microvilli scallops */}
                  <path
                    d="M40 94 Q55 72 70 94 Q85 72 100 94 Q115 72 130 94 Q145 72 160 94 Q175 72 190 94 Q205 72 220 94 Q235 72 250 94 Q265 72 280 94 Q295 72 310 94 Q325 72 340 94 Q355 72 370 94 Q385 72 400 94 Q415 72 430 94 Q445 72 460 94 Q475 72 490 94 Q505 72 520 94 Q535 72 550 94 Q565 72 580 94 Q595 72 610 94 Q625 72 640 94 L640 254 L40 254 Z"
                    fill="#FFFFFF"
                    stroke="#13293D"
                    strokeWidth="2"
                  />
                </g>
              )}

              {/* Segment-specific apical transporters */}
              {!(scenario.villiHealth === 'resected' && selectedSegment === 'ileum') && (
                <>
                  {selectedSegment === 'duodenum' && (
                    <g>
                      {[
                        { x: 110, id: 'DMT1', label: 'DMT1', sub: 'Fe²⁺' },
                        { x: 255, id: 'Ca2+', label: 'TRPV6', sub: 'Ca²⁺ (Vit D)' },
                        { x: 400, id: 'SGLT1', label: 'SGLT1', sub: 'Na⁺+Glc/Gal' },
                        { x: 545, id: 'NPC1L1', label: 'NPC1L1', sub: 'Cholesterol' },
                      ].map((t) => {
                        const col = transporterColor(t.id, '#1C7268');
                        return (
                          <g key={t.id} transform={`translate(${t.x}, 86)`}>
                            <rect x="-46" y="-14" width="92" height="34" rx="8" fill={col} />
                            <text y="1" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{t.label}</text>
                            <text y="13" textAnchor="middle" fontSize="9" fill="#fff" opacity="0.9">{t.sub}</text>
                            <line x1="0" y1="22" x2="0" y2="50" stroke={col} strokeWidth="2.5" strokeDasharray={isBlocked(t.id) ? '3 3' : undefined} />
                            {isBlocked(t.id) && (
                              <text x="0" y="65" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B23A48">✕ IMPAIRED</text>
                            )}
                          </g>
                        );
                      })}
                    </g>
                  )}

                  {selectedSegment === 'jejunum' && (
                    <g>
                      {[
                        { x: 105, id: 'SGLT1', label: 'SGLT1', sub: 'Na⁺+Glc' },
                        { x: 225, id: 'GLUT5', label: 'GLUT5', sub: 'Fructose' },
                        { x: 345, id: 'PepT1', label: 'PepT1', sub: 'Di/Tripep' },
                        { x: 470, id: 'NPC1L1', label: 'NPC1L1', sub: 'Cholesterol' },
                        { x: 585, id: 'ABCG5/G8', label: 'ABCG5/8', sub: 'Efflux ↑' },
                      ].map((t) => {
                        const col = transporterColor(t.id, t.id === 'ABCG5/G8' ? '#2D5B88' : '#1C7268');
                        return (
                          <g key={t.id} transform={`translate(${t.x}, 86)`}>
                            <rect x="-44" y="-14" width="88" height="34" rx="8" fill={col} />
                            <text y="1" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">{t.label}</text>
                            <text y="13" textAnchor="middle" fontSize="8.5" fill="#fff" opacity="0.9">{t.sub}</text>
                            {isBlocked(t.id) && (
                              <text y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#B23A48">✕ BLOCKED</text>
                            )}
                            {isBoosted(t.id) && (
                              <text y="38" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#1C7268">★ ACTIVE ORS</text>
                            )}
                          </g>
                        );
                      })}
                      {/* Intracellular ACAT2 -> MTP -> Chylomicron */}
                      <rect x="415" y="148" width="195" height="58" rx="10" fill="#FAF6ED" stroke="#C48723" strokeWidth="1.5" />
                      <text x="512" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fill="#8A5A10">
                        ACAT2 → MTP + apoB-48
                      </text>
                      <text x="512" y="184" textAnchor="middle" fontSize="9.5" fill="#556575">
                        Packages Chylomicrons
                      </text>
                      <text x="512" y="198" textAnchor="middle" fontSize="9" fontWeight="600" fill="#C48723">
                        → Exported to Lacteals (Lymph)
                      </text>
                    </g>
                  )}

                  {selectedSegment === 'ileum' && (
                    <g>
                      {[
                        { x: 215, id: 'ASBT', label: 'ASBT', sub: '95% Bile Salts Recycled' },
                        { x: 465, id: 'Cubilin', label: 'Cubilin Receptor', sub: 'IF–Vitamin B12 Complex' },
                      ].map((t) => {
                        const col = transporterColor(t.id, '#1C7268');
                        return (
                          <g key={t.id} transform={`translate(${t.x}, 86)`}>
                            <rect x="-85" y="-14" width="170" height="36" rx="8" fill={col} />
                            <text y="2" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#fff">{t.label}</text>
                            <text y="15" textAnchor="middle" fontSize="9" fill="#fff" opacity="0.9">{t.sub}</text>
                            {isBlocked(t.id) && (
                              <text y="42" textAnchor="middle" fontSize="10" fontWeight="700" fill="#B23A48">✕ IMPAIRED</text>
                            )}
                          </g>
                        );
                      })}
                      <text x="340" y="182" textAnchor="middle" fontSize="11" fill="#556575">
                        B12 Relay: Haptocorrin (Stomach) → Pancreatic Proteases → Intrinsic Factor → Cubilin
                      </text>
                    </g>
                  )}

                  {selectedSegment === 'colon' && (
                    <g>
                      {[
                        { x: 150, id: 'ENaC', label: 'ENaC (Na⁺ IN)', sub: 'Aldosterone ↑' },
                        { x: 340, id: 'BK', label: 'BK Channel (K⁺ OUT)', sub: 'COLON SECRETES K⁺' },
                        { x: 530, id: 'CFTR', label: 'CFTR (Cl⁻ OUT)', sub: isBoosted('CFTR') ? 'HYPERACTIVE → DIARRHEA' : 'Secretagogues ↑' },
                      ].map((t) => {
                        const col = t.id === 'CFTR' && isBoosted('CFTR') ? '#B23A48' : t.id === 'BK' ? '#C48723' : '#2D5B88';
                        return (
                          <g key={t.id} transform={`translate(${t.x}, 86)`}>
                            <rect x="-74" y="-14" width="148" height="36" rx="8" fill={col} />
                            <text y="2" textAnchor="middle" fontSize="11" fontWeight="700" fill="#fff">{t.label}</text>
                            <text y="15" textAnchor="middle" fontSize="8.5" fill="#fff" opacity="0.95">{t.sub}</text>
                          </g>
                        );
                      })}
                      <text x="340" y="184" textAnchor="middle" fontSize="11" fill="#556575">
                        Aldosterone drives Na⁺ uptake (ENaC) → lumen becomes negative → enhances K⁺ secretion (BK)
                      </text>
                    </g>
                  )}

                  {/* Basolateral membrane (Blood / Lacteal) */}
                  <rect x="0" y="254" width="680" height="86" fill="#EEF3F7" />
                  <text x="16" y="328" fontSize="11" fontWeight="700" fill="#2D5B88" letterSpacing="0.06em">
                    BASOLATERAL · PORTAL BLOOD & LACTEALS
                  </text>

                  {/* GLUT2 + Na+/K+ ATPase */}
                  <g transform="translate(160, 254)">
                    <rect x="-52" y="-14" width="104" height="28" rx="7" fill="#2D5B88" />
                    <text y="4" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">GLUT2 (Exit)</text>
                  </g>
                  <g transform="translate(340, 254)">
                    <rect x="-68" y="-14" width="136" height="28" rx="7" fill="#13293D" />
                    <text y="4" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">Na⁺/K⁺-ATPase (Engine)</text>
                  </g>
                  <g transform="translate(530, 254)">
                    <rect x="-64" y="-14" width="128" height="28" rx="7" fill="#C48723" />
                    <text y="4" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">Lacteal (Chylomicrons)</text>
                  </g>
                </>
              )}
            </svg>
          </div>
        </div>

        {/* Right: Clinical Output & Lab Fingerprint */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-white rounded-2xl border border-[#E6E0D4] p-5 shadow-xs space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#13293D]/8 text-[#13293D] mb-1.5">
                  {scenario.badge}
                </span>
                <h4 className="font-serif-clinical text-xl font-bold text-[#13293D]">{scenario.label}</h4>
              </div>
              {scenario.id === 'ezetimibe' || scenario.id === 'orlistat_seq' ? (
                <Pill className="w-5 h-5 text-[#6B4E8E] shrink-0" />
              ) : (
                <Activity className="w-5 h-5 text-[#1C7268] shrink-0" />
              )}
            </div>

            <p className="text-sm leading-relaxed text-[#334155]">{scenario.summary}</p>

            {/* Predicted Lab Fingerprint */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#556575] mb-2">
                Predicted Lab & Clinical Fingerprint
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {scenario.labFingerprint.map((lab) => {
                  const style =
                    lab.status === 'normal'
                      ? 'bg-[#F0FAF8] border-[#1C7268]/25 text-[#14534C]'
                      : lab.status === 'high' || lab.status === 'low'
                      ? 'bg-[#FDF2F3] border-[#B23A48]/30 text-[#8F2431]'
                      : 'bg-[#FEF7E8] border-[#C48723]/35 text-[#85540E]';
                  return (
                    <div key={lab.metric} className={`p-2.5 rounded-xl border ${style}`}>
                      <div className="text-[11px] font-medium opacity-80">{lab.metric}</div>
                      <div className="font-mono-lab text-xs font-semibold mt-0.5">{lab.value}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MCAT Core Mechanism Takeaway */}
            <div className="p-3.5 rounded-xl bg-[#13293D] text-white space-y-1">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F4D08B]">
                <Sparkles className="w-3.5 h-3.5" /> MCAT Mechanism Takeaway
              </div>
              <p className="text-xs leading-relaxed text-white/90">{scenario.mechanismTakeaway}</p>
            </div>
          </div>

          {/* Quick High-Yield Diagnostic Contrast Card */}
          <div className="bg-[#FAF8F4] rounded-2xl border border-[#E6E0D4] p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#13293D]">
              <AlertTriangle className="w-4 h-4 text-[#C48723]" />
              Three Tests That Separate Gut Causes Instantly
            </div>
            <ul className="space-y-1.5 text-xs text-[#334155]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1C7268] shrink-0 mt-0.5" />
                <span><strong>D-Xylose:</strong> Low = mucosal atrophy (Celiac) or SIBO; Normal + steatorrhea = Pancreas.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1C7268] shrink-0 mt-0.5" />
                <span><strong>MMA + Homocysteine:</strong> Both high = B12 (Terminal Ileum); Homocysteine only = Folate (Jejunum).</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#1C7268] shrink-0 mt-0.5" />
                <span><strong>H₂ Breath Test:</strong> Early (&lt;90 min) = SIBO (low B12, HIGH folate); Late (&gt;90 min) = Colonic malabsorption.</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
