import React, { useState } from 'react';
import { Activity, Shield, Zap } from 'lucide-react';
import { GutAbsorptionLab } from './GutAbsorptionLab';
import { MuscleMembraneLab } from './MuscleMembraneLab';
import { ImmunePathwayLab } from './ImmunePathwayLab';

type LabTab = 'gut' | 'muscle' | 'immune';

interface Props {
  initialTab?: LabTab;
  onJumpToModule: (moduleId: number) => void;
}

export const MechanismLabs: React.FC<Props> = ({ initialTab = 'gut', onJumpToModule }) => {
  const [tab, setTab] = useState<LabTab>(initialTab);

  const tabs: { id: LabTab; label: string; sub: string; icon: React.ReactNode }[] = [
    { id: 'gut', label: 'GI Absorption & Drugs', sub: 'Transporters & Regional Loss', icon: <Activity className="w-4 h-4" /> },
    { id: 'muscle', label: 'Muscle & Membrane', sub: 'Ca²⁺, K⁺, Cl⁻ & Bioenergetics', icon: <Zap className="w-4 h-4" /> },
    { id: 'immune', label: 'Immune & Autoimmune', sub: 'MHC, FcRn, TRAb & MAC', icon: <Shield className="w-4 h-4" /> },
  ];

  return (
    <div className="space-y-5">
      {/* Lab Switcher */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-[#13293D] text-white border-[#13293D] shadow-sm'
                  : 'bg-white text-[#13293D] border-[#E6E0D4] hover:border-[#13293D]/40'
              }`}
            >
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  active ? 'bg-white/15 text-[#F4D08B]' : 'bg-[#FAF8F4] text-[#13293D]'
                }`}
              >
                {t.icon}
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-sm truncate">{t.label}</div>
                <div className={`text-[11px] truncate ${active ? 'text-white/75' : 'text-[#556575]'}`}>
                  {t.sub}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {tab === 'gut' && <GutAbsorptionLab onJumpToModule={onJumpToModule} />}
      {tab === 'muscle' && <MuscleMembraneLab onJumpToModule={onJumpToModule} />}
      {tab === 'immune' && <ImmunePathwayLab onJumpToModule={onJumpToModule} />}
    </div>
  );
};
