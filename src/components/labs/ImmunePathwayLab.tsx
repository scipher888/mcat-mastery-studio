import React, { useState } from 'react';
import { ArrowRight, ShieldAlert, Sparkles } from 'lucide-react';

interface ImmuneCase {
  id: string;
  moduleId: number;
  title: string;
  hypersensitivity: string;
  color: string;
  trigger: string;
  apcStep: string;
  effector: string;
  tissueInjury: string;
  therapyLink: string;
  contrastTitle: string;
  contrastText: string;
}

const IMMUNE_CASES: ImmuneCase[] = [
  {
    id: 'm1_celiac',
    moduleId: 1,
    title: 'Celiac Disease & Polymyositis',
    hypersensitivity: 'Type IV (T-Cell Mediated)',
    color: '#B23A48',
    trigger: 'Gliadin deamidated by tTG (Gln → Glu⁻) + Autoimmune clustering',
    apcStep: 'Gut: HLA-DQ2/DQ8 (MHC II) → CD4⁺ Th1 · Muscle: Aberrant MHC I → CD8⁺ CTLs',
    effector: 'Intraepithelial lymphocytes (gut) + Endomysial CD8⁺ perforin/granzymes (muscle)',
    tissueInjury: 'Villous atrophy (~15–20% SA) + Non-necrotic myofiber invasion (CK 4,800)',
    therapyLink: 'Strict gluten-free diet removes antigen trigger; prednisone suppresses T-cell inflammation.',
    contrastTitle: 'Polymyositis vs. Dermatomyositis vs. Myasthenia Gravis',
    contrastText: 'Polymyositis = endomysial CD8⁺ T cells on MHC I (Type IV). Dermatomyositis = perifascicular capillary C5b-9 microangiopathy (humoral). MG = Type II blocking anti-AChR IgG (normal CK, decremental RNS).',
  },
  {
    id: 'm2_crohn',
    moduleId: 2,
    title: 'Crohn Disease (Mucosal Immunity)',
    hypersensitivity: 'Dysregulated Th1 / Th17',
    color: '#C48723',
    trigger: 'Commensal gut flora + defective innate bacterial sensing (NOD2 variants)',
    apcStep: 'M cells sample antigen into Peyer\'s patches → IL-12 (Th1) & IL-23 (Th17)',
    effector: 'IFN-γ + Macrophage TNF-α (granulomas) & IL-17 (neutrophil recruitment)',
    tissueInjury: 'Transmural skip lesions favoring terminal ileum (strictures, fistulas, resection)',
    therapyLink: 'Anti-TNF (infliximab — screen latent TB & Hep B!), anti-IL-12/23 (ustekinumab), anti-α4β7 integrin (vedolizumab blocks gut homing).',
    contrastTitle: 'Crohn vs. Ulcerative Colitis',
    contrastText: 'Crohn = mouth-to-anus (terminal ileum!), skip lesions, TRANSMURAL, non-caseating granulomas. UC = continuous from rectum, mucosal/submucosal only, crypt abscesses.',
  },
  {
    id: 'm3_fcrn',
    moduleId: 3,
    title: 'DM1 Hypogammaglobulinemia & FcRn',
    hypersensitivity: 'IgG Catabolism / FcRn Biology',
    color: '#1F7A70',
    trigger: 'Normal B-cell production of IgA & IgM, but accelerated IgG breakdown',
    apcStep: 'Pinocytosed IgG enters acidic endosomes (pH ~6.0) inside endothelial cells',
    effector: 'Neonatal Fc receptor (FcRn) normally rescues IgG (~21-day half-life) from lysosomes',
    tissueInjury: 'Reduced FcRn rescue selectively lowers serum IgG (480) while IgA & IgM remain normal',
    therapyLink: 'In Type II autoimmune diseases (e.g., MG), FcRn blockers deliberately exploit this exact pathway to rapidly clear pathogenic IgG!',
    contrastTitle: 'Antibody Half-Life & Class Roles',
    contrastText: 'IgG (~21d via FcRn, opsonizes, crosses placenta, fixes complement). Secretory IgA (dimer + J chain + secretory component, non-inflammatory mucosal shield). IgM (pentamer, first responder, potent classical C1q fixer).',
  },
  {
    id: 'm4_graves',
    moduleId: 4,
    title: 'Graves Disease (TRAb Stimulation)',
    hypersensitivity: 'Type II (Non-Cytotoxic Stimulating)',
    color: '#2D5B88',
    trigger: 'Tolerance loss (HLA-DR3, CTLA-4, PTPN22) against thyroid TSH receptor',
    apcStep: 'Germinal center: CD4⁺ Tfh (CD40L–CD40 + IL-21) drives AID class switching → IgG',
    effector: 'TRAb (TSH-receptor stimulating IgG) binds & constitutively activates Gs/cAMP receptor',
    tissueInjury: 'Diffuse goiter, high Free T4, suppressed TSH (<0.01), orbitopathy — NO gland destruction',
    therapyLink: 'Nonselective β-blockade (blocks β2 K⁺ shift & symptoms), antithyroid drugs/definitive thyroid control cure periodic paralysis.',
    contrastTitle: 'Graves vs. Hashimoto Thyroiditis',
    contrastText: 'Graves = non-cytotoxic Type II stimulating TRAb → hyperthyroidism. Hashimoto = destructive anti-TPO/Tg + CD8⁺ T cells (Type IV) → hypothyroidism.',
  },
  {
    id: 'm5_hmgcr',
    moduleId: 5,
    title: 'Anti-HMGCR Necrotizing Myopathy',
    hypersensitivity: 'Type II + Classical Complement MAC',
    color: '#6B4E8E',
    trigger: 'Statin inhibits HMGCR → feedback upregulates HMGCR protein on regenerating muscle',
    apcStep: 'HLA-DRB1*11:01 presents excess self-HMGCR → T-cell-dependent class-switched IgG',
    effector: 'Anti-HMGCR IgG clusters Fc → C1q/r/s → C4b2a → C3b + C5b-9 Membrane Attack Complex',
    tissueInjury: 'MAC pores flood myofibers with Ca²⁺ → necrosis with few lymphocytes (CK 9,800); self-sustaining!',
    therapyLink: 'Stopping the statin is NOT enough — needs IVIG (blocks Fc/complement/autoantibodies) + prednisone + steroid-sparing immunosuppression.',
    contrastTitle: 'Complement Deficiencies & Host Regulators',
    contrastText: 'C3 deficiency → pyogenic infections; C5–C9 deficiency → recurrent Neisseria; CD55 (DAF) & CD59 protect host cells from MAC (loss of CD59 causes PNH hemolysis).',
  },
];

export const ImmunePathwayLab: React.FC<{ onJumpToModule?: (id: number) => void }> = ({ onJumpToModule }) => {
  const [selectedId, setSelectedId] = useState<string>('m1_celiac');
  const current = IMMUNE_CASES.find((c) => c.id === selectedId) || IMMUNE_CASES[0];

  const nodes = [
    { step: '01 · TRIGGER / ANTIGEN', text: current.trigger },
    { step: '02 · PRESENTATION / HELP', text: current.apcStep },
    { step: '03 · IMMUNE EFFECTOR', text: current.effector },
    { step: '04 · TISSUE OUTCOME', text: current.tissueInjury },
  ];

  return (
    <div className="space-y-5">
      {/* Selector */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#6B4E8E]">
              Step 1 · Compare the 5 Immune Mechanisms Side by Side
            </p>
            <h3 className="font-serif-clinical text-lg font-semibold text-[#13293D]">
              Immune & Autoimmune Cascade Mapper
            </h3>
          </div>
          {onJumpToModule && (
            <button
              onClick={() => onJumpToModule(current.moduleId)}
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#13293D]/5 hover:bg-[#13293D]/10 text-[#13293D] transition-colors cursor-pointer"
            >
              Open Module {current.moduleId} Passage <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
          {IMMUNE_CASES.map((ic) => {
            const active = ic.id === selectedId;
            return (
              <button
                key={ic.id}
                onClick={() => setSelectedId(ic.id)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#13293D] text-white border-[#13293D] shadow-xs'
                    : 'bg-[#FAF8F4] text-[#13293D] border-[#E6E0D4] hover:border-[#13293D]/40'
                }`}
              >
                <div className="flex items-center gap-1.5 mb-1">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: ic.color }} />
                  <span className={`font-mono-lab text-[10px] ${active ? 'text-white/75' : 'text-[#556575]'}`}>
                    Module {ic.moduleId}
                  </span>
                </div>
                <div className="font-semibold text-xs leading-snug">{ic.title}</div>
                <div className={`text-[10px] mt-1 ${active ? 'text-[#F4D08B]' : 'text-[#556575]'}`}>
                  {ic.hypersensitivity}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4-Step Visual Cascade */}
      <div className="bg-white rounded-2xl border border-[#E6E0D4] p-5 shadow-xs space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EFEAE0]">
          <div>
            <span
              className="inline-block text-[11px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full text-white mb-1"
              style={{ backgroundColor: current.color }}
            >
              {current.hypersensitivity}
            </span>
            <h4 className="font-serif-clinical text-xl font-bold text-[#13293D]">{current.title}</h4>
          </div>
          <ShieldAlert className="w-6 h-6 shrink-0" style={{ color: current.color }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {nodes.map((node, idx) => (
            <div key={node.step} className="relative flex flex-col">
              <div
                className="flex-1 p-4 rounded-xl border bg-[#FCFBF8]"
                style={{ borderColor: idx === 2 ? current.color : '#E6E0D4', borderWidth: idx === 2 ? 2 : 1 }}
              >
                <div
                  className="font-mono-lab text-[10px] font-bold tracking-wider mb-2"
                  style={{ color: current.color }}
                >
                  {node.step}
                </div>
                <p className="text-xs leading-relaxed text-[#13293D] font-medium">{node.text}</p>
              </div>
              {idx < 3 && (
                <div className="hidden md:flex items-center justify-center absolute -right-2.5 top-1/2 -translate-y-1/2 z-10 w-5 h-5 rounded-full bg-white border border-[#E6E0D4] text-[#556575]">
                  <ArrowRight className="w-3 h-3" />
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-[#FAF8F4] border border-[#E6E0D4] space-y-1">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#1C7268]">
              Therapeutic Logic (Mechanism → Drug)
            </div>
            <p className="text-xs leading-relaxed text-[#334155]">{current.therapyLink}</p>
          </div>

          <div className="p-4 rounded-xl bg-[#13293D] text-white space-y-1">
            <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F4D08B]">
              <Sparkles className="w-3.5 h-3.5" /> {current.contrastTitle}
            </div>
            <p className="text-xs leading-relaxed text-white/90">{current.contrastText}</p>
          </div>
        </div>
      </div>

      {/* MHC Rule of 8 Quick Anchor */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
          <div className="font-mono-lab text-xs font-bold text-[#B23A48] mb-1">MHC CLASS I × CD8⁺ = 8</div>
          <p className="text-xs text-[#334155] leading-relaxed">
            Expressed on <strong>ALL nucleated cells</strong> (including stressed myofibers in polymyositis). Presents <strong>endogenous</strong> peptides to <strong>CD8⁺ cytotoxic T cells</strong> (perforin & granzymes).
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-[#E6E0D4] p-4 shadow-xs">
          <div className="font-mono-lab text-xs font-bold text-[#2D5B88] mb-1">MHC CLASS II × CD4⁺ = 8</div>
          <p className="text-xs text-[#334155] leading-relaxed">
            Expressed on <strong>professional APCs</strong> (DCs, macrophages, B cells). Presents <strong>exogenous</strong> peptides (deamidated gliadin on HLA-DQ2/DQ8, HMGCR on HLA-DRB1*11:01) to <strong>CD4⁺ helper T cells</strong>.
          </p>
        </div>
      </div>
    </div>
  );
};
