/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ATLANTE UNIFICATO A DUE GRANDI TAVOLE VERTICALI STAMPABILI:
 * 1. IMMUNOLOGIA GENERALE (Fisiologia · Cap. 0 → V · 7 Fasce · 43 Tappe)
 * 2. IMMUNOPATOLOGIA & TERAPIA (Clinica · Cap. VI → VIII · 5 Fasce · 15 Tappe)
 *
 * Progettato per lo studio da zero e l'esportazione PDF integrale:
 * - Ogni sigla è sempre accompagnata dal nome completo esteso in italiano: Sigla (Nome Completo)
 * - Ogni tappa esplicita funzione, obiettivo e meccanismo essenziale senza troncamenti
 * - Ogni freccia numerata (Passo X → Y) descrive il nesso causale direttamente sullo schema
 * - Ogni fascia integra pulsanti 1-click per gli schemi visivi anatomici dei capitoli
 */

import { SignalEdgeType } from './immunologyCircuitData';
import type { VisualSimulatorId } from '../components/VisualSimulatorOverlay';

export type MasterBoardId = 'immunology' | 'immunopathology';

export interface MasterStepItem {
  /** Numero progressivo nella tavola (1..43 o 1..15) */
  stepNumber: number;
  /** ID del nodo collegato in ALL_CIRCUIT_NODE_MAP (per Meccanismo, KO, Farmaci, Quiz Reali e Manuale) */
  nodeId: string;
  /** Titolo con sigla SEMPRE espansa: "Sigla (Nome Completo Esteso)" */
  expandedTitle: string;
  /** Breve etichetta del compartimento/cellula */
  compartment: string;
  /** Spiegazione chiara e non prolissa: cos'è, cosa fa, qual è il suo obiettivo */
  roleAndGoal: string;
  /** Testo esplicito stampato direttamente SULLA FRECCIA verso la tappa successiva */
  arrowToNext?: string;
  /** Tipo semantico della freccia (attiva, inibisce, ponte trasversale) */
  arrowType?: SignalEdgeType;
  /** Eventuale schema visivo interattivo specifico per questa singola tappa */
  simulatorId?: VisualSimulatorId;
}

export interface MasterBand {
  id: string;
  number: number;
  shortNavLabel: string;
  title: string;
  chaptersLabel: string;
  objective: string;
  tone: 'emerald' | 'sky' | 'indigo' | 'purple' | 'amber' | 'rose' | 'teal';
  visualSimulators: VisualSimulatorId[];
  steps: MasterStepItem[];
  mnemonicTitle: string;
  /** Testo con [[termini]] mascherabili in modalità Ripasso Attivo */
  mnemonicBody: string;
  /** Freccia di raccordo esplicita che porta alla fascia successiva */
  bridgeToNextBand?: {
    label: string;
    type: SignalEdgeType;
  };
}

export interface MasterBoardDefinition {
  id: MasterBoardId;
  title: string;
  shortLabel: string;
  chaptersRange: string;
  subtitle: string;
  howToRead: string;
  bands: MasterBand[];
}

// ============================================================================
// TAVOLA 1: IMMUNOLOGIA GENERALE (FISIOLOGIA · CAP. 0 → CAP. V)
// ============================================================================

export const IMMUNOLOGY_MASTER_BOARD: MasterBoardDefinition = {
  id: 'immunology',
  title: 'Tavola 1 — Immunologia Generale (Fisiologia del Sistema Immunitario)',
  shortLabel: 'Immunologia (Cap. 0–V)',
  chaptersRange: 'Cap. 0 → Cap. V',
  subtitle:
    'Visione completa dall’origine delle cellule nel midollo osseo fino a immunità innata, adattativa, complemento, mucose e vaccini.',
  howToRead:
    'Segui le fasce dall’alto verso il basso: ogni sigla include il significato per esteso e ogni freccia numerata spiega il passaggio logico successivo.',
  bands: [
    // ------------------------------------------------------------------------
    // FASCIA 1 · CAP. 0
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-1-organs',
      number: 1,
      shortNavLabel: '1. Organi & Trafficking',
      title: 'Fascia 1 · Architettura, Organi Linfoidi e Circolazione Linfocitaria',
      chaptersLabel: 'Capitolo 0 (Sez. 0.1–0.6)',
      objective:
        'Obiettivo: produrre continuamente tutte le cellule immunitarie negli organi primari (Midollo Osseo e Timo) e guidarle nei linfonodi dove incontreranno l’antigene.',
      tone: 'teal',
      visualSimulators: ['trafficking'],
      steps: [
        {
          stepNumber: 1,
          nodeId: 'n0-hsc-cxcl12',
          expandedTitle: 'HSC (Cellula Staminale Emopoietica) & Asse CXCL12 / CXCR4 (Chemochina / Recettore di Ritenzione)',
          compartment: 'Midollo Osseo · Organo Linfoide Primario',
          roleAndGoal:
            'Tutte le cellule del sangue e dell’immunità nascono qui. Le cellule stromali del midollo secernono CXCL12 che lega CXCR4 sulle staminali HSC per trattenerle al sicuro e mantenerle quiescenti.',
          arrowToNext: 'Passo 1 → 2 · Differenziamento emopoietico guidato da fattori trascrizionali (Ikaros, PU.1, Notch-1)',
          arrowType: 'activates'
        },
        {
          stepNumber: 2,
          nodeId: 'n0-progenitors',
          expandedTitle: 'CLP (Progenitore Linfoide Comune) vs CMP (Progenitore Mieloide Comune)',
          compartment: 'Midollo Osseo · Biforcazione delle Linee',
          roleAndGoal:
            'La staminale si divide in due grandi famiglie: il CLP (Linfoide) genera linfociti B, linfociti T e cellule NK (Natural Killer); il CMP (Mieloide) genera neutrofili, monociti/macrofagi, cellule dendritiche, mastociti ed eosinofili.',
          arrowToNext: 'Passo 2 → 3 · I progenitori mieloidi possono acquisire una memoria epigenetica innata',
          arrowType: 'activates'
        },
        {
          stepNumber: 3,
          nodeId: 'n0-trained-immunity',
          expandedTitle: 'Trained Immunity (Immunità Innata Allenata · Memoria Epigenetica)',
          compartment: 'Monociti / Macrofagi & Progenitori Midollari',
          roleAndGoal:
            'Anche l’immunità innata ha una forma di memoria aspecifica: stimoli come il vaccino BCG (Bacillo di Calmette-Guérin) o i β-glucani fungini riprogrammano il metabolismo e aprono la cromatina (metilazione H3K4me3), rendendo più rapida la risposta a infezioni future.',
          arrowToNext: 'Passo 3 → 4 · I linfociti maturi naïve entrano nel sangue e raggiungono i linfonodi',
          arrowType: 'bridge'
        },
        {
          stepNumber: 4,
          nodeId: 'n0-hev-homing',
          expandedTitle: 'HEV (Venule ad Endotelio Alto) · CD62L (L-Selectina) & CCR7 (Recettore Chemochinico 7)',
          compartment: 'Linfonodi · Organi Linfoidi Secondari (Ingresso)',
          roleAndGoal:
            'Per entrare nei linfonodi dal sangue, i linfociti naïve usano CD62L (L-Selectina) per frenare sulle venule HEV e il recettore CCR7 per rispondere alle chemochine CCL19/CCL21, stabilendosi nelle zone T e B in attesa dell’antigene.',
          arrowToNext: 'Passo 4 → 5 · Se il linfocita non trova il suo antigene, esce dal linfonodo seguendo il lipide S1P',
          arrowType: 'activates',
          simulatorId: 'trafficking'
        },
        {
          stepNumber: 5,
          nodeId: 'n0-s1p-egress',
          expandedTitle: 'S1P (Sfingosina-1-Fosfato) / S1PR1 (Recettore di Uscita) ⊣ CD69 (Freno di Ritenzione)',
          compartment: 'Linfonodo → Linfa Efferente → Sangue (Uscita)',
          roleAndGoal:
            'Il sangue e la linfa efferente contengono alta S1P, che richiama fuori i linfociti tramite il recettore S1PR1. Se però il linfocita incontra l’antigene, esprime CD69 che degrada S1PR1 e lo trattiene nel linfonodo per proliferare.',
          arrowToNext: 'Fine Fascia 1 · Il pattugliamento è attivo: ora vediamo cosa accade quando un patogeno supera le barriere',
          arrowType: 'bridge'
        }
      ],
      mnemonicTitle: 'Regola Mnemonica di Ingresso/Uscita & Teoria Clonale',
      mnemonicBody:
        'INGRESSO nel linfonodo via venule [[HEV]] = [[L-Selectina (CD62L)]] + recettore [[CCR7]]. USCITA nella linfa efferente = gradiente lipidico [[S1P / S1PR1]] (bloccato dal farmaco [[Fingolimod]] nella Sclerosi Multipla per intrappolare i linfociti autoreattivi). Secondo la Selezione Clonale (Burnet), ogni linfocita possiede un unico recettore prima ancora di incontrare il patogeno.',
      bridgeToNextBand: {
        label: 'Ponte Fisiologico 1 → 2 · Un patogeno supera cute o mucose: scatta la Prima Linea (Immunità Innata)',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 2 · CAP. I (BARRIERE, PRR, INFIAMMAZIONE, EXTRAVASAZIONE, NETs, DC)
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-2-innate',
      number: 2,
      shortNavLabel: '2. Barriere & Innata',
      title: 'Fascia 2 · Barriere Epiteliali, Sensori PRR, Infiammazione Acuta e Migrazione della Cellula Dendritica',
      chaptersLabel: 'Capitolo I (Sez. 1.0–1.5)',
      objective:
        'Obiettivo: riconoscere immediatamente i microbi entro pochi minuti, reclutare i neutrofili dal sangue per distruggerli e inviare la Cellula Dendritica (DC) al linfonodo per avvisare i linfociti T.',
      tone: 'emerald',
      visualSimulators: ['tlr', 'inflammasome', 'extravasation', 'ros', 'netosis', 'dc-maturation'],
      steps: [
        {
          stepNumber: 6,
          nodeId: 'nx-barrier-amps',
          expandedTitle: 'Barriera Epiteliale · AMPs (Peptidi Antimicrobici: Defensine & LL-37) · DAMPs (Segnali di Danno)',
          compartment: 'Cute e Mucose · Prima Difesa Fisico-Chimica',
          roleAndGoal:
            'Giunzioni strette, muco, pH acido e peptidi cationici (defensine e catelicidina LL-37) forano le membrane batteriche. Se il microbo penetra, le cellule danneggiate rilasciano DAMPs (Molecole Associate al Danno) che allertano le sentinelle tissutali.',
          arrowToNext: 'Passo 6 → 7 · I PAMPs microbici (es. LPS batterico) attivano i recettori PRR sulle cellule sentinella',
          arrowType: 'activates'
        },
        {
          stepNumber: 7,
          nodeId: 'n1-tlr4-myd88',
          expandedTitle: 'TLR (Recettori Toll-Like, es. TLR4) → MyD88 / NF-κB (Via Infiammatoria) & TRIF / IRF3 (Via Antivirale)',
          compartment: 'Macrofagi & Cellule Dendritiche · Membrana ed Endosoma',
          roleAndGoal:
            'I TLR sono sensori PRR (Pattern Recognition Receptors). Su membrana, TLR4 lega LPS (Lipopolisaccaride) e via MyD88 attiva NF-κB (Fattore Nucleare κB) producendo TNF-α, IL-1β e IL-6. Nell’endosoma, TLR3/4 via TRIF attivano IRF3 producendo Interferone-β.',
          arrowToNext: 'Passo 7 → 8 · NF-κB fornisce il Segnale 1 (Priming) per assemblare l’Inflammasoma NLRP3',
          arrowType: 'activates',
          simulatorId: 'tlr'
        },
        {
          stepNumber: 8,
          nodeId: 'n1-nlrp3-pyroptosis',
          expandedTitle: 'Inflammasoma NLRP3 (Sensore Citosolico) → Caspasi-1 → IL-1β / IL-18 & Piroptosi (Gasdermina D)',
          compartment: 'Citosol dei Macrofagi · Amplificazione Flogistica',
          roleAndGoal:
            'Richiede 2 segnali: prima il Priming (NF-κB sintetizza pro-IL-1β), poi un segnale di stress cellulare (efflusso di K⁺, cristalli di urato nella gotta). NLRP3 attiva Caspasi-1 che matura IL-1β/IL-18 e taglia Gasdermina D creando pori litici infiammatori (Piroptosi).',
          arrowToNext: 'Passo 8 → 9 · TNF-α, IL-1β e CXCL8 (IL-8) attivano l’endotelio dei vasi per richiamare i neutrofili',
          arrowType: 'activates',
          simulatorId: 'inflammasome'
        },
        {
          stepNumber: 9,
          nodeId: 'n1-cd18-extravasation',
          expandedTitle: 'Extravasazione Leucocitaria · Selectine (Rolling) → Integrina LFA-1 / CD18 (Arresto) → PECAM-1 (Diapedesi)',
          compartment: 'Venule Post-Capillari · Dal Sangue al Tessuto Infetto',
          roleAndGoal:
            'In 4 fasi i leucociti escono dal sangue: 1) Rolling debole via Selectine–Sialil-Lewis X; 2) Attivazione tramite chemochina CXCL8; 3) Adesione stabile via integrina LFA-1 (catena β2 = CD18) legata a ICAM-1; 4) Diapedesi tra le cellule endoteliali via PECAM-1 (CD31).',
          arrowToNext: 'Passo 9 → 10 · I neutrofili arrivati nel tessuto fagocitano i batteri e li uccidono con ROS e NETs',
          arrowType: 'activates',
          simulatorId: 'extravasation'
        },
        {
          stepNumber: 10,
          nodeId: 'n1-nox2-netosis',
          expandedTitle: 'Burst Ossidativo NOX2 (NADPH Ossidasi) · MPO (Mieloperossidasi) & NETosi (Trappole Extracellulari di DNA)',
          compartment: 'Neutrofili nel Focolaio Infetto · Uccisione Microbicida',
          roleAndGoal:
            'Nel fagolisosoma NOX2 genera radicali liberi ROS e MPO produce ipoclorito (candeggina biologica). Contro microbi troppo grandi (es. funghi), l’enzima PAD4 srotola il DNA nucleare espellendo reti adesive antimicrobiche (NETs).',
          arrowToNext: 'Passo 10 → 11 · Intanto la Cellula Dendritica ha catturato l’antigene e migra al linfonodo',
          arrowType: 'bridge',
          simulatorId: 'netosis'
        },
        {
          stepNumber: 11,
          nodeId: 'nx-dc-migration',
          expandedTitle: 'DC (Cellula Dendritica) · Maturazione: ↑ MHC-II, ↑ CD80/CD86 (B7) e ↑ CCR7 (Homing al Linfonodo)',
          compartment: 'Ponte Anatomico · Dal Tessuto al Linfonodo',
          roleAndGoal:
            'È il ponte tra immunità innata e adattativa. Dopo aver catturato il patogeno e sentito i PAMPs, la DC smette di fagocitare, espone l’antigene su MHC, accende i costimolatori B7 (CD80/86) e usa CCR7 per migrare via linfa nella zona T del linfonodo.',
          arrowToNext: 'Fine Fascia 2 · Mentre la DC viaggia verso il linfonodo, le cellule infette da virus attivano la difesa antivirale immediata',
          arrowType: 'bridge',
          simulatorId: 'dc-maturation'
        }
      ],
      mnemonicTitle: 'Quaderno Clinico Rapido dell’Immunità Innata',
      mnemonicBody:
        'Deficit [[CD18 (catena β2 integrine)]] = [[LAD-1]] (infezioni senza pus, caduta tardiva cordone ombelicale). Deficit [[NOX2 (NADPH ossidasi)]] = [[Malattia Granulomatosa Cronica (CGD)]] (infezioni da batteri catalasi-positivi, test DHR patologico). Deficit [[MyD88 / IRAK4]] = infezioni piogene ricorrenti senza febbre.',
      bridgeToNextBand: {
        label: 'Ponte Fisiologico 2 → 3 · Se l’aggressore è un VIRUS intracellulare, entrano in azione Interferoni-I e Cellule NK',
        type: 'activates'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 3 · CAP. I (ANTIVIRALE & NK)
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-3-antiviral',
      number: 3,
      shortNavLabel: '3. Antivirale & NK',
      title: 'Fascia 3 · Difesa Antivirale Innata (Interferoni di Tipo I) e Cellule NK (Natural Killer)',
      chaptersLabel: 'Capitolo I (Sez. 1.6–1.7)',
      objective:
        'Obiettivo: bloccare subito la replicazione virale nelle cellule vicine (stato antivirale) ed eliminare le cellule infette o tumorali che cercano di nascondersi abbassando le molecole MHC-I.',
      tone: 'sky',
      visualSimulators: ['antiviral', 'nk'],
      steps: [
        {
          stepNumber: 12,
          nodeId: 'n1-cgas-ifn1',
          expandedTitle: 'Sensori cGAS–STING (DNA virale) & RIG-I/MDA5 (RNA virale) → IFN-I (Interferoni α/β)',
          compartment: 'Citosol di Cellule Infette & pDC (Dendritiche Plasmacitoidi)',
          roleAndGoal:
            'Quando DNA o RNA virale entrano nel citosol, cGAS-STING e RIG-I attivano IRF3/IRF7 inducendo massiva secrezione di Interferoni di Tipo I (IFN-α/β). Questi accendono i geni antivirali ISG (es. PKR, OAS) bloccando la sintesi proteica virale e potenziando MHC-I.',
          arrowToNext: 'Passo 12 → 13 · IFN-I e IL-12 attivano le Cellule NK (Natural Killer) pronte a uccidere le cellule infette',
          arrowType: 'activates',
          simulatorId: 'antiviral'
        },
        {
          stepNumber: 13,
          nodeId: 'n1-nk-missing-self',
          expandedTitle: 'Cellula NK (Natural Killer) · Bilancio KIR (Inibitorio su MHC-I) vs NKG2D (Attivatorio da Stress)',
          compartment: 'Immunità Innata Citotossica · Sorveglianza Cellulare',
          roleAndGoal:
            'La cellula NK integra due segnali opposti: i recettori inibitori KIR (e CD94/NKG2A) leggono MHC-I sulle cellule sane e frenano la NK ("Self normale"). Se un virus o tumore rimuove MHC-I ("Missing-Self") o espone ligandi di stress MICA/B ("Induced-Self" su NKG2D), la NK rilascia Perforina e Granzimi uccidendo il bersaglio.',
          arrowToNext: 'Fine Fascia 3 · Per una difesa specifica e duratura con memoria, servono ora i recettori dei linfociti B e T',
          arrowType: 'bridge',
          simulatorId: 'nk'
        }
      ],
      mnemonicTitle: 'La Regola del "Missing-Self" (Il Doppio Controllo Anti-Evasione)',
      mnemonicBody:
        'I linfociti T citotossici (CD8+) riconoscono i peptidi virali SOLO su [[MHC-I]]. Se un virus (es. CMV o HIV) riduce MHC-I per sfuggire ai CD8+, perde il segnale inibitorio per i recettori [[KIR]] e viene immediatamente ucciso dalle cellule [[NK (Natural Killer)]]!',
      bridgeToNextBand: {
        label: 'Ponte Fisiologico 3 → 4 · Come nascono miliardi di recettori specifici (BCR/TCR) e come vengono presentati gli antigeni su MHC?',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 4 · CAP. II (V(D)J, BTK, MHC-I, MHC-II, CROSS-PRES, TIMO/AIRE)
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-4-vdj-mhc',
      number: 4,
      shortNavLabel: '4. V(D)J, MHC & Timo',
      title: 'Fascia 4 · Generazione del Repertorio V(D)J, Processazione MHC I/II e Selezione Timica',
      chaptersLabel: 'Capitolo II (Sez. 2.1–2.7)',
      objective:
        'Obiettivo: costruire recettori antigenici unici su B e T (V(D)J), verificare che funzionino senza attaccare i nostri tessuti (selezione timica/midollare) e caricare i peptidi su MHC-I e MHC-II.',
      tone: 'indigo',
      visualSimulators: ['vdj', 'bcr-btk', 'processing', 'cross-pres', 'thymus'],
      steps: [
        {
          stepNumber: 14,
          nodeId: 'n2-rag-vdj',
          expandedTitle: 'RAG1/2 (Enzimi Recombinasi) & TdT → Ricombinazione Somatica V(D)J (Variabile-Diversità-Giunzione)',
          compartment: 'Midollo Osseo (Linfociti B) & Timo (Linfociti T)',
          roleAndGoal:
            'Con un numero limitato di geni, il sistema genera oltre 10¹¹ recettori diversi (BCR e TCR) tagliando e riassemblando casualmente segmenti V, D e J tramite RAG1/2, aggiungendo nucleotidi casuali N (enzima TdT) e ricucendo il DNA (riparazione NHEJ: Artemis, DNA-PKcs).',
          arrowToNext: 'Passo 14 → 15 · Nei linfociti B immaturi il recettore neogenerato viene testato al Checkpoint Pre-BCR',
          arrowType: 'activates',
          simulatorId: 'vdj'
        },
        {
          stepNumber: 15,
          nodeId: 'n2-prebcr-btk',
          expandedTitle: 'Pre-BCR (Recettore Pre-B) & BTK (Tirosina Chinasi di Bruton)',
          compartment: 'Midollo Osseo · Maturazione del Linfocita B',
          roleAndGoal:
            'Quando la catena pesante μ è assemblata correttamente con una catena leggera surrogata (Pre-BCR), la chinasi BTK trasduce il segnale di sopravvivenza, blocca il riarrangiamento sull’altro cromosoma (esclusione allelica) e fa avanzare il linfocita B verso la maturità.',
          arrowToNext: 'Passo 15 → 16 · Perché i linfociti T possano vedere gli antigeni, le cellule devono esporli sulle molecole MHC',
          arrowType: 'bridge',
          simulatorId: 'bcr-btk'
        },
        {
          stepNumber: 16,
          nodeId: 'n2-mhc1-tap',
          expandedTitle: 'Via Citosolica MHC-I (Complesso Maggiore di Istocompatibilità Classe I) · Proteasoma & TAP1/2',
          compartment: 'Tutte le Cellule Nucleate → Presentazione ai T CD8+',
          roleAndGoal:
            'Serve a mostrare ciò che succede DENTRO la cellula (virus o proteine tumorali). Le proteine citosoliche vengono tagliate dall’immunoproteasoma, pompate nel Reticolo Endoplasmatico dal trasportatore TAP1/2 e caricate su MHC-I (tasca chiusa: 8–10 aminoacidi) per i T CD8+.',
          arrowToNext: 'Passo 16 → 17 · In parallelo, gli antigeni catturati dall’ESTERNO seguono la Via Endocitaria MHC-II',
          arrowType: 'activates',
          simulatorId: 'processing'
        },
        {
          stepNumber: 17,
          nodeId: 'n2-mhc2-hladm',
          expandedTitle: 'Via Endocitaria MHC-II (Classe II) · Catena Invariante (Ii), CLIP & Chaperone HLA-DM',
          compartment: 'APC Professionali (DC, Macrofagi, Linfociti B) → Presentazione ai T CD4+',
          roleAndGoal:
            'Serve a mostrare ciò che è stato fagocitato dall’ESTERNO (batteri extracellulari). La catena Ii blocca la tasca di MHC-II nel Reticolo lasciando il tappo CLIP; nel fagolisosoma acido, HLA-DM rimuove CLIP e inserisce il peptide microbico (13–25 aa) per i T CD4+.',
          arrowToNext: 'Passo 17 → 18 · Eccezione chiave: come attivano i T CD8+ le DC se non sono infettate dal virus?',
          arrowType: 'activates'
        },
        {
          stepNumber: 18,
          nodeId: 'n2-cross-pres',
          expandedTitle: 'Cross-Presentazione da cDC1 (Cellule Dendritiche Convenzionali di Tipo 1)',
          compartment: 'Linfonodi · Ponte tra Antigene Esogeno e Risposta CD8+',
          roleAndGoal:
            'Le cDC1 specializzate inglobano residui di cellule infette o tumorali dall’esterno e li deviano dal fagosoma al citosol, caricandoli su MHC-I. Così attivano i linfociti T CD8+ naïve (priming) anche contro virus o tumori che non infettano direttamente le DC.',
          arrowToNext: 'Passo 18 → 19 · Prima di uscire in circolo, tutti i linfociti T superano il severo esame del Timo',
          arrowType: 'bridge',
          simulatorId: 'cross-pres'
        },
        {
          stepNumber: 19,
          nodeId: 'n2-thymus-aire',
          expandedTitle: 'Selezione Timica (cTEC / mTEC) & Fattore AIRE (Regolatore Autoimmune)',
          compartment: 'Timo · Corticale (Selezione Positiva) & Midollare (Selezione Negativa)',
          roleAndGoal:
            'Nella corticale (cTEC) sopravvivono solo i timociti capaci di riconoscere debolmente le nostre MHC (Selezione Positiva → restrizione MHC). Nella midollare (mTEC), il fattore AIRE fa esprimere antigeni di organi periferici (insulina, tiroide): chi li lega troppo forte viene eliminato per apoptosi (Selezione Negativa) o diventa Treg.',
          arrowToNext: 'Fine Fascia 4 · I linfociti T e B maturi, sicuri e selezionati ora incontrano l’antigene nel linfonodo',
          arrowType: 'bridge',
          simulatorId: 'thymus'
        }
      ],
      mnemonicTitle: 'Regola del "Prodotto = 8" & Guasti Classici d’Esame',
      mnemonicBody:
        'Ricorda: [[CD4 × MHC-II = 8]] (antigeni esogeni endocitati → Helper) e [[CD8 × MHC-I = 8]] (antigeni endogeni citosolici → Citotossici). Deficit [[RAG1/2]] = SCID T−B−NK+; deficit [[BTK]] = Agammaglobulinemia di [[Bruton (XLA)]]; deficit [[TAP1/2]] = Sindrome dei Linfociti Nudi di Tipo I; deficit [[AIRE]] = Sindrome poliendocrina [[APS-1]].',
      bridgeToNextBand: {
        label: 'Ponte Fisiologico 4 → 5 · Nel linfonodo inizia la Risposta Adattativa (Sinapsi T, Polarizzazione Th e Centro Germinativo)',
        type: 'activates'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 5 · CAP. III (SINAPSI, CD28/CTLA-4, IL-2, Th1/2/17, CTL, CD40L, Tfh, GC, TI)
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-5-adaptive',
      number: 5,
      shortNavLabel: '5. Sinapsi, Th & B',
      title: 'Fascia 5 · Attivazione Adattativa: Sinapsi T, Polarizzazione T Helper, CTL e Centro Germinativo',
      chaptersLabel: 'Capitolo III (Sez. 3.1–3.8)',
      objective:
        'Obiettivo: attivare in modo controllato i linfociti T (3 Segnali), differenziarli nello specialista giusto per ogni patogeno (Th1, Th2, Th17, Tfh, CTL) e guidare i linfociti B a produrre anticorpi ad altissima affinità.',
      tone: 'purple',
      visualSimulators: ['synapse', 'polarization', 'gc', 'class-switch', 'jakstat'],
      steps: [
        {
          stepNumber: 20,
          nodeId: 'n3-tcr-zap70',
          expandedTitle: 'Segnale 1 · Sinapsi Immunologica (cSMAC/pSMAC) & Cascata TCR → Lck → ZAP-70 → LAT',
          compartment: 'Zona T del Linfonodo · Contatto DC – Linfocita T',
          roleAndGoal:
            'Il TCR (Recettore T) riconosce il complesso peptide-MHC sulla Cellula Dendritica. Il corecettore CD4/CD8 porta la chinasi Lck che fosforila i motivi ITAM di CD3, reclutando la chinasi ZAP-70 e l’adattatore LAT per accendere le vie del Calcio, MAPK e NF-κB.',
          arrowToNext: 'Passo 20 → 21 · Il solo Segnale 1 non basta (dà anergia): serve il Segnale 2 di Costimolazione',
          arrowType: 'activates',
          simulatorId: 'synapse'
        },
        {
          stepNumber: 21,
          nodeId: 'n3-cd28-ctla4',
          expandedTitle: 'Segnale 2 · Costimolazione CD28 (Acceleratore) vs CTLA-4 (Freno Inibitorio Competitivo)',
          compartment: 'Sinapsi DC – Linfocita T · Controllo di Sicurezza',
          roleAndGoal:
            'CD28 sul linfocita T lega B7 (CD80/CD86) sulla DC matura confermando il pericolo reale e autorizzando l’attivazione. Successivamente, CTLA-4 (espresso sui T attivati e Treg) lega B7 con affinità 20 volte maggiore per spegnere la risposta ed evitare danni autoimmuni.',
          arrowToNext: 'Passo 21 → 22 · Segnale 1 + Segnale 2 scatenano il flusso di Calcio e la produzione autocrina di IL-2',
          arrowType: 'activates'
        },
        {
          stepNumber: 22,
          nodeId: 'n3-calcineurin-il2',
          expandedTitle: 'Asse Ca²⁺ / Calcineurina → NFAT (Fattore Nucleare T Attivati) → IL-2 (Interleuchina-2)',
          compartment: 'Linfocita T Attivato · Espansione Clonale',
          roleAndGoal:
            'Il calcio attiva la fosfatasi Calcineurina, che defosforila NFAT facendolo entrare nel nucleo per trascrivere IL-2 e il suo recettore ad alta affinità CD25 (IL-2Rα). L’IL-2 fa moltiplicare il clone T da poche cellule a migliaia (bersaglio di Ciclosporina e Tacrolimus).',
          arrowToNext: 'Passo 22 → 23 · Le citochine ambientali della DC (Segnale 3) decidono quale specialista T Helper diventerà il CD4+',
          arrowType: 'activates'
        },
        {
          stepNumber: 23,
          nodeId: 'n3-th-polarization',
          expandedTitle: 'Segnale 3 · Polarizzazione dei Linfociti T Helper (CD4+) tramite Citochine e Master TF',
          compartment: 'Zona T del Linfonodo · Smistamento Funzionale',
          roleAndGoal:
            'In base al tipo di microbo riconosciuto dalla DC, specifiche citochine attivano vie JAK/STAT e fattori trascrizionali maestri (Master TF) che differenziano il CD4+ naïve in Th1 (T-bet), Th2 (GATA3), Th17 (RORγt) oppure Tfh (Bcl-6).',
          arrowToNext: 'Passo 23 → 24 · Se il patogeno è intracellulare (IL-12 / IFN-γ), nasce il programma Th1',
          arrowType: 'activates',
          simulatorId: 'polarization'
        },
        {
          stepNumber: 24,
          nodeId: 'nx-th1-axis',
          expandedTitle: 'Linfocita Th1 (T-bet) → IFN-γ (Interferone-gamma) → Attivazione Macrofagi M1',
          compartment: 'Difesa contro Batteri Intracellulari (es. Micobatteri) & Virus',
          roleAndGoal:
            'Indotto da IL-12 e IFN-γ, il linfocita Th1 secerne IFN-γ per potenziare i macrofagi in senso M1 (massima produzione di ossido nitrico NO, ROS e fusione fago-lisosomiale) e stimola anticorpi IgG opsonizzanti.',
          arrowToNext: 'Passo 24 → 25 · Contro elminti/allergeni o batteri extracellulari/funghi si attivano invece Th2 e Th17',
          arrowType: 'activates'
        },
        {
          stepNumber: 25,
          nodeId: 'nx-th2-th17-axis',
          expandedTitle: 'Assi Th2 (GATA3 · IL-4/IL-5/IL-13) & Th17 (RORγt · IL-17/IL-22)',
          compartment: 'Difesa Mucosale, Anti-Elminti (Th2) & Anti-Funghi/Batteri (Th17)',
          roleAndGoal:
            'Th2 (indotto da IL-4) recluta eosinofili (IL-5), stimola muco/peristalsi (IL-13) e switch a IgE contro elminti (ma guida anche le allergie). Th17 (indotto da TGF-β + IL-6 + IL-23) secerne IL-17/IL-22 reclutando neutrofili e peptidi antimicrobici contro funghi (Candida) e batteri extracellulari.',
          arrowToNext: 'Passo 25 → 26 · Con l’aiuto di IL-2/IFN-γ, i T CD8+ diventano Killer Citotossici (CTL)',
          arrowType: 'activates'
        },
        {
          stepNumber: 26,
          nodeId: 'n3-ctl-perforin',
          expandedTitle: 'CTL (Linfocita T Citotossico CD8+) · Perforina, Granzima B & Via Fas–FasL',
          compartment: 'Tessuti Periferici · Eliminazione Cellule Infette da Virus o Tumorali',
          roleAndGoal:
            'Il CTL riconosce il peptide su MHC-I e rilascia granuli litici mirati: la Perforina forma pori nella membrana bersaglio attraverso cui il Granzima B entra e attiva le Caspasi scatenando apoptosi pulita (senza necrosi diffusa).',
          arrowToNext: 'Passo 26 → 27 · Nel frattempo, al confine fra zona T e follicolo B inizia la cooperazione T–B',
          arrowType: 'bridge'
        },
        {
          stepNumber: 27,
          nodeId: 'n3-cd40l-cd40',
          expandedTitle: 'Cooperazione T–B · Asse CD40L (CD154 su T Helper) – CD40 (su Linfocita B)',
          compartment: 'Confine Zona T / Follicolo B · Interruttore dell’Immunità Umorale',
          roleAndGoal:
            'Il linfocita B cattura l’antigene col BCR e lo presenta su MHC-II al T Helper. Il legame CD40L–CD40 è il segnale indispensabile che permette al linfocita B di entrare nel Centro Germinativo e cambiare classe anticorpale (da IgM a IgG, IgA, IgE).',
          arrowToNext: 'Passo 27 → 28 · I T Follicolari Helper (Tfh) guidano i linfociti B dentro il Centro Germinativo',
          arrowType: 'activates'
        },
        {
          stepNumber: 28,
          nodeId: 'nx-tfh-bmem',
          expandedTitle: 'Tfh (Linfocita T Follicolare Helper · Bcl-6 / IL-21) → Plasmacellule a Lunga Vita & Linfociti B Memoria',
          compartment: 'Follicolo Linfatico · Output Duraturo della Risposta Umorale',
          roleAndGoal:
            'Esprimendo CXCR5 e Bcl-6, il Tfh migra nel follicolo e fornisce IL-21 e CD40L ai linfociti B vincenti, differenziandoli in Plasmacellule (fabbriche di anticorpi nel midollo osseo) e Linfociti B della Memoria (pronti per risposte secondarie fulminee).',
          arrowToNext: 'Passo 28 → 29 · Nel Centro Germinativo l’enzima AID perfeziona l’affinità e la classe degli anticorpi',
          arrowType: 'activates',
          simulatorId: 'gc'
        },
        {
          stepNumber: 29,
          nodeId: 'n3-gc-aid',
          expandedTitle: 'Centro Germinativo · Enzima AID (Citidina Deaminasi) → SHM (Ipermutazione Somatica) & CSR (Switch di Classe)',
          compartment: 'Zona Scura (Proliferazione/Mutazione) & Zona Chiara (Selezione su FDC)',
          roleAndGoal:
            'AID deamina citosine sul DNA delle Ig guidando due processi chiave: 1) Ipermutazione Somatica (SHM) per aumentare l’affinità (i cloni migliori sopravvivono catturando l’antigene sulle FDC); 2) Scambio di Classe (CSR) da IgM a IgG, IgA o IgE secondo le citochine.',
          arrowToNext: 'Passo 29 → 30 · Esiste anche una scorciatoia rapida senza aiuto T per i polisaccaridi batterici',
          arrowType: 'activates',
          simulatorId: 'class-switch'
        },
        {
          stepNumber: 30,
          nodeId: 'nx-ti-b1-mz',
          expandedTitle: 'Risposte TI (T-Indipendenti: TI-1 / TI-2) · Linfociti B-1 & B della Zona Marginale Splenica (MZ)',
          compartment: 'Milza & Cavità Sierose · Difesa Rapida Anti-Batteri Capsulati',
          roleAndGoal:
            'I polisaccaridi ripetuti (TI-2, es. capsula di Pneumococco) aggregano direttamente molti BCR sui linfociti B della Zona Marginale generando IgM rapide senza T Helper (ma senza memoria né switch). Per proteggere i bambini sotto i 2 anni si usano vaccini glicoconiugati che reclutano i T Helper.',
          arrowToNext: 'Fine Fascia 5 · Gli anticorpi secreti entrano nel circolo: ora vediamo come distruggono i patogeni insieme al Complemento',
          arrowType: 'bridge'
        }
      ],
      mnemonicTitle: 'Ricettario Rapido dei 3 Segnali & Dello Switch Anticorpale',
      mnemonicBody:
        'Attivazione T = [[Segnale 1 (TCR–MHC)]] + [[Segnale 2 (CD28–B7)]] + [[Segnale 3 (Citochine)]]. Senza CD40L o senza l’enzima [[AID]] si ha la [[Sindrome da Iper-IgM]] (solo IgM, zero IgG/IgA/IgE). Switch guidato da citochine: [[IFN-γ]] → IgG1/IgG3; [[IL-4]] → IgE; [[TGF-β]] → IgA.',
      bridgeToNextBand: {
        label: 'Ponte Fisiologico 5 → 6 · Gli anticorpi IgM e IgG attivano il Sistema del Complemento e i Recettori Fc sulle cellule effettrici',
        type: 'activates'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 6 · CAP. IV (COMPLEMENTO 3 VIE + MAC + RECETTORI Fc + mAb/BiTE/ADC)
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-6-complement-fc',
      number: 6,
      shortNavLabel: '6. Complemento & Fc',
      title: 'Fascia 6 · Meccanismi Effettori: Cascata del Complemento (3 Vie + MAC), Recettori Fc e Monoclonali',
      chaptersLabel: 'Capitolo IV (Sez. 4.1–4.7)',
      objective:
        'Obiettivo: capire come anticorpi e proteine plasmatiche del complemento collaborano per opsonizzare i microbi, richiamare infiammazione, lisare le membrane (MAC) e potenziare le terapie con anticorpi monoclonali.',
      tone: 'amber',
      visualSimulators: ['complement', 'antibody'],
      steps: [
        {
          stepNumber: 31,
          nodeId: 'n4-c1q-c1inh',
          expandedTitle: 'Via Classica del Complemento · Complesso C1q–C1r–C1s (su IgM/IgG) ⊣ Freno C1-INH (C1-Inibitore)',
          compartment: 'Plasma · Innesco Dipendente da Anticorpi (Immunità Umorale)',
          roleAndGoal:
            'C1q si lega alle code Fc di una singola IgM pentamerica (massima efficienza) oppure di almeno due IgG vicine sull’antigene. Attiva le proteasi C1r/C1s che tagliano C4 e C2 formando la C3 convertasi classica (C4b2a). Il regolatore C1-INH spegne C1r/C1s e impedisce la liberazione di Bradichinina.',
          arrowToNext: 'Passo 31 → 32 · Seconda via parallela (anticorpo-indipendente): la Via Lectinica',
          arrowType: 'activates',
          simulatorId: 'complement'
        },
        {
          stepNumber: 32,
          nodeId: 'nx-comp-lectin',
          expandedTitle: 'Via Lectinica del Complemento · MBL (Lectina Legante il Mannosio) / Ficoline → MASP-1/2',
          compartment: 'Plasma · Innesco Innato su Zuccheri Microbici',
          roleAndGoal:
            'MBL e Ficoline riconoscono residui di mannosio esposti sulle pareti di batteri, funghi e virus (assenti sulle nostre cellule). Attivano le proteasi MASP-1/2 (equivalenti a C1r/C1s) che clivano C4 e C2 generando la stessa C3 convertasi C4b2a della Via Classica.',
          arrowToNext: 'Passo 32 → 33 · Terza via parallela (sempre attiva a basso regime): la Via Alternativa',
          arrowType: 'activates'
        },
        {
          stepNumber: 33,
          nodeId: 'n4-c3bbb-fh',
          expandedTitle: 'Via Alternativa · Tick-Over spontaneo di C3 → C3bBb (Stabilizzata da Properdina) ⊣ Fattore H & Fattore I',
          compartment: 'Superficie Microbica · Ciclo di Amplificazione Innata',
          roleAndGoal:
            'Nel plasma C3 subisce idrolisi lenta spontanea (tick-over). Se C3b si fissa su un microbo privo di acido sialico, lega il Fattore B (tagliato dal Fattore D) formando la C3 convertasi alternativa C3bBb (stabilizzata da Properdina). Sulle nostre cellule sane, Fattore H e Fattore I degradano subito C3b proteggendo il self.',
          arrowToNext: 'Passo 33 → 34 · Tutte e 3 le vie convergono su C3 e C5 generando i frammenti effettori comuni',
          arrowType: 'activates'
        },
        {
          stepNumber: 34,
          nodeId: 'nx-comp-c3c5',
          expandedTitle: 'Convergenza C3/C5 Convertasi · Frammenti "b" (C3b Opsonina) vs Frammenti "a" (C3a / C5a Anafilotossine)',
          compartment: 'Snodo Centrale del Complemento · 3 Funzioni Effettrici',
          roleAndGoal:
            'Il taglio di C3 e C5 genera due famiglie: i frammenti grandi "b" (C3b, C4b) restano incollati al microbo per renderlo appetibile ai fagociti (opsonizzazione via CR1/CR3); i frammenti piccoli "a" (C3a, C5a) tornano nel torrente circolatorio scatenando chemiotassi neutrofila e degranulazione mastocitaria.',
          arrowToNext: 'Passo 34 → 35 · Il frammento C5b innesca la fase litica terminale perforando il patogeno',
          arrowType: 'activates'
        },
        {
          stepNumber: 35,
          nodeId: 'n4-mac-cd55-cd59',
          expandedTitle: 'MAC (Membrane Attack Complex · C5b–C6–C7–C8–poli-C9) ⊣ Freni GPI CD55 (DAF) & CD59 (Protectina)',
          compartment: 'Membrana Bersaglio · Lisi Osmotica (Specie Neisseria)',
          roleAndGoal:
            'C5b recluta C6 e C7 (che si inseriscono nei lipidi), poi C8 e un anello di 12–18 molecole di C9 (omologo della perforina) formando un poro che fa esplodere il batterio per ingresso d’acqua. Sulle nostre cellule sane, CD55 (dissocia C3 convertasi) e CD59 (blocca il poro C9) impediscono l’autolisi.',
          arrowToNext: 'Passo 35 → 36 · Oltre al complemento, gli anticorpi IgG armano le cellule killer tramite i Recettori Fc',
          arrowType: 'bridge'
        },
        {
          stepNumber: 36,
          nodeId: 'n4-fcgr3a-adcc',
          expandedTitle: 'Recettori Fc Attivatori · FcγRI (CD64) & FcγRIIIA (CD16a su NK) → Fagocitosi & ADCC',
          compartment: 'Cellule NK & Macrofagi · Uccisione Dipendente da Anticorpi',
          roleAndGoal:
            'Le cellule NK usano FcγRIIIA (CD16a, dotato di domini attivatori ITAM) per agganciare la coda Fc delle IgG1/IgG3 fissate su cellule infette o tumorali, scatenando l’ADCC (Citotossicità Cellulo-Mediata Dipendente da Anticorpi) — meccanismo chiave di Rituximab e Trastuzumab.',
          arrowToNext: 'Passo 36 → 37 · Per evitare produzione infinita di anticorpi interviene l’unico recettore Fc inibitorio',
          arrowType: 'inhibits',
          simulatorId: 'antibody'
        },
        {
          stepNumber: 37,
          nodeId: 'n4-fcgr2b-itim',
          expandedTitle: 'FcγRIIB (CD32b · Dominio Inibitorio ITIM / Fosfatasi SHIP-1) · Feedback Negativo Umorale',
          compartment: 'Linfociti B & Fagociti · Spegnimento della Risposta IgG',
          roleAndGoal:
            'Quando gli anticorpi IgG nel sangue sono ormai abbondanti, gli immunocomplessi co-aggregano il BCR e FcγRIIB sullo stesso linfocita B: il dominio ITIM recluta la fosfatasi SHIP-1 che arresta l’attivazione B e impedisce l’eccesso anticorpale.',
          arrowToNext: 'Passo 37 → 38 · Infine, il recettore FcRn prolunga l’emivita delle IgG e dei farmaci monoclonali',
          arrowType: 'bridge'
        },
        {
          stepNumber: 38,
          nodeId: 'n4-fcrn-mabs',
          expandedTitle: 'FcRn (Recettore Neonatale Fc · Riciclo pH-Dipendente) & Biotecnologia mAb / BiTE / ADC',
          compartment: 'Endotelio & Placenta · Emivita IgG (21 gg) e Farmaci Biologici',
          roleAndGoal:
            'FcRn salva le IgG dalla degradazione lisosomiale (legandole a pH acido 6.0 e rilasciandole nel sangue a pH 7.4 → emivita 21 giorni) e le trasferisce dalla madre al feto via placenta. L’ingegneria anticorpale sfrutta queste proprietà per creare anticorpi bispecifici (BiTE) e coniugati a farmaci (ADC).',
          arrowToNext: 'Fine Fascia 6 · Completata l’immunità sistemica, vediamo la specializzazione delle grandi superfici mucose e i vaccini',
          arrowType: 'bridge'
        }
      ],
      mnemonicTitle: 'Regola d’Oro del Complemento ("a = Acqua/Sangue · b = Batterio")',
      mnemonicBody:
        'Frammento [[a]] (C3a, C5a) → torna nel torrente circolatorio con effetto infiammatorio/chemiotattico. Frammento [[b]] (C3b, C4b) → si incolla al batterio per opsonizzarlo (eccezione storica: C2a/C2b). Clinica cruciale: deficit [[C1-INH]] = [[Angioedema Ereditario]] (da Bradichinina, non risponde ad antistaminici); deficit [[CD55/CD59 (gene PIGA)]] = [[EPN]] (trattata con [[Eculizumab]] anti-C5); deficit [[C5–C9]] = meningiti ricorrenti da [[Neisseria]].',
      bridgeToNextBand: {
        label: 'Ponte Fisiologico 6 → 7 · Sulle mucose (intestino e vie aeree) l’obiettivo cambia: difendere senza infiammare (sIgA & Microbiota) e costruire memoria coi Vaccini',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 7 · CAP. V (MUCOSE, CELLULE M, HOMING, sIgA, MICROBIOTA, VACCINI)
    // ------------------------------------------------------------------------
    {
      id: 'imm-band-7-mucosal-vaccines',
      number: 7,
      shortNavLabel: '7. Mucose & Vaccini',
      title: 'Fascia 7 · Immunità Mucosale (GALT / sIgA), Microbiota e Vaccinologia Razionale',
      chaptersLabel: 'Capitolo V (Sez. 5.1–5.7)',
      objective:
        'Obiettivo: proteggere le enormi superfici mucose mantenendo tolleranza verso cibo e microbiota commensale tramite IgA secretorie (sIgA), e applicare tutti i meccanismi dell’immunologia per progettare vaccini efficaci.',
      tone: 'emerald',
      visualSimulators: ['kinetics', 'jakstat'],
      steps: [
        {
          stepNumber: 39,
          nodeId: 'n5-mcells-galt',
          expandedTitle: 'GALT (Tessuto Linfoide Associato all’Intestino) · Cellule M (Microfold) & Placche di Peyer',
          compartment: 'Epitelio Intestinale · Campionamento Luminale',
          roleAndGoal:
            'Le Cellule M specializzate trasportano intatti gli antigeni dal lume intestinale verso le Placche di Peyer sottostanti (transcitosi) consegnandoli alle Cellule Dendritiche mucosali CD103+ senza rompere la barriera epiteliale.',
          arrowToNext: 'Passo 39 → 40 · Le DC intestinali CD103+ producono Acido Retinoico che imprime l’indirizzo intestinale ai linfociti',
          arrowType: 'activates'
        },
        {
          stepNumber: 40,
          nodeId: 'n5-homing-a4b7',
          expandedTitle: 'Imprinting Mucosale · Acido Retinoico (Vitamina A) → Integrina α4β7 & Recettore CCR9',
          compartment: 'Linfonodi Mesenterici → Lamina Propria Intestinale',
          roleAndGoal:
            'L’Acido Retinoico prodotto dalle DC mucosali induce sui linfociti B e T attivati l’integrina α4β7 (che lega MAdCAM-1 sui vasi intestinali) e il recettore CCR9 (che sente CCL25): così i linfociti tornano esattamente nella parete intestinale (target di Vedolizumab nelle MICI).',
          arrowToNext: 'Passo 40 → 41 · Nella lamina propria le plasmacellule secernono IgA dimeriche trasportate nel lume',
          arrowType: 'activates'
        },
        {
          stepNumber: 41,
          nodeId: 'n5-pigr-siga',
          expandedTitle: 'pIgR (Recettore Poli-Immunoglobulinico) → Transcitosi & sIgA (Immunoglobuline A Secretorie)',
          compartment: 'Epitelio Mucosale → Lume Intestinale / Respiratorio',
          roleAndGoal:
            'Le IgA dimeriche (unite dalla catena J) si legano a pIgR sul lato basolaterale dell’enterocita e vengono rilasciate nel muco rivestite dal Componente Secretorio (che le protegge dalle proteasi). Effettuano "esclusione immunitaria" neutralizzando patogeni senza attivare complemento né infiammazione.',
          arrowToNext: 'Passo 41 → 42 · Le sIgA modellano un microbiota sano che a sua volta educa il sistema immunitario',
          arrowType: 'activates'
        },
        {
          stepNumber: 42,
          nodeId: 'n5-microbiota-scfa',
          expandedTitle: 'Microbiota Commensale · SCFA (Acidi Grassi a Catena Corta: Butirrato) & Asse Intestino–Cervello',
          compartment: 'Simbiosi Metabolica & Tolleranza Orale',
          roleAndGoal:
            'I batteri commensali fermentano le fibre alimentari producendo Butirrato (SCFA), che nutre gli enterociti, rafforza le giunzioni strette e inibisce le HDAC favorendo il differenziamento di Treg (FOXP3+) anti-infiammatori e la tolleranza verso gli alimenti.',
          arrowToNext: 'Passo 42 → 43 · Infine, sfruttiamo memoria B/T e adiuvanti innati per prevenire le infezioni con i Vaccini',
          arrowType: 'bridge'
        },
        {
          stepNumber: 43,
          nodeId: 'n5-vaccines-mrna',
          expandedTitle: 'Vaccinologia Razionale · Vaccini mRNA–LNP (Nanoparticelle Lipidiche), Adiuvanti & Glicoconiugati',
          compartment: 'Immunizzazione Attiva · Risposta Secondaria & Memoria Duratura',
          roleAndGoal:
            'I vaccini insegnano al sistema immunitario senza causare la malattia: gli adiuvanti (es. sali d’alluminio, MPL, LNP) accendono i PRR innati fornendo il Segnale 2; i vaccini a mRNA fanno sintetizzare la proteina virale dentro le cellule attivando sia MHC-I (CD8+) sia anticorpi neutralizzanti; i glicoconiugati convertono antigeni polisaccaridici TI-2 in T-dipendenti con memoria.',
          simulatorId: 'kinetics'
        }
      ],
      mnemonicTitle: 'Sintesi Finale di Immunologia Generale (Cap. 0–V)',
      mnemonicBody:
        'Sulle mucose vince la non-infiammazione: [[Cellule M]] campionano → [[Acido Retinoico]] imprime [[α4β7 + CCR9]] → [[pIgR]] esporta [[sIgA]] (con Componente Secretorio anti-proteasi) → [[Butirrato (SCFA)]] mantiene i [[Treg]]. Nei vaccini, un antigene purificato senza [[adiuvante]] non accende le DC e induce tolleranza invece di memoria!'
    }
  ]
};

// ============================================================================
// TAVOLA 2: IMMUNOPATOLOGIA & TERAPIA (CLINICA · CAP. VI → CAP. VIII)
// ============================================================================

export const IMMUNOPATHOLOGY_MASTER_BOARD: MasterBoardDefinition = {
  id: 'immunopathology',
  title: 'Tavola 2 — Immunopatologia, Autoimmunità, Trapianti, Oncologia & Immunodeficienze',
  shortLabel: 'Immunopatologia (Cap. VI–VIII)',
  chaptersRange: 'Cap. VI → Cap. VIII',
  subtitle:
    'Quando il sistema immunitario reagisce troppo (Ipersensibilità, Autoimmunità), attacca un organo salvavita (Trapianti), viene spento dai tumori (Immuno-Oncologia) o presenta un difetto genetico/acquisito (SCID, HIV).',
  howToRead:
    'Ogni fascia mostra il meccanismo patogenetico passo-passo con sigle estese, frecce causali esplicite, farmaci bersaglio e link agli schemi visivi e ai casi d’esame.',
  bands: [
    // ------------------------------------------------------------------------
    // FASCIA 1 · CAP. VI (IPERSENSIBILITÀ I–IV & CELIACHIA)
    // ------------------------------------------------------------------------
    {
      id: 'pat-band-1-hypersensitivity',
      number: 1,
      shortNavLabel: '1. Ipersensibilità I–IV',
      title: 'Fascia 1 · Reazioni di Ipersensibilità (Classificazione Gell & Coombs I–IV) e Malattia Celiaca',
      chaptersLabel: 'Capitolo VI (Sez. 6.1–6.5)',
      objective:
        'Obiettivo: distinguere in modo immediato meccanismo, tempo di insorgenza, mediatori e malattie prototipo dei 4 tipi di ipersensibilità (I = IgE/Mastociti, II = IgG su cellule/recettori, III = Immunocomplessi, IV = Linfociti T).',
      tone: 'rose',
      visualSimulators: ['cytokines', 'mhc-pocket'],
      steps: [
        {
          stepNumber: 1,
          nodeId: 'n6-type1-fceri',
          expandedTitle: 'Ipersensibilità Tipo I (Fase di Sensibilizzazione) · Allarmine TSLP → Th2 (IL-4/IL-13) → IgE su FcεRI',
          compartment: 'Primo Contatto con Allergene · Asintomatica ma "Arma" i Mastociti',
          roleAndGoal:
            'In soggetti atopici l’allergene stimola allarmine epiteliali (TSLP, IL-33) che polarizzano i T CD4+ in Th2. IL-4 e IL-13 inducono i linfociti B a produrre IgE specifiche, che si fissano stabilmente al recettore ad altissima affinità FcεRI su mastociti e basofili.',
          arrowToNext: 'Passo 1 → 2 · Al SECONDO contatto, l’allergene fa ponte (cross-linking) tra due IgE scatenando i sintomi in pochi minuti',
          arrowType: 'activates'
        },
        {
          stepNumber: 2,
          nodeId: 'n6-mast-mediators',
          expandedTitle: 'Ipersensibilità Tipo I (Scatenamento) · Istamina (Fase Immediata) & Leucotrieni SRS-A / Eosinofili (Fase Tardiva)',
          compartment: 'Anafilassi, Asma Allergico, Rinite & Orticaria',
          roleAndGoal:
            'Entro 5–15 minuti il mastocita rilascia granuli preformati (Istamina, Triptasi → vasodilatazione, broncospasmo, shock anafilattico: farmaco salvavita Adrenalina IM). Dopo 6–12 ore arrivano mediatori neosintetizzati (Leucotrieni C4/D4/E4 = SRS-A, Prostaglandine) e reclutamento di eosinofili via IL-5 (Fase Tardiva).',
          arrowToNext: 'Passo 2 → 3 · Diversa dal Tipo I: nel Tipo II gli anticorpi IgG/IgM colpiscono antigeni FISSI su cellule o recettori',
          arrowType: 'bridge',
          simulatorId: 'cytokines'
        },
        {
          stepNumber: 3,
          nodeId: 'n6-type2-cytotoxic',
          expandedTitle: 'Ipersensibilità Tipo II (Anticorpo-Mediata su Antigeni Fissi) · Citotossica vs Disfunzione Recettoriale',
          compartment: 'Anemie Emolitiche, Goodpasture, Miastenia Gravis & Morbo di Graves',
          roleAndGoal:
            'IgG o IgM riconoscono antigeni ancorati a membrane cellulari o matrice extracellulare causando 3 esiti: 1) Lisi/opsonizzazione (anemia emolitica, reazione trasfusionale); 2) Infiammazione locale (sindrome di Goodpasture); 3) Alterazione funzionale di un recettore senza distruggere la cellula (blocco recettore ACh nella Miastenia Gravis; stimolazione recettore TSH nel Graves).',
          arrowToNext: 'Passo 3 → 4 · Nel Tipo III gli antigeni sono invece SOLUBILI e formano aggregati circolanti nel sangue',
          arrowType: 'bridge'
        },
        {
          stepNumber: 4,
          nodeId: 'n6-type3-ic',
          expandedTitle: 'Ipersensibilità Tipo III (Immunocomplessi Circolanti Ag–Ab) → Deposito Vascolare, C3a/C5a & Neutrofili',
          compartment: 'Vasculiti, Glomerulonefriti, Malattia da Siero & Reazione di Arthus',
          roleAndGoal:
            'Antigeni solubili legati a IgG/IgM formano immunocomplessi (IC) in lieve eccesso di antigene che non vengono eliminati e si incastrano nei capillari (rene, articolazioni, cute). Qui attivano il complemento (C3a/C5a consumando C3/C4 nel sangue) e richiamano neutrofili che liberano enzimi litici (necrosi fibrinoide).',
          arrowToNext: 'Passo 4 → 5 · A differenza dei Tipi I–III (anticorpi), il Tipo IV è mediato esclusivamente da Linfociti T (Ritardata 48–72h)',
          arrowType: 'bridge'
        },
        {
          stepNumber: 5,
          nodeId: 'n6-type4-celiac',
          expandedTitle: 'Ipersensibilità Tipo IV (Cellulo-Mediata · Pichler IVa–IVd) & Malattia Celiaca (tTG2 + HLA-DQ2/DQ8)',
          compartment: 'Dermatite da Contatto, Mantoux, Diabete Tipo 1 & Celiachia',
          roleAndGoal:
            'Compare in 48–72 ore ed è guidata da sottoclassi T (IVa = Th1/Macrofagi; IVb = Th2/Eosinofili; IVc = CTL CD8+ es. SJS/TEN; IVd = Th17/Neutrofili). Nella Celiachia la Transglutaminasi Tissutale 2 (tTG2) deamida la gliadina del glutine caricandola negativamente: si incastra perfettamente nelle tasche HLA-DQ2/DQ8 attivando Th1 (IFN-γ) e linfociti intraepiteliali (IL-15/NKG2D) con atrofia dei villi.',
          arrowToNext: 'Fine Fascia 1 · Quando la risposta adattativa si rivolge contro i nostri stessi organi nasce l’Autoimmunità',
          arrowType: 'bridge',
          simulatorId: 'mhc-pocket'
        }
      ],
      mnemonicTitle: 'Acronimo Rapido ACID per i 4 Tipi di Ipersensibilità',
      mnemonicBody:
        '[[Tipo I (A = Anafilattica/Allergica)]]: [[IgE]] + Mastociti (minuti · terapia anti-IgE [[Omalizumab]] o anti-IL-4Rα [[Dupilumab]]). [[Tipo II (C = Citotossica/Recettoriale)]]: IgG/IgM su antigeni fissi ([[Graves]], [[Miastenia Gravis]]). [[Tipo III (I = Immunocomplessi)]]: IC circolanti + calo sierico di [[C3/C4]]. [[Tipo IV (D = Delayed/Ritardata)]]: solo [[Linfociti T]] (48–72h, [[Celiachia]] legata a [[HLA-DQ2/DQ8]]).',
      bridgeToNextBand: {
        label: 'Ponte Clinico 1 → 2 · Perché normalmente NON ci autodistruggiamo? Come si rompe la Tolleranza nell’Autoimmunità?',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 2 · CAP. VII (TOLLERANZA & AUTOIMMUNITÀ)
    // ------------------------------------------------------------------------
    {
      id: 'pat-band-2-tolerance-autoimmunity',
      number: 2,
      shortNavLabel: '2. Tolleranza & Autoimmunità',
      title: 'Fascia 2 · Tolleranza Periferica (Treg, AICD) e Patogenesi dell’Autoimmunità Sistemica',
      chaptersLabel: 'Capitolo VII (Sez. 7.1–7.4)',
      objective:
        'Obiettivo: comprendere i freni che neutralizzano i linfociti autoreattivi sfuggiti a timo e midollo (Treg FOXP3+, apoptosi Fas–FasL) e capire come difetti genetici, ambientali e ormonali/epigenetici generino il Lupus (LES).',
      tone: 'purple',
      visualSimulators: ['thymus', 'b-tolerance'],
      steps: [
        {
          stepNumber: 6,
          nodeId: 'n7-treg-foxp3',
          expandedTitle: 'Linfociti Treg (T Regolatori CD4+CD25high) & Fattore Trascrizionale FOXP3',
          compartment: 'Tolleranza Periferica · "Polizia" Anti-Autoimmunità',
          roleAndGoal:
            'I Treg sopprimono i linfociti autoreattivi con 4 armi: 1) sequestrano IL-2 tramite altissimo CD25 ("spugna di IL-2"); 2) strappano B7 dalle DC con CTLA-4 (trans-endocitosi); 3) secernono citochine inibitorie TGF-β e IL-10; 4) convertono ATP infiammatorio in adenosina immunosoppressiva (CD39/CD73).',
          arrowToNext: 'Passo 6 → 7 · Secondo freno periferico: eliminare per suicidio programmato i linfociti stimolati cronicamente',
          arrowType: 'inhibits',
          simulatorId: 'b-tolerance'
        },
        {
          stepNumber: 7,
          nodeId: 'n7-fas-aicd',
          expandedTitle: 'AICD (Morte Cellulare Indotta da Attivazione) · Recettore Fas (CD95) – Ligando FasL',
          compartment: 'Tolleranza Periferica · Spegnimento dei Cloni Cronici',
          roleAndGoal:
            'Se un linfocita riconosce continuamente un auto-antigene persistente, esprime contemporaneamente Fas (CD95) e FasL attivando la via estrinseca dell’apoptosi (Caspasi-8). Mutazioni di Fas causano la sindrome ALPS (linfoproliferazione con linfociti T doppi negativi CD4−CD8− e citopenie autoimmuni).',
          arrowToNext: 'Passo 7 → 8 · Quando tolleranza centrale/periferica falliscono (insieme a deficit di rimozione detriti), emerge il LES',
          arrowType: 'bridge',
          simulatorId: 'thymus'
        },
        {
          stepNumber: 8,
          nodeId: 'n7-les-xist',
          expandedTitle: 'LES (Lupus Eritematoso Sistemico) · NETs non degradate, Firma IFN-I & lncRNA Xist (Dimorfismo Sessuale)',
          compartment: 'Autoimmunità Sistemica · Prevalenza Femminile 9:1',
          roleAndGoal:
            'Difetti nella clearance dei corpi apoptotici e delle NETs (es. deficit C1q o DNasi 1) espongono DNA/istoni alle pDC (TLR7/9) scatenando una firma cronica di Interferone di Tipo I e autoanticorpi anti-dsDNA/ANA (danno da immunocomplessi Tipo III). Nelle donne (XX) le ribonucleoproteine legate al lncRNA Xist (inattivazione cromosoma X) e il dosaggio doppio di TLR7 amplificano il rischio autoimmune.',
          arrowToNext: 'Fine Fascia 2 · Gli stessi meccanismi di riconoscimento MHC/anticorpi spiegano perché un organo trapiantato viene rigettato',
          arrowType: 'bridge'
        }
      ],
      mnemonicTitle: 'Le 3 Malattie Autoimmuni Monogeniche da Sapere all’Orale',
      mnemonicBody:
        '1) Mutazione [[AIRE]] (Timo) → [[APS-1 / APECED]] (candidiasi mucocutanea, ipoparatiroidismo, insufficienza surrenalica). 2) Mutazione [[FOXP3]] (X-linked) → [[Sindrome IPEX]] (enteropatia grave, diabete neonatale, eczema). 3) Mutazione [[Fas / CD95]] → [[ALPS]] (linfoadenopatia + cellule T doppie negative). Nel [[LES]], il farmaco [[Anifrolumab]] blocca il recettore IFNAR1.',
      bridgeToNextBand: {
        label: 'Ponte Clinico 2 → 3 · Dall’attacco contro il Self all’attacco contro l’Allo-MHC di un donatore: Trapianti e Rigetto',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 3 · CAP. VII (TRAPIANTI, RIGETTO & IMMUNOSOPPRESSORI)
    // ------------------------------------------------------------------------
    {
      id: 'pat-band-3-transplants',
      number: 3,
      shortNavLabel: '3. Trapianti & Rigetto',
      title: 'Fascia 3 · Immunologia dei Trapianti, Vie di Alloriconoscimento, Rigetto e GVHD',
      chaptersLabel: 'Capitolo VII (Sez. 7.5–7.7)',
      objective:
        'Obiettivo: capire perché il sistema immunitario riconosce così violentemente un organo trapiantato (Alloriconoscimento Diretto/Indiretto/Semidiretto), distinguere rigetto iperacuto/acuto/cronico e conoscere la GVHD nel trapianto di midollo.',
      tone: 'sky',
      visualSimulators: ['hla-genetics'],
      steps: [
        {
          stepNumber: 9,
          nodeId: 'n7-allorecognition',
          expandedTitle: 'Alloriconoscimento dell’Allo-MHC (HLA del Donatore) · Vie Diretta, Indiretta & Semidiretta',
          compartment: 'Innesco del Rigetto d’Organo Solido · Polimorfismo HLA',
          roleAndGoal:
            'Tre modalità di attivazione: 1) Via Diretta (le DC "passeggere" del donatore presentano MHC intatte del donatore ai T del ricevente → domina il rigetto acuto precoce); 2) Via Indiretta (le DC del ricevente processano peptidi HLA del donatore su self-MHC → guida rigetto cronico e anticorpi); 3) Via Semidiretta (cross-dressing di vescicole).',
          arrowToNext: 'Passo 9 → 10 · L’alloriconoscimento scatena rigetto cellulo-mediato, anticorpale (C4d+) o — nel midollo — GVHD',
          arrowType: 'activates',
          simulatorId: 'hla-genetics'
        },
        {
          stepNumber: 10,
          nodeId: 'n7-rejection-gvhd',
          expandedTitle: 'Rigetto Iperacuto / Acuto (C4d+) / Cronico & HSCT (Trapianto Midollo: GVHD vs Effetto GvL)',
          compartment: 'Clinica Trapiantologica & Farmaci Immunosoppressori',
          roleAndGoal:
            'Rigetto Iperacuto (minuti): anticorpi preformati anti-ABO/HLA → trombosi e complemento (prevenuto col Cross-Match). Rigetto Acuto (settimane): T CD8+ o anticorpi (marcatore bioptico C4d sui capillari). Rigetto Cronico (mesi/anni): arteriosclerosi obliterante dell’organo. Nel trapianto di midollo (HSCT), i T del donatore possono attaccare cute/fegato/intestino del ricevente (GVHD = Graft-versus-Host Disease) ma eliminano anche la leucemia residua (GvL).',
          arrowToNext: 'Fine Fascia 3 · Vediamo ora il lato opposto: come i TUMORI ingannano i freni immunitari e come li riattiviamo',
          arrowType: 'bridge'
        }
      ],
      mnemonicTitle: 'Mappa dei Farmaci Immunosoppressori nei Trapianti',
      mnemonicBody:
        'Blocco [[Calcineurina → NFAT → IL-2]]: [[Ciclosporina]] & [[Tacrolimus]]. Blocco [[Segnale 2 (CD28–B7)]]: [[Belatacept]] (CTLA-4–Ig). Blocco [[mTOR]] (proliferazione da IL-2): [[Sirolimus / Everolimus]]. Blocco sintesi purine linfocitarie: [[Micofenolato Mofetile]]. In biopsia renale, depositi lineari di [[C4d]] = firma certa di [[Rigetto Anticorpo-Mediato (ABMR)]].',
      bridgeToNextBand: {
        label: 'Ponte Clinico 3 → 4 · Nei tumori il problema è l’opposto del rigetto: il sistema immunitario viene spento dai Checkpoint!',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 4 · CAP. VIII (IMMUNO-ONCOLOGIA, CHECKPOINT & CAR-T)
    // ------------------------------------------------------------------------
    {
      id: 'pat-band-4-oncology',
      number: 4,
      shortNavLabel: '4. Oncologia & CAR-T',
      title: 'Fascia 4 · Immuno-Oncologia: Immunoediting (3 E), Checkpoint PD-1/PD-L1 e Terapia CAR-T',
      chaptersLabel: 'Capitolo VIII (Sez. 8.1–8.3)',
      objective:
        'Obiettivo: spiegare come i tumori evolvono per sfuggire al sistema immunitario (3 E), perché gli anticorpi anti-CTLA-4 e anti-PD-1 hanno rivoluzionato l’oncologia e come funzionano le cellule ingegnerizzate CAR-T.',
      tone: 'indigo',
      visualSimulators: ['checkpoint'],
      steps: [
        {
          stepNumber: 11,
          nodeId: 'n8-immunoediting-tme',
          expandedTitle: 'Immunoediting Tumorale (3 E: Eliminazione, Equilibrio, Evasione) & TME (Microambiente Tumorale)',
          compartment: 'Interazione Tumore – Sistema Immunitario',
          roleAndGoal:
            'In 3 fasi il sistema immunitario prima distrugge le cellule trasformate (Eliminazione), poi ne controlla le varianti residue (Equilibrio), finché emergono cloni resistenti (Evasione) che perdono MHC-I o reclutano cellule soppressive nel TME (Treg, macrofagi M2, MDSC, TGF-β, enzima IDO).',
          arrowToNext: 'Passo 11 → 12 · Per paralizzare i linfociti T infiltranti (TIL), il tumore accende il freno periferico PD-L1',
          arrowType: 'inhibits'
        },
        {
          stepNumber: 12,
          nodeId: 'n8-pd1-pdl1',
          expandedTitle: 'Checkpoint Periferico PD-1 (Programmed Death-1) ⊣ PD-L1 (Ligando Tumorale) & Terapia ICI',
          compartment: 'Microambiente Tumorale · Esaurimento T (Exhaustion) vs Blocco Farmacologico',
          roleAndGoal:
            'Il tumore (stimolato da IFN-γ) espone PD-L1 che lega PD-1 sui CTL CD8+ reclutando la fosfatasi SHP-2 e mandandoli in esaurimento funzionale. Gli Inibitori dei Checkpoint (ICI: Nivolumab/Pembrolizumab anti-PD-1; Atezolizumab anti-PD-L1; Ipilimumab anti-CTLA-4 nel linfonodo) "tolgono il freno" risvegliando i CTL anti-tumore.',
          arrowToNext: 'Passo 12 → 13 · Quando il tumore perde MHC-I o manca un riconoscimento T naturale, ingegnerizziamo i linfociti CAR-T',
          arrowType: 'activates',
          simulatorId: 'checkpoint'
        },
        {
          stepNumber: 13,
          nodeId: 'n8-cart-crs',
          expandedTitle: 'Terapia Cellulare CAR-T (Recettore Chimerico Antigenico) & Gestione CRS (Tempesta Citochinica)',
          compartment: 'Immunoterapia Adottiva · Leucemie B (CD19) & Mieloma (BCMA)',
          roleAndGoal:
            'I linfociti T del paziente vengono armati in laboratorio con un recettore chimerico (scFv anticorpale + CD3ζ + dominio costimolatore CD28 o 4-1BB): riconoscono l’antigene tumorale di superficie (es. CD19) in modo COMPLETAMENTE INDIPENDENTE DA MHC! Complicanza chiave: CRS (Sindrome da Rilascio Citochinico da IL-6 → terapia mirata con Tocilizumab anti-IL-6R).',
          arrowToNext: 'Fine Fascia 4 · Infine, cosa succede quando mancano geneticamente o vengono distrutti i linfociti stessi?',
          arrowType: 'bridge'
        }
      ],
      mnemonicTitle: 'Confronto d’Esame: Anti-CTLA-4 vs Anti-PD-1 vs CAR-T',
      mnemonicBody:
        '[[Anti-CTLA-4 (Ipilimumab)]] agisce precocemente nel [[linfonodo]] (fase di priming DC–T, maggiori tossicità autoimmuni irAE). [[Anti-PD-1 (Nivolumab / Pembrolizumab)]] agisce nei [[tessuti tumorali periferici]] risvegliando CTL esauriti. Le [[CAR-T]] bypassano la perdita di [[MHC-I]] e la loro complicanza [[CRS]] si tratta con [[Tocilizumab (anti-IL-6R)]].',
      bridgeToNextBand: {
        label: 'Ponte Clinico 4 → 5 · L’ultimo quadro patologico: quando il sistema immunitario è ASSENTE o DISTRUTTO (Immunodeficienze Primarie & HIV)',
        type: 'bridge'
      }
    },

    // ------------------------------------------------------------------------
    // FASCIA 5 · CAP. VIII (SCID, PID & HIV/AIDS)
    // ------------------------------------------------------------------------
    {
      id: 'pat-band-5-pid-hiv',
      number: 5,
      shortNavLabel: '5. SCID & HIV',
      title: 'Fascia 5 · Immunodeficienze Primarie (SCID & Screening TREC) e Immunodeficienza Acquisita (HIV-1 / AIDS)',
      chaptersLabel: 'Capitolo VIII (Sez. 8.4–8.6)',
      objective:
        'Obiettivo: riconoscere i principali fenotipi delle Immunodeficienze Combinate Gravi (SCID), lo screening neonatale TREC e il meccanismo con cui il retrovirus HIV-1 distrugge i linfociti T CD4+ portando all’AIDS.',
      tone: 'amber',
      visualSimulators: ['scid', 'bcr-btk'],
      steps: [
        {
          stepNumber: 14,
          nodeId: 'n8-scid-trec',
          expandedTitle: 'SCID (Immunodeficienza Combinata Grave · Catena γc, ADA, RAG1/2) & Screening Neonatale TREC',
          compartment: 'Emergenza Pediatrica · Assenza di Linfociti T (e spesso B/NK)',
          roleAndGoal:
            'Difetti genetici bloccano lo sviluppo linfocitario: mutazione catena γ comune (IL-2RG, X-linked) → T−B+NK− (mancano segnali IL-7 e IL-15); deficit enzima ADA (accumulo metaboliti tossici dATP) → T−B−NK−; deficit RAG1/2 → T−B−NK+. Lo screening neonatale su goccia di sangue cerca i TREC (cerchi di DNA escissi nel timo): se assenti, si interviene subito con trapianto HSCT o terapia genica prima delle infezioni fatali.',
          arrowToNext: 'Passo 14 → 15 · Controparte acquisita del crollo dei T CD4+: il retrovirus HIV-1',
          arrowType: 'bridge',
          simulatorId: 'scid'
        },
        {
          stepNumber: 15,
          nodeId: 'n8-hiv-nef',
          expandedTitle: 'HIV-1 (Virus dell’Immunodeficienza Umana) · gp120 (CD4 + CCR5/CXCR4), Proteina Nef & Piroptosi CD4+',
          compartment: 'Infezione Cronica → Deplezione Linfociti T CD4+ → AIDS (< 200 CD4+/μL)',
          roleAndGoal:
            'La glicoproteina virale gp120 lega CD4 e il corecettore CCR5 (ceppi R5 iniziali; omozigoti Δ32-CCR5 sono resistenti!) o CXCR4 (ceppi X4 tardivi), mentre gp41 fonde le membrane. La proteina virale Nef internalizza MHC-I (evasione CTL) e CD4. La maggior parte dei CD4+ nel GALT e nei linfonodi muore per Piroptosi infiammatoria (sensore IFI16 → Caspasi-1). La terapia ART sopprime la viremia e previene l’AIDS.',
          simulatorId: 'bcr-btk'
        }
      ],
      mnemonicTitle: 'Quadro Sinottico delle Immunodeficienze Primarie (Chi Manca → Che Infezioni Dà)',
      mnemonicBody:
        'Difetto [[Linfociti B / Anticorpi (Bruton BTK, CVID)]] → batteri extracellulari capsulati (otiti, polmoniti) dopo i 6 mesi (esaurite IgG materne). Difetto [[Linfociti T (DiGeorge 22q11, SCID)]] → virus, funghi (Candida, Pneumocystis) e micobatteri fin dai primi mesi. Difetto [[Fagociti (LAD-1 CD18, CGD NOX2)]] → ascessi da Stafilococco/Aspergillus. Difetto [[HIV-1]] → crollo [[CD4+]] (soglia AIDS < [[200/μL]]). Ricorda: nei pazienti [[SCID]] sono VIETATI i [[vaccini vivi attenuati]]!'
    }
  ]
};

export const MASTER_BOARDS: Record<MasterBoardId, MasterBoardDefinition> = {
  immunology: IMMUNOLOGY_MASTER_BOARD,
  immunopathology: IMMUNOPATHOLOGY_MASTER_BOARD
};

/**
 * Trova in quale delle 2 Tavole Master (e in quale fascia/tappa) si trova un dato nodeId.
 */
export function findNodeLocationInMasterBoards(nodeId: string): {
  boardId: MasterBoardId;
  bandId: string;
  stepNumber: number;
} | null {
  for (const board of [IMMUNOLOGY_MASTER_BOARD, IMMUNOPATHOLOGY_MASTER_BOARD]) {
    for (const band of board.bands) {
      const found = band.steps.find((s) => s.nodeId === nodeId);
      if (found) {
        return { boardId: board.id, bandId: band.id, stepNumber: found.stepNumber };
      }
    }
  }
  return null;
}

/**
 * Mappa eventuali vecchi chapterId (0..8) o legacy pathwayId verso la Tavola & Fascia corrispondente.
 */
export function resolveInitialBoardTarget(
  chapterId?: number,
  pathwayId?: string
): { boardId: MasterBoardId; bandId?: string } {
  if (typeof chapterId === 'number') {
    if (chapterId === 0) return { boardId: 'immunology', bandId: 'imm-band-1-organs' };
    if (chapterId === 1) return { boardId: 'immunology', bandId: 'imm-band-2-innate' };
    if (chapterId === 2) return { boardId: 'immunology', bandId: 'imm-band-4-vdj-mhc' };
    if (chapterId === 3) return { boardId: 'immunology', bandId: 'imm-band-5-adaptive' };
    if (chapterId === 4) return { boardId: 'immunology', bandId: 'imm-band-6-complement-fc' };
    if (chapterId === 5) return { boardId: 'immunology', bandId: 'imm-band-7-mucosal-vaccines' };
    if (chapterId === 6) return { boardId: 'immunopathology', bandId: 'pat-band-1-hypersensitivity' };
    if (chapterId === 7) return { boardId: 'immunopathology', bandId: 'pat-band-2-tolerance-autoimmunity' };
    if (chapterId === 8) return { boardId: 'immunopathology', bandId: 'pat-band-4-oncology' };
  }
  if (pathwayId) {
    if (pathwayId.includes('hypersensitivity') || pathwayId.includes('allergy')) {
      return { boardId: 'immunopathology', bandId: 'pat-band-1-hypersensitivity' };
    }
    if (pathwayId.includes('tolerance') || pathwayId.includes('transplant')) {
      return { boardId: 'immunopathology', bandId: 'pat-band-2-tolerance-autoimmunity' };
    }
    if (pathwayId.includes('onco') || pathwayId.includes('checkpoint') || pathwayId.includes('hiv') || pathwayId.includes('pid')) {
      return { boardId: 'immunopathology', bandId: 'pat-band-4-oncology' };
    }
    if (pathwayId.includes('complement') || pathwayId.includes('fcr')) {
      return { boardId: 'immunology', bandId: 'imm-band-6-complement-fc' };
    }
    if (pathwayId.includes('antiviral')) {
      return { boardId: 'immunology', bandId: 'imm-band-3-antiviral' };
    }
    if (pathwayId.includes('mucosal')) {
      return { boardId: 'immunology', bandId: 'imm-band-7-mucosal-vaccines' };
    }
  }
  return { boardId: 'immunology' };
}
