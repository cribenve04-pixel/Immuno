/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ATLANTE CONCETTUALE ANATOMICO ZOOMABILE — IMMUNOLOGIA & IMMUNOPATOLOGIA
 * - Due grandi lavagne concettuali 2D zoomabili e navigabili (Pan + Zoom + Vista d'Insieme):
 *   1. Tavola 1: Immunologia Generale (Cap. 0–V · 5 Compartimenti Anatomici · 43 Tappe)
 *   2. Tavola 2: Immunopatologia & Terapia (Cap. VI–VIII · 4 Isole Cliniche · 15 Tappe)
 * - Rami paralleli organici dentro compartimenti anatomici illustrati (Midollo/Timo, Epitelio/Tessuto,
 *   Vaso Sanguigno, Linfonodo, Complemento/Mucose, Ipersensibilità I–IV, Autoimmunità, Trapianti, Onco/PID)
 * - Schemi interattivi dei capitoli ESPLICITI e DAL VIVO in anteprime grandi dentro ogni compartimento
 *   con pulsante "Espandi a schermo intero"
 * - Illustrazioni scientifiche ad alta risoluzione, disegni cellulari SVG, riassuntini a punti,
 *   sigle sempre spiegate per esteso, Ripasso Attivo, Simulatore KO, Scheda/Quiz Reali e Stampa PDF A4.
 */

import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import {
  Search,
  X,
  Zap,
  ZapOff,
  AlertTriangle,
  RotateCcw,
  BookOpen,
  Columns2,
  FlaskConical,
  Stethoscope,
  Pill,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Sparkles,
  Activity,
  Eye,
  EyeOff,
  Lightbulb,
  Printer,
  ChevronRight,
  ShieldAlert,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Crosshair,
  ArrowLeft,
  ArrowRight,
  Image as ImageIcon
} from 'lucide-react';
import {
  computeKnockoutPropagation,
  CircuitNode,
  CircuitEdge,
  SignalEdgeType,
  NodeSimulationState,
  EdgeSimulationState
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
import { IMAGES, ImageAssetKey } from '../data/imageAssets';
import { BioCellIllustration, getIllustrationTypeForNode } from './BioCellIllustrations';
import { ALL_EXAM_QUESTIONS, ExamQuestion } from '../data/examQuestions';
import {
  VisualSimulatorOverlay,
  VisualSimulatorId
} from './VisualSimulatorOverlay';
import {
  AnatomicalBackdropSvg,
  LiveSimulatorPreviewFrame
} from './AnatomicalCompartmentVisuals';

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

type InspectorTab = 'mechanism' | 'clinical' | 'drugs' | 'quiz';

const WHITEBOARD_BASE_WIDTH = 1480;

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

function getSignalColor(type: SignalEdgeType = 'activates'): string {
  if (type === 'inhibits') return '#e11d48';
  if (type === 'bridge') return '#9333ea';
  return '#059669';
}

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

function findMatchingQuestionsForNode(node: CircuitNode, limit = 6): ExamQuestion[] {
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
 * Freccia verticale pulita tra nodi di un ramo o tra compartimenti anatomici
 */
const BranchArrow: React.FC<{
  label: string;
  type?: SignalEdgeType;
  isCut?: boolean;
  large?: boolean;
}> = ({ label, type = 'activates', isCut = false, large = false }) => {
  const style = getArrowBoxClasses(type);
  const stroke = isCut ? '#94a3b8' : style.stroke;

  return (
    <div className={`flex flex-col items-center ${large ? 'my-5' : 'my-2'} atlas-flow-arrow`}>
      <svg
        width="24"
        height={large ? 24 : 14}
        viewBox={large ? '0 0 24 24' : '0 0 24 14'}
        className="shrink-0"
        aria-hidden="true"
      >
        <line
          x1="12"
          y1="0"
          x2="12"
          y2={large ? 24 : 14}
          stroke={stroke}
          strokeWidth={large ? 2.5 : 2}
          strokeDasharray={isCut ? '4 4' : type === 'bridge' ? '5 3' : undefined}
        />
      </svg>

      <div
        className={`w-full ${large ? 'max-w-4xl px-5 py-2.5 text-sm border-2' : 'px-3 py-1.5 text-xs border'} rounded-xl font-semibold text-center leading-snug ${
          isCut
            ? 'bg-slate-100 dark:bg-slate-900 border-dashed border-amber-400 dark:border-amber-700 text-slate-500 dark:text-slate-400 line-through'
            : style.box
        }`}
      >
        {isCut && (
          <span className="inline-block mr-1.5 font-mono text-[10px] uppercase font-bold text-amber-700 dark:text-amber-400 no-underline">
            [KO: Segnale Interrotto]
          </span>
        )}
        <span>{label}</span>
      </div>

      <svg
        width="28"
        height={large ? 26 : 18}
        viewBox={large ? '0 0 28 26' : '0 0 28 18'}
        className="shrink-0"
        aria-hidden="true"
      >
        <line
          x1="14"
          y1="0"
          x2="14"
          y2={type === 'inhibits' ? (large ? 20 : 12) : large ? 17 : 10}
          stroke={stroke}
          strokeWidth={large ? 2.5 : 2}
          strokeDasharray={isCut ? '4 4' : type === 'bridge' ? '5 3' : undefined}
        />
        {type === 'inhibits' ? (
          <line
            x1="5"
            y1={large ? 20 : 12}
            x2="23"
            y2={large ? 20 : 12}
            stroke={stroke}
            strokeWidth="3"
            strokeLinecap="round"
          />
        ) : (
          <polygon
            points={large ? '7,15 21,15 14,25' : '8,9 20,9 14,17'}
            fill={stroke}
          />
        )}
      </svg>
    </div>
  );
};

/**
 * Albero SVG di biforcazione che collega un Hub (es. Sinapsi Immunologica nel Linfonodo)
 * ai rami paralleli sottostanti.
 */
const MultiBranchForkSvg: React.FC<{ branchCount: number; label?: string }> = ({
  branchCount,
  label
}) => {
  const safeCount = Math.max(2, Math.min(4, branchCount));
  const xs =
    safeCount === 2
      ? [250, 750]
      : safeCount === 3
        ? [166, 500, 834]
        : [125, 375, 625, 875];

  return (
    <div className="my-3 flex flex-col items-center">
      {label && (
        <div className="max-w-4xl px-4 py-2 rounded-xl bg-purple-50 dark:bg-purple-950/45 border border-purple-300 dark:border-purple-800 text-xs sm:text-[13px] font-bold text-purple-950 dark:text-purple-100 text-center leading-snug">
          {label}
        </div>
      )}
      <svg
        viewBox="0 0 1000 54"
        className="w-full h-12 overflow-visible"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line x1="500" y1="0" x2="500" y2="20" stroke="#9333ea" strokeWidth="2.5" />
        <line
          x1={xs[0]}
          y1="20"
          x2={xs[xs.length - 1]}
          y2="20"
          stroke="#9333ea"
          strokeWidth="2.5"
        />
        {xs.map((x) => (
          <g key={x}>
            <line x1={x} y1="20" x2={x} y2="44" stroke="#9333ea" strokeWidth="2.2" />
            <polygon points={`${x - 7},42 ${x + 7},42 ${x},53`} fill="#9333ea" />
          </g>
        ))}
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
  // 1. Active Whiteboard ('immunology' | 'immunopathology')
  const [activeBoardId, setActiveBoardId] = useState<MasterBoardId>(
    () => resolveAnatomicalInitialTarget(initialChapterId, initialPathwayId).boardId
  );

  // 2. Zoom level & whiteboard measured height (for crisp zero-dead-space scrolling & panning)
  const [zoom, setZoom] = useState<number>(0.78);
  const [boardNaturalHeight, setBoardNaturalHeight] = useState<number>(3600);
  const [isDraggingPan, setIsDraggingPan] = useState<boolean>(false);

  // 3. Live embedded simulator selection per compartment + Fullscreen overlay
  const [activeSimByCompartment, setActiveSimByCompartment] = useState<
    Record<string, VisualSimulatorId>
  >({});
  const [expandedSimulatorId, setExpandedSimulatorId] = useState<VisualSimulatorId | null>(null);

  // 4. Scientific illustration lightbox
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  // 5. Inspector Drawer state (4 tabs)
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('mechanism');
  const [highlightedNodeId, setHighlightedNodeId] = useState<string | null>(null);

  // 6. Active Recall ("Ripasso Attivo") state
  const [activeRecallMode, setActiveRecallMode] = useState<boolean>(false);
  const [revealedRecallKeys, setRevealedRecallKeys] = useState<Set<string>>(() => new Set());

  // 7. Knock-Out oral exam simulator state
  const [knockedOutIds, setKnockedOutIds] = useState<Set<string>>(() => new Set());

  // 8. Search & inline Quiz state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  // Refs
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const boardContentRef = useRef<HTMLDivElement | null>(null);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);
  const zoomRef = useRef<number>(zoom);
  const pinchRef = useRef<{
    startDistance: number;
    startZoom: number;
    contentX: number;
    contentY: number;
  } | null>(null);
  const dragPanRef = useRef<{
    startX: number;
    startY: number;
    scrollLeft: number;
    scrollTop: number;
  } | null>(null);
  const pendingFocusRef = useRef<{ compartmentId?: string; nodeId?: string } | null>(null);

  const activeWhiteboard = ANATOMICAL_WHITEBOARDS[activeBoardId];

  // Keep zoomRef synced for real-time non-passive pinch-to-zoom math
  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  // Native two-finger pinch-to-zoom for Android & touchscreens (non-passive touchmove)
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
      const nextZoom = Math.max(0.25, Math.min(1.6, pinchRef.current.startZoom * ratio));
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

  // Observe natural unscaled whiteboard height so zoomed wrapper scrolls accurately
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    const el = boardContentRef.current;
    if (!el) return;

    const updateHeight = () => {
      const h = el.offsetHeight;
      if (h > 200) setBoardNaturalHeight(h);
    };
    updateHeight();

    if (typeof ResizeObserver !== 'undefined') {
      const obs = new ResizeObserver(updateHeight);
      obs.observe(el);
      return () => obs.disconnect();
    }
    return undefined;
  }, [mode, isOpen, activeBoardId, activeSimByCompartment, knockedOutIds.size]);

  // Fit whiteboard width nicely inside current viewport ("Vista d'Insieme")
  const fitOverview = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) {
      setZoom(0.75);
      return;
    }
    const availableW = Math.max(280, vp.clientWidth - 20);
    const ideal = Math.max(0.25, Math.min(1.0, availableW / WHITEBOARD_BASE_WIDTH));
    const rounded = Math.round(ideal * 20) / 20;
    setZoom(rounded);
    vp.scrollTo({ left: 0, top: 0, behavior: 'smooth' });
  }, []);

  // Auto-fit when opening or switching board
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    const timer = window.setTimeout(() => {
      if (!pendingFocusRef.current) {
        fitOverview();
      }
    }, 60);
    return () => window.clearTimeout(timer);
  }, [mode, isOpen, activeBoardId, fitOverview]);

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

  // Smooth fly-to a DOM element inside the scaled whiteboard
  const flyToElement = useCallback(
    (selector: string, targetZoom?: number) => {
      const vp = viewportRef.current;
      const boardEl = boardContentRef.current;
      if (!vp || !boardEl) return;

      const nextZoom = targetZoom ?? zoom;
      if (targetZoom && targetZoom !== zoom) {
        setZoom(targetZoom);
      }

      window.setTimeout(() => {
        const el = boardEl.querySelector(selector) as HTMLElement | null;
        if (!el || !vp) return;
        const boardRect = boardEl.getBoundingClientRect();
        const elRect = el.getBoundingClientRect();
        // Relative offset in scaled viewport pixels
        const relTop = elRect.top - boardRect.top;
        const relLeft = elRect.left - boardRect.left;
        const targetTop = Math.max(0, relTop - 28);
        const targetLeft = Math.max(0, relLeft - Math.max(20, (vp.clientWidth - elRect.width) / 2));
        vp.scrollTo({
          top: targetTop,
          left: nextZoom <= 0.85 ? 0 : targetLeft,
          behavior: 'smooth'
        });
      }, 80);
    },
    [zoom]
  );

  // Execute pending fly-to after board switch
  useEffect(() => {
    if (mode === 'modal' && !isOpen) return;
    const pending = pendingFocusRef.current;
    if (!pending) return;
    const timer = window.setTimeout(() => {
      if (pending.nodeId) {
        flyToElement(`[data-step-node="${pending.nodeId}"]`, Math.max(zoom, 0.85));
      } else if (pending.compartmentId) {
        flyToElement(`#${pending.compartmentId}`);
      }
      pendingFocusRef.current = null;
    }, 110);
    return () => window.clearTimeout(timer);
  }, [activeBoardId, mode, isOpen, flyToElement, zoom]);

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

  // Escape hierarchy: Lightbox -> Fullscreen Simulator -> Drawer -> Modal
  useEffect(() => {
    if (mode !== 'modal' || !isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightboxImage) {
        setLightboxImage(null);
        return;
      }
      if (expandedSimulatorId) return;
      if (selectedNodeId) {
        setSelectedNodeId(null);
        return;
      }
      onClose?.();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, isOpen, onClose, selectedNodeId, expandedSimulatorId, lightboxImage]);

  // Cleanup print attribute on unmount
  useEffect(() => {
    return () => {
      document.documentElement.removeAttribute('data-print-atlas');
    };
  }, []);

  // All node IDs on active whiteboard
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

  // Active Recall target keys (node expanded titles + [[...]] in bullet summaries & exam pearls)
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
        edgeStates: {} as Record<string, EdgeSimulationState>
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

  // Selected node & connections for Inspector Drawer
  const selectedNode = useMemo(
    () => (selectedNodeId ? ALL_CIRCUIT_NODE_MAP[selectedNodeId] ?? null : null),
    [selectedNodeId]
  );

  const selectedNodeConnections = useMemo(() => {
    if (!selectedNode) return { incoming: [] as CircuitEdge[], outgoing: [] as CircuitEdge[] };
    return {
      incoming: ALL_CIRCUIT_EDGES.filter((e) => e.target === selectedNode.id),
      outgoing: ALL_CIRCUIT_EDGES.filter((e) => e.source === selectedNode.id)
    };
  }, [selectedNode]);

  const selectedNodeQuestions = useMemo(() => {
    if (!selectedNode) return [];
    return findMatchingQuestionsForNode(selectedNode, 6);
  }, [selectedNode]);

  // Jump to any node across both whiteboards
  const jumpToNode = useCallback(
    (node: CircuitNode, openTab?: InspectorTab) => {
      const loc = findNodeInAnatomicalWhiteboards(node.id);
      if (loc && loc.boardId !== activeBoardId) {
        pendingFocusRef.current = { nodeId: node.id };
        setActiveBoardId(loc.boardId);
      } else {
        flyToElement(`[data-step-node="${node.id}"]`, Math.max(zoom, 0.85));
      }
      setHighlightedNodeId(node.id);
      window.setTimeout(() => {
        setHighlightedNodeId((curr) => (curr === node.id ? null : curr));
      }, 2400);
      setSelectedNodeId(node.id);
      if (openTab) setInspectorTab(openTab);
      setSearchQuery('');
      setIsSearchOpen(false);
    },
    [activeBoardId, flyToElement, zoom]
  );

  // Switch Whiteboard
  const handleSwitchBoard = useCallback((boardId: MasterBoardId) => {
    setActiveBoardId(boardId);
    setRevealedRecallKeys(new Set());
  }, []);

  // Zoom controls (supports 25%–160% for phone overview & close-up)
  const adjustZoom = useCallback((delta: number) => {
    setZoom((prev) => {
      const next = Math.round((prev + delta) * 20) / 20;
      return Math.max(0.25, Math.min(1.6, next));
    });
  }, []);

  // Drag-to-pan handlers (mouse only — Android/touch uses native 1-finger momentum scroll + 2-finger pinch)
  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || e.button !== 0) return;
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

  const isDrawerOpen = Boolean(selectedNode);

  // Reusable Concept-Map Node Card renderer
  const renderConceptNodeCard = (nodeId: string, compact = false) => {
    const node = ALL_CIRCUIT_NODE_MAP[nodeId];
    const step = MASTER_STEP_BY_NODE_ID[nodeId];
    if (!node || !step) return null;

    const simState: NodeSimulationState = simulation.nodeStates[node.id] || 'normal';
    const isSelected = selectedNodeId === node.id;
    const isHighlighted = highlightedNodeId === node.id;
    const recallKey = `node:${node.id}`;
    const isTitleMasked = activeRecallMode && !revealedRecallKeys.has(recallKey);

    let cardClass =
      'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-600';
    if (simState === 'knocked-out') {
      cardClass = 'border-rose-500 bg-rose-50/90 dark:bg-rose-950/45';
    } else if (simState === 'signal-cut') {
      cardClass =
        'border-dashed border-amber-500 bg-amber-50/60 dark:bg-amber-950/25 opacity-90';
    } else if (simState === 'hyperactive') {
      cardClass = 'border-purple-500 bg-purple-50/75 dark:bg-purple-950/35';
    } else if (isSelected || isHighlighted) {
      cardClass =
        'border-emerald-500 dark:border-emerald-400 bg-emerald-50/60 dark:bg-emerald-950/30 ring-2 ring-emerald-500/30';
    }

    return (
      <article
        key={node.id}
        data-step-node={node.id}
        data-canvas-no-pan="true"
        className={`atlas-step-card rounded-xl border ${compact ? 'p-3' : 'p-3.5'} transition-all shadow-2xs flex flex-col gap-2 ${cardClass}`}
      >
        {/* Top Row: Step # + SVG Cell Drawing + Quick Actions */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-11 h-11 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0">
              <BioCellIllustration
                type={getIllustrationTypeForNode(node.id, node.category)}
                className="w-full h-full"
              />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-400 tabular-nums">
                Passo {step.stepNumber} · Cap. {node.manualLink.chapterRoman}
              </div>
              <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                {step.compartment}
              </div>
            </div>
          </div>

          <div className="atlas-no-print flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={() => toggleKnockout(node.id)}
              title={knockedOutIds.has(node.id) ? 'Ripristina KO' : 'Simula mutazione/blocco KO'}
              className={`p-1.5 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                knockedOutIds.has(node.id)
                  ? 'bg-rose-600 text-white border-rose-600 hover:bg-rose-700'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-rose-400 hover:text-rose-600'
              }`}
            >
              {knockedOutIds.has(node.id) ? (
                <ZapOff className="w-3.5 h-3.5" />
              ) : (
                <Zap className="w-3.5 h-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedNodeId(node.id);
                setInspectorTab('mechanism');
              }}
              title="Apri scheda completa, farmaci e quiz reali"
              className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 hover:border-emerald-500 hover:text-emerald-700 dark:hover:text-emerald-300 text-[11px] font-bold text-slate-700 dark:text-slate-200 transition-colors cursor-pointer whitespace-nowrap flex items-center gap-0.5"
            >
              <span>Scheda</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* KO / Signal-cut / Hyperactive Dual-Coded Banner */}
        {simState !== 'normal' && (
          <div
            className={`flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase leading-snug ${
              simState === 'knocked-out'
                ? 'text-rose-700 dark:text-rose-300'
                : simState === 'signal-cut'
                  ? 'text-amber-800 dark:text-amber-300'
                  : 'text-purple-700 dark:text-purple-300'
            }`}
          >
            {simState === 'knocked-out' && (
              <>
                <ZapOff className="w-3.5 h-3.5 shrink-0" />
                <span>KO ATTIVO · {node.knockout.clinicalSyndrome}</span>
              </>
            )}
            {simState === 'signal-cut' && (
              <>
                <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                <span>SEGNALE INTERROTTO A VALLE</span>
              </>
            )}
            {simState === 'hyperactive' && (
              <>
                <Activity className="w-3.5 h-3.5 shrink-0" />
                <span>IPERATTIVAZIONE (FRENO BLOCCATO)</span>
              </>
            )}
          </div>
        )}

        {/* Expanded Acronym Title (NEVER truncated) */}
        {isTitleMasked ? (
          <>
            <button
              type="button"
              onClick={() => toggleRecallKey(recallKey)}
              className="atlas-no-print bio-recall-chip inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 dark:bg-amber-900/60 dark:hover:bg-amber-800/70 text-amber-950 dark:text-amber-100 border border-amber-400 dark:border-amber-600 text-xs font-bold cursor-pointer text-left"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>??? · Svela sigla e nome (Passo {step.stepNumber})</span>
            </button>
            <h4 className="hidden print:block text-sm font-black text-slate-900 leading-snug">
              {step.expandedTitle}
            </h4>
          </>
        ) : (
          <h4
            onClick={activeRecallMode ? () => toggleRecallKey(recallKey) : undefined}
            className={`text-[13.5px] font-black text-slate-900 dark:text-slate-50 leading-snug ${
              activeRecallMode ? 'cursor-pointer' : ''
            }`}
          >
            {step.expandedTitle}
          </h4>
        )}

        {/* Full Unwrapped Function & Goal */}
        <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
          {step.roleAndGoal}
        </p>
      </article>
    );
  };

  // Determine parallel branch grid classes based on branch count
  const getBranchGridClass = (branches: ConceptBranch[]) => {
    if (branches.length === 2) return 'grid-cols-2';
    if (branches.length === 3) return 'grid-cols-3';
    return 'grid-cols-4';
  };

  const shellContent = (
    <div className="master-atlas-print-root flex flex-col w-full h-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 overflow-hidden">
      {/* 1. ULTRA-MINIMAL SINGLE-ROW TOP BAR (~42px, Hidden in PDF Print) */}
      <div className="atlas-no-print shrink-0 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-2 sm:px-3 py-1 flex flex-col gap-1 z-20">
        <div className="flex items-center justify-between gap-1.5 min-h-[34px]">
          {/* Left: Back to Manual + Compact 2-Board Switcher + Quick Compartment Select */}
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

            {/* Compact Jump-to-Compartment Dropdown (saves an entire toolbar row) */}
            <select
              defaultValue=""
              aria-label="Salta a un compartimento anatomico"
              onChange={(e) => {
                if (e.target.value) {
                  flyToElement(`#${e.target.value}`);
                  e.target.value = '';
                }
              }}
              className="hidden sm:block max-w-[175px] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-[11px] font-semibold px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer truncate"
            >
              <option value="">Vai a compartimento…</option>
              {activeWhiteboard.compartments.map((comp) => (
                <option key={comp.id} value={comp.id}>
                  {comp.shortNavLabel}
                </option>
              ))}
            </select>
          </div>

          {/* Right: Compact Search Popover · Zoom · Ripasso · KO · PDF · 50/50 */}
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
                      aria-label="Cerca tra i 58 nodi della mappa"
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

                  {/* Quick compartment shortcuts on mobile inside popover */}
                  {!searchQuery.trim() && (
                    <div className="pt-1 space-y-1">
                      <div className="text-[10px] font-mono uppercase font-bold text-slate-500 px-1">
                        Salta al compartimento
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {activeWhiteboard.compartments.map((comp) => (
                          <button
                            key={comp.id}
                            type="button"
                            onClick={() => {
                              flyToElement(`#${comp.id}`);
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
                          Nessun nodo trovato per "{searchQuery}"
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
                                  {loc?.boardId === 'immunology' ? 'Tav. 1' : 'Tav. 2'} · Passo{' '}
                                  {step?.stepNumber ?? '—'}
                                </span>
                                <span className="text-[10px] font-mono text-slate-500">
                                  Cap. {node.manualLink.chapterRoman}
                                </span>
                              </div>
                              <span className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                                {step?.expandedTitle || node.label}
                              </span>
                              <span className="text-[11px] text-rose-700 dark:text-rose-400 leading-snug">
                                KO: {node.knockout.clinicalSyndrome}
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

            {/* Compact Zoom Cluster (-/+ hidden on narrow phones where 2-finger pinch is used) */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-md border border-slate-200 dark:border-slate-700 p-0.5 shrink-0">
              <button
                type="button"
                onClick={() => adjustZoom(-0.1)}
                disabled={zoom <= 0.25}
                title="Riduci zoom"
                aria-label="Riduci zoom"
                className="hidden sm:inline-flex p-1 rounded text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-900 disabled:opacity-40 cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Imposta zoom 100%"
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
              <button
                type="button"
                onClick={fitOverview}
                title="Vista d'Insieme (adatta alla larghezza)"
                aria-label="Vista d'Insieme"
                className="p-1 rounded text-indigo-700 dark:text-indigo-300 hover:bg-white dark:hover:bg-slate-900 cursor-pointer"
              >
                <Crosshair className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Ripasso Attivo Toggle */}
            <button
              type="button"
              onClick={() => setActiveRecallMode((prev) => !prev)}
              title="Ripasso Attivo: oscura etichette e parole chiave"
              aria-label="Ripasso Attivo"
              className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeRecallMode
                  ? 'bg-amber-500 hover:bg-amber-600 text-slate-950 border-amber-500'
                  : 'bg-slate-100 hover:bg-amber-50 dark:bg-slate-800 dark:hover:bg-amber-950/40 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
              }`}
            >
              {activeRecallMode ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
              <span className="hidden lg:inline">Ripasso</span>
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

        {/* Ultra-compact Active Recall strip (only shown when Ripasso Attivo is ON) */}
        {activeRecallMode && (
          <div className="flex items-center justify-between gap-2 px-2 py-1 rounded bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 text-[11px]">
            <span className="font-mono font-bold tabular-nums text-amber-950 dark:text-amber-200">
              Ripasso Attivo · Svelate {revealedRecallCount}/{recallTargetKeys.length}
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

      {/* 2. MAIN WORKSPACE: FULL-BLEED ZOOMABLE 2D ANATOMICAL WHITEBOARD + 4-TAB INSPECTOR DRAWER */}
      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        {/* ZOOMABLE & TOUCH-PINCHABLE WHITEBOARD VIEWPORT */}
        <div
          ref={viewportRef}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerCancel={handleCanvasPointerUp}
          onWheel={handleCanvasWheel}
          style={{ touchAction: 'pan-x pan-y', overscrollBehavior: 'contain' }}
          className={`master-atlas-scroll-body bio-circuit-board flex-1 overflow-auto custom-scrollbar p-1.5 sm:p-2.5 ${
            isDraggingPan ? 'cursor-grabbing select-none' : 'cursor-grab'
          }`}
        >
          {/* Sized outer box matching scaled whiteboard dimensions (prevents dead scroll space & clipping) */}
          <div
            className="atlas-zoom-sizer mx-auto relative"
            style={{
              width: `${Math.round(WHITEBOARD_BASE_WIDTH * zoom)}px`,
              height: `${Math.round(boardNaturalHeight * zoom)}px`
            }}
          >
            {/* Unscaled spacious 2D whiteboard surface transformed cleanly from top-left */}
            <div
              ref={boardContentRef}
              className="atlas-whiteboard-surface space-y-5 pb-10"
              style={{
                width: `${WHITEBOARD_BASE_WIDTH}px`,
                transform: `scale(${zoom})`,
                transformOrigin: 'top left',
                willChange: 'transform'
              }}
            >
              {/* WHISPER-THIN 1-LINE ON-SCREEN LEGEND (replaces massive 260px header card) */}
              <div className="atlas-no-print flex items-center justify-between gap-4 px-2 pt-0.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-4 flex-wrap">
                  <span className="font-mono font-bold text-slate-900 dark:text-slate-100">
                    {activeWhiteboard.chaptersRange}
                  </span>
                  <span className="text-emerald-800 dark:text-emerald-300">
                    — Verde ↓ Attiva
                  </span>
                  <span className="text-rose-800 dark:text-rose-300">
                    — Rosso ⊣ Inibisce
                  </span>
                  <span className="text-purple-800 dark:text-purple-300">
                    — Viola ⇣ Ponte
                  </span>
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  Pizzica con 2 dita su Android · Ctrl + Rotella su desktop
                </span>
              </div>

              {/* PRINT-ONLY FULL ACADEMIC HEADER (zero vertical space on screen!) */}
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

              {/* KNOCK-OUT CLINICAL FAULT BANNER (shown when any KO active on this board) */}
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
                        {activeBoardKoNodes.length === 1 ? 'nodo bloccato' : 'nodi bloccati'})
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 text-xs font-mono tabular-nums text-rose-800 dark:text-rose-300">
                      {activeBoardDownstreamStats.signalCut > 0 && (
                        <span>Nodi a valle interrotti: {activeBoardDownstreamStats.signalCut}</span>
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
                  <div className="grid grid-cols-3 gap-2.5">
                    {activeBoardKoNodes.map((koNode) => (
                      <button
                        key={koNode.id}
                        type="button"
                        onClick={() => jumpToNode(koNode, 'clinical')}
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

              {/* ANATOMICAL COMPARTMENTS */}
              {activeWhiteboard.compartments.map((comp) => {
                const tone = TONE_STYLES[comp.tone];
                const activeSimId =
                  activeSimByCompartment[comp.id] || comp.defaultSimulatorId;

                return (
                  <React.Fragment key={comp.id}>
                    <section
                      id={comp.id}
                      className={`atlas-band-section rounded-3xl border-2 ${tone.outerBorder} bg-white/95 dark:bg-slate-900/95 shadow-sm overflow-hidden`}
                    >
                      {/* A. SVG ANATOMICAL COMPARTMENT VISUAL HEADER */}
                      <AnatomicalBackdropSvg type={comp.backdrop} />

                      {/* B. COMPARTMENT HERO: Title + Scientific Illustrations + Riassuntino Schematico */}
                      <div
                        className={`px-6 py-5 border-b ${tone.outerBorder} ${tone.headerBg} grid grid-cols-12 gap-5 items-stretch`}
                      >
                        {/* Left 7 columns: Compartment Identity + High-Res Scientific Artwork */}
                        <div className="col-span-7 flex flex-col justify-between gap-4">
                          <div>
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <span
                                className={`text-[11.5px] font-mono font-bold uppercase tracking-wider ${tone.kicker}`}
                              >
                                {comp.anatomyZoneLabel}
                              </span>
                              <span className="text-xs font-mono text-slate-600 dark:text-slate-400">
                                {comp.chaptersLabel}
                              </span>
                            </div>
                            <h2 className="text-xl font-black text-slate-900 dark:text-slate-50 mt-1 leading-snug">
                              {comp.title}
                            </h2>
                            <p className="text-[13.5px] text-slate-700 dark:text-slate-300 mt-1.5 leading-relaxed">
                              <strong className="text-slate-900 dark:text-slate-100">
                                Obiettivo fisiologico:
                              </strong>{' '}
                              {comp.objective}
                            </p>
                          </div>

                          {/* High-Resolution Scientific Illustrations Row */}
                          <div
                            className={`grid ${comp.secondaryImage ? 'grid-cols-2' : 'grid-cols-1 max-w-xl'} gap-3`}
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

                        {/* Right 5 columns: Riassuntino Schematico a Punti + Perla d'Esame */}
                        <div className="col-span-5 flex flex-col gap-3">
                          <div className="atlas-mnemonic-box flex-1 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-4 flex flex-col justify-between gap-3">
                            <div className="space-y-2.5">
                              <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wide text-slate-900 dark:text-slate-100">
                                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                                <span>Riassuntino Schematico del Compartimento</span>
                              </div>
                              <ul className="space-y-2 text-[12.5px] leading-relaxed text-slate-800 dark:text-slate-200">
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

                            {/* Perla da Esame Orale */}
                            <div className="rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-800 p-3 space-y-1">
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

                      {/* C. ORGANIC BRANCHING CONCEPT TREE + LIVE INTERACTIVE SCHEME PREVIEW */}
                      <div className="p-6 space-y-6">
                        {/* Optional Horizontal Hub Chain (e.g., Lymph Node Immunological Synapse 3 Signals) */}
                        {comp.hubNodeIds && comp.hubNodeIds.length > 0 && (
                          <div>
                            <div className="flex items-stretch gap-2">
                              {comp.hubNodeIds.map((hubId, idx) => (
                                <React.Fragment key={hubId}>
                                  <div className="flex-1 min-w-0">
                                    {renderConceptNodeCard(hubId, true)}
                                  </div>
                                  {idx < comp.hubNodeIds!.length - 1 && (
                                    <div className="flex items-center justify-center shrink-0 px-0.5 text-emerald-600 dark:text-emerald-400">
                                      <ArrowRight className="w-5 h-5" />
                                    </div>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                            <MultiBranchForkSvg
                              branchCount={comp.branches.length}
                              label={comp.hubBranchingLabel}
                            />
                          </div>
                        )}

                        {/* Parallel Organic Branches Grid */}
                        <div className={`grid ${getBranchGridClass(comp.branches)} gap-4 items-start`}>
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

                                <div className="p-3 flex flex-col">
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
                                        {renderConceptNodeCard(nodeId)}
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

                    {/* ANATOMICAL BRIDGE ARROW TO NEXT COMPARTMENT */}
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

              {/* BOTTOM CROSS-LINK TO THE OTHER WHITEBOARD */}
              <div
                data-canvas-no-pan="true"
                className="atlas-no-print flex items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                <div className="text-sm text-slate-700 dark:text-slate-300">
                  {activeBoardId === 'immunology' ? (
                    <>
                      Hai completato la lavagna fisiologica (Cap. 0–V). Passa alla{' '}
                      <strong className="text-slate-900 dark:text-slate-100">
                        Tavola 2 — Immunopatologia & Terapia (Cap. VI–VIII)
                      </strong>{' '}
                      per collegare Ipersensibilità, Autoimmunità, Trapianti, Checkpoint e SCID/HIV.
                    </>
                  ) : (
                    <>
                      Vuoi tornare alla visione fisiologica? Apri la{' '}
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
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold bg-slate-900 hover:bg-slate-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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

        {/* 3. SLIDE-OVER 4-TAB NODE INSPECTOR DRAWER (Hidden in PDF Print) */}
        {isDrawerOpen && selectedNode && (
          <aside
            aria-label="Scheda di approfondimento nodo"
            className="atlas-no-print w-full sm:w-[390px] lg:w-[420px] shrink-0 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 flex flex-col h-full absolute sm:static inset-y-0 right-0 z-30 shadow-2xl sm:shadow-none"
          >
            {/* Drawer Header */}
            <div className="shrink-0 p-3.5 border-b border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center p-1 shrink-0">
                    <BioCellIllustration
                      type={getIllustrationTypeForNode(selectedNode.id, selectedNode.category)}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[11px] font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      Cap. {selectedNode.manualLink.chapterRoman} · Sez.{' '}
                      {selectedNode.manualLink.sectionCode}
                    </div>
                    <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 leading-snug mt-0.5">
                      {MASTER_STEP_BY_NODE_ID[selectedNode.id]?.expandedTitle ||
                        selectedNode.label}
                    </h3>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedNodeId(null)}
                  aria-label="Chiudi scheda"
                  className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* KO Switch */}
              <div className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 min-w-0">
                  {knockedOutIds.has(selectedNode.id) ? (
                    <ZapOff className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0" />
                  ) : (
                    <Zap className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      Simula Mutazione / Blocco (KO)
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                      {knockedOutIds.has(selectedNode.id)
                        ? `Attivo: ${selectedNode.knockout.clinicalSyndrome}`
                        : 'Interrompe o sblocca il segnale a valle'}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={knockedOutIds.has(selectedNode.id)}
                  onClick={() => toggleKnockout(selectedNode.id)}
                  className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                    knockedOutIds.has(selectedNode.id)
                      ? 'bg-rose-600'
                      : 'bg-slate-300 dark:bg-slate-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      knockedOutIds.has(selectedNode.id) ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* 4 Inspector Tabs */}
              <div className="grid grid-cols-4 gap-1 bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg">
                {(
                  [
                    { id: 'mechanism', label: 'Meccanismo', icon: FlaskConical },
                    { id: 'clinical', label: 'Clinica/KO', icon: Stethoscope },
                    { id: 'drugs', label: 'Farmaci', icon: Pill },
                    {
                      id: 'quiz',
                      label: `Quiz (${selectedNodeQuestions.length})`,
                      icon: HelpCircle
                    }
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = inspectorTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setInspectorTab(tab.id)}
                      className={`py-1.5 px-1 rounded-md text-[11px] font-bold flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                        active
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-2xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span className="whitespace-nowrap">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Drawer Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-4 custom-scrollbar text-xs">
              {inspectorTab === 'mechanism' && (
                <>
                  <div>
                    <h4 className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400 mb-1.5">
                      Sintesi del Meccanismo
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                      {selectedNode.mechanism.summary}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
                      <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 mb-1">
                        Domini Proteici & Attori Chiave
                      </div>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                        {selectedNode.mechanism.domainsAndActors.map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
                      <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 mb-1">
                        Chinasi, Vie & Fattori Trascrizionali
                      </div>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                        {selectedNode.mechanism.kinasesAndTFs.map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-blue-600 dark:text-blue-400 font-bold">·</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80">
                      <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 mb-1">
                        Citochine & Mediatori Effettori
                      </div>
                      <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                        {selectedNode.mechanism.cytokinesAndMediators.map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-purple-600 dark:text-purple-400 font-bold">
                              ·
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {(selectedNodeConnections.incoming.length > 0 ||
                    selectedNodeConnections.outgoing.length > 0) && (
                    <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
                      <h4 className="text-[11px] font-mono uppercase tracking-wider font-bold text-slate-500 dark:text-slate-400">
                        Collegamenti Diretti nella Mappa
                      </h4>

                      {selectedNodeConnections.incoming.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                            Segnali in Ingresso ({selectedNodeConnections.incoming.length})
                          </div>
                          {selectedNodeConnections.incoming.map((edge) => {
                            const src = ALL_CIRCUIT_NODE_MAP[edge.source];
                            if (!src) return null;
                            return (
                              <button
                                key={edge.id}
                                type="button"
                                onClick={() => jumpToNode(src)}
                                className="w-full text-left p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-emerald-500 bg-white dark:bg-slate-800/50 transition-colors cursor-pointer"
                              >
                                <div className="font-bold text-[11.5px] text-slate-900 dark:text-slate-100 leading-snug">
                                  {MASTER_STEP_BY_NODE_ID[src.id]?.expandedTitle || src.label}
                                </div>
                                <div
                                  className="text-[11px] font-semibold mt-0.5"
                                  style={{ color: getSignalColor(edge.type) }}
                                >
                                  → {edge.label}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {selectedNodeConnections.outgoing.length > 0 && (
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold text-slate-600 dark:text-slate-400">
                            Segnali in Uscita ({selectedNodeConnections.outgoing.length})
                          </div>
                          {selectedNodeConnections.outgoing.map((edge) => {
                            const tgt = ALL_CIRCUIT_NODE_MAP[edge.target];
                            if (!tgt) return null;
                            return (
                              <button
                                key={edge.id}
                                type="button"
                                onClick={() => jumpToNode(tgt)}
                                className="w-full text-left p-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-emerald-500 bg-white dark:bg-slate-800/50 transition-colors cursor-pointer"
                              >
                                <div className="font-bold text-[11.5px] text-slate-900 dark:text-slate-100 leading-snug">
                                  {MASTER_STEP_BY_NODE_ID[tgt.id]?.expandedTitle || tgt.label}
                                </div>
                                <div
                                  className="text-[11px] font-semibold mt-0.5"
                                  style={{ color: getSignalColor(edge.type) }}
                                >
                                  → {edge.label}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </>
              )}

              {inspectorTab === 'clinical' && (
                <div className="space-y-3">
                  <div
                    className={`p-3 rounded-xl border ${
                      knockedOutIds.has(selectedNode.id)
                        ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-400 dark:border-rose-700'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1 flex-wrap">
                      <span className="text-[10.5px] font-mono font-bold uppercase text-rose-700 dark:text-rose-400">
                        {selectedNode.knockout.mutationType}
                      </span>
                      <span className="text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
                        {selectedNode.knockout.geneOrTarget}
                      </span>
                    </div>
                    <h4 className="text-sm font-black text-slate-900 dark:text-slate-100 leading-snug">
                      {selectedNode.knockout.clinicalSyndrome}
                    </h4>
                    <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300 mt-1.5">
                      {selectedNode.knockout.downstreamShortCircuit}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                    <div className="text-[11px] font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span>Profilo di Laboratorio / Diagnostica</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                      {selectedNode.knockout.labSignature}
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300/80 dark:border-amber-800 space-y-1">
                    <div className="text-[11px] font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Perla da Esame Orale</span>
                    </div>
                    <p className="text-xs text-amber-950 dark:text-amber-200 leading-relaxed">
                      {selectedNode.knockout.oralExamPearl}
                    </p>
                  </div>
                </div>
              )}

              {inspectorTab === 'drugs' && (
                <div className="space-y-3">
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    Anticorpi monoclonali, piccole molecole e strategie terapeutiche collegate a questo nodo.
                  </p>
                  {selectedNode.drugs.map((drug, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1.5"
                    >
                      <h4 className="text-xs font-black text-slate-900 dark:text-slate-100">
                        {drug.name}
                      </h4>
                      <div className="text-[11px] font-mono font-semibold text-indigo-700 dark:text-indigo-400">
                        {drug.drugClass}
                      </div>
                      <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong className="text-slate-900 dark:text-slate-100">Azione:</strong>{' '}
                        {drug.action}
                      </p>
                      <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                        <strong>Impatto Clinico:</strong> {drug.clinicalEffect}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {inspectorTab === 'quiz' && (
                <div className="space-y-3">
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Domande filtrate dal database reale ({selectedNodeQuestions.length})
                  </div>

                  {selectedNodeQuestions.length === 0 ? (
                    <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center text-xs text-slate-500">
                      Nessuna domanda direttamente abbinata. Apri il capitolo nel manuale per ripassare questa sezione.
                    </div>
                  ) : (
                    selectedNodeQuestions.map((q) => {
                      const pickedIdx = quizAnswers[q.id];
                      const hasAnswered = typeof pickedIdx === 'number';
                      const isCorrect = hasAnswered && pickedIdx === q.correctIndex;

                      return (
                        <div
                          key={q.id}
                          className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2"
                        >
                          <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono text-slate-500 dark:text-slate-400">
                            <span className="font-bold text-indigo-700 dark:text-indigo-400">
                              Docente: {q.professor}
                            </span>
                            <span>L.{q.lessonNumber}</span>
                          </div>

                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 leading-snug">
                            {q.question}
                          </p>

                          <div className="space-y-1">
                            {q.options.map((opt, oIdx) => {
                              const isRightOption = oIdx === q.correctIndex;
                              const isPicked = pickedIdx === oIdx;
                              let btnStyle =
                                'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-400';

                              if (hasAnswered) {
                                if (isRightOption) {
                                  btnStyle =
                                    'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                                } else if (isPicked) {
                                  btnStyle =
                                    'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-200';
                                } else {
                                  btnStyle =
                                    'bg-white/60 dark:bg-slate-900/40 border-slate-200 dark:border-slate-800 text-slate-400';
                                }
                              }

                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() =>
                                    setQuizAnswers((prev) => ({ ...prev, [q.id]: oIdx }))
                                  }
                                  className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-[11px] leading-snug transition-colors flex items-start gap-2 cursor-pointer ${btnStyle}`}
                                >
                                  <span className="font-mono font-bold shrink-0">
                                    {String.fromCharCode(65 + oIdx)}.
                                  </span>
                                  <span className="flex-1">{opt}</span>
                                  {hasAnswered && isRightOption && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                                  )}
                                  {hasAnswered && isPicked && !isRightOption && (
                                    <XCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                                  )}
                                </button>
                              );
                            })}
                          </div>

                          {hasAnswered && (
                            <div
                              className={`p-2 rounded-lg text-[11px] leading-relaxed border ${
                                isCorrect
                                  ? 'bg-emerald-50/70 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-950 dark:text-emerald-200'
                                  : 'bg-rose-50/70 dark:bg-rose-950/40 border-rose-200 dark:border-rose-800 text-rose-950 dark:text-rose-200'
                              }`}
                            >
                              <div className="font-bold mb-0.5">
                                {isCorrect ? 'Risposta corretta' : 'Ripasso rapido'}
                              </div>
                              <p>{q.explanation}</p>
                              {q.clinicalPearl && (
                                <p className="mt-1 font-semibold opacity-90">
                                  Perla: {q.clinicalPearl}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })
                  )}
                </div>
              )}
            </div>

            {/* Sticky Drawer Footer */}
            <div className="shrink-0 p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/95 space-y-1.5">
              <button
                type="button"
                onClick={() =>
                  onNavigateToManual(
                    selectedNode.manualLink.lessonNumber,
                    selectedNode.manualLink.sectionId,
                    false
                  )
                }
                className="w-full py-2 px-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <BookOpen className="w-4 h-4 shrink-0" />
                <span>
                  {isSplitModeActive
                    ? `Apri in Colonna B (Cap. ${selectedNode.manualLink.chapterRoman} · Sez. ${selectedNode.manualLink.sectionCode})`
                    : `Apri nel Manuale (Cap. ${selectedNode.manualLink.chapterRoman} · Sez. ${selectedNode.manualLink.sectionCode})`}
                </span>
              </button>

              {!isSplitModeActive && mode === 'modal' && (
                <button
                  type="button"
                  onClick={() =>
                    onNavigateToManual(
                      selectedNode.manualLink.lessonNumber,
                      selectedNode.manualLink.sectionId,
                      true
                    )
                  }
                  className="w-full py-1.5 px-3 rounded-lg bg-white dark:bg-slate-800 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Columns2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Apri Manuale affiancato 50/50</span>
                </button>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* 4. FULLSCREEN EXPAND OVERLAY FOR INTERACTIVE SCHEMES */}
      <VisualSimulatorOverlay
        simulatorId={expandedSimulatorId}
        onClose={() => setExpandedSimulatorId(null)}
      />

      {/* 5. LIGHTBOX FOR HIGH-RESOLUTION SCIENTIFIC ILLUSTRATIONS */}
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
      aria-label="Mappa Concettuale Anatomica di Immunologia e Immunopatologia"
      className="master-atlas-dialog fixed inset-0 z-50 w-screen h-[100dvh] bg-slate-50 dark:bg-slate-950 flex flex-col overflow-hidden"
    >
      {shellContent}
    </main>
  );
};
