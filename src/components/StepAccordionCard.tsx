/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * CARD PASSO CON FISIOLOGIA BASE SEMPRE VISIBILE + PILLOLE INLINE A FISARMONICA
 * Sostituisce completamente il vecchio pannello laterale ("Scheda >" / Drawer):
 * - Corpo sempre visibile: Concetto Chiave in grassetto + 2-3 righe di fisiologia base
 * - Fino a 4 pillole inline (chiuse di default in 1ª Passata, controllate anche dalla barra globale):
 *   1. 🧬 Meccanismo (sintesi molecolare, domini/attori, chinasi/TF, citochine, collegamenti diretti)
 *   2. 🏥 Clinica (mutazione/KO, sindrome clinica, corto-circuito, laboratorio, perla orale, link manuale)
 *   3. 💊 Farmaci (rendering condizionale: nascosta se il passo non ha target farmacologici specifici)
 *   4. ⚡ Quiz (1. Quiz Rapido MCQ A/B/C/D con feedback immediato + 2. Domanda Orale con risposta modello)
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  Zap,
  ZapOff,
  AlertTriangle,
  Activity,
  Eye,
  BookOpen,
  Columns2,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  HelpCircle
} from 'lucide-react';
import type {
  CircuitNode,
  CircuitEdge,
  NodeSimulationState,
  SignalEdgeType
} from '../data/immunologyCircuitData';
import type { MasterStepItem } from '../data/immunologyMasterBoards';
import type { StepStudyEnrichment } from '../data/immunologyStepEnrichments';
import type { ExamQuestion } from '../data/examQuestions';
import { BioCellIllustration, getIllustrationTypeForNode } from './BioCellIllustrations';

export type StudyMode = 'base' | 'expanded' | 'review';
export type AccordionPillId = 'meccanismo' | 'clinica' | 'farmaci' | 'quiz';

interface StepAccordionCardProps {
  node: CircuitNode;
  step: MasterStepItem;
  enrichment: StepStudyEnrichment;
  simState: NodeSimulationState;
  isKnockedOut: boolean;
  isHighlighted: boolean;
  activeRecallMode: boolean;
  isTitleRevealed: boolean;
  onToggleTitleReveal: () => void;
  studyMode: StudyMode;
  studyModeEpoch: number;
  incomingEdges: CircuitEdge[];
  outgoingEdges: CircuitEdge[];
  nodeMap: Record<string, CircuitNode>;
  stepByNodeId: Record<string, MasterStepItem>;
  extraExamQuestions: ExamQuestion[];
  isSplitModeActive?: boolean;
  canRequestSplit?: boolean;
  onToggleKnockout: (nodeId: string) => void;
  onJumpToNode: (node: CircuitNode) => void;
  onNavigateToManual: (lessonNumber: number, sectionId: string, openInSplit?: boolean) => void;
  compact?: boolean;
}

function getSignalColor(type: SignalEdgeType = 'activates'): string {
  if (type === 'inhibits') return '#e11d48';
  if (type === 'bridge') return '#9333ea';
  return '#059669';
}

/** Renderizza stringhe con **parole chiave in grassetto** in modo sicuro senza raw HTML */
function renderBoldKeywords(text: string): React.ReactNode {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-extrabold text-slate-950 dark:text-amber-200">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const StepAccordionCard: React.FC<StepAccordionCardProps> = ({
  node,
  step,
  enrichment,
  simState,
  isKnockedOut,
  isHighlighted,
  activeRecallMode,
  isTitleRevealed,
  onToggleTitleReveal,
  studyMode,
  studyModeEpoch,
  incomingEdges,
  outgoingEdges,
  nodeMap,
  stepByNodeId,
  extraExamQuestions,
  isSplitModeActive,
  canRequestSplit,
  onToggleKnockout,
  onJumpToNode,
  onNavigateToManual,
  compact = false
}) => {
  const showDrugsPill = Boolean(enrichment.hasSpecificDrugs && node.drugs && node.drugs.length > 0);

  // Calcola lo stato iniziale delle pillole in base alla Modalità Studio globale
  const computePillsForMode = (mode: StudyMode): Set<AccordionPillId> => {
    if (mode === 'expanded') {
      const next = new Set<AccordionPillId>(['meccanismo', 'clinica']);
      if (showDrugsPill) next.add('farmaci');
      return next;
    }
    if (mode === 'review') {
      return new Set<AccordionPillId>(['quiz']);
    }
    return new Set<AccordionPillId>();
  };

  const [openPills, setOpenPills] = useState<Set<AccordionPillId>>(() =>
    computePillsForMode(studyMode)
  );
  const [selectedMcqOption, setSelectedMcqOption] = useState<number | null>(null);
  const [showOralAnswer, setShowOralAnswer] = useState(false);
  const [showExtraDbQuestions, setShowExtraDbQuestions] = useState(false);
  const [extraQuizAnswers, setExtraQuizAnswers] = useState<Record<string, number>>({});

  // Sincronizza tutte le card quando l'utente seleziona una Modalità Studio dalla barra globale
  useEffect(() => {
    setOpenPills(computePillsForMode(studyMode));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studyMode, studyModeEpoch, showDrugsPill]);

  const togglePill = (pillId: AccordionPillId) => {
    setOpenPills((prev) => {
      const next = new Set(prev);
      if (next.has(pillId)) next.delete(pillId);
      else next.add(pillId);
      return next;
    });
  };

  const isTitleMasked = activeRecallMode && !isTitleRevealed;

  // Stile cornice card in base allo stato KO / selezione
  let cardClass =
    'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600';
  if (simState === 'knocked-out') {
    cardClass = 'border-rose-500 bg-rose-50/85 dark:bg-rose-950/40';
  } else if (simState === 'signal-cut') {
    cardClass = 'border-dashed border-amber-500 bg-amber-50/55 dark:bg-amber-950/25';
  } else if (simState === 'hyperactive') {
    cardClass = 'border-purple-500 bg-purple-50/75 dark:bg-purple-950/35';
  } else if (isHighlighted) {
    cardClass =
      'border-emerald-500 dark:border-emerald-400 bg-emerald-50/55 dark:bg-emerald-950/25 ring-2 ring-emerald-500/30';
  }

  const pills = useMemo(() => {
    const list: Array<{
      id: AccordionPillId;
      emoji: string;
      label: string;
      activeClass: string;
    }> = [
      {
        id: 'meccanismo',
        emoji: '🧬',
        label: 'Meccanismo',
        activeClass:
          'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-600 dark:border-emerald-500'
      },
      {
        id: 'clinica',
        emoji: '🏥',
        label: 'Clinica',
        activeClass:
          'bg-rose-600 text-white border-rose-600 dark:bg-rose-600 dark:border-rose-500'
      }
    ];
    if (showDrugsPill) {
      list.push({
        id: 'farmaci',
        emoji: '💊',
        label: 'Farmaci',
        activeClass:
          'bg-indigo-600 text-white border-indigo-600 dark:bg-indigo-600 dark:border-indigo-500'
      });
    }
    list.push({
      id: 'quiz',
      emoji: '⚡',
      label: 'Quiz',
      activeClass:
        'bg-amber-500 text-slate-950 border-amber-500 dark:bg-amber-500 dark:text-slate-950'
    });
    return list;
  }, [showDrugsPill]);

  const mcq = enrichment.quizMcq;
  const hasAnsweredMcq = selectedMcqOption !== null;
  const isMcqCorrect = hasAnsweredMcq && selectedMcqOption === mcq.correctIndex;

  return (
    <article
      data-step-node={node.id}
      data-canvas-no-pan="true"
      className={`atlas-step-card rounded-xl border ${
        compact ? 'p-3' : 'p-3.5 sm:p-4'
      } transition-all shadow-2xs flex flex-col gap-2.5 ${cardClass}`}
    >
      {/* 1. INTESTAZIONE COMPATITA: Illustrazione cellulare + Sede/Capitolo + KO & Manuale */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0">
            <BioCellIllustration
              type={getIllustrationTypeForNode(node.id, node.category)}
              className="w-full h-full"
            />
          </div>
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 leading-snug">
              <span>Cap. {node.manualLink.chapterRoman}</span>
              <span aria-hidden="true"> · </span>
              <span>Sez. {node.manualLink.sectionCode}</span>
            </div>
            <div className="text-[11px] font-medium text-slate-600 dark:text-slate-400 leading-snug">
              {step.compartment}
            </div>
          </div>
        </div>

        <div className="atlas-no-print flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => onToggleKnockout(node.id)}
            title={
              isKnockedOut
                ? 'Ripristina funzione normale (spegni KO)'
                : 'Simula mutazione o blocco (KO) su questo passo'
            }
            aria-label={isKnockedOut ? 'Ripristina KO' : 'Simula KO'}
            className={`p-1.5 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
              isKnockedOut
                ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-400 hover:text-rose-600'
            }`}
          >
            {isKnockedOut ? <ZapOff className="w-3.5 h-3.5" /> : <Zap className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() =>
              onNavigateToManual(
                node.manualLink.lessonNumber,
                node.manualLink.sectionId,
                false
              )
            }
            title={`Apri nel Manuale (Cap. ${node.manualLink.chapterRoman} · Sez. ${node.manualLink.sectionCode})`}
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Banner stato simulazione KO (se attivo) */}
      {simState !== 'normal' && (
        <div
          className={`flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase leading-snug px-2.5 py-1.5 rounded-lg border ${
            simState === 'knocked-out'
              ? 'bg-rose-100/80 dark:bg-rose-950/60 border-rose-300 dark:border-rose-800 text-rose-800 dark:text-rose-200'
              : simState === 'signal-cut'
                ? 'bg-amber-100/80 dark:bg-amber-950/50 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                : 'bg-purple-100/80 dark:bg-purple-950/50 border-purple-300 dark:border-purple-800 text-purple-800 dark:text-purple-200'
          }`}
        >
          {simState === 'knocked-out' && (
            <>
              <ZapOff className="w-3.5 h-3.5 shrink-0" />
              <span>KO Attivo · {node.knockout.clinicalSyndrome}</span>
            </>
          )}
          {simState === 'signal-cut' && (
            <>
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>Segnale interrotto a valle</span>
            </>
          )}
          {simState === 'hyperactive' && (
            <>
              <Activity className="w-3.5 h-3.5 shrink-0" />
              <span>Iperattivazione (freno bloccato)</span>
            </>
          )}
        </div>
      )}

      {/* 2. TITOLO ESPANSO (Sigla + Nome Completo) */}
      {isTitleMasked ? (
        <>
          <button
            type="button"
            onClick={onToggleTitleReveal}
            className="atlas-no-print bio-recall-chip inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 dark:bg-amber-900/60 dark:hover:bg-amber-800/70 text-amber-950 dark:text-amber-100 border border-amber-400 dark:border-amber-600 text-xs font-bold cursor-pointer text-left"
          >
            <Eye className="w-3.5 h-3.5 shrink-0" />
            <span>??? · Tocca per svelare sigla e meccanismo</span>
          </button>
          <h4 className="hidden print:block text-sm font-black text-slate-900 leading-snug">
            {step.expandedTitle}
          </h4>
        </>
      ) : (
        <h4
          onClick={activeRecallMode ? onToggleTitleReveal : undefined}
          className={`text-[13.5px] sm:text-sm font-black text-slate-900 dark:text-slate-50 leading-snug ${
            activeRecallMode ? 'cursor-pointer' : ''
          }`}
        >
          {step.expandedTitle}
        </h4>
      )}

      {/* 3. CORPO SEMPRE VISIBILE: FISIOLOGIA BASE (Concetto chiave in grassetto + 2-3 righe chiare) */}
      <div className="space-y-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
        <p className="font-bold text-slate-900 dark:text-slate-100 leading-snug">
          {enrichment.concettoChiave}
        </p>
        <p>{enrichment.fisiologiaBase}</p>
      </div>

      {/* Evidenziazione Perla Orale della card quando è attiva la modalità ⚡ Ripasso & Orale */}
      {studyMode === 'review' && node.knockout.oralExamPearl && (
        <div className="rounded-xl bg-amber-50 dark:bg-amber-950/45 border-2 border-amber-400 dark:border-amber-600 p-2.5 space-y-1">
          <div className="flex items-center gap-1.5 text-[11px] font-black text-amber-950 dark:text-amber-200">
            <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Perla per l’Esame Orale</span>
          </div>
          <p className="text-[11.5px] leading-relaxed text-amber-950 dark:text-amber-100">
            {node.knockout.oralExamPearl}
          </p>
        </div>
      )}

      {/* 4. PILLOLE INLINE A FISARMONICA (Griglia 2x2 comoda al tocco su mobile, riga pulita su desktop) */}
      <div className="atlas-no-print pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 sm:flex sm:flex-wrap gap-1.5">
        {pills.map((pill) => {
          const isOpen = openPills.has(pill.id);
          return (
            <button
              key={pill.id}
              type="button"
              aria-expanded={isOpen}
              onClick={() => togglePill(pill.id)}
              className={`inline-flex items-center justify-center sm:justify-start gap-1.5 px-2.5 py-2 sm:py-1.5 rounded-lg border text-[11.5px] font-bold transition-colors cursor-pointer min-h-[38px] sm:min-h-[32px] whitespace-nowrap ${
                isOpen
                  ? pill.activeClass
                  : 'bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/80 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              <span aria-hidden="true">{pill.emoji}</span>
              <span>{pill.label}</span>
              {isOpen ? (
                <ChevronUp className="w-3 h-3 opacity-80 shrink-0" />
              ) : (
                <ChevronDown className="w-3 h-3 opacity-60 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* 5. PANNELLI INLINE A FISARMONICA (Migrati 100% dal vecchio drawer laterale) */}
      {openPills.size > 0 && (
        <div className="space-y-2.5 pt-1 text-xs">
          {/* PILLOLA 1: 🧬 MECCANISMO */}
          {openPills.has('meccanismo') && (
            <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/80 bg-emerald-50/40 dark:bg-emerald-950/20 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-black text-emerald-900 dark:text-emerald-300">
                  🧬 Dettaglio Molecolare & Vie di Segnalazione
                </span>
              </div>

              <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                {node.mechanism.summary}
              </p>

              <div className="grid grid-cols-1 gap-2">
                {node.mechanism.domainsAndActors.length > 0 && (
                  <div className="rounded-lg bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 mb-1">
                      Domini Proteici & Attori Chiave
                    </div>
                    <ul className="space-y-0.5 text-[11.5px] text-slate-700 dark:text-slate-300">
                      {node.mechanism.domainsAndActors.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {node.mechanism.kinasesAndTFs.length > 0 && (
                  <div className="rounded-lg bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 mb-1">
                      Chinasi, Enzimi & Fattori Trascrizionali
                    </div>
                    <ul className="space-y-0.5 text-[11.5px] text-slate-700 dark:text-slate-300">
                      {node.mechanism.kinasesAndTFs.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-sky-600 dark:text-sky-400 font-bold">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {node.mechanism.cytokinesAndMediators.length > 0 && (
                  <div className="rounded-lg bg-white/90 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800 p-2.5">
                    <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 mb-1">
                      Citochine & Mediatori Effettori
                    </div>
                    <ul className="space-y-0.5 text-[11.5px] text-slate-700 dark:text-slate-300">
                      {node.mechanism.cytokinesAndMediators.map((item, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-purple-600 dark:text-purple-400 font-bold">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Collegamenti diretti nella mappa (migrati dal vecchio drawer) */}
              {(incomingEdges.length > 0 || outgoingEdges.length > 0) && (
                <div className="pt-2 border-t border-emerald-200/70 dark:border-emerald-900/60 space-y-1.5">
                  <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    Connessioni dirette nella mappa
                  </div>
                  <div className="space-y-1">
                    {incomingEdges.map((edge) => {
                      const src = nodeMap[edge.source];
                      if (!src) return null;
                      return (
                        <button
                          key={edge.id}
                          type="button"
                          onClick={() => onJumpToNode(src)}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors cursor-pointer"
                        >
                          <div className="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-snug">
                            Da: {stepByNodeId[src.id]?.expandedTitle || src.label}
                          </div>
                          <div
                            className="text-[10.5px] font-semibold"
                            style={{ color: getSignalColor(edge.type) }}
                          >
                            → {edge.label}
                          </div>
                        </button>
                      );
                    })}
                    {outgoingEdges.map((edge) => {
                      const tgt = nodeMap[edge.target];
                      if (!tgt) return null;
                      return (
                        <button
                          key={edge.id}
                          type="button"
                          onClick={() => onJumpToNode(tgt)}
                          className="w-full text-left px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors cursor-pointer"
                        >
                          <div className="text-[11px] font-bold text-slate-800 dark:text-slate-100 leading-snug">
                            Verso: {stepByNodeId[tgt.id]?.expandedTitle || tgt.label}
                          </div>
                          <div
                            className="text-[10.5px] font-semibold"
                            style={{ color: getSignalColor(edge.type) }}
                          >
                            → {edge.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* PILLOLA 2: 🏥 CLINICA */}
          {openPills.has('clinica') && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-800/80 bg-rose-50/40 dark:bg-rose-950/20 p-3 space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[11px] font-black text-rose-900 dark:text-rose-300">
                  🏥 Correlazione Clinica, Patologia & Diagnostica
                </span>
                <button
                  type="button"
                  onClick={() => onToggleKnockout(node.id)}
                  className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border transition-colors cursor-pointer ${
                    isKnockedOut
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 border-rose-300 dark:border-rose-700 hover:bg-rose-50'
                  }`}
                >
                  {isKnockedOut ? 'Spegni simulazione KO' : 'Simula guasto (KO)'}
                </button>
              </div>

              <div className="rounded-lg bg-white/95 dark:bg-slate-900/85 border border-rose-200/80 dark:border-rose-900/60 p-2.5 space-y-1">
                <div className="text-[10.5px] font-mono text-rose-700 dark:text-rose-400 font-bold">
                  {node.knockout.mutationType} · {node.knockout.geneOrTarget}
                </div>
                <div className="text-xs font-black text-slate-900 dark:text-slate-100 leading-snug">
                  {node.knockout.clinicalSyndrome}
                </div>
                <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {node.knockout.downstreamShortCircuit}
                </p>
              </div>

              <div className="rounded-lg bg-white/95 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 p-2.5 space-y-1">
                <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100">
                  Profilo di Laboratorio / Diagnostica
                </div>
                <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                  {node.knockout.labSignature}
                </p>
              </div>

              {enrichment.clinicalManagementNote && (
                <div className="rounded-lg bg-white/95 dark:bg-slate-900/85 border border-slate-200/80 dark:border-slate-800 p-2.5 space-y-1">
                  <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100">
                    Gestione Clinica
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                    {enrichment.clinicalManagementNote}
                  </p>
                </div>
              )}

              {node.knockout.oralExamPearl && (
                <div className="rounded-lg bg-amber-50/90 dark:bg-amber-950/35 border border-amber-300 dark:border-amber-800 p-2.5 space-y-1">
                  <div className="flex items-center gap-1 text-[11px] font-black text-amber-950 dark:text-amber-200">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                    <span>Perla per l’Esame Orale</span>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-amber-950 dark:text-amber-100">
                    {node.knockout.oralExamPearl}
                  </p>
                </div>
              )}

              {/* Link diretto al manuale (migrato dal footer del vecchio drawer) */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    onNavigateToManual(
                      node.manualLink.lessonNumber,
                      node.manualLink.sectionId,
                      false
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {isSplitModeActive
                      ? `Apri in Colonna B (Cap. ${node.manualLink.chapterRoman})`
                      : `Approfondisci nel Manuale (Sez. ${node.manualLink.sectionCode})`}
                  </span>
                </button>
                {!isSplitModeActive && canRequestSplit && (
                  <button
                    type="button"
                    onClick={() =>
                      onNavigateToManual(
                        node.manualLink.lessonNumber,
                        node.manualLink.sectionId,
                        true
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold transition-colors cursor-pointer"
                  >
                    <Columns2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Affianca 50/50</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* PILLOLA 3: 💊 FARMACI (Rendering Condizionale) */}
          {showDrugsPill && openPills.has('farmaci') && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/80 bg-indigo-50/40 dark:bg-indigo-950/20 p-3 space-y-2">
              <div className="text-[11px] font-black text-indigo-900 dark:text-indigo-300">
                💊 Target Terapeutici & Farmacologia Mirata
              </div>
              {node.drugs.map((drug, idx) => (
                <div
                  key={idx}
                  className="rounded-lg bg-white/95 dark:bg-slate-900/85 border border-indigo-200/70 dark:border-slate-800 p-2.5 space-y-1"
                >
                  <div className="text-xs font-black text-slate-900 dark:text-slate-100">
                    {drug.name}
                  </div>
                  <div className="text-[10.5px] font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                    {drug.drugClass}
                  </div>
                  <p className="text-[11.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="text-slate-900 dark:text-slate-100">Meccanismo:</strong>{' '}
                    {drug.action}
                  </p>
                  <p className="text-[11.5px] text-emerald-800 dark:text-emerald-300 leading-relaxed">
                    <strong>Impatto Clinico:</strong> {drug.clinicalEffect}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* PILLOLA 4: ⚡ QUIZ (Entrambe le modalità: 1. Quiz Rapido MCQ + 2. Domanda Orale) */}
          {openPills.has('quiz') && (
            <div className="rounded-xl border border-amber-300 dark:border-amber-800/80 bg-amber-50/45 dark:bg-amber-950/20 p-3 space-y-3">
              {/* Mini-Blocco 1: Quiz Rapido (MCQ) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black text-amber-950 dark:text-amber-200">
                    ⚡ 1. Quiz Rapido (Scelta Multipla)
                  </span>
                  {hasAnsweredMcq && (
                    <button
                      type="button"
                      onClick={() => setSelectedMcqOption(null)}
                      className="text-[10.5px] font-bold text-slate-600 dark:text-slate-400 hover:underline cursor-pointer"
                    >
                      Riprova
                    </button>
                  )}
                </div>

                <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                  {mcq.question}
                </p>

                <div className="space-y-1.5">
                  {mcq.options.map((opt, oIdx) => {
                    const isRightOption = oIdx === mcq.correctIndex;
                    const isPicked = selectedMcqOption === oIdx;
                    let optStyle =
                      'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-400';

                    if (hasAnsweredMcq) {
                      if (isRightOption) {
                        optStyle =
                          'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold';
                      } else if (isPicked) {
                        optStyle =
                          'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-200';
                      } else {
                        optStyle =
                          'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => setSelectedMcqOption(oIdx)}
                        className={`w-full text-left px-2.5 py-2 rounded-lg border text-[11.5px] leading-snug transition-colors flex items-start gap-2 cursor-pointer ${optStyle}`}
                      >
                        <span className="font-mono font-bold shrink-0">
                          {String.fromCharCode(65 + oIdx)}.
                        </span>
                        <span className="flex-1">{opt}</span>
                        {hasAnsweredMcq && isRightOption && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {hasAnsweredMcq && isPicked && !isRightOption && (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {hasAnsweredMcq && (
                  <div
                    className={`p-2.5 rounded-lg text-[11.5px] leading-relaxed border ${
                      isMcqCorrect
                        ? 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                        : 'bg-rose-50 dark:bg-rose-950/45 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-200'
                    }`}
                  >
                    <div className="font-black mb-0.5">
                      {isMcqCorrect ? 'Esatto!' : 'Attenzione — ecco perché:'}
                    </div>
                    <p>{mcq.explanation}</p>
                  </div>
                )}
              </div>

              {/* Mini-Blocco 2: Domanda Orale */}
              <div className="pt-2.5 border-t border-amber-200/80 dark:border-amber-900/60 space-y-2">
                <div className="text-[11px] font-black text-amber-950 dark:text-amber-200">
                  🎤 2. Domanda Orale (Esame Universitario)
                </div>
                <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                  {enrichment.quizOrale.question}
                </p>

                <button
                  type="button"
                  onClick={() => setShowOralAnswer((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-amber-500 dark:hover:bg-amber-400 text-white dark:text-slate-950 text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {showOralAnswer ? 'Nascondi risposta modello' : 'Mostra risposta modello'}
                  </span>
                </button>

                {showOralAnswer && (
                  <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700 text-[11.5px] leading-relaxed text-slate-800 dark:text-slate-200">
                    {renderBoldKeywords(enrichment.quizOrale.modelAnswer)}
                  </div>
                )}
              </div>

              {/* Domande extra reali dal database d'esame (se presenti, zero contenuti persi) */}
              {extraExamQuestions.length > 0 && (
                <div className="pt-2 border-t border-amber-200/80 dark:border-amber-900/60 space-y-2">
                  <button
                    type="button"
                    onClick={() => setShowExtraDbQuestions((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold text-indigo-700 dark:text-indigo-300 hover:underline cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {showExtraDbQuestions
                        ? 'Nascondi domande extra dal database d’esame'
                        : `Allenati con altre ${extraExamQuestions.length} domande reali d’esame`}
                    </span>
                  </button>

                  {showExtraDbQuestions && (
                    <div className="space-y-2">
                      {extraExamQuestions.map((q) => {
                        const picked = extraQuizAnswers[q.id];
                        const answered = typeof picked === 'number';
                        const correct = answered && picked === q.correctIndex;
                        return (
                          <div
                            key={q.id}
                            className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 space-y-1.5"
                          >
                            <div className="flex items-center justify-between text-[10px] font-mono text-slate-500">
                              <span>Docente: {q.professor}</span>
                              <span>L.{q.lessonNumber}</span>
                            </div>
                            <p className="text-[11.5px] font-bold text-slate-900 dark:text-slate-100 leading-snug">
                              {q.question}
                            </p>
                            <div className="space-y-1">
                              {q.options.map((opt, idx) => {
                                const isRight = idx === q.correctIndex;
                                const isSel = picked === idx;
                                let cls =
                                  'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200';
                                if (answered) {
                                  if (isRight) {
                                    cls =
                                      'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-950 dark:text-emerald-200 font-bold';
                                  } else if (isSel) {
                                    cls =
                                      'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-950 dark:text-rose-200';
                                  } else {
                                    cls =
                                      'bg-slate-50/50 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400';
                                  }
                                }
                                return (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={() =>
                                      setExtraQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                                    }
                                    className={`w-full text-left px-2 py-1.5 rounded border text-[11px] leading-snug flex items-start gap-1.5 cursor-pointer ${cls}`}
                                  >
                                    <span className="font-mono font-bold shrink-0">
                                      {String.fromCharCode(65 + idx)}.
                                    </span>
                                    <span className="flex-1">{opt}</span>
                                  </button>
                                );
                              })}
                            </div>
                            {answered && (
                              <div className="text-[11px] leading-relaxed text-slate-700 dark:text-slate-300 pt-1">
                                <strong className={correct ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}>
                                  {correct ? 'Corretto: ' : 'Spiegazione: '}
                                </strong>
                                {q.explanation}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </article>
  );
};
