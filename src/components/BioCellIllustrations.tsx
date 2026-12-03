/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * LIBRERIA DI ILLUSTRAZIONI BIOLOGICHE & CELLULARI SVG NATIVE
 * Vettori nitidi a qualsiasi zoom (50%-150%), leggibili su temi Chiaro, Seppia, Slate e Notte.
 * Rappresenta cellule immunitarie, barriere anatomiche e complessi molecolari chiave.
 */

import React from 'react';
import { NodeCategory } from '../data/immunologyCircuitData';

export type BioIllustrationType =
  | 'epithelium'
  | 'dc'
  | 'macrophage'
  | 'neutrophil'
  | 'nk'
  | 'tcell'
  | 'bcell'
  | 'plasmacell'
  | 'mastcell'
  | 'antibody'
  | 'mhc'
  | 'complement_cascade'
  | 'complement_mac'
  | 'checkpoint'
  | 'virus'
  | 'tumor_cart'
  | 'organ_lymph'
  | 'dna_vdj'
  | 'microbiota'
  | 'vaccine';

interface BioCellIllustrationProps {
  type: BioIllustrationType;
  className?: string;
  accentColor?: string;
}

/**
 * Mappa automaticamente ogni nodo del database alla sua illustrazione biologica più pertinente.
 */
export function getIllustrationTypeForNode(
  nodeId: string,
  category: NodeCategory
): BioIllustrationType {
  // Mappatura specifica per massima fedeltà biologica
  if (nodeId.includes('barrier') || nodeId.includes('mcells') || nodeId.includes('pigr')) {
    return 'epithelium';
  }
  if (nodeId.includes('dc') || nodeId.includes('cross-pres')) {
    return 'dc';
  }
  if (nodeId.includes('tlr4') || nodeId.includes('nlrp3') || nodeId.includes('trained')) {
    return 'macrophage';
  }
  if (nodeId.includes('cd18') || nodeId.includes('nox2')) {
    return 'neutrophil';
  }
  if (nodeId.includes('nk') || nodeId.includes('fcgr3a')) {
    return 'nk';
  }
  if (nodeId.includes('cgas') || nodeId.includes('hiv')) {
    return 'virus';
  }
  if (nodeId.includes('rag') || nodeId.includes('les-xist') || nodeId.includes('scid')) {
    return 'dna_vdj';
  }
  if (nodeId.includes('prebcr') || nodeId.includes('gc-aid') || nodeId.includes('ti-b1')) {
    return 'bcell';
  }
  if (nodeId.includes('tfh-bmem') || nodeId.includes('fcrn-mabs')) {
    return 'plasmacell';
  }
  if (nodeId.includes('mhc') || nodeId.includes('allo') || nodeId.includes('rejection')) {
    return 'mhc';
  }
  if (nodeId.includes('thymus') || nodeId.includes('hsc') || nodeId.includes('hev') || nodeId.includes('s1p') || nodeId.includes('progenitors') || nodeId.includes('homing')) {
    return 'organ_lymph';
  }
  if (nodeId.includes('mac-cd55')) {
    return 'complement_mac';
  }
  if (nodeId.includes('c1q') || nodeId.includes('c3bbb') || nodeId.includes('comp-')) {
    return 'complement_cascade';
  }
  if (nodeId.includes('fcgr2b') || nodeId.includes('cd28-ctla4') || nodeId.includes('pd1') || nodeId.includes('treg') || nodeId.includes('fas')) {
    return 'checkpoint';
  }
  if (nodeId.includes('type1') || nodeId.includes('mast')) {
    return 'mastcell';
  }
  if (nodeId.includes('type2') || nodeId.includes('type3')) {
    return 'antibody';
  }
  if (nodeId.includes('microbiota')) {
    return 'microbiota';
  }
  if (nodeId.includes('vaccine')) {
    return 'vaccine';
  }
  if (nodeId.includes('immunoediting') || nodeId.includes('cart')) {
    return 'tumor_cart';
  }
  if (
    nodeId.includes('tcr') ||
    nodeId.includes('calcineurin') ||
    nodeId.includes('cd40l') ||
    nodeId.includes('th') ||
    nodeId.includes('ctl') ||
    nodeId.includes('type4')
  ) {
    return 'tcell';
  }

  // Fallback coerente per categoria
  switch (category) {
    case 'organ':
      return 'organ_lymph';
    case 'sensor':
      return 'macrophage';
    case 'receptor':
      return 'mhc';
    case 'checkpoint':
      return 'checkpoint';
    case 'effector':
      return 'tcell';
    case 'pathology':
      return 'tumor_cart';
    default:
      return 'bcell';
  }
}

export const BioCellIllustration: React.FC<BioCellIllustrationProps> = ({
  type,
  className = 'w-9 h-9',
  accentColor = '#10b981'
}) => {
  switch (type) {
    case 'epithelium':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Strato di 3 cellule epiteliali a mattoncino con nuclei ovali e ciglia/muco */}
          <path d="M4 12 Q11 8 18 12 T32 12 T40 12" fill="none" stroke="#38bdf8" strokeWidth="1.6" strokeDasharray="2 2" />
          <rect x="4" y="15" width="11" height="19" rx="2.5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
          <rect x="16.5" y="15" width="11" height="19" rx="2.5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
          <rect x="29" y="15" width="11" height="19" rx="2.5" fill="#fef3c7" stroke="#d97706" strokeWidth="1.4" />
          <ellipse cx="9.5" cy="24.5" rx="2.7" ry="4" fill="#b45309" opacity="0.75" />
          <ellipse cx="22" cy="24.5" rx="2.7" ry="4" fill="#b45309" opacity="0.75" />
          <ellipse cx="34.5" cy="24.5" rx="2.7" ry="4" fill="#b45309" opacity="0.75" />
          <line x1="3" y1="36.5" x2="41" y2="36.5" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'dc':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Cellula Dendritica stellata con prolungamenti ramificati e recettore MHC */}
          <path
            d="M22 4 L25 14 L34 8 L29 18 L40 21 L30 25 L36 35 L25 30 L22 40 L18 30 L8 35 L14 25 L4 21 L15 18 L10 8 L19 14 Z"
            fill="#c7d2fe"
            stroke="#4f46e5"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <ellipse cx="22" cy="22" rx="6" ry="5" fill="#4338ca" opacity="0.82" />
          <circle cx="34" cy="14" r="2.2" fill="#10b981" />
        </svg>
      );

    case 'macrophage':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Macrofago ameboide con nucleo reniforme e fagosomi/recettori PRR */}
          <path
            d="M12 12 C18 6, 30 7, 35 14 C40 21, 38 32, 30 36 C22 39, 11 36, 8 28 C5 21, 7 15, 12 12 Z"
            fill="#fed7aa"
            stroke="#ea580c"
            strokeWidth="1.5"
          />
          <path
            d="M18 16 C23 15, 27 19, 25 25 C23 29, 17 29, 16 25 C15 22, 19 21, 18 16 Z"
            fill="#9a3412"
            opacity="0.78"
          />
          <circle cx="30" cy="27" r="2.3" fill="#f97316" />
          <circle cx="28" cy="15" r="1.8" fill="#10b981" />
          <circle cx="13" cy="29" r="1.8" fill="#ea580c" opacity="0.65" />
        </svg>
      );

    case 'neutrophil':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Neutrofilo con nucleo plurilobato (3 lobi connessi) e granuli azzurrofili */}
          <circle cx="22" cy="22" r="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
          <circle cx="15.5" cy="19" r="4.2" fill="#1d4ed8" opacity="0.82" />
          <circle cx="24" cy="15.5" r="4" fill="#1d4ed8" opacity="0.82" />
          <circle cx="27.5" cy="25" r="4.2" fill="#1d4ed8" opacity="0.82" />
          <path d="M18 18 L21.5 16.5 M25.5 19 L26.5 22" stroke="#1d4ed8" strokeWidth="2.2" />
          <circle cx="15" cy="29" r="1.4" fill="#0369a1" />
          <circle cx="21" cy="31" r="1.4" fill="#0369a1" />
          <circle cx="31" cy="18" r="1.3" fill="#0369a1" />
        </svg>
      );

    case 'nk':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Cellula NK (Large Granular Lymphocyte) con granuli citotossici perforina/granzimi */}
          <circle cx="22" cy="22" r="16" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
          <circle cx="19" cy="21" r="8.5" fill="#115e59" opacity="0.8" />
          <circle cx="30" cy="16" r="2" fill="#f43f5e" />
          <circle cx="32" cy="23" r="2.2" fill="#f43f5e" />
          <circle cx="28" cy="29" r="1.9" fill="#f59e0b" />
          <path d="M35 12 L40 9" stroke="#0d9488" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'tcell':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Linfocita T con grande nucleo tondo e recettore TCR in superficie */}
          <circle cx="21" cy="23" r="14.5" fill="#d1fae5" stroke="#059669" strokeWidth="1.6" />
          <circle cx="20.5" cy="23.5" r="9.5" fill="#047857" opacity="0.82" />
          {/* TCR dimer */}
          <path d="M31 13 L37 7 M33.5 15.5 L39.5 9.5" stroke="#059669" strokeWidth="2" strokeLinecap="round" />
          <circle cx="38.5" cy="8.5" r="2" fill="#10b981" />
        </svg>
      );

    case 'bcell':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Linfocita B con BCR a forma di Y sulla membrana */}
          <circle cx="20" cy="24" r="14" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.6" />
          <circle cx="19.5" cy="24.5" r="9" fill="#1d4ed8" opacity="0.82" />
          {/* BCR Y-receptor */}
          <path d="M30 14 L34 10 M34 10 L34 5 M34 10 L39 10" stroke="#2563eb" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'plasmacell':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Plasmacellula ovale con nucleo eccentrico "a ruota di carro" e Ig secrete */}
          <ellipse cx="19" cy="24" rx="14" ry="11.5" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="1.6" />
          <circle cx="14" cy="24" r="5.5" fill="#3730a3" opacity="0.85" />
          {/* Archi di reticolo endoplasmatico rugoso */}
          <path d="M22 18 Q27 24 22 30 M25 20 Q29 24 25 28" fill="none" stroke="#6366f1" strokeWidth="1.4" />
          {/* Anticorpi secreti */}
          <path d="M35 12 L35 16 M35 12 L32 9 M35 12 L38 9" stroke="#2563eb" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M38 25 L38 29 M38 25 L35 22 M38 25 L41 22" stroke="#2563eb" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
      );

    case 'mastcell':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Mastocita carico di granuli di istamina + IgE legate a FcεRI */}
          <circle cx="22" cy="23" r="15" fill="#ffe4e6" stroke="#e11d48" strokeWidth="1.6" />
          <circle cx="16" cy="18" r="2.6" fill="#be123c" />
          <circle cx="25" cy="16" r="2.8" fill="#e11d48" />
          <circle cx="29" cy="24" r="2.6" fill="#be123c" />
          <circle cx="19" cy="28" r="2.8" fill="#e11d48" />
          <circle cx="25" cy="30" r="2.2" fill="#f43f5e" />
          <circle cx="13" cy="25" r="2.1" fill="#f43f5e" />
          {/* IgE on top */}
          <path d="M22 8 L22 4 M22 5 L18 2 M22 5 L26 2" stroke="#9f1239" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );

    case 'antibody':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Immunoglobulina a Y (catene pesanti + catene leggere + ponte disolfuro) */}
          <path d="M22 38 L22 21 L11 10 M22 21 L33 10" fill="none" stroke="#2563eb" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 19 L7 12 M30 19 L37 12" fill="none" stroke="#60a5fa" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="19" y1="24" x2="25" y2="24" stroke="#f59e0b" strokeWidth="2" />
          <circle cx="9" cy="8" r="2.5" fill="#10b981" />
          <circle cx="35" cy="8" r="2.5" fill="#10b981" />
        </svg>
      );

    case 'mhc':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Membrana + Tasca MHC con peptide antigenico alloggiato */}
          <line x1="5" y1="35" x2="39" y2="35" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M14 35 L14 19 C14 13, 30 13, 30 19 L30 35"
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path d="M11 16 C11 22, 33 22, 33 16" fill="none" stroke="#4f46e5" strokeWidth="3.2" strokeLinecap="round" />
          {/* Peptide nella tasca */}
          <rect x="16" y="10.5" width="12" height="5" rx="2.5" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
        </svg>
      );

    case 'complement_cascade':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Clivaggio enzimatico proteolitico a cascata (frammento 'a' solubile + 'b' opsonizzante) */}
          <circle cx="22" cy="11" r="6" fill="#fef3c7" stroke="#d97706" strokeWidth="1.6" />
          <path d="M22 17 L13 28 M22 17 L31 28" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="32" r="5" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
          <circle cx="32" cy="32" r="6" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
          <text x="12" y="34.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#1d4ed8">a</text>
          <text x="32" y="34.5" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#047857">b</text>
        </svg>
      );

    case 'complement_mac':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Poro litico MAC (anello cilindrico C9 inserito nel doppio strato lipidico) */}
          <line x1="3" y1="20" x2="12" y2="20" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="3" y1="26" x2="12" y2="26" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="32" y1="20" x2="41" y2="20" stroke="#94a3b8" strokeWidth="2.5" />
          <line x1="32" y1="26" x2="41" y2="26" stroke="#94a3b8" strokeWidth="2.5" />
          {/* Cilindro C9 */}
          <rect x="13" y="12" width="18" height="20" rx="4" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
          <ellipse cx="22" cy="12" rx="9" ry="3.2" fill="#fca5a5" stroke="#dc2626" strokeWidth="1.5" />
          <path d="M22 6 L22 38" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
      );

    case 'checkpoint':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Scudo freno inibitorio / Checkpoint CTLA-4 · PD-1 · FOXP3 */}
          <path
            d="M22 5 L36 11 V23 C36 31 29.5 36.5 22 39.5 C14.5 36.5 8 31 8 23 V11 Z"
            fill="#ffe4e6"
            stroke="#e11d48"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1="15" y1="22" x2="29" y2="22" stroke="#be123c" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'virus':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Particella virale icosaedrica con spike proteici */}
          <circle cx="22" cy="22" r="10.5" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.8" />
          <polygon points="22,15 28,18.5 28,25.5 22,29 16,25.5 16,18.5" fill="#ef4444" opacity="0.55" />
          <path d="M22 6 V11 M22 33 V38 M6 22 H11 M33 22 H38 M11 11 L14.5 14.5 M29.5 29.5 L33 33 M33 11 L29.5 14.5 M14.5 29.5 L11 33" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'tumor_cart':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Cellula tumorale irregolare agganciata da recettore CAR */}
          <path
            d="M11 16 C9 9, 20 7, 26 11 C34 8, 39 18, 34 26 C38 33, 27 38, 19 34 C11 37, 6 26, 11 16 Z"
            fill="#f3e8ff"
            stroke="#9333ea"
            strokeWidth="1.6"
          />
          <ellipse cx="22" cy="23" rx="6.5" ry="5" fill="#7e22ce" opacity="0.72" />
          <circle cx="33" cy="12" r="3" fill="#ef4444" />
        </svg>
      );

    case 'organ_lymph':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Linfonodo reniforme con follicoli corticali e vasi afferenti/efferenti */}
          <path
            d="M14 10 C25 7, 36 13, 36 22 C36 31, 25 37, 14 34 C8 32, 8 26, 12 22 C8 18, 8 12, 14 10 Z"
            fill="#e0e7ff"
            stroke="#4f46e5"
            strokeWidth="1.7"
          />
          <circle cx="24" cy="16" r="3.4" fill="#818cf8" opacity="0.85" />
          <circle cx="29" cy="23" r="3.2" fill="#818cf8" opacity="0.85" />
          <circle cx="22" cy="28" r="3.2" fill="#818cf8" opacity="0.85" />
          <path d="M5 22 H12" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'dna_vdj':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Segmenti genici V-D-J / doppia elica */}
          <rect x="5" y="17" width="9" height="10" rx="2" fill="#dbeafe" stroke="#2563eb" strokeWidth="1.5" />
          <rect x="17.5" y="17" width="9" height="10" rx="2" fill="#fef3c7" stroke="#d97706" strokeWidth="1.5" />
          <rect x="30" y="17" width="9" height="10" rx="2" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
          <line x1="14" y1="22" x2="17.5" y2="22" stroke="#64748b" strokeWidth="1.8" />
          <line x1="26.5" y1="22" x2="30" y2="22" stroke="#64748b" strokeWidth="1.8" />
          <text x="9.5" y="24.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#1d4ed8">V</text>
          <text x="22" y="24.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#b45309">D</text>
          <text x="34.5" y="24.5" textAnchor="middle" fontSize="7" fontWeight="800" fill="#047857">J</text>
        </svg>
      );

    case 'microbiota':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Batteri commensali intestinali + metaboliti SCFA */}
          <rect x="7" y="14" width="14" height="6.5" rx="3.2" transform="rotate(-18 14 17)" fill="#ccfbf1" stroke="#0d9488" strokeWidth="1.5" />
          <rect x="21" y="23" width="15" height="6.5" rx="3.2" transform="rotate(14 28 26)" fill="#d1fae5" stroke="#059669" strokeWidth="1.5" />
          <circle cx="15" cy="31" r="3.5" fill="#99f6e4" stroke="#0f766e" strokeWidth="1.4" />
          <circle cx="31" cy="13" r="2.4" fill="#10b981" />
        </svg>
      );

    case 'vaccine':
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          {/* Nanoparticella lipidica mRNA-LNP */}
          <circle cx="22" cy="22" r="15" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.7" strokeDasharray="3 1.5" />
          <circle cx="22" cy="22" r="11" fill="#bae6fd" opacity="0.5" />
          <path d="M13 22 Q17 16 22 22 T31 22" fill="none" stroke="#0369a1" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 44 44" className={className} aria-hidden="true">
          <circle cx="22" cy="22" r="14" fill="none" stroke={accentColor} strokeWidth="2" />
        </svg>
      );
  }
};
