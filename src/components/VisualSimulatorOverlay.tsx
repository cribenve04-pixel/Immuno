/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * VISUAL SIMULATOR OVERLAY (1-Click Viewer per gli Schemi Visivi Anatomici dei Capitoli)
 * Permette di aprire direttamente dalle due grandi tavole (Immunologia e Immunopatologia)
 * i diagrammi animati dettagliati (TLR MyD88/TRIF, Extravasazione, NETosi, Complemento,
 * Sinapsi T-B, Selezione Timica, Centro Germinativo, Checkpoint, SCID, ecc.).
 */

import React, { useEffect } from 'react';
import { X, Sparkles } from 'lucide-react';
import { InteractiveTraffickingSimulator } from './InteractiveTraffickingSimulator';
import { InteractiveTlrPathwaySimulator } from './InteractiveTlrPathwaySimulator';
import { InteractiveExtravasationSimulator } from './InteractiveExtravasationSimulator';
import { InteractiveNetosisSimulator } from './InteractiveNetosisSimulator';
import { InteractiveInflammasomeSimulator } from './InteractiveInflammasomeSimulator';
import { InteractiveRosSimulator } from './InteractiveRosSimulator';
import { InteractiveAntiviralStateSimulator } from './InteractiveAntiviralStateSimulator';
import { InteractiveNkCellSimulator } from './InteractiveNkCellSimulator';
import { InteractiveVdjRecombinationSimulator } from './InteractiveVdjRecombinationSimulator';
import { InteractiveProcessingPathwaysSimulator } from './InteractiveProcessingPathwaysSimulator';
import { InteractiveCrossPresentationSimulator } from './InteractiveCrossPresentationSimulator';
import { InteractiveThymicSelectionSimulator } from './InteractiveThymicSelectionSimulator';
import { InteractiveDendriticCellMaturationSimulator } from './InteractiveDendriticCellMaturationSimulator';
import { InteractiveSynapseSimulator } from './InteractiveSynapseSimulator';
import { InteractivePolarizationCompass } from './InteractivePolarizationCompass';
import { InteractiveGerminalCenterSimulator } from './InteractiveGerminalCenterSimulator';
import { InteractiveClassSwitchSimulator } from './InteractiveClassSwitchSimulator';
import { InteractiveComplementSimulator } from './InteractiveComplementSimulator';
import { InteractiveAntibodyDigestionSimulator } from './InteractiveAntibodyDigestionSimulator';
import { InteractiveKineticsGraph } from './InteractiveKineticsGraph';
import { InteractiveJakStatSimulator } from './InteractiveJakStatSimulator';
import { InteractiveCytokineMatrix } from './InteractiveCytokineMatrix';
import { InteractiveMhcPocketSimulator } from './InteractiveMhcPocketSimulator';
import { InteractiveBcellToleranceSimulator } from './InteractiveBcellToleranceSimulator';
import { InteractiveHlaGeneticsSimulator } from './InteractiveHlaGeneticsSimulator';
import { InteractiveCheckpointBlockade } from './InteractiveCheckpointBlockade';
import { InteractiveScidMolecularSimulator } from './InteractiveScidMolecularSimulator';
import { InteractiveBcrSignalingSimulator } from './InteractiveBcrSignalingSimulator';

export type VisualSimulatorId =
  | 'trafficking'
  | 'tlr'
  | 'extravasation'
  | 'netosis'
  | 'inflammasome'
  | 'ros'
  | 'antiviral'
  | 'nk'
  | 'vdj'
  | 'processing'
  | 'cross-pres'
  | 'thymus'
  | 'dc-maturation'
  | 'synapse'
  | 'polarization'
  | 'gc'
  | 'class-switch'
  | 'complement'
  | 'antibody'
  | 'kinetics'
  | 'jakstat'
  | 'cytokines'
  | 'mhc-pocket'
  | 'b-tolerance'
  | 'hla-genetics'
  | 'checkpoint'
  | 'scid'
  | 'bcr-btk';

export interface VisualSimulatorMeta {
  id: VisualSimulatorId;
  label: string;
  subtitle: string;
}

export const VISUAL_SIMULATOR_CATALOG: Record<VisualSimulatorId, VisualSimulatorMeta> = {
  trafficking: {
    id: 'trafficking',
    label: 'Trafficking Linfocitario (HEV & S1P)',
    subtitle: 'Ingresso nei linfonodi tramite Venule ad Endotelio Alto ed egresso via Sfingosina-1-Fosfato'
  },
  tlr: {
    id: 'tlr',
    label: 'Vie TLR (MyD88 vs TRIF)',
    subtitle: 'Confronto anatomico membrana plasmatica (NF-κB) vs endosoma (IRF3 / Interferone-β)'
  },
  extravasation: {
    id: 'extravasation',
    label: 'Extravasazione Leucocitaria',
    subtitle: 'Flusso vascolare in 4 stadi: Rolling, Attivazione Chemochinica, Arresto LFA-1/ICAM-1 e Diapedesi'
  },
  netosis: {
    id: 'netosis',
    label: 'NETosi (Trappole Extracellulari)',
    subtitle: '4 stadi morfologici del neutrofilo da PAD4 all’estrusione del DNA + Lupus e Immunotrombosi'
  },
  inflammasome: {
    id: 'inflammasome',
    label: 'Inflammasoma NLRP3 & Piroptosi',
    subtitle: 'Doppio segnale (Priming + Attivazione), Caspasi-1, IL-1β/IL-18 e pori di Gasdermina D'
  },
  ros: {
    id: 'ros',
    label: 'Burst Ossidativo (NOX2 & MPO)',
    subtitle: 'Generazione di specie reattive dell’ossigeno nel fagolisosoma e Malattia Granulomatosa Cronica'
  },
  antiviral: {
    id: 'antiviral',
    label: 'Stato Antivirale (IFN-I & ISG)',
    subtitle: 'Blocco della replicazione virale mediato da Interferoni di Tipo I, PKR e 2′-5′ Oligoadenilato'
  },
  nk: {
    id: 'nk',
    label: 'Cellule NK (Missing-Self & Induced-Self)',
    subtitle: 'Bilancio fra recettori inibitori KIR (su MHC-I) e attivatori NKG2D (su cellule infette/tumorali)'
  },
  vdj: {
    id: 'vdj',
    label: 'Ricombinazione Somatica V(D)J',
    subtitle: 'Assemblaggio casuale di catene pesanti e leggere con RAG1/2, TdT e riparazione NHEJ'
  },
  processing: {
    id: 'processing',
    label: 'Processazione MHC-I vs MHC-II',
    subtitle: 'Confronto via citosolica (Proteasoma/TAP → CD8+) vs via endocitaria (CLIP/HLA-DM → CD4+)'
  },
  'cross-pres': {
    id: 'cross-pres',
    label: 'Cross-Presentazione (cDC1)',
    subtitle: 'Come una Cellula Dendritica presenta un antigene esogeno su MHC-I per attivare i T CD8+'
  },
  thymus: {
    id: 'thymus',
    label: 'Selezione Timica & AIRE',
    subtitle: 'Selezione positiva nella corticale (cTEC) e selezione negativa nella midollare (mTEC/AIRE)'
  },
  'dc-maturation': {
    id: 'dc-maturation',
    label: 'Maturazione Cellula Dendritica',
    subtitle: 'Passaggio da sentinella immatura fagocitica a cellula presentante matura (CCR7, B7, MHC-II)'
  },
  synapse: {
    id: 'synapse',
    label: 'Sinapsi Immunologica (cSMAC/pSMAC)',
    subtitle: 'I 3 Segnali di attivazione del linfocita T (TCR/MHC, CD28/B7 e citochine) e cascata ZAP-70'
  },
  polarization: {
    id: 'polarization',
    label: 'Bussola Polarizzazione T Helper',
    subtitle: 'Differenziamento Th1, Th2, Th17, Tfh e Treg in base a citochine e fattori trascrizionali'
  },
  gc: {
    id: 'gc',
    label: 'Centro Germinativo (Zona Scura/Chiara)',
    subtitle: 'Ipermutazione somatica (AID), maturazione dell’affinità e selezione clonale sulle FDC'
  },
  'class-switch': {
    id: 'class-switch',
    label: 'Scambio di Classe (Switch Ig)',
    subtitle: 'Come le citochine (IL-4, IFN-γ, TGF-β) guidano il passaggio da IgM a IgG, IgA e IgE'
  },
  complement: {
    id: 'complement',
    label: 'Cascata del Complemento (3 Vie & MAC)',
    subtitle: 'Via Classica, Alternativa e Lectinica fino alle C3/C5 convertasi e al poro litico MAC'
  },
  antibody: {
    id: 'antibody',
    label: 'Struttura Anticorpi (Fab vs Fc)',
    subtitle: 'Digestione enzimatica (Papaina/Pepsina) e funzioni dei frammenti leganti vs effettori'
  },
  kinetics: {
    id: 'kinetics',
    label: 'Risposta Primaria vs Secondaria',
    subtitle: 'Confronto di latenza, picco anticorpale (IgM vs IgG) e memoria immunologica nei vaccini'
  },
  jakstat: {
    id: 'jakstat',
    label: 'Segnalazione Citochinica JAK/STAT',
    subtitle: 'Trasduzione del segnale delle citochine dalla membrana plasmatica al nucleo e inibitori JAK'
  },
  cytokines: {
    id: 'cytokines',
    label: 'Matrice Citochine Infiammatorie',
    subtitle: 'Origine, bersagli e ruolo fisiopatologico delle principali interleuchine e chemochine'
  },
  'mhc-pocket': {
    id: 'mhc-pocket',
    label: 'Tasche Peptidiche MHC-I vs MHC-II',
    subtitle: 'Architettura delle tasche chiuse (8–10 aa) vs aperte (13–25 aa) e associazione con Celiachia'
  },
  'b-tolerance': {
    id: 'b-tolerance',
    label: 'Tolleranza dei Linfociti B',
    subtitle: 'Receptor Editing, delezione clonale nel midollo osseo e anergia periferica'
  },
  'hla-genetics': {
    id: 'hla-genetics',
    label: 'Genetica & Polimorfismo HLA',
    subtitle: 'Codominanza, ereditarietà aplotipica e compatibilità donatore-ricevente nei trapianti'
  },
  checkpoint: {
    id: 'checkpoint',
    label: 'Blocco Checkpoint (CTLA-4 / PD-1)',
    subtitle: 'Meccanismo d’azione di Ipilimumab e Nivolumab/Pembrolizumab per riattivare i linfociti T anti-tumore'
  },
  scid: {
    id: 'scid',
    label: 'Mappa Molecolare delle SCID',
    subtitle: 'Classificazione fenotipica (T−B+NK−, T−B−NK+, T−B−NK−) e screening neonatale TREC'
  },
  'bcr-btk': {
    id: 'bcr-btk',
    label: 'Segnalazione BCR & Chinasi BTK',
    subtitle: 'Trasduzione del Recettore B (Igα/Igβ, Syk, BTK) e blocco nell’Agammaglobulinemia di Bruton'
  }
};

export function renderSimulatorComponent(id: VisualSimulatorId): React.ReactNode {
  switch (id) {
    case 'trafficking':
      return <InteractiveTraffickingSimulator />;
    case 'tlr':
      return <InteractiveTlrPathwaySimulator />;
    case 'extravasation':
      return <InteractiveExtravasationSimulator />;
    case 'netosis':
      return <InteractiveNetosisSimulator />;
    case 'inflammasome':
      return <InteractiveInflammasomeSimulator />;
    case 'ros':
      return <InteractiveRosSimulator />;
    case 'antiviral':
      return <InteractiveAntiviralStateSimulator />;
    case 'nk':
      return <InteractiveNkCellSimulator />;
    case 'vdj':
      return <InteractiveVdjRecombinationSimulator />;
    case 'processing':
      return <InteractiveProcessingPathwaysSimulator />;
    case 'cross-pres':
      return <InteractiveCrossPresentationSimulator />;
    case 'thymus':
      return <InteractiveThymicSelectionSimulator />;
    case 'dc-maturation':
      return <InteractiveDendriticCellMaturationSimulator />;
    case 'synapse':
      return <InteractiveSynapseSimulator />;
    case 'polarization':
      return <InteractivePolarizationCompass />;
    case 'gc':
      return <InteractiveGerminalCenterSimulator />;
    case 'class-switch':
      return <InteractiveClassSwitchSimulator />;
    case 'complement':
      return <InteractiveComplementSimulator />;
    case 'antibody':
      return <InteractiveAntibodyDigestionSimulator />;
    case 'kinetics':
      return <InteractiveKineticsGraph />;
    case 'jakstat':
      return <InteractiveJakStatSimulator />;
    case 'cytokines':
      return <InteractiveCytokineMatrix />;
    case 'mhc-pocket':
      return <InteractiveMhcPocketSimulator />;
    case 'b-tolerance':
      return <InteractiveBcellToleranceSimulator />;
    case 'hla-genetics':
      return <InteractiveHlaGeneticsSimulator />;
    case 'checkpoint':
      return <InteractiveCheckpointBlockade />;
    case 'scid':
      return <InteractiveScidMolecularSimulator />;
    case 'bcr-btk':
      return <InteractiveBcrSignalingSimulator />;
  }
}

interface VisualSimulatorOverlayProps {
  simulatorId: VisualSimulatorId | null;
  onClose: () => void;
}

export const VisualSimulatorOverlay: React.FC<VisualSimulatorOverlayProps> = ({
  simulatorId,
  onClose
}) => {
  useEffect(() => {
    if (!simulatorId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [simulatorId, onClose]);

  if (!simulatorId) return null;

  const meta = VISUAL_SIMULATOR_CATALOG[simulatorId];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Schema Visivo Interattivo: ${meta.label}`}
      onClick={onClose}
      className="fixed inset-0 z-[70] bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 print:hidden"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-6xl max-h-[92vh] bg-white dark:bg-slate-900 rounded-2xl border border-slate-300 dark:border-slate-700 shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="shrink-0 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold text-indigo-700 dark:text-indigo-400">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>Schema Visivo Interattivo di Approfondimento</span>
            </div>
            <h3 className="text-sm sm:text-base font-black text-slate-900 dark:text-slate-100 leading-snug">
              {meta.label}
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              {meta.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Chiudi schema visivo"
            className="p-2 rounded-lg bg-white dark:bg-slate-800 hover:bg-rose-50 dark:hover:bg-rose-950/50 text-slate-600 dark:text-slate-300 hover:text-rose-600 dark:hover:text-rose-400 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-3 sm:p-5 custom-scrollbar bg-slate-50/70 dark:bg-slate-950/70">
          {renderSimulatorComponent(simulatorId)}
        </div>
      </div>
    </div>
  );
};
