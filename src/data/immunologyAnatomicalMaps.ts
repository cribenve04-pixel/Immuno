/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * MODELLO SPAZIALE PER LE DUE GRANDI LAVAGNE CONCETTUALI ANATOMICHE ZOOMABILI
 * 1. Tavola 1 — Immunologia Generale (Cap. 0–V · 5 Compartimenti Anatomici · 43 Tappe)
 * 2. Tavola 2 — Immunopatologia & Terapia (Cap. VI–VIII · 4 Isole Cliniche · 15 Tappe)
 *
 * Ogni compartimento raggruppa i 58 nodi in RAMI PARALLELI ORGANICI (zero liste piatte),
 * integra illustrazioni scientifiche ad alta risoluzione, disegni anatomici SVG di sfondo,
 * anteprime live grandi degli schemi interattivi e riassuntini schematici a punti con [[cloze]].
 */

import type { SignalEdgeType } from './immunologyCircuitData';
import type { VisualSimulatorId } from '../components/VisualSimulatorOverlay';
import type { ImageAssetKey } from './imageAssets';
import {
  MASTER_BOARDS,
  MasterBoardId,
  MasterStepItem
} from './immunologyMasterBoards';

export type AnatomicalBackdropType =
  | 'marrow-thymus'
  | 'epithelium-tissue'
  | 'blood-vessel'
  | 'lymph-node'
  | 'complement-mucosa'
  | 'hypersensitivity'
  | 'autoimmunity'
  | 'transplants'
  | 'onco-pid';

export interface ConceptBranch {
  id: string;
  title: string;
  subtitle: string;
  accent: 'emerald' | 'sky' | 'indigo' | 'purple' | 'amber' | 'rose' | 'teal';
  /** Nodi in sequenza dentro questo ramo (collegati con frecce esplicite) */
  nodeIds: string[];
  /** Eventuali etichette di freccia personalizzate tra nodi consecutivi del ramo */
  stepArrows?: Record<string, { label: string; type?: SignalEdgeType }>;
}

export interface AnatomicalCompartment {
  id: string;
  number: number;
  shortNavLabel: string;
  anatomyZoneLabel: string;
  title: string;
  chaptersLabel: string;
  objective: string;
  tone: 'emerald' | 'sky' | 'indigo' | 'purple' | 'amber' | 'rose' | 'teal';
  backdrop: AnatomicalBackdropType;
  /** Mini-introduzione orientativa "Il Problema e la Soluzione in 3 righe" */
  problemSolution: {
    problem: string;
    solution: string;
    outcome: string;
  };
  /** Intestazione esplicita di biforcazione che spiega perché il flusso si divide in rami paralleli */
  bifurcationHeader: {
    title: string;
    reason: string;
  };
  /** Illustrazione scientifica principale che apre il compartimento */
  primaryImage: ImageAssetKey;
  primaryImageCaption: string;
  /** Eventuale seconda illustrazione scientifica visiva del compartimento */
  secondaryImage?: ImageAssetKey;
  secondaryImageCaption?: string;
  /** Eventuali nodi hub di ingresso prima della biforcazione in rami paralleli */
  hubNodeIds?: string[];
  hubBranchingLabel?: string;
  /** Rami paralleli organici disposti fianco a fianco nella lavagna */
  branches: ConceptBranch[];
  /** Riassuntino schematico a punti (supporta [[termini]] per Ripasso Attivo) */
  bulletSummary: string[];
  /** Perla chiave per l'esame orale (supporta [[termini]] per Ripasso Attivo) */
  examPearl: string;
  /** Schemi interattivi dei capitoli mostrati dal vivo nell'anteprima grande */
  embeddedSimulators: VisualSimulatorId[];
  defaultSimulatorId: VisualSimulatorId;
  /** Freccia anatomica di collegamento al compartimento successivo */
  bridgeToNext?: {
    label: string;
    type: SignalEdgeType;
  };
}

export interface AnatomicalWhiteboardDefinition {
  id: MasterBoardId;
  title: string;
  shortLabel: string;
  chaptersRange: string;
  subtitle: string;
  compartments: AnatomicalCompartment[];
}

/**
 * Mappa diretta nodeId -> MasterStepItem (sigla sempre espansa, compartimento, ruolo/obiettivo, passo)
 * derivata da MASTER_BOARDS per garantire coerenza 100% su tutti i 58 nodi.
 */
export const MASTER_STEP_BY_NODE_ID: Record<string, MasterStepItem> = (() => {
  const map: Record<string, MasterStepItem> = {};
  for (const board of Object.values(MASTER_BOARDS)) {
    for (const band of board.bands) {
      for (const step of band.steps) {
        map[step.nodeId] = step;
      }
    }
  }
  return map;
})();

// ============================================================================
// TAVOLA 1: LAVAGNA CONCETTUALE ANATOMICA — IMMUNOLOGIA GENERALE (CAP. 0 → V)
// ============================================================================

export const IMMUNOLOGY_ANATOMICAL_WHITEBOARD: AnatomicalWhiteboardDefinition = {
  id: 'immunology',
  title: 'Mappa Concettuale Anatomica — Immunologia Generale',
  shortLabel: '1. Immunologia (Cap. 0–V)',
  chaptersRange: 'Cap. 0 → Cap. V · 5 Compartimenti Anatomici · 43 Tappe',
  subtitle:
    'Dall’origine delle cellule nel Midollo Osseo e Timo alla difesa nell’Epitelio e Tessuto, al passaggio nel Vaso Sanguigno fino al Linfonodo, al Complemento e alle Mucose.',
  compartments: [
    // ------------------------------------------------------------------------
    // COMPARTIMENTO 1: MIDOLLO OSSEO & TIMO (ORGANI PRIMARI)
    // ------------------------------------------------------------------------
    {
      id: 'comp-marrow-thymus',
      number: 1,
      shortNavLabel: '1. Midollo & Timo',
      anatomyZoneLabel: 'COMPARTIMENTO 1 · ORGANI LINFOIDI PRIMARI (MIDOLLO OSSEO & TIMO)',
      title: 'Origine Emopoietica, Ricombinazione V(D)J, Selezione Timica & Circolazione',
      chaptersLabel: 'Capitolo 0 (Sez. 0.1–0.6) + Capitolo II (Sez. 2.1, 2.7)',
      objective:
        'Qui nascono tutte le cellule immunitarie, si generano i recettori casuali BCR/TCR (V(D)J), si eliminano i cloni autoreattivi nel Timo e i linfociti maturi partono verso i linfonodi.',
      tone: 'teal',
      backdrop: 'marrow-thymus',
      problemSolution: {
        problem:
          'L’organismo deve produrre milioni di cellule diverse capaci di riconoscere patogeni mai visti prima, senza però creare linfociti che attacchino i propri tessuti.',
        solution:
          'Nel Midollo Osseo le staminali si differenziano e assemblano recettori casuali (V(D)J); i linfociti B si controllano via Pre-BCR/BTK, mentre i T migrano nel Timo per la doppia selezione (cTEC e mTEC/AIRE).',
        outcome:
          'Escono solo cellule mature e sicure che iniziano a pattugliare i linfonodi entrando via venule HEV (CD62L/CCR7) e uscendo via gradiente S1P.'
      },
      bifurcationHeader: {
        title: 'Perché il percorso si divide in 3 binari paralleli negli Organi Primari',
        reason:
          'Dalla stessa nicchia midollare partono tre processi coordinati: produzione delle linee innate/linfoidi (Ramo A), costruzione e collaudo dei recettori B nel Midollo vs T nel Timo (Ramo B), e messa in circolo verso i linfonodi (Ramo C).'
      },
      primaryImage: 'lymphoidHistology',
      primaryImageCaption: 'Architettura microscopica degli organi linfoidi e nicchie di maturazione',
      secondaryImage: 'bCellCheckpoints',
      secondaryImageCaption: 'Checkpoint di maturazione del linfocita B (Pre-BCR, BTK e tolleranza)',
      branches: [
        {
          id: 'branch-hematopoiesis',
          title: 'Ramo A · Nicchia Midollare & Emopoiesi',
          subtitle: 'Staminali HSC → Linee Linfoide / Mieloide & Memoria Innata',
          accent: 'teal',
          nodeIds: ['n0-hsc-cxcl12', 'n0-progenitors', 'n0-trained-immunity'],
          stepArrows: {
            'n0-hsc-cxcl12': {
              label: 'Segnali di crescita e fattori trascrizionali spingono la staminale a scegliere tra linea Linfoide (CLP) e Mieloide (CMP)',
              type: 'activates'
            },
            'n0-progenitors': {
              label: 'L’esposizione a stimoli microbici (BCG, β-glucani) riprogramma epigeneticamente i progenitori mieloidi',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-vdj-thymus',
          title: 'Ramo B · Generazione Recettori V(D)J & Selezione',
          subtitle: 'RAG1/2 → Pre-BCR/BTK (Midollo) & Selezione Timica AIRE (Timo)',
          accent: 'indigo',
          nodeIds: ['n2-rag-vdj', 'n2-prebcr-btk', 'n2-thymus-aire'],
          stepArrows: {
            'n2-rag-vdj': {
              label: 'Riarrangiata la catena pesante μ nel Midollo Osseo, il pre-B testa il recettore assemblando il Pre-BCR (chinasi BTK)',
              type: 'activates'
            },
            'n2-prebcr-btk': {
              label: 'In parallelo, i progenitori destinati alla linea T migrano nel Timo per superare selezione positiva (cTEC) e negativa (mTEC/AIRE)',
              type: 'bridge'
            }
          }
        },
        {
          id: 'branch-trafficking',
          title: 'Ramo C · Ingresso & Uscita dai Linfonodi',
          subtitle: 'Venule HEV (CD62L/CCR7) ↔ Egresso via gradiente S1P/S1PR1',
          accent: 'sky',
          nodeIds: ['n0-hev-homing', 'n0-s1p-egress'],
          stepArrows: {
            'n0-hev-homing': {
              label: 'Se nel linfonodo non incontra il proprio antigene, il linfocita riaccende S1PR1 ed esce verso il circolo per pattugliare altri organi',
              type: 'activates'
            }
          }
        }
      ],
      bulletSummary: [
        'Nel [[Midollo Osseo]] la nicchia [[CXCL12 / CXCR4]] trattiene le staminali HSC; la linea [[CLP]] genera B, T e NK, mentre [[CMP]] genera fagociti e granulociti.',
        'La [[Ricombinazione V(D)J]] (enzimi [[RAG1/RAG2]] + [[TdT]]) crea milioni di recettori diversi prima ancora di incontrare i microbi; difetti di [[BTK]] causano Agammaglobulinemia di Bruton.',
        'Nel [[Timo]] la selezione positiva verifica il riconoscimento dell’MHC ([[cTEC]]) e la selezione negativa elimina i T autoreattivi grazie al fattore [[AIRE]] ([[mTEC]]).',
        'I linfociti naïve entrano nei linfonodi tramite [[Venule HEV]] ([[L-Selectina + CCR7]]) ed escono nella linfa efferente tramite [[S1P / S1PR1]] (bloccato da [[Fingolimod]]).'
      ],
      examPearl:
        'Regola d’oro per l’orale: [[Ingresso]] nel linfonodo = [[CD62L + CCR7]] (HEV); [[Uscita]] = gradiente [[S1P / S1PR1]] (se attivato, [[CD69]] blocca S1PR1 per trattenere il linfocita nel linfonodo).',
      embeddedSimulators: ['trafficking', 'vdj', 'thymus', 'bcr-btk'],
      defaultSimulatorId: 'trafficking',
      bridgeToNext: {
        label: 'Le cellule innate e sentinelle popolano Epitelio e Tessuti periferici pronte al primo contatto con i patogeni',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // COMPARTIMENTO 2: EPITELIO & TESSUTO INFIAMMATO (IMMUNITÀ INNATA & ANTIVIRALE)
    // ------------------------------------------------------------------------
    {
      id: 'comp-epithelium-tissue',
      number: 2,
      shortNavLabel: '2. Epitelio & Tessuto',
      anatomyZoneLabel: 'COMPARTIMENTO 2 · EPITELIO DI BARRIERA & TESSUTO INFIAMMATO (IMMUNITÀ INNATA)',
      title: 'Prima Linea: Barriere, Sensori PRR/TLR, Inflammasoma, Fagociti & Difesa Antivirale',
      chaptersLabel: 'Capitolo I (Sez. 1.1–1.7)',
      objective:
        'Bloccare immediatamente batteri, funghi e virus nel tessuto danneggiato (minuti/ore) tramite recettori innati (TLR, NLRP3, cGAS-STING), fagocitosi (ROS/NETs), Interferoni-I e Cellule NK.',
      tone: 'emerald',
      backdrop: 'epithelium-tissue',
      problemSolution: {
        problem:
          'I microbi si replicano in pochi minuti appena superano cute o mucose, mentre l’immunità adattativa impiega giorni per organizzarsi.',
        solution:
          'Le cellule sentinella usano recettori fissi (TLR, NLRP3, cGAS-STING) per suonare subito l’allarme, arruolando neutrofili (ROS/NETs) contro i batteri e Interferoni-I + cellule NK contro i virus.',
        outcome:
          'L’infezione viene contenuta sul posto nelle prime ore e le citochine infiammatorie preparano il ponte verso il linfonodo.'
      },
      bifurcationHeader: {
        title: 'Perché la prima linea innata si divide in 3 moduli specializzati',
        reason:
          'Lo stesso tessuto deve affrontare minacce diverse: allarme molecolare infiammatorio (Ramo A), distruzione fisica di batteri e funghi extracellulari (Ramo B), e blocco rapido dei virus intracellulari (Ramo C).'
      },
      primaryImage: 'tlrMyd88TrifPathway',
      primaryImageCaption: 'Segnalazione TLR di membrana (via MyD88 → NF-κB) vs endosoma (via TRIF → IRF3/IFN-β)',
      secondaryImage: 'neutrophilNets',
      secondaryImageCaption: 'Neutrofilo: Burst Ossidativo (NOX2/MPO) ed estrusione delle Trappole Extracellulari (NETs)',
      branches: [
        {
          id: 'branch-prr-inflammasome',
          title: 'Ramo A · Barriere, TLR & Inflammasoma',
          subtitle: 'Cute/Mucose → TLR4 (MyD88/TRIF) → NLRP3 (IL-1β & Piroptosi)',
          accent: 'emerald',
          nodeIds: ['nx-barrier-amps', 'n1-tlr4-myd88', 'n1-nlrp3-pyroptosis'],
          stepArrows: {
            'nx-barrier-amps': {
              label: 'Rotta la barriera epiteliale, i PAMP microbici e i DAMP tissutali accendono i sensori TLR sui macrofagi',
              type: 'activates'
            },
            'n1-tlr4-myd88': {
              label: 'NF-κB fornisce il Segnale 1 (pro-IL-1β); lo stress cellulare (efflusso K⁺/cristalli) assembla l’inflammasoma NLRP3',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-phagocytes-nets',
          title: 'Ramo B · Uccisione Batterica (ROS & NETosi)',
          subtitle: 'Burst Ossidativo NOX2/MPO & Rete Extracellulare di DNA (NETs)',
          accent: 'amber',
          nodeIds: ['n1-nox2-netosis']
        },
        {
          id: 'branch-antiviral-nk',
          title: 'Ramo C · Difesa Antivirale & Cellule NK',
          subtitle: 'cGAS-STING / RIG-I → Interferoni-I (ISG) → Cellule NK (Missing-Self)',
          accent: 'sky',
          nodeIds: ['n1-cgas-ifn1', 'n1-nk-missing-self'],
          stepArrows: {
            'n1-cgas-ifn1': {
              label: 'Gli Interferoni-I e l’IL-12 potenziano la citotossicità delle Cellule NK pronte a eliminare cellule senza MHC-I',
              type: 'activates'
            }
          }
        }
      ],
      bulletSummary: [
        'Prima linea: epitelio integro + peptidi antimicrobici ([[Defensine]], [[Catelicidine LL-37]], [[Lisozima]]).',
        'I [[TLR]] riconoscono [[PAMP]] microbici e [[DAMP]] da danno tissutale: via [[MyD88]] → [[NF-κB]] (TNF-α, IL-1β, IL-6); via [[TRIF]] (TLR3/TLR4 endosomale) → [[IRF3]] (IFN-β).',
        'L’[[Inflammasoma NLRP3]] attiva [[Caspasi-1]] che matura [[IL-1β / IL-18]] e taglia [[Gasdermina D]] provocando [[Piroptosi]] infiammatoria.',
        'I neutrofili uccidono con [[Burst Ossidativo (NOX2/MPO)]] (difetto = [[CGD]]) e con [[NETosi]] (enzima [[PAD4]]). Contro i virus: [[cGAS-STING]] / [[RIG-I]] → [[IFN-I]] (stato antivirale [[PKR / OAS]]) e [[Cellule NK]] (regola del [[Missing-Self]]).'
      ],
      examPearl:
        'Differenza chiave all’esame: le [[Cellule NK]] uccidono proprio le cellule che [[spengono MHC-I]] per nascondersi dai CTL CD8+ (manca il segnale inibitorio sui recettori [[KIR]]).',
      embeddedSimulators: ['tlr', 'inflammasome', 'netosis', 'ros', 'antiviral', 'nk'],
      defaultSimulatorId: 'tlr',
      bridgeToNext: {
        label: 'TNF-α e IL-1β attivano l’endotelio del Vaso Sanguigno (reclutamento leucociti) e fanno maturare la Cellula Dendritica',
        type: 'activates'
      }
    },

    // ------------------------------------------------------------------------
    // COMPARTIMENTO 3: VASO SANGUIGNO & PONTE DENDRITICO (SANGUE → LINFONODO)
    // ------------------------------------------------------------------------
    {
      id: 'comp-blood-dendritic',
      number: 3,
      shortNavLabel: '3. Sangue & MHC',
      anatomyZoneLabel: 'COMPARTIMENTO 3 · VASO SANGUIGNO & PONTE DENDRITICO (SANGUE → LINFONODO)',
      title: 'Extravasazione Vascolare, Processazione Antigenica MHC-I / MHC-II & Migrazione DC',
      chaptersLabel: 'Capitolo I (Sez. 1.4) + Capitolo II (Sez. 2.4–2.6)',
      objective:
        'Portare i leucociti dal sangue nel focolaio infetto (Extravasazione) e trasportare l’antigene processato su MHC-I e MHC-II fino al Linfonodo tramite la Cellula Dendritica matura.',
      tone: 'indigo',
      backdrop: 'blood-vessel',
      problemSolution: {
        problem:
          'I rinforzi (neutrofili e monociti) scorrono veloci nel sangue e i linfociti T nel linfonodo non sanno ancora quale patogeno sia entrato né dove si trovi (dentro o fuori la cellula).',
        solution:
          'L’endotelio attivato frena i leucociti nel focolaio (Extravasazione), mentre la Cellula Dendritica spezzetta il patogeno caricandolo su MHC-I (se citosolico) o MHC-II (se fagocitato) e corre al linfonodo.',
        outcome:
          'I linfociti T ricevono l’identikit esatto del nemico su MHC-I (per i CD8+) o MHC-II (per i CD4+), trasformando l’allarme innato in attacco adattativo.'
      },
      bifurcationHeader: {
        title: 'Perché il ponte Sangue → Linfonodo si divide in 3 binari',
        reason:
          'Mentre il vaso recluta rinforzi nel tessuto e la DC migra (Ramo A), l’antigene viene smistato su due binari distinti in base a dove vive il patogeno: MHC-I per i patogeni citosolici/virus (Ramo B) vs MHC-II per i patogeni extracellulari fagocitati (Ramo C).'
      },
      primaryImage: 'mhc1VsMhc2Pathways',
      primaryImageCaption: 'Confronto diretto: Via Endogena MHC-I (Proteasoma/TAP → CD8+) vs Via Esogena MHC-II (CLIP/HLA-DM → CD4+)',
      secondaryImage: 'crossPresAndSuperantigen',
      secondaryImageCaption: 'Cross-Presentazione della Cellula Dendritica cDC1 (esogeno → MHC-I) e meccanismo dei Superantigeni',
      branches: [
        {
          id: 'branch-extravasation',
          title: 'Ramo A · Extravasazione dal Vaso Sanguigno',
          subtitle: 'Rolling (Selectine) → Chemochine → Arresto (LFA-1/ICAM-1) → Diapedesi',
          accent: 'rose',
          nodeIds: ['n1-cd18-extravasation', 'nx-dc-migration'],
          stepArrows: {
            'n1-cd18-extravasation': {
              label: 'Mentre i neutrofili entrano nel focolaio, la Cellula Dendritica matura (CCR7+, B7+) e parte nei linfatici verso il linfonodo',
              type: 'bridge'
            }
          }
        },
        {
          id: 'branch-mhc-class1',
          title: 'Ramo B · Via Endogena MHC-I (→ T CD8+)',
          subtitle: 'Proteine Citosoliche → Proteasoma → TAP → MHC-I (+ Cross-Presentazione)',
          accent: 'sky',
          nodeIds: ['n2-mhc1-tap', 'n2-cross-pres'],
          stepArrows: {
            'n2-mhc1-tap': {
              label: 'Quando il virus o il tumore non infetta direttamente la DC, le cDC1 deviano antigeni fagocitati su MHC-I (Cross-Presentazione)',
              type: 'bridge'
            }
          }
        },
        {
          id: 'branch-mhc-class2',
          title: 'Ramo C · Via Esogena MHC-II (→ T CD4+)',
          subtitle: 'Fagolisosoma → Catena Invariante (Ii/CLIP) → HLA-DM → MHC-II',
          accent: 'purple',
          nodeIds: ['n2-mhc2-hladm']
        }
      ],
      bulletSummary: [
        'Extravasazione in 4 tappe: [[Rolling]] (Selectine E/P + sLeX) → [[Attivazione]] (CXCL8) → [[Arresto Stabile]] (Integrina [[LFA-1 / CD18]] + ICAM-1; difetto = [[LAD-1]]) → [[Diapedesi]] (PECAM-1/CD31).',
        '[[MHC Classe I]] (su tutte le cellule nucleate, tasca chiusa 8–10 aa): carica peptidi citosolici via [[Proteasoma]] e trasportatore [[TAP]] → presenta ai [[T CD8+]].',
        '[[MHC Classe II]] (solo su APC professionali: DC, Macrofagi, B; tasca aperta 13–25 aa): carica peptidi endocitati sostituendo [[CLIP]] grazie a [[HLA-DM]] → presenta ai [[T CD4+]].',
        'La [[Cross-Presentazione]] ([[cDC1]]) permette di attivare i T CD8+ naïve anche contro virus che non infettano direttamente le dendritiche o contro antigeni tumorali.'
      ],
      examPearl:
        'Ricorda la regola del prodotto 8: [[MHC-I]] × [[CD8]] = 8 (antigeni intracellulari/citosolici); [[MHC-II]] × [[CD4]] = 8 (antigeni extracellulari/fagocitati).',
      embeddedSimulators: ['extravasation', 'processing', 'cross-pres', 'dc-maturation'],
      defaultSimulatorId: 'extravasation',
      bridgeToNext: {
        label: 'La Cellula Dendritica matura entra nella zona T del Linfonodo guidata da CCR7 (CCL19/CCL21) e innesca la Risposta Adattativa',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // COMPARTIMENTO 4: LINFONODO & RISPOSTA ADATTATIVA (ALBERO RAMIFICATO A 5 BRACCI)
    // ------------------------------------------------------------------------
    {
      id: 'comp-lymph-node',
      number: 4,
      shortNavLabel: '4. Linfonodo & Adattativa',
      anatomyZoneLabel: 'COMPARTIMENTO 4 · LINFONODO & CENTRO GERMINATIVO (IMMUNITÀ ADATTATIVA)',
      title: 'Sinapsi Immunologica (3 Segnali) → Polarizzazione Th1 / Th2 / Th17 / Tfh / CTL & Anticorpi',
      chaptersLabel: 'Capitolo III (Sez. 3.1–3.7)',
      objective:
        'Attivare selettivamente i cloni T e B specifici per il patogeno e smistare la risposta nel braccio effettore giusto: macrofagi (Th1), eosinofili/IgE (Th2), neutrofili (Th17), anticorpi ad alta affinità (Tfh → B) o lisi cellulare (CTL CD8+).',
      tone: 'purple',
      backdrop: 'lymph-node',
      problemSolution: {
        problem:
          'Nel linfonodo esistono pochissimi linfociti T e B specifici per il patogeno in corso, e una risposta sbagliata (es. anticorpi inutili contro un virus nascosto dentro la cellula) farebbe fallire la difesa.',
        solution:
          'La Sinapsi Immunologica richiede 3 segnali di sicurezza (TCR, CD28/B7 e citochine) per espandere solo il clone giusto e polarizzarlo nel braccio su misura: Th1/CTL, Th2/Th17 oppure Tfh + Centro Germinativo (AID).',
        outcome:
          'Si genera un esercito clonale specializzato (cellule effettrici + anticorpi ad alta affinità + memoria duratura) calibrato sul patogeno.'
      },
      bifurcationHeader: {
        title: 'Biforcazione Effettrice: perché la Sinapsi T si dirama in 4 bracci paralleli',
        reason:
          'In base al tipo di microbo incontrato, il Segnale 3 smista la risposta verso patogeni intracellulari (Braccio 1: Th1 & CTL), parassiti/funghi di barriera (Braccio 2: Th2 & Th17), anticorpi ad alta affinità (Braccio 3: Centro Germinativo) o IgM rapide anti-capsula (Braccio 4: T-Indipendente).'
      },
      primaryImage: 'transplantHlaTolerance',
      primaryImageCaption: 'Sinapsi Immunologica (cSMAC & pSMAC): aggancio MHC-TCR, costimolazione CD28/B7 e adesione LFA-1/ICAM-1',
      secondaryImage: 'bcrAntibodySignaling',
      secondaryImageCaption: 'Attivazione del Linfocita B, cooperazione T-B e secrezione anticorpale',
      hubNodeIds: ['n3-tcr-zap70', 'n3-cd28-ctla4', 'n3-calcineurin-il2', 'n3-th-polarization'],
      hubBranchingLabel:
        'Completati i 3 Segnali nella Sinapsi Immunologica (TCR/ZAP-70 → CD28/B7 → Calcineurina/IL-2 → Polarizzazione), la risposta si divide nei 4 bracci effettori specializzati:',
      branches: [
        {
          id: 'branch-th1-ctl',
          title: 'Braccio 1 · Difesa Intracellulare (Th1 & CTL CD8+)',
          subtitle: 'IL-12 → Th1 (IFN-γ / Macrofagi M1) + CTL CD8+ (Perforina/Granzimi)',
          accent: 'emerald',
          nodeIds: ['nx-th1-axis', 'n3-ctl-perforin'],
          stepArrows: {
            'nx-th1-axis': {
              label: 'L’IL-2 e l’aiuto dei linfociti Th1 licenziano i CTL CD8+ per la lisi mirata delle cellule infette',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-th2-th17',
          title: 'Braccio 2 · Barriere, Elminti & Funghi (Th2 & Th17)',
          subtitle: 'Th2 (IL-4/5/13 → Eosinofili/IgE) · Th17 (IL-17/22 → Neutrofili)',
          accent: 'amber',
          nodeIds: ['nx-th2-th17-axis']
        },
        {
          id: 'branch-humoral-gc',
          title: 'Braccio 3 · Risposta Umorale T-Dipendente (Centro Germinativo)',
          subtitle: 'CD40L/CD40 → Tfh (IL-21) → Zona Scura/Chiara (AID: SHM & Switch Ig)',
          accent: 'purple',
          nodeIds: ['n3-cd40l-cd40', 'nx-tfh-bmem', 'n3-gc-aid'],
          stepArrows: {
            'n3-cd40l-cd40': {
              label: 'L’aggancio CD40L–CD40 insieme a IL-21 dei Tfh organizza il Centro Germinativo nel follicolo B',
              type: 'activates'
            },
            'nx-tfh-bmem': {
              label: 'Nel ciclo Zona Scura/Chiara l’enzima AID guida Ipermutazione Somatica (affinità) e Scambio di Classe',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-ti-bcells',
          title: 'Braccio 4 · Risposta Rapida T-Indipendente',
          subtitle: 'Linfociti B-1 & Zona Marginale (Milza) → IgM rapide anti-polisaccaridi',
          accent: 'sky',
          nodeIds: ['nx-ti-b1-mz']
        }
      ],
      bulletSummary: [
        'I 3 Segnali della Sinapsi T: [[Segnale 1]] = MHC-peptide + TCR (chinasi [[Lck → ZAP-70]]); [[Segnale 2]] = [[CD28 + B7]] (frenato da [[CTLA-4]]; senza Segnale 2 → [[Anergia]]); [[Segnale 3]] = Citochine + [[IL-2]] via [[Calcineurina → NFAT]].',
        'Bussola Th: [[Th1]] (T-bet, IFN-γ → macrofagi/virus), [[Th2]] (GATA-3, IL-4/5/13 → elminti/allergie), [[Th17]] (RORγt, IL-17/22 → funghi/batteri extracellulari), [[Tfh]] (Bcl-6, IL-21 → Centro Germinativo).',
        'Nel [[Centro Germinativo]] l’interazione [[CD40L-CD40]] (difetto = [[Sindrome Iper-IgM]]) attiva l’enzima [[AID]] per Ipermutazione Somatica e Scambio di Classe (IgM → IgG, IgA, IgE).',
        'I [[CTL CD8+]] uccidono per apoptosi con [[Perforina + Granzimi]] e via [[FasL/Fas]]; i linfociti B della [[Zona Marginale]] splenica producono IgM rapide contro batteri capsulati (rischio negli splenectomizzati!).'
      ],
      examPearl:
        'Se manca [[CD40L]] sui T helper (Sindrome da Iper-IgM X-linked) o l’enzima [[AID]] nei B, il paziente produce SOLO [[IgM]] a bassa affinità e non riesce mai a formare IgG, IgA o Centri Germinativi.',
      embeddedSimulators: ['synapse', 'polarization', 'gc', 'class-switch', 'jakstat'],
      defaultSimulatorId: 'synapse',
      bridgeToNext: {
        label: 'Gli anticorpi (IgM, IgG, IgA) e le cellule della memoria escono nel sangue e nelle mucose per attivare Complemento, Recettori Fc e protezione a lungo termine',
        type: 'activates'
      }
    },

    // ------------------------------------------------------------------------
    // COMPARTIMENTO 5: COMPLEMENTO (3 VIE PARALLELE), RECETTORI Fc, MUCOSE & VACCINI
    // ------------------------------------------------------------------------
    {
      id: 'comp-complement-mucosa',
      number: 5,
      shortNavLabel: '5. Complemento & Mucose',
      anatomyZoneLabel: 'COMPARTIMENTO 5 · PLASMA (COMPLEMENTO & FcR), MUCOSE (MALT/IgA) & VACCINI',
      title: 'Cascata del Complemento a 3 Vie, Effettori Anticorpo-Mediati, Mucose & Memoria Vaccinale',
      chaptersLabel: 'Capitolo IV (Sez. 4.1–4.7) + Capitolo V (Sez. 5.1–5.5)',
      objective:
        'Eliminare i patogeni extracellulari nel plasma (Complemento & ADCC), proteggere le superfici mucose senza scatenare infiammazione inutile (IgA secretorie & Microbiota) e fissare la memoria immunitaria con i vaccini.',
      tone: 'sky',
      backdrop: 'complement-mucosa',
      problemSolution: {
        problem:
          'Un anticorpo da solo neutralizza un bersaglio ma non basta a lisare i batteri nel sangue; inoltre le mucose intestinali sono esposte a miliardi di microbi e cibo e non possono infiammarsi di continuo.',
        solution:
          'Nel plasma gli anticorpi reclutano il Complemento (3 vie convergenti su C3b e MAC) e i Recettori Fc (ADCC/FcRn); nelle mucose le IgA secretorie (pIgR) e il microbiota (SCFA) proteggono in modo silenzioso.',
        outcome:
          'I patogeni sistemici vengono distrutti rapidamente, le mucose restano tolleranti e i vaccini fissano in anticipo una memoria pronta per anni.'
      },
      bifurcationHeader: {
        title: 'Perché la fase effettrice umorale si divide in 4 settori operativi',
        reason:
          'I primi due rami mostrano le 3 vie del Complemento che convergono su C3b e poro MAC; il terzo ramo spiega come la coda Fc degli anticorpi attiva o frena le cellule; il quarto copre la difesa pacifica delle mucose (sIgA) e la vaccinologia.'
      },
      primaryImage: 'complementCascadeMac',
      primaryImageCaption: 'Anticorpi IgG/IgM, opsonine C3b e assemblaggio del poro litico MAC (C5b–C9) sulla membrana batterica',
      secondaryImage: 'mucosalIgaVaccines',
      secondaryImageCaption: 'Immunità mucosale intestinale (GALT): transcitosi delle IgA dimeriche via pIgR nel muco luminale',
      branches: [
        {
          id: 'branch-comp-classical-lectin',
          title: 'Via Classica & Via Lectinica (C4b2a)',
          subtitle: 'C1q su IgM/IgG (regolato da C1-INH) · MBL/Ficoline su Mannosio',
          accent: 'indigo',
          nodeIds: ['n4-c1q-c1inh', 'nx-comp-lectin'],
          stepArrows: {
            'n4-c1q-c1inh': {
              label: 'Anche senza anticorpi, la Via Lectinica (MBL/MASP) taglia C4 e C2 convergendo sulla stessa convertasi C4b2a',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-comp-alt-mac',
          title: 'Via Alternativa, C3/C5 Convertasi & Poro MAC',
          subtitle: 'Tick-over C3bBb (Fattore H) → Opsonizzazione C3b → Lisi MAC (C5b-9)',
          accent: 'sky',
          nodeIds: ['n4-c3bbb-fh', 'nx-comp-c3c5', 'n4-mac-cd55-cd59'],
          stepArrows: {
            'n4-c3bbb-fh': {
              label: 'Tutte e tre le vie convergono sul taglio di C3 e C5: nascono opsonine (C3b) e anafilotossine (C3a/C5a)',
              type: 'activates'
            },
            'nx-comp-c3c5': {
              label: 'Il frammento C5b assembla C6–C7–C8–poliC9 formando il poro litico MAC (frenato sul self da CD55/CD59)',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-fcr-mabs',
          title: 'Recettori Fc, ADCC & Riciclo FcRn',
          subtitle: 'FcγRIIIa (ADCC NK) vs FcγRIIb (Freno ITIM) · FcRn (Emivita IgG/Placenta)',
          accent: 'amber',
          nodeIds: ['n4-fcgr3a-adcc', 'n4-fcgr2b-itim', 'n4-fcrn-mabs'],
          stepArrows: {
            'n4-fcgr3a-adcc': {
              label: 'Al segnale attivatore si oppone il freno inibitorio FcγRIIB (ITIM), che spegne i linfociti B a risposta matura',
              type: 'inhibits'
            },
            'n4-fcgr2b-itim': {
              label: 'Nel frattempo FcRn ricicla le IgG negli endosomi estendendone l’emivita a 21 giorni e trasferendole al feto',
              type: 'bridge'
            }
          }
        },
        {
          id: 'branch-mucosa-vaccines',
          title: 'Mucose (MALT/IgA), Microbiota & Vaccini',
          subtitle: 'Cellule M → Homing α4β7 → sIgA (pIgR) → Microbiota SCFA & Vaccini mRNA',
          accent: 'teal',
          nodeIds: ['n5-mcells-galt', 'n5-homing-a4b7', 'n5-pigr-siga', 'n5-microbiota-scfa', 'n5-vaccines-mrna'],
          stepArrows: {
            'n5-mcells-galt': {
              label: 'Le DC intestinali usano Acido Retinoico per imprimere α4β7 e CCR9 ai linfociti destinati alla mucosa',
              type: 'activates'
            },
            'n5-homing-a4b7': {
              label: 'Tornate nella lamina propria, le plasmacellule secernono IgA dimeriche trasportate nel lume via pIgR',
              type: 'activates'
            },
            'n5-pigr-siga': {
              label: 'In parallelo il butirrato (SCFA) del microbiota commensale induce Treg e mantiene la tolleranza orale',
              type: 'activates'
            },
            'n5-microbiota-scfa': {
              label: 'Conoscendo questi meccanismi, i vaccini (mRNA e coniugati) creano memoria protettiva prima della malattia',
              type: 'bridge'
            }
          }
        }
      ],
      bulletSummary: [
        'Tre vie del Complemento: [[Classica]] (C1q + IgM/IgG; difetto C1-INH = [[Angioedema Ereditario]]), [[Lectinica]] (MBL + MASP) e [[Alternativa]] (tick-over C3bBb regolato da [[Fattore H]]).',
        'Effetti comuni: [[C3a/C5a]] (infiammazione/chemiotassi), [[C3b]] (opsonizzazione), [[MAC C5b-C9]] (lisi osmotica — difetto = infezioni ricorrenti da [[Neisseria]]; assenza [[CD55/CD59]] = [[EPN]]).',
        'Recettori Fc: [[FcγRIIIa]] media l’[[ADCC]] delle cellule NK; [[FcγRIIb]] è l’unico recettore inibitorio ([[ITIM]]); [[FcRn]] prolunga l’emivita delle IgG (e dei mAb) e media il passaggio transplacentare.',
        'Mucose: [[Cellule M]] campionano gli antigeni → [[IgA secretorie (pIgR)]] neutralizzano i patogeni senza infiammare → [[Vaccini]] (mRNA, coniugati, adiuvanti) inducono una risposta secondaria rapida e ad alta affinità.'
      ],
      examPearl:
        'Triade d’esame sul Complemento: deficit di [[C1-INH]] = Angioedema da bradichinina; deficit di [[Fattore H]] = SEUa (Sindrome Emolitico-Uremica atipica); deficit di [[C5–C9 (MAC)]] = meningiti ricorrenti da [[Neisseria]].',
      embeddedSimulators: ['complement', 'antibody', 'kinetics', 'cytokines'],
      defaultSimulatorId: 'complement'
    }
  ]
};

// ============================================================================
// TAVOLA 2: LAVAGNA CONCETTUALE ANATOMICA — IMMUNOPATOLOGIA & TERAPIA (CAP. VI → VIII)
// ============================================================================

export const IMMUNOPATHOLOGY_ANATOMICAL_WHITEBOARD: AnatomicalWhiteboardDefinition = {
  id: 'immunopathology',
  title: 'Mappa Concettuale Clinica — Immunopatologia & Terapia',
  shortLabel: '2. Immunopatologia (Cap. VI–VIII)',
  chaptersRange: 'Cap. VI → Cap. VIII · 4 Isole Cliniche · 15 Tappe',
  subtitle:
    'Quando la risposta immunitaria è eccessiva (Ipersensibilità I–IV), rivolta contro il self (Autoimmunità), contro un organo donato (Trapianti), bloccata dal tumore (Checkpoint) o assente (SCID/HIV).',
  compartments: [
    // ------------------------------------------------------------------------
    // ISOLA 1: IPERSENSIBILITÀ (4 RAMI PARALLELI TIPO I · II · III · IV)
    // ------------------------------------------------------------------------
    {
      id: 'comp-hypersensitivity',
      number: 1,
      shortNavLabel: '1. Ipersensibilità I–IV',
      anatomyZoneLabel: 'ISOLA CLINICA 1 · REAZIONI DA IPERSENSIBILITÀ (CLASSIFICAZIONE DI GELL & COOMBS)',
      title: 'I 4 Tipi di Ipersensibilità a Confronto: Allergia IgE, Citotossica, Immunocomplessi & Cellulo-Mediata',
      chaptersLabel: 'Capitolo VI (Sez. 6.1–6.5)',
      objective:
        'Distinguere immediatamente i 4 meccanismi di danno immunitario eccessivo: chi è il mediatore (IgE, IgG/IgM fisse, Immunocomplessi circolanti o Linfociti T), in quanto tempo compare e come si cura.',
      tone: 'rose',
      backdrop: 'hypersensitivity',
      problemSolution: {
        problem:
          'Le stesse armi nate per difenderci possono scatenarsi in modo sproporzionato contro allergeni innocui, antigeni farmacologici o tessuti dell’ospite, causando danno clinico.',
        solution:
          'La classificazione di Gell & Coombs ordina il danno in 4 meccanismi in base al mediatore (IgE, IgG/IgM fisse, Immunocomplessi circolanti o Linfociti T) e al tempo di comparsa.',
        outcome:
          'Identificare il tipo (I–IV) guida subito diagnosi di laboratorio e terapia mirata (Adrenalina/Omalizumab, anti-FcRn, steroidi/plasmaferesi o rimozione dell’antigene).'
      },
      bifurcationHeader: {
        title: 'Biforcazione Clinica: i 4 meccanismi di danno di Gell & Coombs a confronto',
        reason:
          'I primi 3 tipi sono mediati da anticorpi (IgE sui mastociti, IgG/IgM su target fissi, immunocomplessi solubili), mentre il Tipo IV è puramente cellulo-mediato da linfociti T (48–72 ore).'
      },
      primaryImage: 'hypersensitivityMastCell',
      primaryImageCaption: 'Ipersensibilità Tipo I: crosslinking delle IgE su FcεRI e degranulazione massiva di Istamina vicino al vaso',
      secondaryImage: 'inflammasomePathway',
      secondaryImageCaption: 'Amplificazione citochinica e reclutamento leucocitario nel danno infiammatorio',
      branches: [
        {
          id: 'branch-hs-type1',
          title: 'Tipo I · Immediata (IgE & Mastociti)',
          subtitle: 'Sensibilizzazione Th2 → Crosslinking FcεRI → Istamina & Leucotrieni',
          accent: 'rose',
          nodeIds: ['n6-type1-fceri', 'n6-mast-mediators'],
          stepArrows: {
            'n6-type1-fceri': {
              label: 'Il crosslinking delle IgE su FcεRI scatena degranulazione immediata (Istamina) seguita dalla fase tardiva (Leucotrieni/Eosinofili)',
              type: 'activates'
            }
          }
        },
        {
          id: 'branch-hs-type2',
          title: 'Tipo II · Citotossica (Anticorpi su Cellule/Tessuti)',
          subtitle: 'IgG/IgM contro antigeni fissi → Complemento, ADCC o recettori (Graves/Miastenia)',
          accent: 'amber',
          nodeIds: ['n6-type2-cytotoxic']
        },
        {
          id: 'branch-hs-type3',
          title: 'Tipo III · Da Immunocomplessi Circolanti',
          subtitle: 'Deposito Ag-Ab nei piccoli vasi/glomeruli → C3a/C5a → Vasculite / Glomerulonefrite',
          accent: 'purple',
          nodeIds: ['n6-type3-ic']
        },
        {
          id: 'branch-hs-type4',
          title: 'Tipo IV · Ritardata Cellulo-Mediata (T & Macrofagi)',
          subtitle: '48–72 ore · Dermatite da contatto, Mantoux, Celiachia (HLA-DQ2/DQ8 + tTG)',
          accent: 'indigo',
          nodeIds: ['n6-type4-celiac']
        }
      ],
      bulletSummary: [
        '[[Tipo I (Immediata, minuti)]]: mediata da [[IgE]] legate a [[FcεRI]] su mastociti/basofili (Anafilassi → [[Adrenalina IM]]; Asma/Orticaria → [[Omalizumab]], [[Dupilumab]]).',
        '[[Tipo II (Anticorpi su target fisso)]]: opsonizzazione/lisi (Anemia emolitica, MEN Rh) oppure modulazione recettoriale ([[Morbo di Graves]] stimola TSH-R; [[Miastenia Gravis]] blocca AChR).',
        '[[Tipo III (Immunocomplessi)]]: complessi solubili precipitano in vasi, rene e articolazioni attivando complemento e neutrofili ([[Malattia da Siero]], nefrite lupica, reazione di [[Arthus]]).',
        '[[Tipo IV (Ritardata, 48–72h)]]: SENZA anticorpi, mediata da linfociti T ([[Th1]], [[Th17]], [[CTL CD8+]]). Esempio cardine: [[Celiachia]] (gliadina deamidata da [[tTG]] presentata su [[HLA-DQ2/DQ8]]).'
      ],
      examPearl:
        'Mnemonico [[ACID]]: [[A]]llergica (Tipo I, IgE) · [[C]]itotossica (Tipo II, IgG/IgM su cellula) · [[I]]mmunocomplessi (Tipo III, solubili nei vasi) · [[D]]elayed / Ritardata (Tipo IV, solo Linfociti T).',
      embeddedSimulators: ['mhc-pocket', 'cytokines'],
      defaultSimulatorId: 'mhc-pocket',
      bridgeToNext: {
        label: 'Quando gli stessi meccanismi di danno si rivolgono stabilmente contro antigeni del nostro organismo (rottura dei freni), nasce l’Autoimmunità',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // ISOLA 2: TOLLERANZA & AUTOIMMUNITÀ
    // ------------------------------------------------------------------------
    {
      id: 'comp-tolerance-autoimmunity',
      number: 2,
      shortNavLabel: '2. Tolleranza & Autoimmunità',
      anatomyZoneLabel: 'ISOLA CLINICA 2 · FRENI DELLA TOLLERANZA & ROTTURA AUTOIMMUNE',
      title: 'Tolleranza Periferica (Treg Foxp3 & Apoptosi Fas/AICD) e Patogenesi del LES',
      chaptersLabel: 'Capitolo VII (Sez. 7.1–7.4)',
      objective:
        'Comprendere quali freni impediscono ai linfociti di attaccare il nostro corpo e quali sindromi esplodono quando saltano (IPEX, ALPS, Lupus Eritematoso Sistemico).',
      tone: 'amber',
      backdrop: 'autoimmunity',
      problemSolution: {
        problem:
          'Alcuni linfociti autoreattivi sfuggono sempre alla selezione timica e midollare; senza sistemi di controllo periferici distruggerebbero organi vitali.',
        solution:
          'Due freni periferici (Treg FOXP3+ e apoptosi Fas/FasL) neutralizzano i cloni ribelli, mentre la pulizia rapida dei detriti apoptotici impedisce di esporre DNA proprio.',
        outcome:
          'Se questi freni cedono per difetti genetici o fattori ambientali esplodono sindromi monogeniche (IPEX, ALPS) o autoimmunità sistemiche come il LES.'
      },
      bifurcationHeader: {
        title: 'I 2 freni periferici di sicurezza vs la rottura sistemica nel LES',
        reason:
          'Le prime due colonne isolano i due meccanismi di controllo periferico (soppressione attiva via Treg vs eliminazione apoptotica via Fas), mentre la terza mostra cosa succede quando la tolleranza crolla su scala sistemica (LES).'
      },
      primaryImage: 'bCellCheckpoints',
      primaryImageCaption: 'Tolleranza B (Receptor Editing, delezione e anergia) e sorveglianza contro i cloni autoreattivi',
      secondaryImage: 'jakStatPathway',
      secondaryImageCaption: 'Segnalazione citochinica JAK/STAT nelle malattie autoimmuni e bersaglio dei JAK-inibitori',
      branches: [
        {
          id: 'branch-treg-brake',
          title: 'Freno 1 · Linfociti T Regolatori (Treg Foxp3+)',
          subtitle: 'IL-10, TGF-β, CTLA-4 & consumo di IL-2 (CD25) · Difetto = Sindrome IPEX',
          accent: 'emerald',
          nodeIds: ['n7-treg-foxp3']
        },
        {
          id: 'branch-fas-aicd',
          title: 'Freno 2 · Morte Indotta da Attivazione (Fas / FasL)',
          subtitle: 'Eliminazione dei cloni T/B stimolati ripetutamente · Difetto = Sindrome ALPS',
          accent: 'amber',
          nodeIds: ['n7-fas-aicd']
        },
        {
          id: 'branch-les-autoimmunity',
          title: 'Rottura della Tolleranza · LES & Bias Femminile',
          subtitle: 'Detriti nucleari / NETs → Anti-dsDNA → Firma IFN-I & Complesso XIST',
          accent: 'rose',
          nodeIds: ['n7-les-xist']
        }
      ],
      bulletSummary: [
        'I [[Treg (CD4+ CD25+ Foxp3+)]] sopprimono l’autoimmunità secernendo [[IL-10 / TGF-β]], sequestrando [[IL-2]] e spogliando B7 con [[CTLA-4]]; mutazione di Foxp3 = [[Sindrome IPEX]].',
        'La via [[Fas (CD95) / FasL]] elimina i linfociti autoreattivi cronicamente stimolati (AICD); mutazione di Fas = [[Sindrome ALPS]] (linfoadenopatia, splenomegalia, citopenie autoimmuni).',
        'Nel [[LES (Lupus)]] la mancata rimozione di corpi apoptotici e [[NETs]] (es. deficit C1q) espone DNA/istoni ai [[TLR7/TLR9]] generando autoanticorpi [[ANA / anti-dsDNA]] e una potente [[Firma IFN-I]].',
        'La prevalenza femminile (9:1 nel LES) è legata a geni immunitari sul cromosoma X ([[TLR7]] che sfugge all’inattivazione) e al complesso ribonucleoproteico [[XIST]].'
      ],
      examPearl:
        'Triade delle malattie autoimmuni monogeniche d’esame: mutazione [[AIRE]] = [[APECED]] (tolleranza centrale timica); mutazione [[Foxp3]] = [[IPEX]] (mancano Treg); mutazione [[Fas]] = [[ALPS]] (manca apoptosi periferica).',
      embeddedSimulators: ['b-tolerance', 'thymus'],
      defaultSimulatorId: 'b-tolerance',
      bridgeToNext: {
        label: 'Lo stesso sistema di riconoscimento self/non-self basato su HLA determina l’accettazione o il rigetto di un organo trapiantato',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // ISOLA 3: TRAPIANTI, GENETICA HLA & IMMUNOSOPPRESSORI
    // ------------------------------------------------------------------------
    {
      id: 'comp-transplants-drugs',
      number: 3,
      shortNavLabel: '3. Trapianti & HLA',
      anatomyZoneLabel: 'ISOLA CLINICA 3 · IMMUNOLOGIA DEI TRAPIANTI & FARMACOLOGIA IMMUNOSOPPRESSIVA',
      title: 'Alloriconoscimento (Diretto vs Indiretto), Rigetto Iperacuto/Acuto/Cronico & GvHD',
      chaptersLabel: 'Capitolo VII (Sez. 7.5–7.7)',
      objective:
        'Visualizzare come il sistema immunitario riconosce un organo geneticamente diverso (HLA), distinguere i tempi dei 3 rigetti e sapere quali farmaci bloccano la risposta.',
      tone: 'indigo',
      backdrop: 'transplants',
      problemSolution: {
        problem:
          'Il polimorfismo delle molecole HLA rende quasi impossibile trovare un donatore identico: fino al 10% dei linfociti T del ricevente vede l’organo trapiantato come estraneo.',
        solution:
          'Abbiniamo tipizzazione HLA, Crossmatch pre-trapianto (per azzerare il rigetto iperacuto) e immunosoppressione mirata (Tacrolimus, Micofenolato, steroidi) contro l’alloriconoscimento diretto e indiretto.',
        outcome:
          'Si prolunga la sopravvivenza del graft d’organo solido e, nel trapianto di midollo, si bilancia il rischio di GvHD con il beneficio anti-leucemico GvL.'
      },
      bifurcationHeader: {
        title: 'Dal riconoscimento molecolare HLA alla manifestazione clinica nel tempo',
        reason:
          'Il Ramo A spiega come i linfociti riconoscono l’HLA del donatore (Via Diretta vs Indiretta), mentre il Ramo B traduce questo meccanismo nei 3 rigetti temporali (Iperacuto, Acuto, Cronico) e nella GvHD.'
      },
      primaryImage: 'transplantHlaTolerance',
      primaryImageCaption: 'Riconoscimento allogenico del complesso MHC/HLA del donatore da parte del TCR del ricevente',
      branches: [
        {
          id: 'branch-allorecognition',
          title: 'Ramo A · Vie di Alloriconoscimento HLA',
          subtitle: 'Via Diretta (APC donatore → acuto) vs Via Indiretta (APC ricevente → cronico)',
          accent: 'indigo',
          nodeIds: ['n7-allorecognition']
        },
        {
          id: 'branch-rejection-gvhd',
          title: 'Ramo B · Rigetti Temporali, GvHD & Terapia',
          subtitle: 'Iperacuto (minuti) · Acuto (settimane) · Cronico (anni) · GvHD (Midollo)',
          accent: 'rose',
          nodeIds: ['n7-rejection-gvhd']
        }
      ],
      bulletSummary: [
        '[[Via Diretta]]: i T del ricevente riconoscono direttamente l’MHC intatto sulle dendritiche del donatore (guida il [[Rigetto Acuto]]). [[Via Indiretta]]: le APC del ricevente processano l’HLA del donatore come antigene esogeno (guida il [[Rigetto Cronico]]).',
        '[[Rigetto Iperacuto (minuti/ore)]]: anticorpi preformati (ABO o anti-HLA) → trombosi massiva da Complemento (si previene col [[Crossmatch]]).',
        '[[Rigetto Acuto (giorni/settimane)]]: CTL CD8+ e anticorpi de novo (depositi [[C4d]]). [[Rigetto Cronico (mesi/anni)]]: arteriosclerosi concentrica e fibrosi interstiziale.',
        'Nel trapianto di midollo osseo (HSCT) avviene l’inverso: la [[GvHD (Graft-versus-Host Disease)]], in cui i linfociti T maturi del donatore attaccano cute, fegato e intestino del ricevente.'
      ],
      examPearl:
        'Terapia antirigetto classica a 3 bersagli: [[Tacrolimus / Ciclosporina]] (bloccano Calcineurina → zero IL-2), [[Micofenolato]] (blocca proliferazione T/B) e [[Corticosteroidi]] (spengono NF-κB).',
      embeddedSimulators: ['hla-genetics', 'jakstat'],
      defaultSimulatorId: 'hla-genetics',
      bridgeToNext: {
        label: 'Dall’eccesso immunitario al difetto di difesa: evasione tumorale (Checkpoint) e immunodeficienze congenite/acquisite',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // ISOLA 4: ONCOLOGIA (CHECKPOINT & CAR-T) + IMMUNODEFICIENZE (PID & HIV)
    // ------------------------------------------------------------------------
    {
      id: 'comp-onco-pid-hiv',
      number: 4,
      shortNavLabel: '4. Oncologia, PID & HIV',
      anatomyZoneLabel: 'ISOLA CLINICA 4 · IMMUNO-ONCOLOGIA & IMMUNODEFICIENZE (PRIMARIE & HIV)',
      title: 'Evasione Tumorale, Blocco Checkpoint (PD-1 / CTLA-4), CAR-T, SCID & Infezione da HIV-1',
      chaptersLabel: 'Capitolo VIII (Sez. 8.1–8.5)',
      objective:
        'Padroneggiare le 3E dell’immunoediting tumorale, l’immunoterapia moderna (anti-PD-1, anti-CTLA-4, CAR-T) e il quadro diagnostico delle immunodeficienze primarie (SCID, Bruton) e dell’HIV/AIDS.',
      tone: 'purple',
      backdrop: 'onco-pid',
      problemSolution: {
        problem:
          'Qui il problema è l’opposto dell’autoimmunità: il sistema immunitario è troppo debole o paralizzato, o perché spento ad arte dal tumore (PD-L1) o perché rotto da mutazioni congenite (SCID) o da HIV-1.',
        solution:
          'In oncologia togliamo i freni con anti-PD-1/CTLA-4 o riprogrammiamo linfociti CAR-T; nelle immunodeficienze interveniamo precocemente con screening TREC/HSCT o terapia antiretrovirale ART.',
        outcome:
          'Trasformiamo tumori refrattari e deficit immunitari un tempo fatali in condizioni curabili o controllabili a lungo termine.'
      },
      bifurcationHeader: {
        title: 'Due facce del deficit di difesa: paralisi indotta dal tumore vs immunodeficienze',
        reason:
          'Il Ramo A segue la strategia con cui i tumori evadono il sistema immunitario e come li colpiamo (Checkpoint & CAR-T); il Ramo B confronta i difetti congeniti dell’immunità (SCID) con il deficit acquisito da HIV-1.'
      },
      primaryImage: 'checkpointImmunotherapy',
      primaryImageCaption: 'Blocco dei checkpoint inibitori (PD-1 / PD-L1 e CTLA-4) per risvegliare i linfociti T citotossici anti-tumore',
      secondaryImage: 'antiviralState',
      secondaryImageCaption: 'Dinamica virale intracellulare e vulnerabilità nelle immunodeficienze T e nell’HIV-1',
      branches: [
        {
          id: 'branch-onco-immunotherapy',
          title: 'Ramo A · Immuno-Oncologia (3E, Checkpoint & CAR-T)',
          subtitle: 'Immunoediting → Blocco PD-1/PD-L1 & CTLA-4 → Terapia Cellulare CAR-T',
          accent: 'purple',
          nodeIds: ['n8-immunoediting-tme', 'n8-pd1-pdl1', 'n8-cart-crs'],
          stepArrows: {
            'n8-immunoediting-tme': {
              label: 'Il tumore espone PD-L1 per esaurire i CTL nel tessuto; gli anticorpi anti-PD-1/CTLA-4 rimuovono questo freno',
              type: 'inhibits'
            },
            'n8-pd1-pdl1': {
              label: 'Nei tumori B refrattari o privi di MHC-I si ingegnerizzano linfociti CAR-T mirati direttamente su CD19',
              type: 'bridge'
            }
          }
        },
        {
          id: 'branch-pid-hiv',
          title: 'Ramo B · Immunodeficienze Primarie (SCID) & HIV-1',
          subtitle: 'SCID (Screening TREC) & Difetti B/T vs Deplezione CD4+ da HIV-1/Nef',
          accent: 'rose',
          nodeIds: ['n8-scid-trec', 'n8-hiv-nef'],
          stepArrows: {
            'n8-scid-trec': {
              label: 'Dalla carenza congenita di linfociti T (SCID) alla distruzione acquisita dei T CD4+ operata dal retrovirus HIV-1',
              type: 'bridge'
            }
          }
        }
      ],
      bulletSummary: [
        'Le 3E dell’Immunoediting: [[Eliminazione]] → [[Equilibrio]] → [[Evasione]] (perdita di MHC-I, Treg/MDSC nel microambiente, espressione di [[PD-L1]]).',
        'Checkpoint Inhibitors: [[Ipilimumab]] (anti-CTLA-4, agisce nel [[linfonodo]] in fase di priming) e [[Nivolumab / Pembrolizumab]] (anti-PD-1, agiscono nel [[tessuto tumorale]]).',
        '[[CAR-T]] (recettore chimerico anti-CD19, MHC-indipendente): tossicità tipica = [[CRS (Sindrome da Rilascio Citochinico)]] trattata con [[Tocilizumab]] (anti-IL-6R).',
        '[[SCID]] (emergenza pediatrica, screening [[TREC]], VIETATI i [[vaccini vivi]]): difetto γc (IL2RG), ADA o RAG1/2. [[HIV-1]]: gp120 lega [[CD4 + CCR5/CXCR4]], proteina [[Nef]] nasconde MHC-I, AIDS sotto [[200 CD4+/μL]].'
      ],
      examPearl:
        'Differenza anatomica chiesta spesso all’orale: [[anti-CTLA-4]] riattiva i T nel [[Linfonodo]] (fase di priming), mentre [[anti-PD-1 / PD-L1]] risveglia i T esausti direttamente dentro il [[Tumore]] (fase effettrice).',
      embeddedSimulators: ['checkpoint', 'scid', 'bcr-btk'],
      defaultSimulatorId: 'checkpoint'
    }
  ]
};

export const ANATOMICAL_WHITEBOARDS: Record<MasterBoardId, AnatomicalWhiteboardDefinition> = {
  immunology: IMMUNOLOGY_ANATOMICAL_WHITEBOARD,
  immunopathology: IMMUNOPATHOLOGY_ANATOMICAL_WHITEBOARD
};

/**
 * Trova in quale Lavagna e Compartimento anatomico si trova un dato nodeId.
 */
export function findNodeInAnatomicalWhiteboards(nodeId: string): {
  boardId: MasterBoardId;
  compartmentId: string;
} | null {
  for (const board of [IMMUNOLOGY_ANATOMICAL_WHITEBOARD, IMMUNOPATHOLOGY_ANATOMICAL_WHITEBOARD]) {
    for (const comp of board.compartments) {
      if (comp.hubNodeIds?.includes(nodeId)) {
        return { boardId: board.id, compartmentId: comp.id };
      }
      for (const branch of comp.branches) {
        if (branch.nodeIds.includes(nodeId)) {
          return { boardId: board.id, compartmentId: comp.id };
        }
      }
    }
  }
  return null;
}

/**
 * Mappa un chapterId (0..8) o legacy pathwayId al compartimento anatomico iniziale.
 */
export function resolveAnatomicalInitialTarget(
  chapterId?: number,
  pathwayId?: string
): { boardId: MasterBoardId; compartmentId?: string } {
  if (typeof chapterId === 'number') {
    if (chapterId === 0) return { boardId: 'immunology', compartmentId: 'comp-marrow-thymus' };
    if (chapterId === 1) return { boardId: 'immunology', compartmentId: 'comp-epithelium-tissue' };
    if (chapterId === 2) return { boardId: 'immunology', compartmentId: 'comp-blood-dendritic' };
    if (chapterId === 3) return { boardId: 'immunology', compartmentId: 'comp-lymph-node' };
    if (chapterId === 4 || chapterId === 5) {
      return { boardId: 'immunology', compartmentId: 'comp-complement-mucosa' };
    }
    if (chapterId === 6) return { boardId: 'immunopathology', compartmentId: 'comp-hypersensitivity' };
    if (chapterId === 7) {
      return { boardId: 'immunopathology', compartmentId: 'comp-tolerance-autoimmunity' };
    }
    if (chapterId === 8) return { boardId: 'immunopathology', compartmentId: 'comp-onco-pid-hiv' };
  }
  if (pathwayId) {
    if (pathwayId.includes('hypersensitivity') || pathwayId.includes('allergy')) {
      return { boardId: 'immunopathology', compartmentId: 'comp-hypersensitivity' };
    }
    if (pathwayId.includes('tolerance') || pathwayId.includes('transplant')) {
      return { boardId: 'immunopathology', compartmentId: 'comp-transplants-drugs' };
    }
    if (
      pathwayId.includes('onco') ||
      pathwayId.includes('checkpoint') ||
      pathwayId.includes('hiv') ||
      pathwayId.includes('pid')
    ) {
      return { boardId: 'immunopathology', compartmentId: 'comp-onco-pid-hiv' };
    }
    if (pathwayId.includes('complement') || pathwayId.includes('mucosal')) {
      return { boardId: 'immunology', compartmentId: 'comp-complement-mucosa' };
    }
    if (pathwayId.includes('antiviral') || pathwayId.includes('inflammation')) {
      return { boardId: 'immunology', compartmentId: 'comp-epithelium-tissue' };
    }
  }
  return { boardId: 'immunology' };
}
