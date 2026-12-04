/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * PERCORSO DIDATTICO GUIDATO — IMMUNOLOGIA & IMMUNOPATOLOGIA (DAL GENERALE AL SPECIFICO)
 * - Sezione 0: Panoramica & Mappa di Orientamento (I Giocatori, Linea Temporale, Mappa del Viaggio)
 * - Barra Globale Sticky "Modalità Studio":
 *   • 🧭 1ª Passata (Solo Base)
 *   • 🔬 Tutto Espanso
 *   • ⚡ Ripasso & Orale
 * - 5 Compartimenti Anatomici (Cap. 0–V · 43 passi) + 4 Isole Cliniche (Cap. VI–VIII · 15 passi)
 * - Mini-introduzione "Il Problema e la Soluzione in 3 righe" prima di ogni Riassuntino Schematico
 * - Card con Fisiologia Base sempre visibile + Pillole Inline a Fisarmonica (Meccanismo, Clinica,
 *   Farmaci condizionale, Quiz MCQ + Orale) — eliminato completamente il pannello laterale
 * - Connettori Causa → Effetto senza numeri inutili + Intestazioni di Biforcazione esplicite
 * - Responsive Mobile & Tablet First + Zoom 2 dita su Android + Stampa PDF A4
 */

import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  Search,
  X,
  RotateCcw,
  BookOpen,
  Columns2,
  Eye,
  EyeOff,
  Lightbulb,
  Printer,
  ShieldAlert,
  ZoomIn,
  ZoomOut,
  Maximize2,
  ArrowLeft,
  ArrowRight,
  GitBranch,
  Image as ImageIcon,
  Target
} from 'lucide-react';
import {
  computeKnockoutPropagation,
  CircuitNode,
  CircuitEdge,
  SignalEdgeType,
  NodeSimulationState
} from '../data/immunologyCircuitData';
import {
  ALL_CIRCUIT_NODES,
  ALL_CIRCUIT_NODE_MAP,
  ALL_CIRCUIT_EDGES
} from '../data/immunologyStudyPathways';
import type { MasterBoardId } from '../data/immunologyMasterBoards';
import {
  ANATOMICAL_WHITEBOARDS,
  AnatomicalCompartment,
  ConceptBranch,
  MASTER_STEP_BY_NODE_ID,
  findNodeInAnatomicalWhiteboards,
  resolveAnatomicalInitialTarget
} from '../data/immunologyAnatomicalMaps';
import { STEP_STUDY_ENRICHMENTS } from '../data/immunologyStepEnrichments';
import { IMAGES, ImageAssetKey } from '../data/imageAssets';
import { ALL_EXAM_QUESTIONS, ExamQuestion } from '../data/examQuestions';
import {
  VisualSimulatorOverlay,
  VisualSimulatorId
} from './VisualSimulatorOverlay';
import {
  AnatomicalBackdropSvg,
  LiveSimulatorPreviewFrame
} from './AnatomicalCompartmentVisuals';
import { OverviewOrientationSection } from './OverviewOrientationSection';
import { StepAccordionCard, StudyMode } from './StepAccordionCard';

export interface InteractiveImmunologyCircuitMapProps {
  mode?: 'modal' | 'embedded';
  isOpen?: boolean;
  onClose?: () => void;
  isSplitModeActive?: boolean;
  onNavigateToManual: (lessonNumber: number, sectionId: string, openInSplit?: boolean) => void;
  onRequestSplitWithCircuit?: (chapterId?: number, pathwayId?: string) => void;
  initialChapterId?: number;
  initialPathwayId?: string;
}

const TONE_STYLES: Record<
  AnatomicalCompartment['tone'],
  {
    outerBorder: string;
    headerBg: string;
    kicker: string;
    branchHeader: string;
    branchBorder: string;
  }
> = {
  teal: {
    outerBorder: 'border-teal-300/90 dark:border-teal-800/80',
    headerBg: 'bg-teal-50/70 dark:bg-teal-950/35',
    kicker: 'text-teal-800 dark:text-teal-300',
    branchHeader: 'bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-200',
    branchBorder: 'border-teal-200 dark:border-teal-800/70'
  },
  emerald: {
    outerBorder: 'border-emerald-300/90 dark:border-emerald-800/80',
    headerBg: 'bg-emerald-50/70 dark:bg-emerald-950/35',
    kicker: 'text-emerald-800 dark:text-emerald-300',
    branchHeader: 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200',
    branchBorder: 'border-emerald-200 dark:border-emerald-800/70'
  },
  sky: {
    outerBorder: 'border-sky-300/90 dark:border-sky-800/80',
    headerBg: 'bg-sky-50/70 dark:bg-sky-950/35',
    kicker: 'text-sky-800 dark:text-sky-300',
    branchHeader: 'bg-sky-50 dark:bg-sky-950/50 text-sky-900 dark:text-sky-200',
    branchBorder: 'border-sky-200 dark:border-sky-800/70'
  },
  indigo: {
    outerBorder: 'border-indigo-300/90 dark:border-indigo-800/80',
    headerBg: 'bg-indigo-50/70 dark:bg-indigo-950/35',
    kicker: 'text-indigo-800 dark:text-indigo-300',
    branchHeader: 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-200',
    branchBorder: 'border-indigo-200 dark:border-indigo-800/70'
  },
  purple: {
    outerBorder: 'border-purple-300/90 dark:border-purple-800/80',
    headerBg: 'bg-purple-50/70 dark:bg-purple-950/35',
    kicker: 'text-purple-800 dark:text-purple-300',
    branchHeader: 'bg-purple-50 dark:bg-purple-950/50 text-purple-900 dark:text-purple-200',
    branchBorder: 'border-purple-200 dark:border-purple-800/70'
  },
  amber: {
    outerBorder: 'border-amber-300/90 dark:border-amber-800/80',
    headerBg: 'bg-amber-50/75 dark:bg-amber-950/35',
    kicker: 'text-amber-900 dark:text-amber-300',
    branchHeader: 'bg-amber-50 dark:bg-amber-950/50 text-amber-950 dark:text-amber-200',
    branchBorder: 'border-amber-200 dark:border-amber-800/70'
  },
  rose: {
    outerBorder: 'border-rose-300/90 dark:border-rose-800/80',
    headerBg: 'bg-rose-50/70 dark:bg-rose-950/35',
    kicker: 'text-rose-800 dark:text-rose-300',
    branchHeader: 'bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200',
    branchBorder: 'border-rose-200 dark:border-rose-800/70'
  }
};

function getArrowBoxClasses(type: SignalEdgeType = 'activates') {
  if (type === 'inhibits') {
    return {
      box: 'bg-rose-50 dark:bg-rose-950/45 border-rose-300 dark:border-rose-800 text-rose-950 dark:text-rose-100',
      stroke: '#e11d48'
    };
  }
  if (type === 'bridge') {
    return {
      box: 'bg-purple-50 dark:bg-purple-950/45 border-purple-300 dark:border-purple-800 text-purple-950 dark:text-purple-100',
      stroke: '#9333ea'
    };
  }
  return {
    box: 'bg-emerald-50 dark:bg-emerald-950/45 border-emerald-300 dark:border-emerald-800 text-emerald-950 dark:text-emerald-100',
    stroke: '#059669'
  };
}

/** Rimuove eventuali vecchi prefissi numerici (es. "Passo 1 → 2 · " o "14 → 15 · ") dai connettori */
function cleanNarrativeBridgeLabel(label: string): string {
  return label
    .replace(/^(?:Passo\s*)?\d+\s*(?:→|->|&|⊣)\s*\d+\s*·\s*/i, '')
    .replace(/^Fine Fascia\s*\d+\s*·\s*/i, '')
    .trim();
}

function parseRecallTokens(text: string): Array<{ type: 'text' | 'cloze'; value: string }> {
  const parts = text.split(/(\[\[.*?\]\])/g);
  return parts
    .filter((part) => part.length > 0)
    .map((part) => {
      if (part.startsWith('[[') && part.endsWith(']]')) {
        return { type: 'cloze' as const, value: part.slice(2, -2) };
      }
      return { type: 'text' as const, value: part };
    });
}

function findMatchingQuestionsForNode(node: CircuitNode, limit = 3): ExamQuestion[] {
  const { keywords, lessonNumbers, targetSectionPrefixes } = node.quizMatch;
  const normalizedKeywords = keywords.map((k) => k.toLowerCase());
  const exactSectionId = node.manualLink.sectionId.toLowerCase();

  const scored: Array<{ q: ExamQuestion; score: number }> = [];

  for (const q of ALL_EXAM_QUESTIONS) {
    let score = 0;
    const secId = (q.targetSectionId || '').toLowerCase();
    const haystack =
      `${q.question} ${q.explanation} ${q.clinicalPearl} ${q.topicCategory} ${q.lessonTitle}`.toLowerCase();

    if (secId === exactSectionId) {
      score += 8;
    } else if (targetSectionPrefixes?.some((pref) => secId.startsWith(pref.toLowerCase()))) {
      score += 4;
    }

    if (lessonNumbers.includes(q.lessonNumber)) {
      score += 2;
    }

    let kwMatches = 0;
    for (const kw of normalizedKeywords) {
      if (kw.length >= 2 && haystack.includes(kw)) {
        kwMatches += 1;
        score += q.question.toLowerCase().includes(kw) ? 4 : 2;
      }
    }

    if (kwMatches > 0 || score >= 8) {
      scored.push({ q, score });
    }
  }

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.q);
}

/**
 * Connettore Causa → Effetto pulito tra due passi o tra due compartimenti (zero numeri inutili)
 */
const BranchArrow: React.FC<{
  label: string;
  type?: SignalEdgeType;
  isCut?: boolean;
  large?: boolean;
}> = ({ label, type = 'activates', isCut = false, large = false }) => {
  const style = getArrowBoxClasses(type);
  const stroke = isCut ? '#94a3b8' : style.stroke;
  const cleanLabel = cleanNarrativeBridgeLabel(label);

  return (
    <div className={`flex flex-col items-center ${large ? 'my-4 sm:my-5' : 'my-2'} atlas-flow-arrow`}>
      <svg
        width="24"
        height={large ? 22 : 14}
        viewBox={large ? '0 0 24 22' : '0 0 24 14'}
        className="shrink-0"
        aria-hidden="true"
      >
        <line
          x1="12"
          y1="0"
          x2="12"
          y2={large ? 22 : 14}
          stroke={stroke}
          strokeWidth={large ? 2.5 : 2}
          strokeDasharray={isCut ? '4 4' : type === 'bridge' ? '5 3' : undefined}
        />
      </svg>

      <div
        className={`w-full ${
          large ? 'max-w-4xl px-4 sm:px-5 py-2.5 text-xs sm:text-sm border-2' : 'px-3 py-1.5 text-[11.5px] border'
        } rounded-xl font-semibold text-center leading-snug ${
          isCut
            ? 'bg-slate-100 dark:bg-slate-900 border-dashed border-amber-400 dark:border-amber-700 text-slate-500 dark:text-slate-400 line-through'
            : style.box
        }`}
      >
        {isCut && (
          <span className="inline-block mr-1.5 font-mono text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 no-underline">
            [KO: Segnale interrotto]
          </span>
        )}
        <span>{cleanLabel}</span>
      </div>

      <svg
        width="28"
        height={large ? 24 : 18}
        viewBox={large ? '0 0 28 24' : '0 0 28 18'}
        className="shrink-0"
        aria-hidden="true"
      >
        <line
          x1="14"
          y1="0"
          x2="14"
          y2={type === 'inhibits' ? (large ? 18 : 12) : large ? 15 : 10}
          stroke={stroke}
          strokeWidth={large ? 2.5 : 2}
          strokeDasharray={isCut ? '4 4' : type === 'bridge' ? '5 3' : undefined}
        />
        {type === 'inhibits' ? (
          <line
            x1="5"
            y1={large ? 18 : 12}
            x2="23"
            y2={large ? 18 : 12}
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <polygon
            points={large ? '7,13 21,13 14,23' : '8,9 20,9 14,17'}
            fill={stroke}
          />
        )}
      </svg>
    </div>
  );
};

/**
 * Scheda illustrazione scientifica con fallback protetto e zoom lightbox su click.
 */
const ScientificFigureCard: React.FC<{
  imageKey: ImageAssetKey;
  caption: string;
  onZoomImage: (src: string, caption: string) => void;
}> = ({ imageKey, caption, onZoomImage }) => {
  const [failed, setFailed] = useState(false);
  const src = IMAGES[imageKey];

  return (
    <figure
      data-canvas-no-pan="true"
      onPointerDown={(e) => e.stopPropagation()}
      className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 overflow-hidden flex flex-col group"
    >
      {failed || !src ? (
        <div className="aspect-video w-full bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center p-4 text-center gap-1.5">
          <ImageIcon className="w-6 h-6 text-slate-400" />
          <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
            {caption}
          </span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onZoomImage(src, caption)}
          className="relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-slate-950 cursor-zoom-in text-left"
          title="Ingrandisci tavola scientifica"
        >
          <img
            src={src}
            alt={caption}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          />
          <span className="atlas-no-print absolute bottom-2 right-2 px-2 py-1 rounded-md bg-slate-950/75 text-white text-[10.5px] font-bold flex items-center gap-1 opacity-90 group-hover:opacity-100">
            <Maximize2 className="w-3 h-3" />
            <span>Ingrandisci</span>
          </span>
        </button>
      )}
      <figcaption className="px-3 py-2 text-[11.5px] leading-snug text-slate-700 dark:text-slate-300 font-medium border-t border-slate-200 dark:border-slate-800">
        {caption}
      </figcaption>
    </figure>
  );
};

export const InteractiveImmunologyCircuitMap: React.FC<InteractiveImmunologyCircuitMapProps> = ({
  mode = 'modal',
  isOpen = true,
  onClose,
  isSplitModeActive = false,
  onNavigateToManual,
  onRequestSplitWithCircuit,
  initialChapterId,
  initialPathwayId
}) => {
  const initialResolved = useMemo(
    () => resolveAnatomicalInitialTarget(initialChapterId, initialPathwayId),
    [initialChapterId, initialPathwayId]
  );

  const [activeBoardId, setActiveBoardId] = useState<MasterBoardId>(initialResolved.boardId);
  const [studyMode, setStudyMode] = useState<StudyMode>('base');
  const [studyModeEpoch, setStudyModeEpoch] = useState<number>(0);

  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);
  const [knockedOutIds, setKnockedOutIds] = useState<Set<string>>(() => new Set());
  const [activeRecallMode, setActiveRecallMode] = useState<boolean>(false);
  const [revealedRecallKeys, setRevealedRecallKeys] = useState<Set<string>>(() => new Set());

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);

  // Embedded simulator selection per compartment & fullscreen expand
  const [activeSimByCompartment, setActiveSimByCompartment] = useState<
    Record<string, VisualSimulatorId>
  >({});
  const [expandedSimulatorId, setExpandedSimulatorId] = useState<VisualSimulatorId | null>(null);

  // Lightbox for scientific figures
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  // Responsive native zoom (default 1 = 100% crisp responsive layout; supports Android 2-finger pinch & desktop zoom)
  const [zoom, setZoom] = useState<number>(1);
  const [boardNaturalHeight, setBoardNaturalHeight] = useState<number>(3200);
  const [boardNaturalWidth, setBoardNaturalWidth] = useState<number>(1280);
  const [isDraggingPan, setIsDraggingPan] = useState<boolean>(false);

  const viewportRef = useRef<HTMLDivElement | null>(null);
  const boardContentRef = useRef<HTMLDivElement | null>(null);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const dragPanRef = useRef<{
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);
  const zoomRef = useRef<number>(zoom);
  zoomRef.current = zoom;

  const pinchRef = useRef<{
    startDistance: number;
    startZoom: number;
    contentX: number;
    contentY: number;
  } | null>(null);
  const pendingFocusRef = useRef<{ compartmentId?: string; nodeId?: string } | null>(
    initialResolved.compartmentId ? { compartmentId: initialResolved.compartmentId } : null
  );

  const activeWhiteboard = ANATOMICAL_WHITEBOARDS[activeBoardId];

  // Precompute incoming/outgoing map edges and matching real exam questions once
  const edgesByNode = useMemo(() => {
    const incoming: Record<string, CircuitEdge[]> = {};
    const outgoing: Record<string, CircuitEdge[]> = {};
    for (const edge of ALL_CIRCUIT_EDGES) {
      if (!outgoing[edge.source]) outgoing[edge.source] = [];
      outgoing[edge.source].push(edge);
      if (!incoming[edge.target]) incoming[edge.target] = [];
      incoming[edge.target].push(edge);
    }
    return { incoming, outgoing };
  }, []);

  const extraQuestionsByNode = useMemo(() => {
    const map: Record<string, ExamQuestion[]> = {};
    for (const node of ALL_CIRCUIT_NODES) {
      map[node.id] = findMatchingQuestionsForNode(node, 3);
    }
    return map;
  }, []);

  // Native two-finger pinch-to-zoom on Android / touchscreens
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    const vp = viewportRef.current;
    if (!vp) return;

    const getTouchDistance = (t1: Touch, t2: Touch) =>
      Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        const t1 = e.touches[0];
        const t2 = e.touches[1];
        const dist = getTouchDistance(t1, t2);
        if (dist < 10) return;
        const rect = vp.getBoundingClientRect();
        const midX = (t1.clientX + t2.clientX) / 2 - rect.left;
        const midY = (t1.clientY + t2.clientY) / 2 - rect.top;
        const currZoom = zoomRef.current;
        pinchRef.current = {
          startDistance: dist,
          startZoom: currZoom,
          contentX: (vp.scrollLeft + midX) / currZoom,
          contentY: (vp.scrollTop + midY) / currZoom
        };
      } else {
        pinchRef.current = null;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length !== 2 || !pinchRef.current) return;
      e.preventDefault();
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = getTouchDistance(t1, t2);
      const ratio = dist / pinchRef.current.startDistance;
      const nextZoom = Math.max(0.5, Math.min(1.6, pinchRef.current.startZoom * ratio));
      const rect = vp.getBoundingClientRect();
      const midX = (t1.clientX + t2.clientX) / 2 - rect.left;
      const midY = (t1.clientY + t2.clientY) / 2 - rect.top;
      const targetContentX = pinchRef.current.contentX;
      const targetContentY = pinchRef.current.contentY;

      zoomRef.current = nextZoom;
      setZoom(nextZoom);

      window.requestAnimationFrame(() => {
        vp.scrollLeft = Math.max(0, targetContentX * nextZoom - midX);
        vp.scrollTop = Math.max(0, targetContentY * nextZoom - midY);
      });
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) {
        pinchRef.current = null;
      }
    };

    vp.addEventListener('touchstart', onTouchStart, { passive: false });
    vp.addEventListener('touchmove', onTouchMove, { passive: false });
    vp.addEventListener('touchend', onTouchEnd, { passive: true });
    vp.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      vp.removeEventListener('touchstart', onTouchStart);
      vp.removeEventListener('touchmove', onTouchMove);
      vp.removeEventListener('touchend', onTouchEnd);
      vp.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [mode, isOpen]);

  // Observe natural board dimensions when zoomed (!== 1)
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    const el = boardContentRef.current;
    if (!el) return;

    const updateSize = () => {
      if (el.offsetHeight > 200) setBoardNaturalHeight(el.offsetHeight);
      if (el.offsetWidth > 200) setBoardNaturalWidth(el.offsetWidth);
    };
    updateSize();

    if (typeof ResizeObserver !== 'undefined') {
      const obs = new ResizeObserver(updateSize);
      obs.observe(el);
      return () => obs.disconnect();
    }
    return undefined;
  }, [mode, isOpen, activeBoardId, studyMode, studyModeEpoch, activeSimByCompartment, knockedOutIds.size]);

  // Sync external initialChapterId / initialPathwayId
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    if (typeof initialChapterId === 'number' || initialPathwayId) {
      const target = resolveAnatomicalInitialTarget(initialChapterId, initialPathwayId);
      setActiveBoardId(target.boardId);
      if (target.compartmentId) {
        pendingFocusRef.current = { compartmentId: target.compartmentId };
      }
    }
  }, [mode, isOpen, initialChapterId, initialPathwayId]);

  // Smooth scroll to any element inside the viewport
  const scrollToElement = useCallback((selector: string) => {
    const vp = viewportRef.current;
    const boardEl = boardContentRef.current;
    if (!vp || !boardEl) return;

    window.setTimeout(() => {
      const el = boardEl.querySelector(selector) as HTMLElement | null;
      if (!el || !vp) return;
      const vpRect = vp.getBoundingClientRect();
      const elRect = el.getBoundingClientRect();
      const targetTop = Math.max(0, vp.scrollTop + (elRect.top - vpRect.top) - 16);
      vp.scrollTo({ top: targetTop, behavior: 'smooth' });
    }, 60);
  }, []);

  // Execute pending scroll after board switch
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    const pending = pendingFocusRef.current;
    if (!pending) return;
    const timer = window.setTimeout(() => {
      if (pending.nodeId) {
        scrollToElement(`[data-step-node="${pending.nodeId}"]`);
      } else if (pending.compartmentId) {
        scrollToElement(`#${pending.compartmentId}`);
      }
      pendingFocusRef.current = null;
    }, 90);
    return () => window.clearTimeout(timer);
  }, [activeBoardId, mode, isOpen, scrollToElement]);

  // Close search dropdown on outside click
  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  // Escape hierarchy: Lightbox -> Fullscreen Simulator -> Modal
  useEffect(() => {
    if (mode !== 'modal' || !isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightboxImage) {
        setLightboxImage(null);
        return;
      }
      if (expandedSimulatorId) return;
      onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, isOpen, onClose, expandedSimulatorId, lightboxImage]);

  // Cleanup print attribute on unmount
  useEffect(() => {
    return () => {
      document.documentElement.removeAttribute('data-print-atlas');
    };
  }, []);

  // Global Study Mode handler
  const handleSelectStudyMode = useCallback((nextMode: StudyMode) => {
    setStudyMode(nextMode);
    setStudyModeEpoch((n) => n + 1);
  }, []);

  // Navigate from Section 0 Journey Map (handles both same-board scroll and cross-board jump)
  const handleNavigateJourney = useCallback(
    (boardId: MasterBoardId, compartmentId: string) => {
      if (boardId !== activeBoardId) {
        pendingFocusRef.current = { compartmentId };
        setActiveBoardId(boardId);
      } else {
        scrollToElement(`#${compartmentId}`);
      }
    },
    [activeBoardId, scrollToElement]
  );

  // All node IDs on active board
  const activeBoardNodeIds = useMemo(() => {
    const ids: string[] = [];
    for (const comp of activeWhiteboard.compartments) {
      if (comp.hubNodeIds) ids.push(...comp.hubNodeIds);
      for (const b of comp.branches) {
        ids.push(...b.nodeIds);
      }
    }
    return ids;
  }, [activeWhiteboard]);

  const activeBoardNodeIdSet = useMemo(() => new Set(activeBoardNodeIds), [activeBoardNodeIds]);

  // Active Recall target keys
  const recallTargetKeys = useMemo(() => {
    const keys: string[] = [];
    for (const comp of activeWhiteboard.compartments) {
      const compNodes = [...(comp.hubNodeIds || []), ...comp.branches.flatMap((b) => b.nodeIds)];
      for (const nodeId of compNodes) {
        keys.push(`node:${nodeId}`);
      }
      comp.bulletSummary.forEach((bullet, bIdx) => {
        parseRecallTokens(bullet).forEach((tok, tIdx) => {
          if (tok.type === 'cloze') keys.push(`bullet:${comp.id}:${bIdx}:${tIdx}`);
        });
      });
      parseRecallTokens(comp.examPearl).forEach((tok, tIdx) => {
        if (tok.type === 'cloze') keys.push(`pearl:${comp.id}:${tIdx}`);
      });
    }
    return keys;
  }, [activeWhiteboard]);

  const revealedRecallCount = useMemo(() => {
    let count = 0;
    for (const key of recallTargetKeys) {
      if (revealedRecallKeys.has(key)) count += 1;
    }
    return count;
  }, [recallTargetKeys, revealedRecallKeys]);

  const toggleRecallKey = useCallback((key: string) => {
    setRevealedRecallKeys((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  }, []);

  const revealAllRecall = useCallback(() => {
    setRevealedRecallKeys(new Set(recallTargetKeys));
  }, [recallTargetKeys]);

  const hideAllRecall = useCallback(() => {
    setRevealedRecallKeys(new Set());
  }, []);

  // Global Knock-Out propagation across ALL_CIRCUIT_EDGES
  const simulation = useMemo(() => {
    if (knockedOutIds.size === 0) {
      return {
        nodeStates: {} as Record<string, NodeSimulationState>,
        edgeStates: {} as Record<string, unknown>
      };
    }
    return computeKnockoutPropagation(knockedOutIds, ALL_CIRCUIT_EDGES);
  }, [knockedOutIds]);

  const activeBoardKoNodes = useMemo(() => {
    return activeBoardNodeIds
      .map((id) => ALL_CIRCUIT_NODE_MAP[id])
      .filter((n): n is CircuitNode => Boolean(n && knockedOutIds.has(n.id)));
  }, [activeBoardNodeIds, knockedOutIds]);

  const activeBoardDownstreamStats = useMemo(() => {
    let signalCut = 0;
    let hyperactive = 0;
    for (const nodeId of activeBoardNodeIdSet) {
      const st = simulation.nodeStates[nodeId];
      if (st === 'signal-cut') signalCut += 1;
      if (st === 'hyperactive') hyperactive += 1;
    }
    return { signalCut, hyperactive };
  }, [activeBoardNodeIdSet, simulation.nodeStates]);

  const toggleKnockout = useCallback((nodeId: string) => {
    setKnockedOutIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) next.delete(nodeId);
      else next.add(nodeId);
      return next;
    });
  }, []);

  const resetAllKnockouts = useCallback(() => {
    setKnockedOutIds(new Set());
  }, []);

  // Quick search across ALL 58 nodes
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return ALL_CIRCUIT_NODES.filter((node) => {
      const expanded = MASTER_STEP_BY_NODE_ID[node.id]?.expandedTitle || '';
      const hay = [
        node.code,
        node.label,
        expanded,
        node.subtitle,
        node.knockout.geneOrTarget,
        node.knockout.clinicalSyndrome,
        ...node.mechanism.domainsAndActors,
        ...node.mechanism.kinasesAndTFs,
        ...node.drugs.map((d) => d.name)
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    }).slice(0, 12);
  }, [searchQuery]);

  // Jump to any node across both boards
  const jumpToNode = useCallback(
    (node: CircuitNode) => {
      const loc = findNodeInAnatomicalWhiteboards(node.id);
      if (loc && loc.boardId !== activeBoardId) {
        pendingFocusRef.current = { nodeId: node.id };
        setActiveBoardId(loc.boardId);
      } else {
        scrollToElement(`[data-step-node="${node.id}"]`);
      }
      setHighlightedNodeId(node.id);
      window.setTimeout(() => {
        setHighlightedNodeId((curr) => (curr === node.id ? null : curr));
      }, 2400);
      setSearchQuery('');
      setIsSearchOpen(false);
    },
    [activeBoardId, scrollToElement]
  );

  // Switch Board
  const handleSwitchBoard = useCallback((boardId: MasterBoardId) => {
    setActiveBoardId(boardId);
    setRevealedRecallKeys(new Set());
    if (viewportRef.current) {
      viewportRef.current.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, []);

  // Zoom controls (50%–160%; default 100% responsive)
  const adjustZoom = useCallback((delta: number) => {
    setZoom((prev) => {
      const next = Math.round((prev + delta) * 20) / 20;
      return Math.max(0.5, Math.min(1.6, next));
    });
  }, []);

  // Desktop drag-to-pan only when zoomed (!== 1)
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom === 1 || e.pointerType === 'touch' || e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (
      target.closest(
        '[data-canvas-no-pan="true"], button, a, input, select, textarea, [role="tab"], [role="switch"]'
      )
    ) {
      return;
    }
    const vp = viewportRef.current;
    if (!vp) return;
    setIsDraggingPan(true);
    dragPanRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      scrollLeft: vp.scrollLeft,
      scrollTop: vp.scrollTop
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingPan || !dragPanRef.current || !viewportRef.current) return;
    const dx = e.clientX - dragPanRef.current.startX;
    const dy = e.clientY - dragPanRef.current.startY;
    viewportRef.current.scrollLeft = dragPanRef.current.scrollLeft - dx;
    viewportRef.current.scrollTop = dragPanRef.current.scrollTop - dy;
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingPan) return;
    setIsDraggingPan(false);
    dragPanRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore if already released
    }
  };

  const handleCanvasWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      adjustZoom(e.deltaY < 0 ? 0.05 : -0.05);
    }
  };

  // Clean A4 PDF Print handler
  const handlePrintAtlasPdf = useCallback(() => {
    document.documentElement.setAttribute('data-print-atlas', 'true');
    const cleanup = () => {
      document.documentElement.removeAttribute('data-print-atlas');
      window.removeEventListener('afterprint', cleanup);
    };
    window.addEventListener('afterprint', cleanup);
    window.setTimeout(() => {
      window.print();
    }, 60);
  }, []);

  // Helper to render inline [[cloze]] tokens for summaries & pearls
  const renderRecallProse = useCallback(
    (text: string, keyPrefix: string) =>
      parseRecallTokens(text).map((tok, idx) => {
        if (tok.type === 'text') {
          return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
        }
        const key = `${keyPrefix}:${idx}`;
        const isRevealed = !activeRecallMode || revealedRecallKeys.has(key);
        if (isRevealed) {
          return (
            <strong
              key={idx}
              onClick={activeRecallMode ? () => toggleRecallKey(key) : undefined}
              className={`font-extrabold text-slate-950 dark:text-amber-200 underline decoration-amber-400/90 decoration-2 underline-offset-2 ${
                activeRecallMode ? 'cursor-pointer' : ''
              }`}
            >
              {tok.value}
            </strong>
          );
        }
        return (
          <React.Fragment key={idx}>
            <button
              type="button"
              data-canvas-no-pan="true"
              onClick={() => toggleRecallKey(key)}
              className="atlas-no-print bio-recall-chip inline-flex items-center px-2 py-0.5 mx-0.5 rounded bg-amber-200 hover:bg-amber-300 dark:bg-amber-800/80 dark:hover:bg-amber-700 text-amber-950 dark:text-amber-100 font-mono text-[11px] font-bold border border-amber-400 dark:border-amber-600 cursor-pointer align-baseline"
            >
              ???
            </button>
            <strong className="hidden print:inline font-extrabold">{tok.value}</strong>
          </React.Fragment>
        );
      }),
    [activeRecallMode, revealedRecallKeys, toggleRecallKey]
  );

  // Early return strictly AFTER all hooks
  if (mode === 'modal' && !isOpen) return null;

  // Responsive parallel branch grid classes (collapses cleanly to 1 col on phone, 2 on tablet, multi-col on desktop)
  const getResponsiveBranchGridClass = (branches: ConceptBranch[]) => {
    if (branches.length === 2) return 'grid-cols-1 lg:grid-cols-2';
    if (branches.length === 3) return 'grid-cols-1 lg:grid-cols-3';
    return 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4';
  };

  // Helper to render a StepAccordionCard for a given nodeId
  const renderStepCard = (nodeId: string, compact = false) => {
    const node = ALL_CIRCUIT_NODE_MAP[nodeId];
    const step = MASTER_STEP_BY_NODE_ID[nodeId];
    const enrichment = STEP_STUDY_ENRICHMENTS[nodeId];
    if (!node || !step || !enrichment) return null;

    const recallKey = `node:${node.id}`;
    return (
      <StepAccordionCard
        key={node.id}
        node={node}
        step={step}
        enrichment={enrichment}
        simState={simulation.nodeStates[node.id] || 'normal'}
        isKnockedOut={knockedOutIds.has(node.id)}
        isHighlighted={highlightedNodeId === node.id}
        activeRecallMode={activeRecallMode}
        isTitleRevealed={revealedRecallKeys.has(recallKey)}
        onToggleTitleReveal={() => toggleRecallKey(recallKey)}
        studyMode={studyMode}
        studyModeEpoch={studyModeEpoch}
        incomingEdges={edgesByNode.incoming[node.id] || []}
        outgoingEdges={edgesByNode.outgoing[node.id] || []}
        nodeMap={ALL_CIRCUIT_NODE_MAP}
        stepByNodeId={MASTER_STEP_BY_NODE_ID}
        extraExamQuestions={extraQuestionsByNode[node.id] || []}
        isSplitModeActive={isSplitModeActive}
        canRequestSplit={mode === 'modal'}
        onToggleKnockout={toggleKnockout}
        onJumpToNode={jumpToNode}
        onNavigateToManual={onNavigateToManual}
        compact={compact}
      />
    );
  };

  const isScaled = Math.abs(zoom - 1) > 0.005;

  const shellContent = (
    <div className="master-atlas-print-root flex flex-col w-full h-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* 1. COMPACT STICKY TOP BAR + BARRA GLOBALE "MODALITÀ STUDIO" (Hidden in PDF Print) */}
      <div className="atlas-no-print shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2 sm:px-3 py-1.5 flex flex-col gap-1.5 z-20">
        {/* Row 1: Navigation, Board Switcher, Search & Utilities */}
        <div className="flex items-center justify-between gap-1.5 min-h-[32px]">
          <div className="flex items-center gap-1.5 min-w-0">
            {mode === 'modal' && onClose && (
              <button
                type="button"
                onClick={onClose}
                title="Torna al Manuale (Esc)"
                aria-label="Torna al Manuale"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden md:inline">Manuale</span>
              </button>
            )}

            <div
              role="tablist"
              aria-label="Seleziona Tavola Concettuale"
              className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800/90 p-0.5 rounded-md border border-slate-200 dark:border-slate-700 shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeBoardId === 'immunology'}
                onClick={() => handleSwitchBoard('immunology')}
                className={`px-2 py-1 rounded text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeBoardId === 'immunology'
                    ? 'bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span className="sm:hidden">Immuno</span>
                <span className="hidden sm:inline">Immunologia</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeBoardId === 'immunopathology'}
                onClick={() => handleSwitchBoard('immunopathology')}
                className={`px-2 py-1 rounded text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeBoardId === 'immunopathology'
                    ? 'bg-white dark:bg-slate-900 text-rose-700 dark:text-rose-300 shadow-2xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <span className="sm:hidden">Patologia</span>
                <span className="hidden sm:inline">Immunopatologia</span>
              </button>
            </div>

            {/* Jump-to-Section Dropdown */}
            <select
              defaultValue=""
              aria-label="Salta a una sezione"
              onChange={(e) => {
                if (e.target.value) {
                  scrollToElement(`#${e.target.value}`);
                  e.target.value = '';
                }
              }}
              className="hidden sm:block max-w-[175px] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-[11px] font-semibold px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer truncate"
            >
              <option value="">Vai a sezione…</option>
              <option value="section-0-overview">0. Panoramica & Mappa</option>
              {activeWhiteboard.compartments.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  {comp.shortNavLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Right Controls: Search · Zoom · Active Recall · KO · PDF · 50/50 */}
          <div className="flex items-center gap-1 shrink-0">
            {/* Collapsible Search Popover */}
            <div ref={searchBoxRef} className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsSearchOpen((prev) => !prev)}
                title="Cerca sigla, cellula, gene o farmaco"
                aria-label="Cerca nella mappa"
                className={`p-1.5 rounded-md border transition-colors cursor-pointer ${
                  isSearchOpen || searchQuery
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-400 dark:border-emerald-700'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                }`}
              >
                <Search className="w-3.5 h-3.5" />
              </button>

              {isSearchOpen && (
                <div className="absolute right-0 top-full mt-1.5 w-72 sm:w-80 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-2xl p-2 z-50 space-y-1.5">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      autoFocus
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cerca sigla, cellula, gene, farmaco..."
                      aria-label="Cerca tra i 58 passi"
                      className="w-full pl-8 pr-7 py-1.5 text-xs bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        aria-label="Cancella ricerca"
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {!searchQuery.trim() && (
                    <div className="pt-1 space-y-1">
                      <div className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">
                        Salta alla sezione
                      </div>
                      <div className="flex flex-wrap gap-1">
                        <button
                          type="button"
                          onClick={() => {
                            scrollToElement('#section-0-overview');
                            setIsSearchOpen(false);
                          }}
                          className="px-2 py-1 rounded-md text-[11px] font-semibold bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 cursor-pointer"
                        >
                          0. Panoramica
                        </button>
                        {activeWhiteboard.compartments.map((comp) => (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => {
                              scrollToElement(`#${comp.id}`);
                              setIsSearchOpen(false);
                            }}
                            className="px-2 py-1 rounded-md text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 cursor-pointer"
                          >
                            {comp.shortNavLabel}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchQuery.trim().length > 0 && (
                    <div className="max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                      {searchResults.length === 0 ? (
                        <div className="px-2 py-3 text-xs text-slate-500 text-center">
                          Nessun passo trovato per "{searchQuery}"
                        </div>
                      ) : (
                        searchResults.map((node) => {
                          const loc = findNodeInAnatomicalWhiteboards(node.id);
                          const step = MASTER_STEP_BY_NODE_ID[node.id];
                          return (
                            <button
                              key={node.id}
                              type="button"
                              onClick={() => jumpToNode(node)}
                              className="w-full text-left px-2 py-2 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-colors flex flex-col gap-0.5 cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono font-bold text-[10.5px] text-emerald-700 dark:text-emerald-400">
                                  {loc?.boardId === 'immunology' ? 'Immunologia' : 'Immunopatologia'}
                                </span>
                                <span className="text-[10px] font-mono text-slate-500">
                                  Cap. {node.manualLink.chapterRoman}
                                </span>
                              </div>
                              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                                {step?.expandedTitle || node.label}
                              </span>
                              <span className="text-[11px] text-rose-700 dark:text-rose-400 leading-snug">
                                Clinica: {node.knockout.clinicalSyndrome}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Compact Zoom Cluster */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => adjustZoom(-0.1)}
                disabled={zoom <= 0.5}
                title="Riduci zoom"
                aria-label="Riduci zoom"
                className="hidden sm:inline-flex p-1 rounded text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Ripristina zoom 100%"
                className="px-1.5 py-0.5 text-[10.5px] font-mono font-bold tabular-nums text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-900 rounded cursor-pointer"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => adjustZoom(0.1)}
                disabled={zoom >= 1.6}
                title="Aumenta zoom"
                aria-label="Aumenta zoom"
                className="hidden sm:inline-flex p-1 rounded text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 disabled:opacity-40 cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Ripasso Attivo (Cloze Masking) */}
            <button
              type="button"
              onClick={() => setActiveRecallMode((prev) => !prev)}
              title="Oscura etichette e parole chiave per ripetere ad alta voce"
              aria-label="Oscura parole chiave"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeRecallMode
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 border-amber-500'
                  : 'bg-slate-100 hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-amber-950/40 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {activeRecallMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline">Oscura</span>
            </button>

            {knockedOutIds.size > 0 && (
              <button
                type="button"
                onClick={resetAllKnockouts}
                title="Ripristina tutti i Knock-Out"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-rose-600 hover:bg-rose-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
              >
                <RotateCcw className="w-3 h-3" />
                <span>KO ({knockedOutIds.size})</span>
              </button>
            )}

            {/* Stampa / PDF */}
            <button
              type="button"
              onClick={handlePrintAtlasPdf}
              title="Stampa o salva in PDF A4"
              aria-label="Stampa o salva in PDF"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">PDF</span>
            </button>

            {/* Affianca 50/50 */}
            {mode === 'modal' && onRequestSplitWithCircuit && (
              <button
                type="button"
                onClick={() =>
                  onRequestSplitWithCircuit(activeBoardId === 'immunology' ? 1 : 6, undefined)
                }
                title="Affianca 50/50 con il Manuale"
                aria-label="Affianca 50/50 con il Manuale"
                className="hidden md:inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Columns2 className="w-3.5 h-3.5" />
                <span className="hidden xl:inline">50/50</span>
              </button>
            )}
          </div>
        </div>

        {/* Row 2: BARRA GLOBALE "MODALITÀ STUDIO" (Sempre visibile e comoda anche su mobile) */}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/80">
          <span className="hidden md:inline text-[11px] font-bold text-slate-500 dark:text-slate-400 whitespace-nowrap shrink-0">
            Modalità Studio:
          </span>

          <div
            role="group"
            aria-label="Modalità Studio Globale"
            className="grid grid-cols-3 sm:flex sm:items-center gap-1 w-full sm:w-auto bg-slate-100 dark:bg-slate-800/90 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700"
          >
            <button
              type="button"
              aria-pressed={studyMode === 'base'}
              onClick={() => handleSelectStudyMode('base')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 sm:py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                studyMode === 'base'
                  ? 'bg-white dark:bg-slate-900 text-emerald-800 dark:text-emerald-300 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span aria-hidden="true">🧭</span>
              <span className="sm:hidden">1ª Passata</span>
              <span className="hidden sm:inline">1ª Passata (Solo Base)</span>
            </button>

            <button
              type="button"
              aria-pressed={studyMode === 'expanded'}
              onClick={() => handleSelectStudyMode('expanded')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 sm:py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                studyMode === 'expanded'
                  ? 'bg-white dark:bg-slate-900 text-indigo-800 dark:text-indigo-300 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span aria-hidden="true">🔬</span>
              <span>Tutto Espanso</span>
            </button>

            <button
              type="button"
              aria-pressed={studyMode === 'review'}
              onClick={() => handleSelectStudyMode('review')}
              className={`inline-flex items-center justify-center gap-1 px-2 sm:px-3 py-1.5 sm:py-1 rounded-md text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                studyMode === 'review'
                  ? 'bg-amber-500 text-slate-950 shadow-2xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <span aria-hidden="true">⚡</span>
              <span className="sm:hidden">Orale & Quiz</span>
              <span className="hidden sm:inline">Ripasso & Orale</span>
            </button>
          </div>

          <span className="hidden lg:inline text-[11px] text-slate-500 dark:text-slate-400 truncate">
            {studyMode === 'base' && 'Solo introduzioni, ponti narrativi e fisiologia essenziale'}
            {studyMode === 'expanded' && 'Aperti Meccanismo, Clinica e Farmaci su tutte le card'}
            {studyMode === 'review' && 'Quiz aperti + Perle per l’Esame Orale in evidenza'}
          </span>
        </div>

        {/* Optional Active Recall Cloze Strip */}
        {activeRecallMode && (
          <div className="flex items-center justify-between gap-2 px-2 py-1 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-[11px]">
            <span className="font-mono font-bold tabular-nums text-amber-950 dark:text-amber-200">
              Etichette oscurate · Svelate {revealedRecallCount}/{recallTargetKeys.length}
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={revealAllRecall}
                className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-white dark:bg-slate-900 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-700 cursor-pointer"
              >
                Svela tutto
              </button>
              <button
                type="button"
                onClick={hideAllRecall}
                className="px-2 py-0.5 rounded text-[10.5px] font-bold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 cursor-pointer"
              >
                Nascondi
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 2. MAIN WORKSPACE: RESPONSIVE MOBILE-FIRST GUIDED STUDY CANVAS (NO SIDE DRAWER!) */}
      <div
        ref={viewportRef}
        onPointerDown={handleCanvasPointerDown}
        onPointerMove={handleCanvasPointerMove}
        onPointerUp={handleCanvasPointerUp}
        onPointerCancel={handleCanvasPointerUp}
        onWheel={handleCanvasWheel}
        style={{ touchAction: 'pan-x pan-y', overscrollBehavior: 'contain' }}
        className={`master-atlas-scroll-body bio-circuit-board flex-1 overflow-auto custom-scrollbar p-2.5 sm:p-4 lg:p-5 ${
          zoom !== 1 ? (isDraggingPan ? 'cursor-grabbing select-none' : 'cursor-grab') : ''
        }`}
      >
        {/* Outer Zoom Sizer (only constrains size when user actively pinches/zooms away from 100%) */}
        <div
          className="atlas-zoom-sizer mx-auto relative w-full max-w-[1440px]"
          style={
            isScaled
              ? {
                  width: `${Math.round(boardNaturalWidth * zoom)}px`,
                  height: `${Math.round(boardNaturalHeight * zoom)}px`,
                  maxWidth: 'none'
                }
              : undefined
          }
        >
          <div
            ref={boardContentRef}
            className="atlas-whiteboard-surface space-y-5 sm:space-y-6 pb-12"
            style={
              isScaled
                ? {
                    width: `${boardNaturalWidth}px`,
                    transform: `scale(${zoom})`,
                    transformOrigin: 'top left',
                    willChange: 'transform'
                  }
                : undefined
            }
          >
            {/* PRINT-ONLY FULL ACADEMIC HEADER */}
            <header className="atlas-board-header hidden print:block bg-white border border-slate-300 rounded-xl p-5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-700">
                {activeWhiteboard.chaptersRange}
              </div>
              <h1 className="text-2xl font-black tracking-tight text-slate-900 mt-1">
                {activeWhiteboard.title}
              </h1>
              <p className="text-sm text-slate-700 mt-1.5 leading-relaxed">
                {activeWhiteboard.subtitle}
              </p>
            </header>

            {/* SEZIONE 0: PANORAMICA & MAPPA DI ORIENTAMENTO (Prima del Compartimento 1) */}
            <OverviewOrientationSection
              activeBoardId={activeBoardId}
              onNavigateJourney={handleNavigateJourney}
            />

            {/* KNOCK-OUT CLINICAL FAULT BANNER (shown only when any KO is active on this board) */}
            {activeBoardKoNodes.length > 0 && (
              <section
                data-canvas-no-pan="true"
                className="atlas-no-print bg-rose-50 dark:bg-rose-950/50 border-2 border-rose-400 dark:border-rose-700 rounded-2xl p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-rose-900 dark:text-rose-200">
                    <ShieldAlert className="w-5 h-5 shrink-0" />
                    <h3 className="text-sm font-black">
                      Simulatore Guasto / Knock-Out Attivo ({activeBoardKoNodes.length}{' '}
                      {activeBoardKoNodes.length === 1 ? 'passo bloccato' : 'passi bloccati'})
                    </h3>
                  </div>
                  <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-rose-800 dark:text-rose-300">
                    {activeBoardDownstreamStats.signalCut > 0 && (
                      <span>Passi a valle interrotti: {activeBoardDownstreamStats.signalCut}</span>
                    )}
                    {activeBoardDownstreamStats.hyperactive > 0 && (
                      <span>Iperattivati: {activeBoardDownstreamStats.hyperactive}</span>
                    )}
                    <button
                      type="button"
                      onClick={resetAllKnockouts}
                      className="underline font-bold cursor-pointer"
                    >
                      Ripristina tutto
                    </button>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {activeBoardKoNodes.map((koNode) => (
                    <button
                      key={koNode.id}
                      type="button"
                      onClick={() => jumpToNode(koNode)}
                      className="text-left p-3 rounded-xl bg-white dark:bg-slate-900 border border-rose-200 dark:border-rose-800 hover:border-rose-500 transition-colors cursor-pointer"
                    >
                      <div className="text-[11px] font-mono font-bold text-rose-700 dark:text-rose-400">
                        KO {koNode.code} · {koNode.knockout.geneOrTarget}
                      </div>
                      <div className="text-xs font-black text-slate-900 dark:text-slate-100 mt-0.5 leading-snug">
                        {koNode.knockout.clinicalSyndrome}
                      </div>
                      <div className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 leading-snug">
                        {koNode.knockout.downstreamShortCircuit}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* COMPARTIMENTI ANATOMICI / ISOLE CLINICHE */}
            {activeWhiteboard.compartments.map((comp) => {
              const tone = TONE_STYLES[comp.tone];
              const activeSimId =
                activeSimByCompartment[comp.id] || comp.defaultSimulatorId;

              return (
                <React.Fragment key={comp.id}>
                  <section
                    id={comp.id}
                    className={`atlas-band-section rounded-2xl sm:rounded-3xl border-2 ${tone.outerBorder} bg-white/95 dark:bg-slate-900/95 shadow-sm overflow-hidden`}
                  >
                    {/* A. SVG ANATOMICAL COMPARTMENT VISUAL HEADER */}
                    <AnatomicalBackdropSvg type={comp.backdrop} />

                    {/* B. COMPARTMENT HERO: Title + Problem/Solution 3-liner + Scientific Artwork + Riassuntino */}
                    <div
                      className={`px-4 sm:px-6 py-4 sm:py-5 border-b ${tone.outerBorder} ${tone.headerBg} grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch`}
                    >
                      {/* Left 7 columns: Identity + Scientific Illustrations */}
                      <div className="lg:col-span-7 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span
                              className={`text-[11px] font-mono font-bold uppercase tracking-wider ${tone.kicker}`}
                            >
                              {comp.anatomyZoneLabel}
                            </span>
                            <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                              {comp.chaptersLabel}
                            </span>
                          </div>
                          <h2 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-50 leading-snug">
                            {comp.title}
                          </h2>
                          <p className="text-xs sm:text-[13.5px] text-slate-700 dark:text-slate-300 leading-relaxed">
                            <strong className="text-slate-900 dark:text-slate-100">
                              Obiettivo fisiologico:
                            </strong>{' '}
                            {comp.objective}
                          </p>
                        </div>

                        {/* High-Resolution Scientific Illustrations Row */}
                        <div
                          className={`grid ${
                            comp.secondaryImage ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-xl'
                          } gap-3`}
                        >
                          <ScientificFigureCard
                            imageKey={comp.primaryImage}
                            caption={comp.primaryImageCaption}
                            onZoomImage={(src, caption) => setLightboxImage({ src, caption })}
                          />
                          {comp.secondaryImage && comp.secondaryImageCaption && (
                            <ScientificFigureCard
                              imageKey={comp.secondaryImage}
                              caption={comp.secondaryImageCaption}
                              onZoomImage={(src, caption) => setLightboxImage({ src, caption })}
                            />
                          )}
                        </div>
                      </div>

                      {/* Right 5 columns: "Il Problema e la Soluzione in 3 righe" BEFORE "Riassuntino Schematico" */}
                      <div className="lg:col-span-5 flex flex-col gap-3">
                        {/* MINI-INTRODUZIONE ORIENTATIVA: IL PROBLEMA E LA SOLUZIONE IN 3 RIGHE */}
                        <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 sm:p-4 space-y-2">
                          <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 dark:text-slate-100">
                            <Target className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                            <span>Il Problema e la Soluzione in 3 righe</span>
                          </div>
                          <div className="space-y-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                            <p>
                              <strong className="text-rose-700 dark:text-rose-400">Problema:</strong>{' '}
                              {comp.problemSolution.problem}
                            </p>
                            <p>
                              <strong className="text-emerald-700 dark:text-emerald-400">
                                Soluzione:
                              </strong>{' '}
                              {comp.problemSolution.solution}
                            </p>
                            <p>
                              <strong className="text-indigo-700 dark:text-indigo-400">
                                Risultato:
                              </strong>{' '}
                              {comp.problemSolution.outcome}
                            </p>
                          </div>
                        </div>

                        {/* RIASSUNTINO SCHEMATICO + PERLA PER L'ESAME ORALE */}
                        <div className="atlas-mnemonic-box flex-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-3.5 sm:p-4 flex flex-col justify-between gap-3">
                          <div className="space-y-2">
                            <div className="flex items-center gap-1.5 text-xs font-black text-slate-900 dark:text-slate-100">
                              <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              <span>Riassuntino Schematico</span>
                            </div>
                            <ul className="space-y-1.5 text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                              {comp.bulletSummary.map((bullet, bIdx) => (
                                <li key={bIdx} className="flex items-start gap-2">
                                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                                    {bIdx + 1}.
                                  </span>
                                  <span>
                                    {renderRecallProse(bullet, `bullet:${comp.id}:${bIdx}`)}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Perla da Esame Orale (evidenziata fortemente in Modalità ⚡ Ripasso & Orale) */}
                          <div
                            className={`rounded-xl p-3 space-y-1 transition-all ${
                              studyMode === 'review'
                                ? 'bg-amber-100/95 dark:bg-amber-950/65 border-2 border-amber-500 ring-2 ring-amber-400/35 shadow-sm'
                                : 'bg-amber-50/90 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 text-[11.5px] font-black text-amber-950 dark:text-amber-200">
                              <Lightbulb className="w-3.5 h-3.5 text-amber-700 dark:text-amber-400 shrink-0" />
                              <span>Perla per l’Esame Orale</span>
                            </div>
                            <p className="text-xs leading-relaxed text-amber-950 dark:text-amber-100">
                              {renderRecallProse(comp.examPearl, `pearl:${comp.id}`)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* C. ORGANIC BRANCHING FLOW + EXPLICIT BIFURCATION HEADER + LIVE SIMULATOR */}
                    <div className="p-3.5 sm:p-6 space-y-5">
                      {/* Optional Entry Hub Chain (e.g., Lymph Node Immunological Synapse 3 Signals) */}
                      {comp.hubNodeIds && comp.hubNodeIds.length > 0 && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3 items-start">
                            {comp.hubNodeIds.map((hubId) => (
                              <div key={hubId} className="min-w-0">
                                {renderStepCard(hubId, true)}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* EXPLICIT BIFURCATION HEADER BEFORE PARALLEL BRANCHES */}
                      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-950/60 px-4 py-3 flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="w-7 h-7 rounded-lg bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 flex items-center justify-center shrink-0">
                            <GitBranch className="w-4 h-4" />
                          </div>
                          <h3 className="text-xs sm:text-[13px] font-black text-slate-900 dark:text-slate-100 leading-snug">
                            {comp.bifurcationHeader.title}
                          </h3>
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed sm:border-l sm:border-slate-200 sm:dark:border-slate-800 sm:pl-3">
                          {comp.bifurcationHeader.reason}
                        </p>
                      </div>

                      {/* Parallel Organic Branches (Side-by-side on desktop, clean vertical stack on mobile/tablet) */}
                      <div className={`grid ${getResponsiveBranchGridClass(comp.branches)} gap-4 items-start`}>
                        {comp.branches.map((branch) => {
                          const bTone = TONE_STYLES[branch.accent];
                          return (
                            <div
                              key={branch.id}
                              className={`rounded-2xl border ${bTone.branchBorder} bg-slate-50/65 dark:bg-slate-950/45 overflow-hidden flex flex-col`}
                            >
                              <div
                                className={`px-3.5 py-2.5 border-b ${bTone.branchBorder} ${bTone.branchHeader}`}
                              >
                                <h3 className="text-xs font-black leading-snug">
                                  {branch.title}
                                </h3>
                                <p className="text-[11px] opacity-85 mt-0.5 leading-snug">
                                  {branch.subtitle}
                                </p>
                              </div>

                              <div className="p-2.5 sm:p-3 flex flex-col">
                                {branch.nodeIds.map((nodeId, nIdx) => {
                                  const step = MASTER_STEP_BY_NODE_ID[nodeId];
                                  const simState: NodeSimulationState =
                                    simulation.nodeStates[nodeId] || 'normal';
                                  const isCut =
                                    simState === 'knocked-out' || simState === 'signal-cut';
                                  const hasNext = nIdx < branch.nodeIds.length - 1;
                                  const customArrow = branch.stepArrows?.[nodeId];
                                  const arrowLabel =
                                    customArrow?.label ||
                                    (hasNext ? step?.arrowToNext : undefined);
                                  const arrowType =
                                    customArrow?.type || step?.arrowType || 'activates';

                                  return (
                                    <React.Fragment key={nodeId}>
                                      {renderStepCard(nodeId)}
                                      {hasNext && arrowLabel && (
                                        <BranchArrow
                                          label={arrowLabel}
                                          type={arrowType}
                                          isCut={isCut}
                                        />
                                      )}
                                    </React.Fragment>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* D. EXPLICIT LARGE LIVE INTERACTIVE CHAPTER VISUAL SIMULATOR PREVIEW */}
                      <LiveSimulatorPreviewFrame
                        compartmentTitle={comp.shortNavLabel}
                        simulatorIds={comp.embeddedSimulators}
                        activeSimId={activeSimId}
                        onSelectSim={(simId) =>
                          setActiveSimByCompartment((prev) => ({
                            ...prev,
                            [comp.id]: simId
                          }))
                        }
                        onExpandFullscreen={(simId) => setExpandedSimulatorId(simId)}
                      />
                    </div>
                  </section>

                  {/* NARRATIVE CAUSE -> EFFECT BRIDGE TO NEXT COMPARTMENT */}
                  {comp.bridgeToNext && (
                    <BranchArrow
                      label={comp.bridgeToNext.label}
                      type={comp.bridgeToNext.type}
                      large
                    />
                  )}
                </React.Fragment>
              );
            })}

            {/* BOTTOM CROSS-LINK TO THE OTHER BOARD */}
            <div
              data-canvas-no-pan="true"
              className="atlas-no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
            >
              <div className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeBoardId === 'immunology' ? (
                  <>
                    Hai completato il percorso fisiologico (Cap. 0–V). Passa alla{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      Tavola 2 — Immunopatologia & Terapia (Cap. VI–VIII)
                    </strong>{' '}
                    per collegare Ipersensibilità, Autoimmunità, Trapianti, Checkpoint e SCID/HIV.
                  </>
                ) : (
                  <>
                    Vuoi tornare alla fisiologia di base? Apri la{' '}
                    <strong className="text-slate-900 dark:text-slate-100">
                      Tavola 1 — Immunologia Generale (Cap. 0–V)
                    </strong>
                    .
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  handleSwitchBoard(
                    activeBoardId === 'immunology' ? 'immunopathology' : 'immunology'
                  )
                }
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>
                  {activeBoardId === 'immunology'
                    ? 'Apri Tavola 2: Immunopatologia'
                    : 'Torna a Tavola 1: Immunologia'}
                </span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. FULLSCREEN EXPAND OVERLAY FOR INTERACTIVE SCHEMES */}
      <VisualSimulatorOverlay
        simulatorId={expandedSimulatorId}
        onClose={() => setExpandedSimulatorId(null)}
      />

      {/* 4. LIGHTBOX FOR HIGH-RESOLUTION SCIENTIFIC ILLUSTRATIONS */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Anteprima tavola scientifica"
          onClick={() => setLightboxImage(null)}
          className="atlas-no-print fixed inset-0 z-[80] bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-white dark:bg-slate-900 rounded-2xl border border-slate-700 overflow-hidden shadow-2xl"
          >
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-slate-100">
                {lightboxImage.caption}
              </span>
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Chiudi immagine"
                className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-rose-600 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-slate-950 flex items-center justify-center max-h-[82vh] overflow-auto">
              <img
                src={lightboxImage.src}
                alt={lightboxImage.caption}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[80vh] object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (mode === 'embedded') {
    return shellContent;
  }

  return (
    <main
      aria-label="Percorso Didattico Guidato di Immunologia e Immunopatologia"
      className="master-atlas-dialog fixed inset-0 z-50 w-screen h-[100dvh] bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden"
    >
      {shellContent}
    </main>
  );
};
