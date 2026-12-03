/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * COMPONENTI VISIVI ANATOMICI PER LA LAVAGNA CONCETTUALE:
 * 1. AnatomicalBackdropSvg: disegni anatomici vettoriali (Epitelio, Vaso Sanguigno, Linfonodo,
 *    Midollo/Timo, Complemento/Mucose, Isole Cliniche) per riconoscere subito il distretto corporeo.
 * 2. LiveSimulatorPreviewFrame: cornice interattiva grande incorporata direttamente sulla lavagna
 *    che rende espliciti e manipolabili gli schemi interattivi dei capitoli con switch rapido
 *    e pulsante "Espandi a schermo intero".
 */

import React from 'react';
import { Maximize2, Microscope } from 'lucide-react';
import type { AnatomicalBackdropType } from '../data/immunologyAnatomicalMaps';
import {
  VISUAL_SIMULATOR_CATALOG,
  VisualSimulatorId,
  renderSimulatorComponent
} from './VisualSimulatorOverlay';

/**
 * Fascia grafica anatomica SVG posta in testa ad ogni compartimento della lavagna
 * per ancorare visivamente il tessuto/organo (Epitelio, Vaso, Linfonodo, Midollo/Timo, ecc.).
 */
export const AnatomicalBackdropSvg: React.FC<{ type: AnatomicalBackdropType }> = ({ type }) => {
  switch (type) {
    case 'marrow-thymus':
      return (
        <svg
          viewBox="0 0 880 58"
          className="w-full h-12 sm:h-14 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Midollo Osseo (sinistra) → Timo (centro) → Circolo (destra) */}
          <rect x="0" y="0" width="880" height="58" fill="currentColor" className="text-teal-50/70 dark:text-teal-950/35" />
          {/* Trabecole midollari stilizzate */}
          <path
            d="M0 14 Q 65 4, 130 20 T 260 16 T 340 28"
            fill="none"
            stroke="#0d9488"
            strokeOpacity="0.35"
            strokeWidth="2.5"
          />
          <circle cx="48" cy="34" r="9" fill="#14b8a6" fillOpacity="0.24" stroke="#0d9488" strokeWidth="1.4" />
          <circle cx="88" cy="24" r="6" fill="#0ea5e9" fillOpacity="0.25" stroke="#0284c7" strokeWidth="1.2" />
          <circle cx="132" cy="38" r="7" fill="#6366f1" fillOpacity="0.22" stroke="#4f46e5" strokeWidth="1.2" />
          <text x="165" y="34" fontSize="11" fontWeight="700" fill="#0f766e" opacity="0.85">
            MIDOLLO OSSEO (Nicchia HSC / B)
          </text>
          {/* Freccia di transito */}
          <path d="M 380 29 L 440 29" stroke="#0d9488" strokeWidth="2" strokeDasharray="5 4" />
          <polygon points="438,24 448,29 438,34" fill="#0d9488" />
          {/* Lobulo timico (corticale + midollare) */}
          <ellipse cx="520" cy="29" rx="56" ry="20" fill="#6366f1" fillOpacity="0.16" stroke="#4f46e5" strokeWidth="1.6" />
          <ellipse cx="520" cy="29" rx="28" ry="10" fill="#818cf8" fillOpacity="0.28" stroke="#4f46e5" strokeDasharray="3 2" strokeWidth="1.2" />
          <text x="588" y="34" fontSize="11" fontWeight="700" fill="#3730a3" opacity="0.85">
            TIMO (Corticale cTEC → Midollare mTEC / AIRE)
          </text>
        </svg>
      );

    case 'epithelium-tissue':
      return (
        <svg
          viewBox="0 0 880 64"
          className="w-full h-14 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Strato di muco superiore + fila di cellule epiteliali cubiche con breccia patogeno */}
          <rect x="0" y="0" width="880" height="16" fill="#10b981" fillOpacity="0.14" />
          {Array.from({ length: 18 }).map((_, i) => {
            if (i === 5) return null; // Breccia epiteliale dove entra l'antigene!
            const x = i * 48 + 8;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y={16}
                  width={42}
                  height={28}
                  rx={6}
                  fill="#fef3c7"
                  fillOpacity="0.85"
                  stroke="#d97706"
                  strokeOpacity="0.6"
                  strokeWidth="1.5"
                />
                <ellipse cx={x + 21} cy={31} rx={9} ry={5} fill="#b45309" fillOpacity="0.45" />
              </g>
            );
          })}
          {/* Freccia blu "Ingresso Patogeno / Antigene" attraverso la breccia epiteliale */}
          <path d="M 271 3 L 271 42" stroke="#0284c7" strokeWidth="4" strokeLinecap="round" />
          <polygon points="262,38 280,38 271,52" fill="#0284c7" />
          <circle cx="256" cy="54" r="3" fill="#059669" />
          <circle cx="271" cy="58" r="3.5" fill="#059669" />
          <circle cx="286" cy="54" r="3" fill="#059669" />
          <text x="305" y="58" fontSize="11" fontWeight="700" fill="#065f46" opacity="0.9">
            BARRIERA EPITELIALE → INGRESSO PATOGENI (PAMP) & DANNO TISSUTALE (DAMP)
          </text>
        </svg>
      );

    case 'blood-vessel':
      return (
        <svg
          viewBox="0 0 880 62"
          className="w-full h-14 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {/* Lume vascolare sanguigno + parete endoteliale inferiore */}
          <rect x="0" y="4" width="880" height="36" fill="#e11d48" fillOpacity="0.11" />
          <line x1="0" y1="4" x2="880" y2="4" stroke="#be123c" strokeOpacity="0.45" strokeWidth="2.5" />
          <line x1="0" y1="40" x2="880" y2="40" stroke="#be123c" strokeOpacity="0.45" strokeWidth="2.5" />
          {/* Cellule endoteliali lungo la parete */}
          {Array.from({ length: 11 }).map((_, i) => (
            <rect
              key={i}
              x={i * 80 + 4}
              y={40}
              width={72}
              height={16}
              rx={5}
              fill="#e0e7ff"
              fillOpacity="0.85"
              stroke="#4f46e5"
              strokeOpacity="0.5"
              strokeWidth="1.2"
            />
          ))}
          {/* Eritrociti e Leucocita in rolling */}
          <ellipse cx="75" cy="22" rx="11" ry="6" fill="#e11d48" fillOpacity="0.55" />
          <ellipse cx="145" cy="18" rx="10" ry="5.5" fill="#e11d48" fillOpacity="0.45" />
          <circle cx="230" cy="26" r="11" fill="#3b82f6" fillOpacity="0.35" stroke="#1d4ed8" strokeWidth="1.6" />
          <path d="M 254 22 L 325 22" stroke="#1d4ed8" strokeWidth="2" strokeDasharray="4 3" />
          <polygon points="322,17 332,22 322,27" fill="#1d4ed8" />
          <text x="350" y="26" fontSize="11" fontWeight="700" fill="#881337" opacity="0.9">
            LUME VASCOLARE (Flusso Ematico → Extravasazione) & VASO LINFATICO AFFERENTE (DC → Linfonodo)
          </text>
        </svg>
      );

    case 'lymph-node':
      return (
        <svg
          viewBox="0 0 880 64"
          className="w-full h-14 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="880" height="64" fill="#9333ea" fillOpacity="0.08" />
          {/* Sagoma capsula linfonodale + Follicoli B (Centri Germinativi) + Area T paracorticale */}
          <path
            d="M 24 58 C 24 14, 210 6, 440 12 C 670 18, 856 14, 856 58"
            fill="none"
            stroke="#7e22ce"
            strokeOpacity="0.45"
            strokeWidth="2.5"
          />
          <circle cx="150" cy="38" r="16" fill="#c084fc" fillOpacity="0.3" stroke="#7e22ce" strokeWidth="1.5" />
          <circle cx="150" cy="38" r="7" fill="#a855f7" fillOpacity="0.45" />
          <circle cx="220" cy="38" r="16" fill="#c084fc" fillOpacity="0.3" stroke="#7e22ce" strokeWidth="1.5" />
          <circle cx="220" cy="38" r="7" fill="#a855f7" fillOpacity="0.45" />
          <text x="260" y="34" fontSize="11" fontWeight="700" fill="#581c87" opacity="0.9">
            LINFONODO · ZONA T PARACORTICALE (Sinapsi DC–T) & FOLLICOLI B (Centri Germinativi)
          </text>
          <text x="260" y="50" fontSize="10" fontWeight="600" fill="#6b21a8" opacity="0.8">
            Biforcazione in parallelo verso Th1 · Th2 · Th17 · Tfh/Plasmacellule · CTL CD8+
          </text>
        </svg>
      );

    case 'complement-mucosa':
      return (
        <svg
          viewBox="0 0 880 60"
          className="w-full h-14 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="880" height="60" fill="#0284c7" fillOpacity="0.08" />
          {/* Tre linee convergenti (Classica, Alternativa, Lectinica → MAC) */}
          <path d="M 40 14 L 180 32" stroke="#4f46e5" strokeWidth="2.2" />
          <path d="M 40 32 L 180 32" stroke="#0284c7" strokeWidth="2.2" />
          <path d="M 40 50 L 180 32" stroke="#0d9488" strokeWidth="2.2" />
          <circle cx="196" cy="32" r="13" fill="#0284c7" fillOpacity="0.25" stroke="#0369a1" strokeWidth="2" />
          <text x="196" y="36" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0c4a6e">
            C3b
          </text>
          <path d="M 212 32 L 260 32" stroke="#0369a1" strokeWidth="2.2" />
          <polygon points="256,27 266,32 256,37" fill="#0369a1" />
          <text x="282" y="36" fontSize="11" fontWeight="700" fill="#0c4a6e" opacity="0.9">
            3 VIE DEL COMPLEMENTO → PORO LITICO MAC · RECETTORI Fc · BARRIERA MUCOSALE (MALT / sIgA) & VACCINI
          </text>
        </svg>
      );

    default:
      return (
        <svg
          viewBox="0 0 880 48"
          className="w-full h-11 block select-none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect x="0" y="0" width="880" height="48" fill="#e11d48" fillOpacity="0.07" />
          <path
            d="M 20 24 Q 140 6, 260 24 T 500 24 T 740 24 T 860 24"
            fill="none"
            stroke="#e11d48"
            strokeOpacity="0.35"
            strokeWidth="2"
            strokeDasharray="6 4"
          />
          <text x="32" y="28" fontSize="11" fontWeight="700" fill="#881337" opacity="0.88">
            CORRELAZIONE CLINICA & TERAPEUTICA — MECCANISMI PATOGENETICI, DIAGNOSTICA E FARMACI BIOLOGICI
          </text>
        </svg>
      );
  }
};

interface LiveSimulatorPreviewFrameProps {
  compartmentTitle: string;
  simulatorIds: VisualSimulatorId[];
  activeSimId: VisualSimulatorId;
  onSelectSim: (id: VisualSimulatorId) => void;
  onExpandFullscreen: (id: VisualSimulatorId) => void;
}

/**
 * Cornice grande incorporata direttamente sulla lavagna concettuale che mostra
 * DAL VIVO gli schemi interattivi dei capitoli (TLR, Extravasazione, NETosi, Complemento,
 * Sinapsi, ecc.) con switch immediato e pulsante "Espandi a schermo intero".
 */
export const LiveSimulatorPreviewFrame: React.FC<LiveSimulatorPreviewFrameProps> = ({
  compartmentTitle,
  simulatorIds,
  activeSimId,
  onSelectSim,
  onExpandFullscreen
}) => {
  const activeMeta = VISUAL_SIMULATOR_CATALOG[activeSimId];
  if (!activeMeta) return null;

  return (
    <div
      data-canvas-no-pan="true"
      onPointerDown={(e) => e.stopPropagation()}
      onWheel={(e) => {
        // Allow scrolling inside the live simulator without hijacking canvas zoom unless Ctrl/Cmd pressed
        if (!e.ctrlKey && !e.metaKey) {
          e.stopPropagation();
        }
      }}
      className="atlas-no-print rounded-2xl border-2 border-indigo-300/90 dark:border-indigo-700/80 bg-white dark:bg-slate-900 shadow-sm overflow-hidden flex flex-col"
    >
      {/* Top Interactive Header Bar */}
      <div className="px-4 py-3 bg-indigo-50/85 dark:bg-indigo-950/45 border-b border-indigo-200 dark:border-indigo-800/80 flex flex-col gap-2.5">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Microscope className="w-3.5 h-3.5 shrink-0" />
              <span>Schema Interattivo Live · {compartmentTitle}</span>
            </div>
            <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-slate-50 leading-snug mt-0.5">
              {activeMeta.label}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
              {activeMeta.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onExpandFullscreen(activeSimId)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5 shrink-0" />
            <span>Espandi a schermo intero</span>
          </button>
        </div>

        {/* Switcher tabs when the compartment has multiple interactive chapter diagrams */}
        {simulatorIds.length > 1 && (
          <div
            role="tablist"
            aria-label="Cambia schema interattivo del compartimento"
            className="flex flex-wrap items-center gap-1.5"
          >
            {simulatorIds.map((simId) => {
              const meta = VISUAL_SIMULATOR_CATALOG[simId];
              if (!meta) return null;
              const isSelected = simId === activeSimId;
              return (
                <button
                  key={simId}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectSim(simId)}
                  className={`px-2.5 py-1 rounded-lg text-[11.5px] font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-indigo-500 text-white border-slate-900 dark:border-indigo-400'
                      : 'bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 border-indigo-200 dark:border-indigo-800 hover:border-indigo-400'
                  }`}
                >
                  {meta.label}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Large Live Interactive Stage directly visible on the concept-map whiteboard */}
      <div className="p-3 sm:p-4 bg-slate-50/70 dark:bg-slate-950/70 max-h-[540px] overflow-y-auto custom-scrollbar">
        {renderSimulatorComponent(activeSimId)}
      </div>
    </div>
  );
};
