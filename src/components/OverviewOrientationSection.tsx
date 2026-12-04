/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * SEZIONE 0 — PANORAMICA & MAPPA DI ORIENTAMENTO
 * Fornisce le coordinate generali prima di entrare nel Compartimento 1:
 * 1. I Giocatori (cellule innate vs adattative in 1 riga secca per categoria)
 * 2. La Linea Temporale (Minuti -> Ore -> Giorni)
 * 3. La Mappa del Viaggio cliccabile tra tutti i Compartimenti e le Isole Cliniche
 */

import React, { useState } from 'react';
import {
  Compass,
  Clock,
  Users,
  ArrowRight,
  ArrowDown,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import type { MasterBoardId } from '../data/immunologyMasterBoards';
import {
  SECTION_0_PLAYERS,
  SECTION_0_TIMELINE,
  SECTION_0_IMMUNOLOGY_JOURNEY,
  SECTION_0_PATHOLOGY_JOURNEY,
  JourneyMapNode
} from '../data/immunologyStepEnrichments';

interface OverviewOrientationSectionProps {
  activeBoardId: MasterBoardId;
  onNavigateJourney: (boardId: MasterBoardId, compartmentId: string) => void;
}

const PLAYER_ACCENTS = {
  emerald: 'border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200',
  indigo: 'border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/50 dark:bg-indigo-950/30 text-indigo-900 dark:text-indigo-200',
  purple: 'border-purple-200 dark:border-purple-800/80 bg-purple-50/50 dark:bg-purple-950/30 text-purple-900 dark:text-purple-200',
  amber: 'border-amber-200 dark:border-amber-800/80 bg-amber-50/50 dark:bg-amber-950/30 text-amber-950 dark:text-amber-200'
};

const TIMELINE_ACCENTS = {
  emerald: 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/35 text-emerald-900 dark:text-emerald-200',
  sky: 'border-sky-300 dark:border-sky-800 bg-sky-50/60 dark:bg-sky-950/35 text-sky-900 dark:text-sky-200',
  purple: 'border-purple-300 dark:border-purple-800 bg-purple-50/60 dark:bg-purple-950/35 text-purple-900 dark:text-purple-200'
};

const JOURNEY_TONES: Record<JourneyMapNode['tone'], string> = {
  teal: 'border-teal-300 dark:border-teal-800 hover:border-teal-500 bg-teal-50/70 dark:bg-teal-950/35 text-teal-950 dark:text-teal-100',
  emerald: 'border-emerald-300 dark:border-emerald-800 hover:border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/35 text-emerald-950 dark:text-emerald-100',
  indigo: 'border-indigo-300 dark:border-indigo-800 hover:border-indigo-500 bg-indigo-50/70 dark:bg-indigo-950/35 text-indigo-950 dark:text-indigo-100',
  purple: 'border-purple-300 dark:border-purple-800 hover:border-purple-500 bg-purple-50/70 dark:bg-purple-950/35 text-purple-950 dark:text-purple-100',
  sky: 'border-sky-300 dark:border-sky-800 hover:border-sky-500 bg-sky-50/70 dark:bg-sky-950/35 text-sky-950 dark:text-sky-100',
  rose: 'border-rose-300 dark:border-rose-800 hover:border-rose-500 bg-rose-50/70 dark:bg-rose-950/35 text-rose-950 dark:text-rose-100',
  amber: 'border-amber-300 dark:border-amber-800 hover:border-amber-500 bg-amber-50/70 dark:bg-amber-950/35 text-amber-950 dark:text-amber-100'
};

export const OverviewOrientationSection: React.FC<OverviewOrientationSectionProps> = ({
  activeBoardId,
  onNavigateJourney
}) => {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <section
      id="section-0-overview"
      aria-label="Sezione 0: Panoramica e Mappa di Orientamento"
      data-canvas-no-pan="true"
      className="rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden"
    >
      {/* Header Bar */}
      <div className="px-4 sm:px-6 py-3.5 sm:py-4 bg-slate-50/80 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
            <Compass className="w-3.5 h-3.5 shrink-0" />
            <span>Sezione 0 · Panoramica & Mappa di Orientamento</span>
          </div>
          <h2 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-50 mt-0.5 leading-snug">
            Il quadro d’insieme prima di scendere nei dettagli molecolari
          </h2>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="atlas-no-print inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 transition-colors shrink-0 cursor-pointer"
        >
          <span>{isExpanded ? 'Riduci' : 'Espandi'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {isExpanded && (
        <div className="p-4 sm:p-6 space-y-6">
          {/* 1. I GIOCATORI */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 dark:text-slate-100">
              <Users className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>1. I Giocatori · Chi fa cosa tra immunità innata e adattativa</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-2.5">
              {SECTION_0_PLAYERS.map((player) => (
                <div
                  key={player.group}
                  className={`rounded-xl border p-3 flex flex-col gap-1 ${PLAYER_ACCENTS[player.tone]}`}
                >
                  <div className="text-[11px] font-mono font-bold opacity-85">
                    {player.group}
                  </div>
                  <div className="text-xs font-black leading-snug">
                    {player.role}
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {player.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. LA LINEA TEMPORALE */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-black text-slate-900 dark:text-slate-100">
              <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
              <span>2. La Linea Temporale · Cosa scatta in minuti, ore e giorni</span>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2.5">
              {SECTION_0_TIMELINE.map((stage, idx) => (
                <div
                  key={stage.windowLabel}
                  className="flex flex-col lg:flex-row items-stretch gap-2"
                >
                  <div
                    className={`flex-1 rounded-xl border p-3 flex flex-col justify-between gap-1.5 ${TIMELINE_ACCENTS[stage.tone]}`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-bold tabular-nums">
                          {stage.windowLabel}
                        </span>
                        <span className="text-[10.5px] font-mono opacity-75">
                          Fase {idx + 1}/3
                        </span>
                      </div>
                      <div className="text-xs font-black mt-0.5 leading-snug">
                        {stage.title}
                      </div>
                      <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300 mt-1">
                        {stage.mechanism}
                      </p>
                    </div>
                    <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-400 pt-1 border-t border-black/5 dark:border-white/10">
                      {stage.keyActors}
                    </div>
                  </div>
                  {idx < SECTION_0_TIMELINE.length - 1 && (
                    <div className="hidden lg:flex items-center justify-center text-slate-400 shrink-0">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 3. LA MAPPA DEL VIAGGIO CLICCABILE */}
          <div className="space-y-3 pt-1 border-t border-slate-200/80 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
              <div className="text-xs font-black text-slate-900 dark:text-slate-100">
                3. La Mappa del Viaggio · Clicca qualsiasi tappa per saltare direttamente alla sezione
              </div>
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Fisiologia (5 Compartimenti) → Clinica (4 Isole)
              </span>
            </div>

            {/* Row A: Fisiologia — 5 Compartimenti */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                Tavola 1 · Fisiologia del Sistema Immunitario (Cap. 0–V)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
                {SECTION_0_IMMUNOLOGY_JOURNEY.map((node, idx) => {
                  const isCurrentBoard = activeBoardId === node.boardId;
                  return (
                    <div key={node.id} className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onNavigateJourney(node.boardId, node.targetCompartmentId)}
                        className={`w-full text-left rounded-xl border p-2.5 transition-all cursor-pointer min-h-[68px] flex flex-col justify-between ${JOURNEY_TONES[node.tone]} ${
                          isCurrentBoard ? 'shadow-2xs' : 'opacity-90 hover:opacity-100'
                        }`}
                      >
                        <div className="text-[10.5px] font-mono font-bold opacity-80">
                          {node.stepLabel}
                        </div>
                        <div className="text-xs font-black leading-snug mt-0.5">
                          {node.title}
                        </div>
                        <div className="text-[11px] opacity-85 leading-snug mt-0.5">
                          {node.subtitle}
                        </div>
                      </button>
                      {idx < SECTION_0_IMMUNOLOGY_JOURNEY.length - 1 && (
                        <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bridge from Physiology to Pathology */}
            <div className="flex items-center justify-center gap-2 py-0.5 text-[11.5px] font-semibold text-rose-700 dark:text-rose-300">
              <ArrowDown className="w-4 h-4 shrink-0" />
              <span>
                Quando questi meccanismi agiscono per eccesso, contro il self o vengono spenti da tumori e virus, si passa alle 4 Isole Cliniche:
              </span>
            </div>

            {/* Row B: Immunopatologia — 4 Isole Cliniche */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-mono font-bold text-rose-700 dark:text-rose-400">
                Tavola 2 · Immunopatologia & Terapia (Cap. VI–VIII)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                {SECTION_0_PATHOLOGY_JOURNEY.map((node, idx) => {
                  const isCurrentBoard = activeBoardId === node.boardId;
                  return (
                    <div key={node.id} className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onNavigateJourney(node.boardId, node.targetCompartmentId)}
                        className={`w-full text-left rounded-xl border p-2.5 transition-all cursor-pointer min-h-[68px] flex flex-col justify-between ${JOURNEY_TONES[node.tone]} ${
                          isCurrentBoard ? 'shadow-2xs' : 'opacity-90 hover:opacity-100'
                        }`}
                      >
                        <div className="text-[10.5px] font-mono font-bold opacity-80">
                          {node.stepLabel}
                        </div>
                        <div className="text-xs font-black leading-snug mt-0.5">
                          {node.title}
                        </div>
                        <div className="text-[11px] opacity-85 leading-snug mt-0.5">
                          {node.subtitle}
                        </div>
                      </button>
                      {idx < SECTION_0_PATHOLOGY_JOURNEY.length - 1 && (
                        <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
