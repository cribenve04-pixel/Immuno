/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ATLANTE SINOTTICO A SCHEMA ELETTRICO — DATABASE TIPOLOGICO DEI 9 MACRO-CAPITOLI
 * Copertura completa: Cap. 0 -> Cap. VIII, nodi molecolari, tracce elettriche
 * (attivazione, inibizione/checkpoint, ponti fisiologici trasversali),
 * profili Knock-Out (esame orale), bersagli farmacologici e 8 Percorsi d'Esame.
 */

export type SignalEdgeType = 'activates' | 'inhibits' | 'bridge';

export type NodeCategory =
  | 'organ'
  | 'sensor'
  | 'kinase'
  | 'receptor'
  | 'transcription'
  | 'effector'
  | 'checkpoint'
  | 'pathology';

export interface MacroChapterChip {
  chapterId: number; // 0..8
  romanId: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  accentHex: string;
  defaultLessonNumber: number;
  defaultSectionId: string;
  /** Coordinate (px) nel canvas Macro 1200x760 */
  x: number;
  y: number;
  keySummary: string;
  coreMolecules: string[];
}

export interface MacroBridgeEdge {
  id: string;
  sourceChapter: number;
  targetChapter: number;
  label: string;
  type: SignalEdgeType;
  pathwayId?: string;
  description: string;
}

export interface DrugTargetItem {
  name: string;
  drugClass: string;
  action: string;
  clinicalEffect: string;
}

export interface KnockoutProfile {
  geneOrTarget: string;
  mutationType: 'Loss-of-Function' | 'Gain-of-Function' | 'Blocco Farmacologico / Evasione';
  clinicalSyndrome: string;
  downstreamShortCircuit: string;
  labSignature: string;
  oralExamPearl: string;
}

export interface CircuitNode {
  id: string;
  chapterId: number; // 0..8
  code: string; // Sigla breve da chip, es. "BTK", "RAG1/2"
  label: string;
  subtitle: string;
  category: NodeCategory;
  /** Posizione nella vista Micro del singolo capitolo (canvas 1120x660) */
  x: number;
  y: number;
  /** Riferimento esatto al Manuale (BOOK_CHAPTERS / App.tsx) */
  manualLink: {
    chapterRoman: string;
    sectionCode: string;
    sectionTitle: string;
    lessonNumber: number;
    sectionId: string;
  };
  /** Tag e sectionId per match con ALL_EXAM_QUESTIONS */
  quizMatch: {
    keywords: string[];
    lessonNumbers: number[];
    targetSectionPrefixes?: string[];
  };
  mechanism: {
    summary: string;
    domainsAndActors: string[];
    kinasesAndTFs: string[];
    cytokinesAndMediators: string[];
  };
  knockout: KnockoutProfile;
  drugs: DrugTargetItem[];
}

export interface CircuitEdge {
  id: string;
  source: string;
  target: string;
  type: SignalEdgeType;
  label: string;
  mechanismDetail: string;
  /** Fattore interferente allineato a ImmunologyProcessMap.tsx */
  interferingFactor?: {
    factor: string;
    action: string;
    clinicalEffect: string;
  };
}

export interface CrossChapterPathway {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  examFocus: string;
  chaptersInvolved: number[];
  /** Ordine dei nodi nel percorso; il layout micro li dispone in flusso pulito */
  nodeIds: string[];
  /** Posizioni dedicate per il canvas percorso (1160x660) */
  layout: Record<string, { x: number; y: number }>;
  /** Archi addizionali o prioritari da mostrare nel percorso */
  highlightedEdgeIds?: string[];
}

// ============================================================================
// 1. VISTA MACRO: 9 MACRO-CHIP (CAP. 0 -> CAP. VIII) & PONTI FISIOLOGICI
// ============================================================================

export const MACRO_CHAPTER_CHIPS: MacroChapterChip[] = [
  {
    chapterId: 0,
    romanId: '0',
    shortTitle: 'Fondamenti & Organi',
    title: 'Architettura, Ematopoiesi & Trained Immunity',
    subtitle: 'Nicchia CXCL12/CXCR4 · Timo/Linfonodi · S1P',
    accentHex: '#4f46e5',
    defaultLessonNumber: 0,
    defaultSectionId: 'sec-0-logica',
    x: 90,
    y: 70,
    keySummary: 'Origine midollare delle cellule immunitarie, traffico linfocitario (HEV/S1P) e memoria epigenetica innata.',
    coreMolecules: ['CXCL12/CXCR4', 'H3K4me3', 'CD62L/CCR7', 'S1P/S1PR1']
  },
  {
    chapterId: 1,
    romanId: 'I',
    shortTitle: 'Immunità Innata & NK',
    title: 'Barriere, PRR, Inflammasoma, Neutrofili & NK',
    subtitle: 'TLR/STING · NLRP3 · NOX2 · CD18 · KIR/NKG2D',
    accentHex: '#059669',
    defaultLessonNumber: 1,
    defaultSectionId: 'sec-1-prr',
    x: 470,
    y: 70,
    keySummary: 'Sensori PAMP/DAMP, stato antivirale IFN-I, burst ossidativo neutrofilo e sorveglianza NK missing-self.',
    coreMolecules: ['TLR4/MyD88', 'NLRP3/GSDMD', 'NOX2', 'KIR/NKG2D']
  },
  {
    chapterId: 2,
    romanId: 'II',
    shortTitle: 'Basi Molecolari & MHC',
    title: 'Ig, V(D)J, BTK, Processazione MHC & AIRE',
    subtitle: 'RAG1/2 · Pre-BCR/BTK · TAP1/2 · HLA-DM · AIRE',
    accentHex: '#6366f1',
    defaultLessonNumber: 6,
    defaultSectionId: 'sec-2-vdj',
    x: 850,
    y: 70,
    keySummary: 'Generazione della diversità recettoriale V(D)J, presentazione MHC-I/II e selezione timica centrale.',
    coreMolecules: ['RAG1/2', 'BTK', 'TAP1/2', 'HLA-DM', 'AIRE']
  },
  {
    chapterId: 3,
    romanId: 'III',
    shortTitle: 'Attivazione T/B & AID',
    title: 'Sinapsi TCR, IL-2, Polarizzazione Th & Centro Germinativo',
    subtitle: 'Lck/ZAP-70 · CD28/CTLA-4 · CD40L · AID · CTL',
    accentHex: '#0284c7',
    defaultLessonNumber: 12,
    defaultSectionId: 'sec-3-sinapsi-tcr',
    x: 850,
    y: 300,
    keySummary: 'I tre segnali T, cooperazione T-B con switch isotipico AID, assi Th1/Th2/Th17/Tfh e citotossicità CTL.',
    coreMolecules: ['ZAP-70/NFAT', 'CTLA-4', 'CD40L', 'AID', 'Perforina']
  },
  {
    chapterId: 4,
    romanId: 'IV',
    shortTitle: 'Complemento & FcR',
    title: 'Cascata del Complemento, Regolatori, FcR & mAb',
    subtitle: 'C1q/C1-INH · C3bBb/FH · MAC/CD55-59 · FcRn · BiTE',
    accentHex: '#d97706',
    defaultLessonNumber: 15,
    defaultSectionId: 'sec-4-complemento-cascata',
    x: 470,
    y: 300,
    keySummary: 'Tre vie complementari convergenti su C3/MAC, freni self (DAF/CD59/FH), recettori Fc e ingegneria monoclonale.',
    coreMolecules: ['C1-INH', 'Fattore H', 'CD55/CD59', 'FcγRIIB', 'FcRn']
  },
  {
    chapterId: 5,
    romanId: 'V',
    shortTitle: 'Mucose, Microbiota & Vaccini',
    title: 'GALT, sIgA, Asse Gut-Brain & Vaccinologia',
    subtitle: 'Cellule M · α4β7/CCR9 · pIgR/sIgA · SCFA · mRNA-LNP',
    accentHex: '#0d9488',
    defaultLessonNumber: 23,
    defaultSectionId: 'sec-5-mucosale-galt',
    x: 90,
    y: 300,
    keySummary: 'Campionamento mucosale, transcitosi sIgA, tolleranza orale da butirrato e disegno razionale dei vaccini.',
    coreMolecules: ['α4β7/MAdCAM-1', 'pIgR/sIgA', 'Butirrato', 'mRNA-LNP']
  },
  {
    chapterId: 6,
    romanId: 'VI',
    shortTitle: 'Ipersensibilità I–IV',
    title: 'Danno Immuno-Mediato (Gell & Coombs) & Celiachia',
    subtitle: 'IgE/FcεRI · AB0/Rh · Immunocomplessi · tTG2/DQ2',
    accentHex: '#e11d48',
    defaultLessonNumber: 26,
    defaultSectionId: 'sec-6-gell-coombs-tipo1-sens',
    x: 90,
    y: 530,
    keySummary: 'Anafilassi e asma Th2 (Tipo I), citotossicità (II), vasculiti da IC (III) e ipersensibilità cellulo-mediata (IV).',
    coreMolecules: ['FcεRI/IgE', 'TSLP', 'Tipo II/III', 'tTG2/DQ2']
  },
  {
    chapterId: 7,
    romanId: 'VII',
    shortTitle: 'Tolleranza, Autoimmunità & Trapianti',
    title: 'Treg FOXP3, Sindromi Monogeniche, LES & Trapianti',
    subtitle: 'FOXP3/IPEX · Fas/ALPS · Xist/LES · GVHD/GvL',
    accentHex: '#9333ea',
    defaultLessonNumber: 30,
    defaultSectionId: 'sec-7-tolleranza-monogeniche',
    x: 470,
    y: 530,
    keySummary: 'Mantenimento del self periferico, breakdown autoimmunitario (APS-1, IPEX, LES) e rigetto dei trapianti.',
    coreMolecules: ['FOXP3', 'Fas/CD95', 'lncRNA Xist', 'C4d/GVHD']
  },
  {
    chapterId: 8,
    romanId: 'VIII',
    shortTitle: 'Onco-Immunologia, SCID & HIV',
    title: 'Immunoediting, Checkpoint, CAR-T, PID & AIDS',
    subtitle: 'PD-1/PD-L1 · CAR-T/CRS · SCID γc/ADA · HIV-1/Nef',
    accentHex: '#dc2626',
    defaultLessonNumber: 32,
    defaultSectionId: 'sec-8-tme-checkpoint',
    x: 850,
    y: 530,
    keySummary: 'Evasione tumorale e immunoterapia (Nobel 2018, CAR-T), immunodeficienze primitive e patogenesi di HIV-1.',
    coreMolecules: ['PD-1/PD-L1', 'CAR-T/IL-6', 'γc/JAK3', 'HIV-1/Nef']
  }
];

export const MACRO_BRIDGE_EDGES: MacroBridgeEdge[] = [
  {
    id: 'mb-0-1',
    sourceChapter: 0,
    targetChapter: 1,
    label: 'Mielopoiesi & Trained Immunity',
    type: 'activates',
    pathwayId: 'path-acute-inflammation',
    description: 'I progenitori midollari generano neutrofili, monociti, DC e cellule NK pronti alla difesa innata.'
  },
  {
    id: 'mb-1-2',
    sourceChapter: 1,
    targetChapter: 2,
    label: 'Attivazione DC → Processazione MHC',
    type: 'bridge',
    pathwayId: 'path-antiviral',
    description: 'I segnali PRR/IFN-I maturano le DC, accendono immunoproteasoma/MHC-I e MHC-II per il priming adattativo.'
  },
  {
    id: 'mb-2-3',
    sourceChapter: 2,
    targetChapter: 3,
    label: 'Presentazione pMHC → Sinapsi T/B',
    type: 'activates',
    pathwayId: 'path-humoral-complement',
    description: 'Linfociti T e B selezionati con repertorio V(D)J riconoscono l’antigene avviando sinapsi SMAC e centri germinativi.'
  },
  {
    id: 'mb-3-4',
    sourceChapter: 3,
    targetChapter: 4,
    label: 'IgG/IgM Switchate → Complemento & FcR',
    type: 'bridge',
    pathwayId: 'path-humoral-complement',
    description: 'Gli anticorpi maturati da AID fissano C1q (via classica) ed armano ADCC e fagocitosi tramite FcγR.'
  },
  {
    id: 'mb-4-5',
    sourceChapter: 4,
    targetChapter: 5,
    label: 'pIgR → Transcitosi sIgA Mucosale',
    type: 'bridge',
    pathwayId: 'path-mucosal-allergy',
    description: 'Le IgA dimeriche con catena J vengono trasportate attraverso l’epitelio mucosale proteggendo barriere e microbiota.'
  },
  {
    id: 'mb-5-6',
    sourceChapter: 5,
    targetChapter: 6,
    label: 'Rottura Barriera / Disbiosi → Allergia & Celiachia',
    type: 'bridge',
    pathwayId: 'path-mucosal-allergy',
    description: 'Danno epiteliale con rilascio di allarmine (TSLP/IL-33) o perdita di tolleranza orale innesca Tipo I e Tipo IV.'
  },
  {
    id: 'mb-3-7',
    sourceChapter: 3,
    targetChapter: 7,
    label: 'Checkpoint & Treg → Tolleranza Periferica',
    type: 'inhibits',
    pathwayId: 'path-tolerance-monogenic',
    description: 'CTLA-4, AICD e Treg FOXP3+ frenano i cloni autoreattivi prevenendo malattie autoimmuni e rigetto.'
  },
  {
    id: 'mb-3-8',
    sourceChapter: 3,
    targetChapter: 8,
    label: 'CTL / Checkpoint → Immuno-Oncologia & HIV',
    type: 'bridge',
    pathwayId: 'path-oncology-checkpoint',
    description: 'I CTL CD8+ sorvegliano i tumori ma vengono frenati da PD-1; i CD4+ sono il bersaglio primario di HIV-1.'
  },
  {
    id: 'mb-7-8',
    sourceChapter: 7,
    targetChapter: 8,
    label: 'Asse Tolleranza ↔ Evasione Tumorale',
    type: 'inhibits',
    pathwayId: 'path-oncology-checkpoint',
    description: 'I tumori cooptano i meccanismi fisiologici di tolleranza (Treg, PD-L1, TGF-β) per sfuggire all’immunosorveglianza.'
  },
  {
    id: 'mb-4-6',
    sourceChapter: 4,
    targetChapter: 6,
    label: 'Immunocomplessi & Complemento → Tipo II/III',
    type: 'bridge',
    pathwayId: 'path-acute-inflammation',
    description: 'Fissazione incontrollata del complemento e anafilotossine C3a/C5a guidano citotossicità Tipo II e vasculiti Tipo III.'
  }
];

// ============================================================================
// 2. NODI MOLECOLARI DEI 9 MACRO-CAPITOLI (CAP. 0 -> CAP. VIII)
// ============================================================================

export const CIRCUIT_NODES: CircuitNode[] = [
  // ================= CAPITOLO 0: FONDAMENTI & ORGANI LINFOIDI =================
  {
    id: 'n0-hsc-cxcl12',
    chapterId: 0,
    code: 'HSC · CXCR4',
    label: 'Nicchia Midollare & Asse CXCL12/CXCR4',
    subtitle: 'Ritenzione staminale & quiescenza ematopoietica',
    category: 'organ',
    x: 80,
    y: 110,
    manualLink: {
      chapterRoman: '0',
      sectionCode: '0.2',
      sectionTitle: 'Ematopoiesi & Atlante Cellulare',
      lessonNumber: 0,
      sectionId: 'sec-0-ematopoiesi'
    },
    quizMatch: {
      keywords: ['CXCL12', 'CXCR4', 'HSC', 'Plerixafor', 'nicchia', 'SDF-1', 'ematopoietiche'],
      lessonNumbers: [0, 1]
    },
    mechanism: {
      summary: 'Le cellule reticolari CAR e stromali endostali secernono CXCL12 (SDF-1), che lega CXCR4 sulle cellule staminali ematopoietiche CD34+ ancorandole nella nicchia ipossica midollare.',
      domainsAndActors: ['CXCL12 (SDF-1)', 'CXCR4 (GPCR)', 'c-Kit (CD117) / SCF', 'VLA-4 / VCAM-1'],
      kinasesAndTFs: ['Gαi', 'PI3K/Akt', 'HIF-1α (ipossia)'],
      cytokinesAndMediators: ['SCF (Stem Cell Factor)', 'TPO', 'Flt3L', 'IL-7']
    },
    knockout: {
      geneOrTarget: 'CXCR4 (Gain-of-Function C-terminale) / Blocco asse',
      mutationType: 'Gain-of-Function',
      clinicalSyndrome: 'Sindrome WHIM (mielokatessi) o mobilizzazione forzata HSC',
      downstreamShortCircuit: 'Mutazioni troncanti di CXCR4 impediscono la desensibilizzazione mediata da β-arrestina, intrappolando neutrofili maturi nel midollo (mielokatessi) con neutropenia periferica.',
      labSignature: 'Neutropenia severa periferica con midollo ipercellulare ricco di neutrofili senescenti',
      oralExamPearl: 'Ricorda l’antagonista Plerixafor (AMD3100): blocca CXCR4 per mobilizzare le HSC nel sangue periferico prima del trapianto autologo.'
    },
    drugs: [
      {
        name: 'Plerixafor (AMD3100)',
        drugClass: 'Piccola molecola antagonista CXCR4',
        action: 'Interrompe il legame CXCL12–CXCR4 nella nicchia midollare',
        clinicalEffect: 'Mobilizzazione rapida delle HSC CD34+ in circolo per aferesi e trapianto.'
      },
      {
        name: 'Filgrastim (G-CSF ricombinante)',
        drugClass: 'Fattore di crescita mieloide',
        action: 'Induce proteasi neutrofile che degradano CXCL12 e stimola granulopoiesi',
        clinicalEffect: 'Recupero da neutropenia post-chemioterapia e mobilizzazione staminale.'
      }
    ]
  },
  {
    id: 'n0-progenitors',
    chapterId: 0,
    code: 'CLP · CMP',
    label: 'Biforcazione Linfoide (CLP) vs Mieloide (CMP)',
    subtitle: 'Ikaros, PU.1, Notch-1 e Flt3L',
    category: 'transcription',
    x: 420,
    y: 110,
    manualLink: {
      chapterRoman: '0',
      sectionCode: '0.2',
      sectionTitle: 'Ematopoiesi & Atlante Cellulare',
      lessonNumber: 0,
      sectionId: 'sec-0-ematopoiesi'
    },
    quizMatch: {
      keywords: ['CLP', 'CMP', 'LMPP', 'Ikaros', 'Flt3', 'Notch-1', 'DLL4', 'progenitori'],
      lessonNumbers: [0, 1, 7, 11]
    },
    mechanism: {
      summary: 'Dal progenitore multipotente (MPP/LMPP) i gradienti trascrizionali di PU.1, Ikaros e Notch-1 instradano la maturazione verso il progenitore linfoide comune (T, B, NK, ILC) o mieloide comune (granulociti, monociti, DC).',
      domainsAndActors: ['LMPP', 'Flt3 (CD135)', 'IL-7Rα (CD127)', 'Notch-1 / DLL4 timico'],
      kinasesAndTFs: ['Ikaros (IKZF1)', 'PU.1 (dosi alte → mieloide)', 'Pax-5 (lignaggio B)', 'GATA-3/TCF-1 (lignaggio T)'],
      cytokinesAndMediators: ['Flt3L (sviluppo DC)', 'IL-7 (sopravvivenza T/B)', 'IL-15 (sviluppo NK)', 'M-CSF / GM-CSF']
    },
    knockout: {
      geneOrTarget: 'IKZF1 (Ikaros) / IL7R / Flt3',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Aplasia linfoide selettiva / Deficit DC / SCID T-B+NK+',
      downstreamShortCircuit: 'L’assenza di IL-7Rα nell’uomo abolisce la timopoiesi T (ma preserva B e NK → fenotipo T-B+NK+); la perdita di Ikaros compromette la transizione MPP → CLP.',
      labSignature: 'Linfopenia marcata con assenza di precursori T nel sangue periferico',
      oralExamPearl: 'Differenza chiave uomo vs topo: nell’uomo IL-7 è obbligatoria per i linfociti T ma non per i linfociti B!'
    },
    drugs: [
      {
        name: 'Midostaurina / Gilteritinib',
        drugClass: 'Inibitori tirosin-chinasici di Flt3',
        action: 'Inibiscono la segnalazione costitutiva di Flt3-ITD',
        clinicalEffect: 'Terapia mirata nella leucemia mieloide acuta (LAM) FLT3-mutata.'
      }
    ]
  },
  {
    id: 'n0-trained-immunity',
    chapterId: 0,
    code: 'TRAINED IMM.',
    label: 'Trained Immunity (Memoria Innata)',
    subtitle: 'Riprogrammazione epigenetica H3K4me3 & glicolisi',
    category: 'transcription',
    x: 80,
    y: 350,
    manualLink: {
      chapterRoman: '0',
      sectionCode: '0.1',
      sectionTitle: 'Logica Evolutiva & Trained Immunity',
      lessonNumber: 0,
      sectionId: 'sec-0-logica'
    },
    quizMatch: {
      keywords: ['Trained Immunity', 'BCG', 'epigenetica', 'H3K4me3', 'beta-glucani', 'memoria innata'],
      lessonNumbers: [0, 1, 2]
    },
    mechanism: {
      summary: 'Stimoli come β-glucani fungini (via Dectin-1) o vaccino BCG (via NOD2) riprogrammano monociti, macrofagi e precursori midollari attraverso rimodellamento cromatinico stabile e switch metabolico verso la glicolisi aerobica.',
      domainsAndActors: ['Dectin-1 (CLEC7A)', 'NOD2', 'Complesso Akt–mTOR–HIF-1α', 'Via del mevalonato'],
      kinasesAndTFs: ['H3K4me3 / H3K27ac (istoni aperti)', 'HIF-1α', 'mTORC1', 'Fumarato (inibitore KDM5)'],
      cytokinesAndMediators: ['Risposta potenziata TNF-α, IL-6, IL-1β a reincontro eterologo']
    },
    knockout: {
      geneOrTarget: 'Blocco mTOR / Deplezione mevalonato',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Perdita della protezione eterologa crociata (es. immunoparalisi da sepsi)',
      downstreamShortCircuit: 'L’inibizione di mTOR o della glicolisi impedisce la deposizione di H3K4me3 sui promotori pro-infiammatori; al contrario, dosi massive di LPS inducono tolleranza epigenetica.',
      labSignature: 'Ridotta secrezione di TNF-α e IL-6 da monociti dopo restimolazione',
      oralExamPearl: 'La Trained Immunity NON utilizza riarrangiamento V(D)J ma modificazioni epigenetiche reversibili trasmesse anche ai progenitori midollari (Trained Immunity centrale).'
    },
    drugs: [
      {
        name: 'Vaccino BCG intravescicale',
        drugClass: 'Immunomodulatore induttore di Trained Immunity',
        action: 'Attiva NOD2 e riprogramma epigeneticamente i macrofagi della parete vescicale',
        clinicalEffect: 'Immunoterapia standard di prima linea nel carcinoma uroteliale vescicale non muscolo-invasivo.'
      },
      {
        name: 'Metformina / Rapamicina',
        drugClass: 'Modulatori AMPK / mTOR',
        action: 'Inibiscono lo switch glicolitico mTOR-HIF-1α',
        clinicalEffect: 'Attenuano l’iper-reattività da Trained Immunity maladattativa (es. aterosclerosi).'
      }
    ]
  },
  {
    id: 'n0-hev-homing',
    chapterId: 0,
    code: 'HEV · CCR7',
    label: 'Homing Linfonodale via HEV (CD62L / CCR7)',
    subtitle: 'Accesso dei linfociti naive alle aree T/B',
    category: 'receptor',
    x: 420,
    y: 350,
    manualLink: {
      chapterRoman: '0',
      sectionCode: '0.4',
      sectionTitle: 'Organi Secondari: Linfonodi & Milza',
      lessonNumber: 0,
      sectionId: 'sec-0-organi-secondari'
    },
    quizMatch: {
      keywords: ['HEV', 'CCR7', 'CCL19', 'CCL21', 'CD62L', 'L-selectina', 'GlyCAM-1', 'CXCL13'],
      lessonNumbers: [0, 3, 5]
    },
    mechanism: {
      summary: 'I linfociti T naive e le DC mature esprimono CCR7 e L-selectina (CD62L): eseguono rolling su GlyCAM-1/CD34 solfatati delle venule ad endotelio alto (HEV), attivano LFA-1 grazie a CCL21/CCL19 e accedono alla paracorteccia T.',
      domainsAndActors: ['L-selectina (CD62L)', 'PNAd / GlyCAM-1 / CD34', 'CCR7', 'LFA-1 / ICAM-1'],
      kinasesAndTFs: ['Segnalazione inside-out via Rap1/Talina', 'KLF2 (trascrizione CD62L/CCR7)'],
      cytokinesAndMediators: ['CCL19 / CCL21 (area T)', 'CXCL13 / CXCR5 (follicolo B)']
    },
    knockout: {
      geneOrTarget: 'CCR7 / L-selectina (CD62L)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Mancato incontro APC–linfocita T naive nei linfonodi',
      downstreamShortCircuit: 'Senza CCR7 né le DC mature tissutali né i linfociti T naive possono convergere nella paracorteccia linfonodale, abolendo il priming adattativo primario.',
      labSignature: 'Linfonodi ipoplasici con mancata architettura paracorticale T',
      oralExamPearl: 'I linfociti B naive entrano dalle stesse HEV via CCR7, poi migrano nei follicoli seguendo il gradiente CXCL13 → CXCR5 prodotto dalle FDC.'
    },
    drugs: [
      {
        name: 'Natalizumab / Vedolizumab',
        drugClass: 'Anticorpi anti-integrine α4 / α4β7',
        action: 'Bloccano il trafficking linfocitario verso SNC o mucosa intestinale',
        clinicalEffect: 'Terapia mirata per Sclerosi Multipla (Natalizumab) e IBD (Vedolizumab).'
      }
    ]
  },
  {
    id: 'n0-s1p-egress',
    chapterId: 0,
    code: 'S1P · S1PR1',
    label: 'Egresso Linfocitario (Gradiente S1P / CD69)',
    subtitle: 'Uscita dai linfonodi verso la linfa efferente',
    category: 'receptor',
    x: 780,
    y: 230,
    manualLink: {
      chapterRoman: '0',
      sectionCode: '0.4',
      sectionTitle: 'Organi Secondari: Linfonodi & Milza',
      lessonNumber: 0,
      sectionId: 'sec-0-organi-secondari'
    },
    quizMatch: {
      keywords: ['S1P', 'S1PR1', 'sfingosina', 'CD69', 'egresso', 'Fingolimod'],
      lessonNumbers: [0, 3, 12, 31]
    },
    mechanism: {
      summary: 'La sfingosina-1-fosfato (S1P) è alta nel sangue e nella linfa efferente ma bassa nel parenchima linfonodale. I linfociti usano S1PR1 per uscire; se incontrano l’antigene, upregolano CD69 che degrada S1PR1 trattenendoli nel linfonodo per proliferare.',
      domainsAndActors: ['S1P (sfingolipide chemiotattico)', 'S1PR1 (GPCR)', 'CD69 (lectina tipo C di ritenzione)', 'S1P liasi'],
      kinasesAndTFs: ['KLF2', 'Antagonismo fisico CD69–S1PR1'],
      cytokinesAndMediators: ['IFN-I (induce CD69 precoce per trattenere i linfociti durante infezione virale)']
    },
    knockout: {
      geneOrTarget: 'S1PR1 (Internalizzazione forzata da Fingolimod)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Sequestro linfocitario nei linfonodi (linfopenia periferica terapeutica)',
      downstreamShortCircuit: 'L’internalizzazione irreversibile di S1PR1 impedisce ai linfociti T autoreattivi (es. nella Sclerosi Multipla) di uscire dai linfonodi e raggiungere il SNC.',
      labSignature: 'Linfopenia marcata nel sangue periferico con linfociti vitali intrappolati nei linfonodi',
      oralExamPearl: 'Fingolimod (FTY720) è un agonista funzionale: attiva S1PR1 causandone l’endocitosi e la degradazione prolungata!'
    },
    drugs: [
      {
        name: 'Fingolimod / Siponimod / Ozanimod',
        drugClass: 'Modulatori dei recettori S1PR1',
        action: 'Inducono internalizzazione e degradazione funzionale di S1PR1 sui linfociti',
        clinicalEffect: 'Bloccano l’egresso linfonodale dei T autoreattivi nella Sclerosi Multipla recidivante.'
      }
    ]
  },

  // ================= CAPITOLO 1: IMMUNITÀ INNATA, PRR & NK =================
  {
    id: 'n1-tlr4-myd88',
    chapterId: 1,
    code: 'TLR4 · NF-κB',
    label: 'Sensori TLR4 / MyD88 & TRIF',
    subtitle: 'Riconoscimento LPS, priming NF-κB e citochine',
    category: 'sensor',
    x: 70,
    y: 100,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.1',
      sectionTitle: 'Sensori PRR & Vie TLR',
      lessonNumber: 1,
      sectionId: 'sec-1-prr'
    },
    quizMatch: {
      keywords: ['TLR4', 'MyD88', 'TRIF', 'LPS', 'IRAK4', 'NF-kB', 'CD14', 'MD-2', 'UNC93B1'],
      lessonNumbers: [1, 3, 4]
    },
    mechanism: {
      summary: 'TLR4/MD-2/CD14 riconosce il lipopolisaccaride (LPS) batterico e attiva due vie: MyD88 → IRAK4/TRAF6/TAK1/IKK → NF-κB (citochine pro-infiammatorie e priming pro-IL-1β) e, dopo endocitosi, TRIF → TBK1/IRF3 → IFN-β.',
      domainsAndActors: ['TLR4 / MD-2 / CD14 / LBP', 'MyD88 (TIR + Death Domain)', 'TRIF', 'Complesso IKK (α/β/NEMO)'],
      kinasesAndTFs: ['IRAK4 / IRAK1', 'TAK1', 'NF-κB (p50/p65)', 'AP-1', 'IRF3'],
      cytokinesAndMediators: ['TNF-α', 'IL-1β (pro-forma)', 'IL-6', 'IL-12', 'CXCL8 (IL-8)']
    },
    knockout: {
      geneOrTarget: 'MYD88 / IRAK4 / IKBKG (NEMO)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Suscettibilità selettiva a batteri piogeni invasivi (S. pneumoniae) / EDA-ID (NEMO)',
      downstreamShortCircuit: 'Il blocco di MyD88/IRAK4 azzera la segnalazione di quasi tutti i TLR (eccetto TLR3) e IL-1R: mancano febbre, PCR elevata e reclutamento neutrofilo precoce.',
      labSignature: 'Infezioni pneumococciche gravi nell’infanzia con paradossale assenza di febbre e PCR bassa',
      oralExamPearl: 'TLR4 è l’unico TLR capace di segnalare tramite ENTRAMBE le vie adattatrici: MyD88 in membrana plasmatica e TRIF negli endosomi!'
    },
    drugs: [
      {
        name: 'Adalimumab / Infliximab / Tocilizumab',
        drugClass: 'Anticorpi anti-citochine a valle (TNF-α / IL-6R)',
        action: 'Neutralizzano le citochine effettrici trascritte da NF-κB',
        clinicalEffect: 'Controllo di artrite reumatoide, IBD e tempesta citochinica.'
      },
      {
        name: 'Glucocorticoidi (Prednisone / Desametasone)',
        drugClass: 'Agonisti del recettore nucleare GR',
        action: 'Trans-repressione diretta di NF-κB e induzione di IκBα',
        clinicalEffect: 'Potente spegnimento trascrizionale dell’infiammazione innata.'
      }
    ]
  },
  {
    id: 'n1-cgas-ifn1',
    chapterId: 1,
    code: 'STING · IFN-I',
    label: 'Asse cGAS-STING / RLR → Interferoni Tipo I',
    subtitle: 'Stato antivirale ISG (PKR, OAS/RNasi L, MxA)',
    category: 'sensor',
    x: 70,
    y: 350,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.5',
      sectionTitle: 'Interferoni Tipo I & ISG',
      lessonNumber: 1,
      sectionId: 'sec-1-antivirale'
    },
    quizMatch: {
      keywords: ['cGAS', 'STING', 'RIG-I', 'MDA5', 'IFN-alfa', 'IFN-beta', 'Interferoni di tipo I', 'PKR', 'OAS', 'pDC', 'STAT1'],
      lessonNumbers: [1, 4, 24]
    },
    mechanism: {
      summary: 'Il DNA citosolico attiva cGAS → cGAMP → STING, mentre l’RNA virale attiva RIG-I/MDA5 → MAVS. Entrambi attivano TBK1/IRF3 inducendo IFN-α/β, che via IFNAR1/2 → JAK1/TYK2 → ISGF3 (STAT1/STAT2/IRF9) trascrivono centinaia di ISG antivirali e upregolano MHC-I.',
      domainsAndActors: ['cGAS / 2’3’-cGAMP / STING', 'RIG-I / MDA5 / MAVS', 'IFNAR1/IFNAR2', 'PKR, OAS/RNasi L, MxA, Teterina'],
      kinasesAndTFs: ['TBK1 / IKKε', 'IRF3 / IRF7', 'JAK1 / TYK2', 'ISGF3 (STAT1-STAT2-IRF9)'],
      cytokinesAndMediators: ['IFN-α (massivo da pDC via TLR7/9)', 'IFN-β', 'IFN-λ (Tipo III mucosale)']
    },
    knockout: {
      geneOrTarget: 'TLR3 / UNC93B1 / STAT1 / IFNAR1',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Encefalite erpetica ricorrente (HSE) / Infezioni virali letali',
      downstreamShortCircuit: 'Il deficit della cascata IFN-I abolisce lo stato antivirale paracrino, riduce l’upregolazione di MHC-I e priva le cellule NK dello stimolo attivatorio precoce.',
      labSignature: 'Replicazione virale disseminata (es. HSV-1 nel SNC o COVID-19 critico con autoanticorpi anti-IFN-I)',
      oralExamPearl: 'Le mutazioni Gain-of-Function di STING (SAVI) o il deficit di TREX1 (Sindrome di Aicardi-Goutières) causano invece interferono-patie autoinfiammatorie!'
    },
    drugs: [
      {
        name: 'Anifrolumab',
        drugClass: 'Anticorpo monoclonale anti-IFNAR1',
        action: 'Blocca il recettore comune di tutti gli interferoni di tipo I',
        clinicalEffect: 'Spegne la "Type I IFN Signature" nel Lupus Eritematoso Sistemico (LES).'
      },
      {
        name: 'Baricitinib / Ruxolitinib',
        drugClass: 'Inibitori JAK1/JAK2',
        action: 'Bloccano la trasduzione JAK-STAT a valle di IFNAR',
        clinicalEffect: 'Impiegati nelle interferonopatie (SAVI) e nell’iperinfiammazione.'
      }
    ]
  },
  {
    id: 'n1-nlrp3-pyroptosis',
    chapterId: 1,
    code: 'NLRP3 · IL-1β',
    label: 'Inflammasoma NLRP3, Caspasi-1 & Piroptosi',
    subtitle: 'Modello a 2 segnali, Gasdermina D e IL-1β/IL-18',
    category: 'effector',
    x: 420,
    y: 100,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.2',
      sectionTitle: 'Inflammasoma NLRP3 & Piroptosi',
      lessonNumber: 4,
      sectionId: 'sec-1-inflammasoma'
    },
    quizMatch: {
      keywords: ['NLRP3', 'inflammasoma', 'ASC', 'caspasi-1', 'Gasdermina', 'piroptosi', 'IL-1', 'Pyrin', 'efflusso'],
      lessonNumbers: [4, 5]
    },
    mechanism: {
      summary: 'Dopo il Segnale 1 (priming NF-κB via TLR), il Segnale 2 (efflusso di K+, cristalli di urato MSU, ROS mitocondriali) induce oligomerizzazione di NLRP3 con l’adattatore ASC (PYD-CARD) e pro-caspasi-1. La caspasi-1 matura cliva pro-IL-1β, pro-IL-18 e Gasdermina D (pori piroptotici).',
      domainsAndActors: ['NLRP3 (PYD-NACHT-LRR)', 'ASC (PYCARD)', 'Pro-caspasi-1', 'Gasdermina D (GSDMD-N)'],
      kinasesAndTFs: ['NEK7 (co-fattore mitotico di NLRP3)', 'Caspasi-4/5 (via non canonica da LPS citosolico)'],
      cytokinesAndMediators: ['IL-1β matura', 'IL-18 (induce IFN-γ su NK)', 'DAMP rilasciati da piroptosi']
    },
    knockout: {
      geneOrTarget: 'NLRP3 (Gain-of-Function CAPS) / MEFV (Pyrin – FMF)',
      mutationType: 'Gain-of-Function',
      clinicalSyndrome: 'Criopirinopatie (CAPS: Muckle-Wells, NOMID) & Febbre Mediterranea Familiare',
      downstreamShortCircuit: 'L’attivazione spontanea dell’inflammasoma provoca secrezione cronica e incontrollata di IL-1β con febbri ricorrenti, orticaria, sierositi e rischio di amiloidosi AA.',
      labSignature: 'PCR, VES e proteina SAA (Amiloide Sierica A) marcatamente elevate durante gli attacchi sterili',
      oralExamPearl: 'Differenza chiave: la gotta è scatenata da cristalli di urato monosodico (MSU) che rompono i lisosomi macrofagici attivando proprio NLRP3!'
    },
    drugs: [
      {
        name: 'Anakinra / Canakinumab',
        drugClass: 'Antagonista IL-1R / mAb anti-IL-1β',
        action: 'Bloccano l’asse effettore IL-1β a valle dell’inflammasoma',
        clinicalEffect: 'Terapia salvavita nelle sindromi autoinfiammatorie (CAPS, FMF colchicina-resistente, pericardite ricorrente).'
      },
      {
        name: 'Colchicina',
        drugClass: 'Inibitore della polimerizzazione dei microtubuli',
        action: 'Impedisce l’assemblaggio dell’inflammasoma NLRP3/Pyrin',
        clinicalEffect: 'Profilassi cardine della Febbre Mediterranea Familiare e terapia dell’attacco gottoso.'
      }
    ]
  },
  {
    id: 'n1-cd18-extravasation',
    chapterId: 1,
    code: 'CD18 · LFA-1',
    label: 'Cascata di Stravaso & Integrine β2 (CD18)',
    subtitle: 'Rolling (sLeX/Selectine) → Adesione salda → Diapedesi',
    category: 'receptor',
    x: 780,
    y: 100,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.3',
      sectionTitle: 'Reclutamento & Stravaso',
      lessonNumber: 3,
      sectionId: 'sec-1-stravaso'
    },
    quizMatch: {
      keywords: ['CD18', 'LAD-1', 'LAD-2', 'LAD-3', 'LFA-1', 'Mac-1', 'Sialil-Lewis', 'selectina', 'PECAM', 'Kindlina', 'stravaso'],
      lessonNumbers: [3, 5]
    },
    mechanism: {
      summary: 'TNF/IL-1 inducono E/P-selectine endoteliali per il rolling (mediato da sLeX su PSGL-1); le chemochine (CXCL8) attivano il cambio conformazionale inside-out (Rap1/Talina/Kindlina-3) delle integrine β2 (LFA-1/Mac-1) che legano ICAM-1 per arresto saldo e diapedesi via PECAM-1.',
      domainsAndActors: ['Selectine P/E/L + Sialil-Lewis X', 'LFA-1 (CD11a/CD18)', 'Mac-1 (CD11b/CD18)', 'VLA-4 / VCAM-1', 'PECAM-1 (CD31)'],
      kinasesAndTFs: ['CalDAG-GEFI → Rap1', 'Talina-1 & Kindlina-3 (FERMT3)'],
      cytokinesAndMediators: ['CXCL8 (IL-8)', 'TNF-α / IL-1β', 'Istamina (esocitosi Corpi di Weibel-Palade)']
    },
    knockout: {
      geneOrTarget: 'ITGB2 (CD18) / SLC35C1 (LAD-2) / FERMT3 (LAD-3)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Deficit di Adesione Leucocitaria di Tipo 1 (LAD-1)',
      downstreamShortCircuit: 'L’assenza della catena β2 (CD18) impedisce l’adesione salda e la migrazione tissutale dei neutrofili: i focolai infettivi restano privi di pus nonostante neutrofilia ematica estrema.',
      labSignature: 'Caduta ritardata del moncone ombelicale, infezioni necrotiche SENZA pus, leucocitosi neutrofila > 30.000/μL',
      oralExamPearl: 'Ricorda la triade LAD: LAD-1 = CD18 (adesione salda); LAD-2 = trasportatore fucosio/sLeX (rolling); LAD-3 = Kindlina-3 (inside-out signaling + sanguinamento piastrinico).'
    },
    drugs: [
      {
        name: 'Glucocorticoidi (Demarginazione)',
        drugClass: 'Corticosteroidi sistemici',
        action: 'Downregolano L-selectina e molecole di adesione endoteliali',
        clinicalEffect: 'Causano leucocitosi neutrofila iatrogena da distacco del pool marginale.'
      }
    ]
  },
  {
    id: 'n1-nox2-netosis',
    chapterId: 1,
    code: 'NOX2 · NET',
    label: 'Burst Ossidativo NOX2, MPO & NETosi',
    subtitle: 'Anione superossido, HOCl e trappole cromatiniche PAD4',
    category: 'effector',
    x: 780,
    y: 350,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.4',
      sectionTitle: 'Neutrofili, NOX2 & NETosi',
      lessonNumber: 3,
      sectionId: 'sec-1-effettori'
    },
    quizMatch: {
      keywords: ['NOX2', 'NADPH', 'CGD', 'Granulomatosa', 'catalasi', 'MPO', 'HOCl', 'DHR', 'NET', 'PAD4'],
      lessonNumbers: [3, 5]
    },
    mechanism: {
      summary: 'Sulla membrana fagosomiale il complesso NADPH ossidasi (gp91phox/p22phox + p47/p67/p40phox + Rac2) riduce O2 ad anione superossido (O2•−) → H2O2 → Acido Ipocloroso (HOCl) tramite Mieloperossidasi (MPO). Inoltre, PAD4 citrullina gli istoni H3/H4 rilasciando NETs antimicrobiche.',
      domainsAndActors: ['CYBB (gp91phox)', 'p47phox / p67phox / p40phox', 'Mieloperossidasi (MPO)', 'Elastasi neutrofila', 'PAD4'],
      kinasesAndTFs: ['PKC', 'Rac2 GTPasi', 'Decondensazione cromatinica da citrullinazione'],
      cytokinesAndMediators: ['O2•−, H2O2, HOCl', 'Defensine α', 'Calprotectina (S100A8/A9)', 'MMP-8 / MMP-9']
    },
    knockout: {
      geneOrTarget: 'CYBB (gp91phox X-linked, 70%) o subunità autosomiche NOX2',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Malattia Granulomatosa Cronica (CGD)',
      downstreamShortCircuit: 'Il neutrofilo fagocita ma non genera ROS: i microrganismi catalasi-positivi (S. aureus, Aspergillus, Serratia, Burkholderia) degradano il proprio H2O2 sopravvivendo nel fagosoma e formando granulomi.',
      labSignature: 'Test citofluorimetrico DHR-123 (diidrorodamina) piatto/negativo (pattern bimodale nelle madri portatrici X-linked)',
      oralExamPearl: 'Perché i batteri catalasi-negativi (es. S. pneumoniae) vengono comunque uccisi nella CGD? Perché il neutrofilo "ruba" il loro H2O2 endogeno per alimentare la propria MPO!'
    },
    drugs: [
      {
        name: 'IFN-γ ricombinante + Profilassi TMP-SMX/Itraconazolo',
        drugClass: 'Immunoterapia profilattica CGD',
        action: 'Potenzia il killing NO-dipendente e residuo dei fagociti',
        clinicalEffect: 'Riduce drasticamente ascessi profondi e aspergillosi invasiva nella CGD.'
      }
    ]
  },
  {
    id: 'n1-nk-missing-self',
    chapterId: 1,
    code: 'NK · KIR/NKG2D',
    label: 'Cellule NK: Bilancio Missing-Self & Induced-Self',
    subtitle: 'KIR/NKG2A inibitori (ITIM) vs NKG2D/NCR/CD16a',
    category: 'checkpoint',
    x: 420,
    y: 350,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.6',
      sectionTitle: 'Cellule NK & ILCs',
      lessonNumber: 21,
      sectionId: 'sec-1-nk'
    },
    quizMatch: {
      keywords: ['KIR', 'NKG2D', 'NKG2A', 'MICA', 'missing-self', 'NK', 'NKp46', 'DAP10', 'SHP-1', 'licensing', 'CD56'],
      lessonNumbers: [21, 5, 20]
    },
    mechanism: {
      summary: 'La cellula NK integra segnali inibitori (KIR per HLA-A/B/C e CD94/NKG2A per HLA-E, che tramite ITIM reclutano SHP-1/SHP-2) con segnali attivatori (NKG2D–DAP10 legante MICA/B da stress, NCR NKp46/44/30 e CD16a per ADCC). Se MHC-I manca ("missing-self"), vince la lisi Perforina/Granzimi.',
      domainsAndActors: ['KIR inibitori (2DL/3DL)', 'CD94/NKG2A (HLA-E)', 'NKG2D + DAP10 (YINM)', 'NKp46/NKp44/NKp30', 'DNAM-1 vs TIGIT'],
      kinasesAndTFs: ['SHP-1 / SHP-2 (blocco in millisecondi)', 'PI3K / Vav-1', 'Syk / ZAP-70', 'Eomes / T-bet'],
      cytokinesAndMediators: ['IL-15 (sopravvivenza)', 'IL-12 + IL-18 → IFN-γ massivo', 'Perforina / Granzima B', 'TRAIL']
    },
    knockout: {
      geneOrTarget: 'Shedding di MICA/B o iper-espressione HLA-E (evasione) / Deficit NK',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Evasione tumorale / Suscettibilità ad Herpesvirus (CMV, EBV, VZV) / Preeclampsia (KIR AA + HLA-C2)',
      downstreamShortCircuit: 'Il distacco proteolitico (shedding) di MICA/B satura e internalizza NKG2D; la perdita del licensing NK o deficit di CD16/NK causa infezioni erpetiche recidivanti severe.',
      labSignature: 'Ridotta espressione di CD107a (LAMP-1) al test di degranulazione dopo stimolo con cellule K562',
      oralExamPearl: 'Ricorda Ruggeri & Velardi: nel trapianto aploidentico di midollo, NK alloreattive KIR-mismatched uccidono i blasti leucemici (effetto GvL) SENZA causare GVHD!'
    },
    drugs: [
      {
        name: 'Monalizumab',
        drugClass: 'Anticorpo monoclonale anti-NKG2A',
        action: 'Blocca il checkpoint inibitorio CD94/NKG2A–HLA-E su NK e CTL',
        clinicalEffect: 'Sblocca la citotossicità antitumorale NK-mediata in combinazione con anti-PD-L1 o Cetuximab.'
      },
      {
        name: 'Elotuzumab / NK-CAR',
        drugClass: 'mAb SLAMF7 / Terapia cellulare NK',
        action: 'Potenzia ADCC tramite CD16a e attivazione diretta delle NK',
        clinicalEffect: 'Mieloma multiplo e neoplasie ematologiche con minor rischio di CRS rispetto a CAR-T.'
      }
    ]
  },

  // ================= CAPITOLO 2: BASI MOLECOLARI, V(D)J & MHC =================
  {
    id: 'n2-rag-vdj',
    chapterId: 2,
    code: 'RAG1/2 · V(D)J',
    label: 'Ricombinazione Somatica V(D)J & NHEJ',
    subtitle: 'RAG1/2 (regola 12/23), Artemis, Ku70/80 e TdT',
    category: 'kinase',
    x: 70,
    y: 100,
    manualLink: {
      chapterRoman: 'II',
      sectionCode: '2.2',
      sectionTitle: 'Ricombinazione V(D)J & NHEJ',
      lessonNumber: 8,
      sectionId: 'sec-2-vdj'
    },
    quizMatch: {
      keywords: ['RAG', 'V(D)J', 'Artemis', 'Ku70', 'TdT', 'RSS', 'Omenn', 'hairpin', 'NHEJ', 'esclusione allelica'],
      lessonNumbers: [8, 7, 11]
    },
    mechanism: {
      summary: 'Il complesso linfoide-specifico RAG1/2 riconosce le sequenze RSS (regola 12/23) generando forcine (hairpin) di DNA; Ku70/80 recluta DNA-PKcs e l’endonucleasi Artemis (nucleotidi P), mentre TdT aggiunge nucleotidi N non templati nella CDR3 prima della saldatura via DNA Ligasi IV/XRCC4.',
      domainsAndActors: ['RAG1 / RAG2', 'RSS (eptamero-12/23-nonamero)', 'Ku70/Ku80 & DNA-PKcs', 'Artemis (DCLRE1C)', 'TdT'],
      kinasesAndTFs: ['DNA-PKcs', 'Degradazione RAG2 in fase S via CDK2', 'Esclusione allelica'],
      cytokinesAndMediators: ['Diversità giunzionale CDR3 (>10^14 cloni potenziali)']
    },
    knockout: {
      geneOrTarget: 'RAG1 / RAG2 / DCLRE1C (Artemis)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'SCID T-B-NK+ (mutazioni nulle) o Sindrome di Omenn (mutazioni ipomorfe)',
      downstreamShortCircuit: 'Il blocco completo di RAG1/2 arresta lo sviluppo sia dei linfociti B sia dei T (le NK non riarrangiano → NK+); mutazioni ipomorfe lasciano pochissimi cloni T oligoclonali autoreattivi (Omenn: eritrodermia, eosinofilia, iper-IgE).',
      labSignature: 'Linfopenia profonda T-B-NK+, TREC e KREC assenti allo screening neonatale; radiosensibilità se mutato Artemis',
      oralExamPearl: 'Distinzione d’esame: RAG nullo = SCID T-B-NK+; RAG ipomorfo (attività residua 1-5%) = Sindrome di Omenn!'
    },
    drugs: [
      {
        name: 'Trapianto allogenico HSCT / Terapia genica',
        drugClass: 'Terapia curativa sostitutiva',
        action: 'Ricostituisce precursori ematopoietici con geni RAG/Artemis funzionali',
        clinicalEffect: 'Unica terapia curativa nella SCID; nei difetti Artemis si evita condizionamento radiante/alchilante ad alte dosi.'
      }
    ]
  },
  {
    id: 'n2-prebcr-btk',
    chapterId: 2,
    code: 'Pre-BCR · BTK',
    label: 'Checkpoint Pre-BCR & Tirosina Chinasi BTK',
    subtitle: 'Catena leggera surrogata (VpreB/λ5) → Syk → BLNK → BTK',
    category: 'kinase',
    x: 420,
    y: 100,
    manualLink: {
      chapterRoman: 'II',
      sectionCode: '2.3',
      sectionTitle: 'Ontogenesi B & Tolleranza',
      lessonNumber: 7,
      sectionId: 'sec-2-ontogenesi-b'
    },
    quizMatch: {
      keywords: ['BTK', 'Bruton', 'Pre-BCR', 'Ig-alfa', 'Syk', 'BLNK', 'Agammaglobulinemia', 'BAFF', 'Pax-5'],
      lessonNumbers: [6, 7]
    },
    mechanism: {
      summary: 'Allo stadio pre-B la catena pesante μ si associa alla catena leggera surrogata (VpreB/λ5) e a Igα/Igβ (ITAM). Lyn e Syk fosforilano lo scaffold BLNK reclutando la chinasi Tec BTK (via dominio PH legato a PIP3), che attiva PLCγ2 imponendo esclusione allelica, proliferazione e riarrangiamento κ/λ.',
      domainsAndActors: ['Pre-BCR (μ + VpreB/λ5)', 'Igα (CD79a) / Igβ (CD79b)', 'BLNK (SLP-65)', 'Dominio PH di BTK'],
      kinasesAndTFs: ['Lyn / Syk', 'BTK (Bruton Tyrosine Kinase)', 'PLCγ2 → NF-κB / NFAT', 'Pax-5 (CD19)'],
      cytokinesAndMediators: ['IL-7 (stroma midollare)', 'BAFF / BAFF-R (sopravvivenza periferica T1/T2)']
    },
    knockout: {
      geneOrTarget: 'BTK (cromosoma Xq22)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Agammaglobulinemia X-linked di Bruton (XLA)',
      downstreamShortCircuit: 'Blocco maturativo netto alla transizione Pro-B → Pre-B nel midollo: assenza quasi totale di linfociti B CD19+ circolanti, plasmacellule e tutte le classi di Ig sieriche (pan-ipogammaglobulinemia).',
      labSignature: 'Linfociti B CD19+ < 1-2%, IgG/IgA/IgM indosabili dopo i 6 mesi (esaurite le IgG materne), tonsille e linfonodi ipoplasici',
      oralExamPearl: 'Le infezioni compaiono verso i 6 mesi di vita (quando calano le IgG materne transplacentari via FcRn) e sono tipicamente sostenute da batteri capsulati (H. influenzae, S. pneumoniae) ed Enterovirus!'
    },
    drugs: [
      {
        name: 'Ibrutinib / Acalabrutinib / Zanubrutinib',
        drugClass: 'Inibitori covalenti di BTK',
        action: 'Bloccano irreversibilmente la cisteina 481 del sito attivo di BTK',
        clinicalEffect: 'Terapia target di prima linea in Leucemia Linfatica Cronica (LLC) e linfoma mantellare.'
      },
      {
        name: 'Immunoglobuline sostitutive (IVIG / SCIG)',
        drugClass: 'Terapia sostitutiva anticorpale',
        action: 'Ripristinano i livelli sierici di IgG protettive nella XLA',
        clinicalEffect: 'Prevengono bronchiectasie e sepsi ricorrenti nei pazienti con malattia di Bruton.'
      }
    ]
  },
  {
    id: 'n2-mhc1-tap',
    chapterId: 2,
    code: 'MHC-I · TAP1/2',
    label: 'Via Citosolica MHC-I: Immunoproteasoma & TAP1/2',
    subtitle: 'LMP2/LMP7 → TAP1/2 → Tapasina/ERAP1 → HLA-A/B/C',
    category: 'receptor',
    x: 70,
    y: 350,
    manualLink: {
      chapterRoman: 'II',
      sectionCode: '2.5',
      sectionTitle: 'Vie di Processazione MHC I/II',
      lessonNumber: 9,
      sectionId: 'sec-2-processing'
    },
    quizMatch: {
      keywords: ['TAP', 'MHC-I', 'immunoproteasoma', 'LMP2', 'LMP7', 'ERAP1', 'Tapasina', 'beta2-microglobulina', 'ICP47', 'BLS'],
      lessonNumbers: [9, 10]
    },
    mechanism: {
      summary: 'Le proteine citosoliche/virali vengono degradate dall’immunoproteasoma (indotto da IFN-γ: subunità LMP2, LMP7, MECL-1) in peptidi trasportati nel RE dall’eterodimero ATP-dipendente TAP1/2. Nel complesso PLC (Tapasina, Calreticulina, ERp57) ERAP1 rifila i peptidi a 8-10 aa caricandoli nella tasca α1/α2 di MHC-I + β2m.',
      domainsAndActors: ['Immunoproteasoma (LMP2/LMP7/MECL-1)', 'TAP1 / TAP2 (trasportatore ABC)', 'Tapasina / Calreticulina / ERp57', 'ERAP1', 'HLA-A/B/C + β2m'],
      kinasesAndTFs: ['NLRC5 (transattivatore MHC-I)', 'STAT1 (induzione da IFN-γ)'],
      cytokinesAndMediators: ['IFN-α/β e IFN-γ (massima upregolazione della via MHC-I)']
    },
    knockout: {
      geneOrTarget: 'TAP1 / TAP2 / TAPBP (Tapasina) o proteina virale ICP47 (HSV)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Bare Lymphocyte Syndrome di Tipo I (BLS-I) / Evasione virale e tumorale',
      downstreamShortCircuit: 'Senza peptidi nel RE, le molecole MHC-I vuote sono instabili e non raggiungono la membrana: crolla il priming e il killing dei CTL CD8+ (ma le cellule prive di MHC-I diventano bersaglio delle NK!).',
      labSignature: 'Espressione superficiale di HLA-I quasi assente, marcata riduzione dei linfociti T CD8+ circolanti',
      oralExamPearl: 'I virus (es. ICP47 di HSV che blocca TAP, US6 di CMV, Nef di HIV) e i tumori spengono MHC-I per eludere i CTL, innescando però il meccanismo NK "missing-self"!'
    },
    drugs: [
      {
        name: 'Bortezomib / Carfilzomib',
        drugClass: 'Inibitori del proteasoma',
        action: 'Bloccano la degradazione proteasomica inducendo stress del RE e apoptosi',
        clinicalEffect: 'Cardine terapeutico del mieloma multiplo (riduce anche il caricamento peptidico MHC-I).'
      }
    ]
  },
  {
    id: 'n2-mhc2-hladm',
    chapterId: 2,
    code: 'MHC-II · HLA-DM',
    label: 'Via Endocitaria MHC-II: Catena Ii, CLIP & HLA-DM',
    subtitle: 'CIITA → Catepsina S → Scambio CLIP/Peptide (12-20 aa)',
    category: 'receptor',
    x: 420,
    y: 350,
    manualLink: {
      chapterRoman: 'II',
      sectionCode: '2.5',
      sectionTitle: 'Vie di Processazione MHC I/II',
      lessonNumber: 10,
      sectionId: 'sec-2-processing'
    },
    quizMatch: {
      keywords: ['MHC-II', 'HLA-DM', 'CLIP', 'Catena Invariante', 'CD74', 'CIITA', 'MARCH1', 'Catepsina S', 'esogena'],
      lessonNumbers: [9, 10]
    },
    mechanism: {
      summary: 'Nelle APC professioniste (DC, macrofagi, B), la catena invariante homotrimerica (Ii/CD74) occupa la tasca aperta α1/β1 di MHC-II nel RE indirizzandola ai compartimenti MIIC. Qui la Catepsina S degrada Ii lasciando il frammento CLIP; HLA-DM (inibito da HLA-DO) catalizza lo scambio di CLIP con peptidi esogeni ad alta affinità.',
      domainsAndActors: ['HLA-DP / DQ / DR (tasca aperta)', 'Catena Invariante (Ii / CD74)', 'Frammento CLIP', 'HLA-DM / HLA-DO', 'MARCH1 (ubiquitinazione nelle DC immature)'],
      kinasesAndTFs: ['CIITA (Master Regulator MHC-II)', 'Complesso RFX5 / RFXANK / RFXAP'],
      cytokinesAndMediators: ['IFN-γ (induce CIITA anche su cellule non-APC)', 'TLR (spengono MARCH1 stabilizzando MHC-II)']
    },
    knockout: {
      geneOrTarget: 'CIITA / RFX5 / RFXANK',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Bare Lymphocyte Syndrome di Tipo II (BLS-II)',
      downstreamShortCircuit: 'Assenza totale di molecole HLA-II su tutte le APC e nel timo: fallisce la selezione positiva dei T CD4+ e manca completamente la cooperazione T helper per i linfociti B e i macrofagi.',
      labSignature: 'Linfocitopenia CD4+ severa con CD8+ normali, ipogammaglobulinemia secondaria, infezioni opportunistiche gravi',
      oralExamPearl: 'Nelle DC immature MARCH1 ubiquitina MHC-II inviandolo ai lisosomi; l’attivazione TLR spegne MARCH1 consentendo a MHC-II-peptide di accumularsi stabilmente in membrana!'
    },
    drugs: [
      {
        name: 'Clorochina / Idrossiclorochina',
        drugClass: 'Agenti lisosomotrofi alcalinizzanti',
        action: 'Innalzano il pH endosomiale inibendo proteasi acide, TLR7/9 e caricamento MHC-II',
        clinicalEffect: 'Terapia di fondo essenziale nel Lupus Eritematoso Sistemico (LES) e Artrite Reumatoide.'
      }
    ]
  },
  {
    id: 'n2-cross-pres',
    chapterId: 2,
    code: 'cDC1 · X-PRES',
    label: 'Cross-Presentazione (cDC1) & Vie Non Classiche',
    subtitle: 'Antigeni esogeni su MHC-I · CD1d (NKT) & MR1 (MAIT)',
    category: 'receptor',
    x: 780,
    y: 350,
    manualLink: {
      chapterRoman: 'II',
      sectionCode: '2.6',
      sectionTitle: 'Cross-Pres. & Superantigeni',
      lessonNumber: 10,
      sectionId: 'sec-2-cross-non-classiche'
    },
    quizMatch: {
      keywords: ['cross-presentazione', 'cDC1', 'CD1d', 'NKT', 'MR1', 'MAIT', 'superantigeni', 'BATF3', 'XCR1'],
      lessonNumbers: [10, 20, 32]
    },
    mechanism: {
      summary: 'Le cellule dendritiche convenzionali cDC1 (CD141+/XCR1+/BATF3+) esportano antigeni esogeni (cellule tumorali o infettate da virus che non infettano la DC) dal fagosoma al citosol caricandoli su MHC-I per il priming dei CTL CD8+ naive. Parallelamente CD1 presenta lipidi (α-GalCer) alle NKT e MR1 metaboliti della riboflavina alle MAIT.',
      domainsAndActors: ['cDC1 (XCR1+, CLEC9A/DNGR-1+)', 'NOX2 fagosomiale (pH alcalino conservativo)', 'CD1a-d (lipidi)', 'MR1 (riboflavina)'],
      kinasesAndTFs: ['BATF3 / IRF8 (sviluppo cDC1)', 'Sec61 / traslocazione al proteasoma'],
      cytokinesAndMediators: ['IL-12', 'CXCL9 / CXCL10 (reclutamento CTL nel tumore)']
    },
    knockout: {
      geneOrTarget: 'BATF3 / Perdita cDC1 nel microambiente tumorale',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Fallimento del priming CTL antitumorale e antivirale ("tumori freddi")',
      downstreamShortCircuit: 'Senza cross-presentazione cDC1, un virus che infetta solo cellule epiteliali (o un tumore non ematopoietico) non può mai innescare linfociti T CD8+ naive nei linfonodi drenanti.',
      labSignature: 'Infiltrato T CD8+ intratumorale assente e resistenza primaria agli inibitori dei checkpoint',
      oralExamPearl: 'La cross-presentazione è il ponte obbligatorio tra immunità innata (captazione detriti) e immunoterapia oncologica (generazione di CTL tumore-specifici)!'
    },
    drugs: [
      {
        name: 'Agonisti STING / TLR3 (Poly-ICLC) + Flt3L',
        drugClass: 'Adiuvanti pro-cDC1',
        action: 'Espandono e attivano cDC1 intratumorali potenziando la cross-presentazione',
        clinicalEffect: 'Convertono tumori immunologicamente "freddi" in "caldi" responsivi ad anti-PD-1.'
      }
    ]
  },
  {
    id: 'n2-thymus-aire',
    chapterId: 2,
    code: 'TIMO · AIRE',
    label: 'Selezione Timica (cTEC/mTEC) & Fattore AIRE',
    subtitle: 'Selezione positiva corticale → Delezione negativa midollare',
    category: 'transcription',
    x: 780,
    y: 100,
    manualLink: {
      chapterRoman: 'II',
      sectionCode: '2.7',
      sectionTitle: 'Selezione Timica T & AIRE',
      lessonNumber: 11,
      sectionId: 'sec-2-ontogenesi-t'
    },
    quizMatch: {
      keywords: ['AIRE', 'mTEC', 'cTEC', 'APS-1', 'APECED', 'selezione negativa', 'selezione positiva', 'timociti', 'Hassall', 'DiGeorge'],
      lessonNumbers: [11, 30]
    },
    mechanism: {
      summary: 'I timociti doppi positivi (CD4+CD8+) affrontano la selezione positiva sulle cTEC (restrizione MHC: affinità intermedia → sopravvivenza) e poi migrano nella midollare dove il fattore nucleare AIRE nelle mTEC promuove la trascrizione promiscua di antigeni tessuto-specifici periferici (TRA: insulina, tiroglobulina) per eliminare per apoptosi i cloni ad altissima affinità self o deviarli a tTreg.',
      domainsAndActors: ['cTEC (timoproteasoma β5t)', 'mTEC (AIRE+ / Fezf2+)', 'Corpuscoli di Hassall (TSLP)', 'Antigeni TRA periferici'],
      kinasesAndTFs: ['AIRE (Autoimmune Regulator)', 'Bim (apoptosi selezione negativa)', 'Notch-1 (commitment T)'],
      cytokinesAndMediators: ['TSLP (generazione tTreg midollari)', 'IL-7']
    },
    knockout: {
      geneOrTarget: 'AIRE (cromosoma 21q22.3)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome APS-1 / APECED (Poliendocrinopatia Autoimmune di Tipo 1)',
      downstreamShortCircuit: 'Le mTEC non esprimono gli antigeni tessuto-specifici periferici: linfociti T fortemente autoreattivi sfuggono alla selezione negativa timica distruggendo paratiroidi, surreni e mucose (autoanticorpi anti-IL-17/IL-22 → candidosi cronica).',
      labSignature: 'Triade classica: Candidosi mucocutanea cronica + Ipoparatiroidismo + Insufficienza surrenalica (Addison) + autoanticorpi anti-IFN-ω/IL-17',
      oralExamPearl: 'Chiedono spesso perché nell’APECED ci sia candidosi mucocutanea: per la presenza di autoanticorpi neutralizzanti anti-IL-17A/F e anti-IL-22!'
    },
    drugs: [
      {
        name: 'Terapia ormonale sostitutiva & Antifungini (Azoli)',
        drugClass: 'Gestione clinica mirata APS-1',
        action: 'Compensa deficit endocrini e controlla la candidosi mucocutanea',
        clinicalEffect: 'Previene crisi ipocalcemiche, crisi surrenaliche e carcinoma squamoso orale.'
      }
    ]
  },

  // ================= CAPITOLO 3: ATTIVAZIONE & DIFFERENZIAMENTO T/B =================
  {
    id: 'n3-tcr-zap70',
    chapterId: 3,
    code: 'TCR · ZAP-70',
    label: 'Sinapsi SMAC & Cascata TCR → Lck → ZAP-70 → LAT',
    subtitle: 'Segnale 1 (10 ITAM), esclusione sterica CD45 e signalosoma',
    category: 'kinase',
    x: 60,
    y: 100,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.2',
      sectionTitle: 'Sinapsi SMAC & Cascata TCR',
      lessonNumber: 12,
      sectionId: 'sec-3-sinapsi-tcr'
    },
    quizMatch: {
      keywords: ['ZAP-70', 'Lck', 'LAT', 'ITAM', 'SMAC', 'c-SMAC', 'CD45', 'Csk', 'PLC-gamma', 'SLP-76'],
      lessonNumbers: [12, 11]
    },
    mechanism: {
      summary: 'Nella sinapsi immunologica (c-SMAC centrale, p-SMAC LFA-1/ICAM-1), la voluminosa fosfatasi CD45 viene esclusa stericamente (segregazione cinetica). Lck (associata a CD4/CD8) fosforila i 10 motivi ITAM del complesso CD3/ζ-ζ reclutando ZAP-70, che fosforila LAT e SLP-76 attivando PLCγ1 → IP3/DAG → Ca2+ e Ras/MAPK.',
      domainsAndActors: ['TCR αβ + CD3 γδεζζ (10 ITAM)', 'CD4/CD8–Lck', 'Esclusione sterica CD45', 'LAT / SLP-76 / PLCγ1'],
      kinasesAndTFs: ['Lck (regolata da Csk/CD45)', 'ZAP-70 (doppi domini SH2)', 'RasGRP1 → ERK → AP-1', 'PKCθ → CARMA1/BCL10/MALT1 → NF-κB'],
      cytokinesAndMediators: ['PIP2 → IP3 + DAG', 'Influsso Ca2+ (STIM1 → ORAI1/CRAC)']
    },
    knockout: {
      geneOrTarget: 'ZAP70 / ORAI1 / STIM1 / PTPN22',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Deficit di ZAP-70 (assenza selettiva T CD8+, T CD4+ non funzionanti) / CID da CRAC',
      downstreamShortCircuit: 'La perdita di ZAP-70 blocca la trasduzione a valle del TCR: i CD8+ non maturano nel timo, mentre i CD4+ (salvati nel timo da Syk) risultano completamente anergici in periferia.',
      labSignature: 'T CD8+ assenti, T CD4+ numericamente normali ma proliferazione a mitogeni/anti-CD3 azzerata',
      oralExamPearl: 'Segregazione cinetica: CD45 prima attiva Lck rimuovendo il fosfato inibitorio messo da Csk, poi esce dal c-SMAC perché troppo ingombrante per evitare di defosforilare gli ITAM!'
    },
    drugs: [
      {
        name: 'Dasatinib',
        drugClass: 'Inibitore multichinasico Src/Lck',
        action: 'Spegne reversibilmente Lck interrompendo la segnalazione TCR/CAR',
        clinicalEffect: 'Usato sperimentalmente come "interruttore di sicurezza" farmacologico per frenare tossicità da CAR-T.'
      }
    ]
  },
  {
    id: 'n3-calcineurin-il2',
    chapterId: 3,
    code: 'NFAT · IL-2',
    label: 'Asse Ca²⁺ / Calcineurina → NFAT & Sistema IL-2',
    subtitle: 'Canale ORAI1, trascrizione IL-2 e recettore trimerico CD25',
    category: 'transcription',
    x: 400,
    y: 100,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.2',
      sectionTitle: 'Sinapsi SMAC & Cascata TCR',
      lessonNumber: 12,
      sectionId: 'sec-3-sinapsi-tcr'
    },
    quizMatch: {
      keywords: ['Calcineurina', 'NFAT', 'IL-2', 'CD25', 'Ciclosporina', 'Tacrolimus', 'ORAI1', 'STIM1', 'STAT5', 'Rapamicina'],
      lessonNumbers: [2, 12, 29]
    },
    mechanism: {
      summary: 'Il rilascio di Ca2+ dal RE (IP3) apre i canali ORAI1/CRAC via STIM1 attivando Calmodulina → Calcineurina, che defosforila NFAT consentendone la traslocazione nucleare. Assieme ad AP-1 e NF-κB, NFAT trascrive IL-2 e la catena α ad alta affinità (CD25) guidando espansione clonale via JAK1/JAK3 → STAT5 e mTOR.',
      domainsAndActors: ['STIM1 / ORAI1 (SOCE)', 'Calmodulina / Calcineurina', 'IL-2Rα (CD25) + β (CD122) + γc (CD132)'],
      kinasesAndTFs: ['NFAT', 'JAK1 / JAK3', 'STAT5a/5b', 'PI3K–Akt–mTORC1'],
      cytokinesAndMediators: ['IL-2 (fattore di crescita autocrino T e sopravvivenza Treg)']
    },
    knockout: {
      geneOrTarget: 'Blocco Calcineurina (Ciclosporina/Tacrolimus) o CD25',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Immunosoppressione farmacologica trapiantologica (o sindrome IPEX-like se deficit congenito CD25)',
      downstreamShortCircuit: 'Inibendo la calcineurina, NFAT resta fosforilato nel citoplasma e la sintesi di IL-2 si arresta, bloccando l’espansione clonale dei linfociti T alloreattivi.',
      labSignature: 'Mancata espansione clonale T post-stimolazione antigenica; se deficit CD25 → autoimmunità precoce per deficit Treg',
      oralExamPearl: 'Differenza farmacologica: Ciclosporina (lega ciclofilina) e Tacrolimus (lega FKBP12) bloccano la SINTESI di IL-2; Sirolimus/Rapamicina (lega FKBP12 → mTOR) blocca la RISPOSTA proliferativa a IL-2!'
    },
    drugs: [
      {
        name: 'Ciclosporina A & Tacrolimus (FK506)',
        drugClass: 'Inibitori della Calcineurina (CNI)',
        action: 'Complessandosi a ciclofilina/FKBP12 bloccano la fosfatasi calcineurina → blocco NFAT',
        clinicalEffect: 'Pilastro della prevenzione del rigetto acuto nei trapianti d’organo solido.'
      },
      {
        name: 'Basiliximab / Sirolimus (Rapamicina)',
        drugClass: 'Anti-CD25 / Inibitore mTORC1',
        action: 'Bloccano rispettivamente il recettore IL-2Rα o la progressione G1→S a valle di IL-2',
        clinicalEffect: 'Induzione e mantenimento immunosoppressivo a risparmio di nefrotossicità.'
      }
    ]
  },
  {
    id: 'n3-cd28-ctla4',
    chapterId: 3,
    code: 'CD28 ⊣ CTLA-4',
    label: 'Costimolazione CD28 vs Checkpoint CTLA-4',
    subtitle: 'Segnale 2 (B7-1/B7-2) & trans-endocitosi inibitoria',
    category: 'checkpoint',
    x: 400,
    y: 280,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.2',
      sectionTitle: 'Sinapsi SMAC & Cascata TCR',
      lessonNumber: 12,
      sectionId: 'sec-3-sinapsi-tcr'
    },
    quizMatch: {
      keywords: ['CD28', 'CTLA-4', 'CD152', 'B7-1', 'B7-2', 'CD80', 'CD86', 'trans-endocitosi', 'anergia', 'Ipilimumab', 'Abatacept'],
      lessonNumbers: [12, 30, 32]
    },
    mechanism: {
      summary: 'Il legame di CD28 con B7-1/B7-2 (CD80/CD86) fornisce il Segnale 2 (PI3K/Akt, Bcl-xL, stabilizzazione mRNA IL-2); in sua assenza il linfocita T va in anergia. Dopo attivazione (e costitutivamente sui Treg), CTLA-4 (affinità 20-50× superiore) compete con CD28 e sottrae fisicamente B7 dalle APC mediante trans-endocitosi.',
      domainsAndActors: ['CD28 (costimolatore)', 'CTLA-4 / CD152 (inibitore omodimerico)', 'CD80 (B7-1) / CD86 (B7-2)', 'LRBA (riciclo vescicolare CTLA-4)'],
      kinasesAndTFs: ['PI3K / Akt / Bcl-xL (da CD28)', 'Trans-endocitosi e degradazione lisosomiale di B7 (da CTLA-4)'],
      cytokinesAndMediators: ['Spegnimento priming T nel linfonodo']
    },
    knockout: {
      geneOrTarget: 'CTLA4 (aploinsufficienza CHAI) o LRBA (LATAIE)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome CHAI / Iperattivazione T linfoproliferativa & Autoimmunità multipla',
      downstreamShortCircuit: 'Venendo meno il freno CTLA-4, CD28 riceve stimolazione continua e incontrollata da B7 sulle APC: esplosione di linfociti T autoreattivi (enteropatia, citopenie autoimmuni, infiltrati linfocitari polmonari/cerebrali).',
      labSignature: 'Linfoproliferazione policlonale, ipogammaglobulinemia paradossa, citopenie autoimmuni',
      oralExamPearl: 'CTLA-4 agisce precocemente nel priming LINFONODALE (fase di induzione), mentre PD-1 agisce tardivamente nei TESSUTI PERIFERICI (fase effettrice)!'
    },
    drugs: [
      {
        name: 'Ipilimumab (Premio Nobel Allison 2018)',
        drugClass: 'Anticorpo monoclonale anti-CTLA-4',
        action: 'Blocca CTLA-4 rimuovendo il freno al priming T e depletando Treg intratumorali',
        clinicalEffect: 'Immunoterapia del melanoma metastatico e carcinoma renale (rischio irAEs autoimmuni).'
      },
      {
        name: 'Abatacept / Belatacept (CTLA-4-Ig)',
        drugClass: 'Proteina di fusione solubile CTLA-4–Fc',
        action: 'Satura B7-1/B7-2 sulle APC mimando l’azione frenante di CTLA-4',
        clinicalEffect: 'Terapia dell’Artrite Reumatoide (Abatacept), sindrome CHAI e trapianto renale (Belatacept).'
      }
    ]
  },
  {
    id: 'n3-cd40l-cd40',
    chapterId: 3,
    code: 'CD40L · CD40',
    label: 'Cooperazione T-B: Asse CD40L (CD154) – CD40',
    subtitle: 'Licenziamento DC, attivazione B e innesco Centro Germinativo',
    category: 'receptor',
    x: 60,
    y: 440,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.3',
      sectionTitle: 'Centro Germinativo & AID (SHM/CSR)',
      lessonNumber: 13,
      sectionId: 'sec-3-centro-germinativo'
    },
    quizMatch: {
      keywords: ['CD40L', 'CD154', 'CD40', 'Iper-IgM', 'cooperazione', 'Tfh', 'ICOS', 'BCL-6'],
      lessonNumbers: [13, 19]
    },
    mechanism: {
      summary: 'Al confine T-B del linfonodo, i linfociti Tfh (BCL-6+, CXCR5+, ICOS+) espongono CD40L (CD154) che ingaggia CD40 sui linfociti B attivando NF-κB non canonico (TRAF/NIK) e fornendo, assieme a IL-21, il segnale indispensabile per formare il centro germinativo e trascrivere AID. Inoltre CD40L "licenzia" le DC per il priming dei CTL CD8+.',
      domainsAndActors: ['CD40L (CD154) su Tfh', 'CD40 (TNFRSF5) su B/DC/Macrofagi', 'ICOS / ICOSL', 'CXCR5 / CXCL13'],
      kinasesAndTFs: ['TRAF2/3/6', 'NF-κB canonico e non canonico', 'BCL-6 (Tfh e centroblasti)'],
      cytokinesAndMediators: ['IL-21 (proliferazione centrociti e plasmacellule)', 'IL-4 (IgG1/IgE)', 'IFN-γ (IgG2a/o3)', 'TGF-β (IgA)']
    },
    knockout: {
      geneOrTarget: 'CD40LG (cromosoma Xq26)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome da Iper-IgM X-linked (HIGM1)',
      downstreamShortCircuit: 'Assenza completa di centri germinativi, switch isotipico (CSR) e ipermutazione somatica (SHM): i pazienti producono solo IgM a bassa affinità e mancano inoltre di attivazione macrofagica CD40-dipendente (infezioni opportunistiche da Pneumocystis jirovecii e Cryptosporidium!).',
      labSignature: 'IgM sieriche normali o elevate; IgG, IgA e IgE indosabili; assenza di linfociti B memoria CD27+ switched',
      oralExamPearl: 'Differenza cruciale: nella HIGM1 (deficit CD40L su T) ci sono anche infezioni opportunistiche (Pneumocystis, Cryptosporidium) perché manca l’aiuto CD40L ai macrofagi; nella HIGM2 (deficit AID nei B) le infezioni sono solo batteriche piogene!'
    },
    drugs: [
      {
        name: 'Dapirolizumab / Inibitori CD40L di nuova generazione',
        drugClass: 'Anticorpi anti-CD40L privi di Fc (anti-tromboembolici)',
        action: 'Interrompono la cooperazione T-B patologica senza attivare le piastrine',
        clinicalEffect: 'In sviluppo clinico per LES, sindrome di Sjögren e prevenzione del rigetto di trapianto.'
      }
    ]
  },
  {
    id: 'n3-gc-aid',
    chapterId: 3,
    code: 'GC · AID',
    label: 'Centro Germinativo & Enzima AID (SHM / CSR)',
    subtitle: 'Dark/Light Zone, UNG/Pol-η, Maturazione Affinità & BLIMP-1',
    category: 'kinase',
    x: 400,
    y: 460,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.3',
      sectionTitle: 'Centro Germinativo & AID (SHM/CSR)',
      lessonNumber: 13,
      sectionId: 'sec-3-centro-germinativo'
    },
    quizMatch: {
      keywords: ['AID', 'SHM', 'CSR', 'centro germinativo', 'ipermutazione', 'switch', 'BLIMP-1', 'XBP-1', 'UNG', 'polimerasi eta', 'Dark Zone'],
      lessonNumbers: [13, 14]
    },
    mechanism: {
      summary: 'Nella Zona Scura (CXCR4+) i centroblasti esprimono AID (Activation-Induced Cytidine Deaminase), che deamina citosine in uracili (C→U) sul DNA a singolo filamento: nei segmenti V induce Ipermutazione Somatica (via UNG/BER e Polimerasi η), nelle regioni Switch (S) induce tagli DSB e Switch Isotipico (CSR). Nella Zona Chiara i centrociti ad alta affinità selezionati da FDC/Tfh accendono BLIMP-1/XBP-1 diventando plasmacellule (o B memoria).',
      domainsAndActors: ['AID (AICDA)', 'UNG (Uracil-DNA Glycosylase)', 'DNA Polimerasi η (POLH)', 'Regioni Switch (S)', 'FDC (CR1/CR2)'],
      kinasesAndTFs: ['BCL-6 (centro germinativo) ⊣ BLIMP-1/PRDM1 (plasmacellula)', 'XBP-1 (UPR secretoria)', 'IRF4'],
      cytokinesAndMediators: ['IgG1-4, IgA, IgE ad altissima affinità', 'CXCL12/CXCR4 (homing plasmacellule LLPC nel midollo)']
    },
    knockout: {
      geneOrTarget: 'AICDA (AID) o UNG',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome da Iper-IgM Autosomica Recessiva di Tipo 2 (HIGM2)',
      downstreamShortCircuit: 'I centri germinativi si formano e diventano anzi GIGANTI (iperplasia follicolare reattiva!), ma i linfociti B non possono né mutare l’affinità né cambiare classe anticorpale (solo IgM non mutate).',
      labSignature: 'Linfoadenopatia con centri germinativi ipertrofici, IgM elevate, IgG/IgA/IgE assenti, immunità cellulare T normale',
      oralExamPearl: 'L’azione off-target di AID è alla base delle traslocazioni oncogene nei linfomi a cellule B del centro germinativo (es. t(8;14) IgH-MYC nel linfoma di Burkitt e t(14;18) IgH-BCL2 nel follicolare)!'
    },
    drugs: [
      {
        name: 'Rituximab / Obinutuzumab (anti-CD20) · Belimumab (anti-BAFF)',
        drugClass: 'Anticorpi monoclonali B-diretti',
        action: 'Depletano linfociti B maturi (CD20+) o privano i B di sopravvivenza (BAFF)',
        clinicalEffect: 'Trattamento di linfomi B, Artrite Reumatoide, LES e vasculiti ANCA-associate.'
      }
    ]
  },
  {
    id: 'n3-th-polarization',
    chapterId: 3,
    code: 'Th1·2·17·Tfh',
    label: 'Polarizzazione T Helper (Segnale 3 & Master TF)',
    subtitle: 'T-bet (Th1) · GATA-3 (Th2) · RORγt (Th17) · BCL-6 (Tfh)',
    category: 'transcription',
    x: 780,
    y: 160,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.5',
      sectionTitle: 'Polarizzazione Th & Treg (Nobel 2025)',
      lessonNumber: 19,
      sectionId: 'sec-3-polarizzazione-th'
    },
    quizMatch: {
      keywords: ['Th1', 'Th2', 'Th17', 'T-bet', 'GATA-3', 'ROR', 'STAT4', 'STAT6', 'STAT3', 'IL-12', 'IL-23', 'IL-17', 'IL-22', 'Job'],
      lessonNumbers: [19, 2]
    },
    mechanism: {
      summary: 'Il microambiente citochinico (Segnale 3) attiva specifici assi STAT e master regulator mutuamente antagonisti: IL-12/IFN-γ → STAT4/STAT1 → T-bet (Th1, macrofagi M1); IL-4 → STAT6 → GATA-3 (Th2, elminti/allergia); TGF-β + IL-6 (+ IL-23 stabilizzante) → STAT3 → RORγt (Th17, neutrofili e funghi via IL-17A/IL-22); IL-6/IL-21 → BCL-6 (Tfh).',
      domainsAndActors: ['Asse Th1: IL-12R / IFN-γR', 'Asse Th2: IL-4Rα / IL-13R', 'Asse Th17: IL-6R / IL-23R / TGFβR'],
      kinasesAndTFs: ['T-bet (TBX21) / STAT4', 'GATA-3 / STAT6', 'RORγt (RORC) / STAT3', 'BCL-6'],
      cytokinesAndMediators: ['Th1: IFN-γ', 'Th2: IL-4, IL-5, IL-13', 'Th17: IL-17A/F, IL-22', 'Tfh: IL-21']
    },
    knockout: {
      geneOrTarget: 'STAT3 dominante-negativo (Job) / IL12RB1 / IFNGR1 (MSMD)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome da Iper-IgE di Job (deficit Th17) o MSMD (micobatteriosi atipiche se deficit asse IL-12/IFN-γ)',
      downstreamShortCircuit: 'Il blocco di STAT3 azzera RORγt e i linfociti Th17: mancano IL-17/IL-22 con ascessi stafilococcici "freddi" (privi di neutrofili), candidosi mucocutanea e IgE > 2000 UI/mL.',
      labSignature: 'Sindrome di Job: IgE sieriche altissime, eosinofilia, assenza di Th17 circolanti, pneumatoceli polmonari',
      oralExamPearl: 'Switch polarizzante classico: TGF-β da solo induce FOXP3 (pTreg tollerogenico); TGF-β + IL-6 spegne FOXP3 e accende RORγt dirottando il CD4+ verso Th17!'
    },
    drugs: [
      {
        name: 'Secukinumab / Ixekizumab (anti-IL-17A) · Ustekinumab / Risankizumab (anti-IL-23)',
        drugClass: 'Anticorpi monoclonali anti-asse Th17',
        action: 'Interrompono la cascata IL-23/Th17/IL-17A',
        clinicalEffect: 'Remissione spettacolare nella psoriasi a placche, artrite psoriasica e spondilite anchilosante.'
      },
      {
        name: 'Dupilumab (anti-IL-4Rα) · Mepolizumab (anti-IL-5)',
        drugClass: 'Anticorpi anti-asse Th2',
        action: 'Bloccano contemporaneamente IL-4/IL-13 o lo sviluppo eosinofilo via IL-5',
        clinicalEffect: 'Terapia target di dermatite atopica grave, asma eosinofilo e rinosinusite con poliposi.'
      }
    ]
  },
  {
    id: 'n3-ctl-perforin',
    chapterId: 3,
    code: 'CTL · PRF1',
    label: 'Linfociti T Citotossici (CTL): Perforina, Granzimi & HLH',
    subtitle: 'Polarizzazione MTOC, degranulazione CD107a e Fas/FasL',
    category: 'effector',
    x: 780,
    y: 440,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.6',
      sectionTitle: 'CTL Citotossici & Sindromi HLH',
      lessonNumber: 20,
      sectionId: 'sec-3-ctl-cd8'
    },
    quizMatch: {
      keywords: ['Perforina', 'PRF1', 'Granzima', 'MTOC', 'FHL', 'HLH', 'Munc13', 'Sintassina', 'CD107a', 'Chediak', 'CTL'],
      lessonNumbers: [20, 21]
    },
    mechanism: {
      summary: 'Al riconoscimento di pMHC-I sulla cellula infettata o neoplastica, il CTL CD8+ polarizza il centrosoma (MTOC) e l’apparato di Golgi verso la sinapsi litica rilasciando direzionalmente granuli contenenti Perforina (forma pori Ca2+-dipendenti) e Granzima B (attiva caspasi-3 e Bid → apoptosi mitocondriale), risparmiando le cellule sane circostanti.',
      domainsAndActors: ['Perforina-1 (PRF1)', 'Granzima B & Granulisina', 'Munc13-4 (UNC13D) / Sintassina-11 / Munc18-2', 'CD107a (LAMP-1)'],
      kinasesAndTFs: ['Traslocazione MTOC', 'Clivaggio Bid → tBid / Caspasi-3', 'Eomes / T-bet'],
      cytokinesAndMediators: ['IFN-γ', 'TNF-α', 'Via secondaria FasL (CD178) → Fas (CD95)']
    },
    knockout: {
      geneOrTarget: 'PRF1 (FHL-2) / UNC13D (FHL-3) / STX11 (FHL-4) / LYST (Chediak-Higashi)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Linfoistiocitosi Emofagocitica Familiare (FHL / Sindrome HLH)',
      downstreamShortCircuit: 'Il CTL e la NK ingaggiano la cellula infettata ma NON riescono ad ucciderla: la sinapsi resta bloccata in secrezione continua di IFN-γ, scatenando una tempesta citochinica fatale con macrofagi iperattivati ed emofagocitosi midollare.',
      labSignature: 'Febbre persistente, pancitopenia, ferritina estrema (>10.000 ng/mL), ipertrigliceridemia, ipofibrinogenemia, sCD25 altissimo',
      oralExamPearl: 'Paradosso d’esame: nella HLH un DIFETTO di citotossicità (Perforina/Munc13-4) produce un ECCESSO letale di infiammazione (tempesta IFN-γ) perché la cellula bersaglio non viene mai eliminata!'
    },
    drugs: [
      {
        name: 'Emapalumab',
        drugClass: 'Anticorpo monoclonale anti-IFN-γ',
        action: 'Neutralizza l’IFN-γ secreto incessantemente da CTL/NK bloccati in sinapsi',
        clinicalEffect: 'Terapia mirata salvavita nella Linfoistiocitosi Emofagocitica (HLH) primaria refrattaria.'
      }
    ]
  },

  // ================= CAPITOLO 4: COMPLEMENTO, REGOLATORI & FcR =================
  {
    id: 'n4-c1q-c1inh',
    chapterId: 4,
    code: 'C1q ⊣ C1-INH',
    label: 'Via Classica (C1qrs) / Lectinica (MBL) & C1-INH',
    subtitle: 'Fissazione IgM/IgG, MASP-2, C4b2a e controllo Bradichinina',
    category: 'checkpoint',
    x: 60,
    y: 100,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.1',
      sectionTitle: 'Vie Complemento & Poro MAC',
      lessonNumber: 15,
      sectionId: 'sec-4-complemento-cascata'
    },
    quizMatch: {
      keywords: ['C1q', 'C1r', 'C1s', 'C1-INH', 'angioedema', 'Bradichinina', 'MASP-2', 'MBL', 'C4b2a', 'CRP'],
      lessonNumbers: [15, 16]
    },
    mechanism: {
      summary: 'C1q (6 teste globulari) riconosce IgM in conformazione "staple" o ≥2 IgG (IgG3>IgG1) o CRP, attivando C1r/C1s; parallelamente MBL/Ficoline attivano MASP-2. Entrambe tagliano C4 e C2 formando la C3 convertasi C4b2a. La serpina plasmatica C1-INH inattiva irreversibilmente C1r, C1s, MASP-2 e la callicreina plasmatica.',
      domainsAndActors: ['C1q (esamero a bouquet)', 'C1r / C1s', 'MBL / Ficoline / MASP-2', 'C1-INH (SERPING1)', 'Legame tioestere interno C4/C3'],
      kinasesAndTFs: ['Serina proteasi C1r/C1s/MASP-2', 'Sistema di contatto HMWK → Bradichinina'],
      cytokinesAndMediators: ['C4b2a (C3 convertasi classica/lectinica)', 'C4d (marcatore rigetto ABMR)']
    },
    knockout: {
      geneOrTarget: 'SERPING1 (C1-INH) / C1QA-C (Deficit C1q)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Angioedema Ereditario (HAE da deficit C1-INH) · LES monogenico (>90% se deficit C1q)',
      downstreamShortCircuit: 'Senza C1-INH si consumano C4/C2 e soprattutto la callicreina libera massivamente Bradichinina (edema laringeo/addominale NON pruriginoso e refrattario ad antistaminici/cortisone). Senza C1q fallisce la clearance dei corpi apoptotici → LES severo.',
      labSignature: 'HAE: C4 costantemente basso, C1-INH ridotto (Tipo I) o disfunzionale (Tipo II), C3 normale',
      oralExamPearl: 'L’angioedema ereditario NON risponde ad adrenalina, antistaminici o cortisone perché il mediatore è la BRADICHININA, non l’istamina!'
    },
    drugs: [
      {
        name: 'Icatibant / Lanadelumab / C1-INH concentrato',
        drugClass: 'Antagonista recettore B2 Bradichinina / Anti-callicreina / Sostitutivo',
        action: 'Blocca il recettore della bradichinina (Icatibant) o la sua generazione (Lanadelumab)',
        clinicalEffect: 'Risoluzione rapida degli attacchi acuti e profilassi a lungo termine nell’HAE.'
      }
    ]
  },
  {
    id: 'n4-c3bbb-fh',
    chapterId: 4,
    code: 'C3bBb ⊣ FH/FI',
    label: 'Via Alternativa (C3bBb), Properdina & Fattore H / I',
    subtitle: 'Tick-over C3(H2O), discriminazione Self (acido sialico) & aHUS',
    category: 'checkpoint',
    x: 420,
    y: 100,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.2',
      sectionTitle: 'Recettori CR & Patologie (HAE, EPN)',
      lessonNumber: 16,
      sectionId: 'sec-4-recettori-patologie-comp'
    },
    quizMatch: {
      keywords: ['Fattore H', 'Fattore I', 'Properdina', 'C3bBb', 'tick-over', 'C3NeF', 'Y402H', 'AMD', 'aHUS', 'MCP', 'CD46', 'C4bp'],
      lessonNumbers: [15, 16]
    },
    mechanism: {
      summary: 'Il tick-over spontaneo di C3 genera C3b che con Fattore B e D forma la C3 convertasi amplificatrice C3bBb (stabilizzata 10× dalla Properdina). Sulle cellule self ricche di acido sialico, il Fattore H (20 domini CCP) e MCP (CD46) fungono da cofattori per la proteasi Fattore I che inattiva C3b in iC3b/C3dg.',
      domainsAndActors: ['C3bBb + Properdina (Fattore P)', 'Fattore H (CFH)', 'Fattore I (CFI)', 'CD46 (MCP) & C4bp', 'CR1/CR2/CR3'],
      kinasesAndTFs: ['Clivaggio Fattore B → Bb da Fattore D', 'Inattivazione C3b → iC3b (lega CR3/Mac-1)'],
      cytokinesAndMediators: ['C3a (anafilatossina su C3aR)', 'iC3b (opsonina chiave)', 'C3dg (co-recettore B via CR2/CD21)']
    },
    knockout: {
      geneOrTarget: 'CFH (Fattore H) / CFI / CD46 / Autoanticorpo C3NeF',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome Emolitico-Uremica Atipica (aHUS) / Degenerazione Maculare (Y402H) / Glomerulopatia C3',
      downstreamShortCircuit: 'Venendo meno il freno del Fattore H sull’endotelio renale e retinico, la via alternativa si auto-amplifica senza controllo generando danno microangiopatico trombotico (aHUS) o consumo massivo di C3 (C3NeF).',
      labSignature: 'Anemia emolitica microangiopatica, piastrinopenia, insufficienza renale acuta, C3 ridotto, AH50 alterato',
      oralExamPearl: 'Il polimorfismo Y402H nel dominio CCP-7 del Fattore H è il più potente fattore genetico noto per la Degenerazione Maculare Senile (AMD)!'
    },
    drugs: [
      {
        name: 'Pegcetacoplan / Iptacopan',
        drugClass: 'Inibitore peptidico di C3 / Inibitore orale del Fattore B',
        action: 'Bloccano a monte la formazione di tutte le C3 convertasi (Pegcetacoplan) o la via alternativa (Iptacopan)',
        clinicalEffect: 'Prevengono sia emolisi intravascolare sia extravascolare C3-mediata in EPN e glomerulopatia da C3.'
      }
    ]
  },
  {
    id: 'n4-mac-cd55-cd59',
    chapterId: 4,
    code: 'MAC ⊣ CD55/59',
    label: 'Complesso Terminale MAC (C5b-9) & Freni GPI (CD55/CD59)',
    subtitle: 'C5a chemiotattica, poro litico C9 & protezione eritrocitaria',
    category: 'effector',
    x: 780,
    y: 100,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.2',
      sectionTitle: 'Recettori CR & Patologie (HAE, EPN)',
      lessonNumber: 16,
      sectionId: 'sec-4-recettori-patologie-comp'
    },
    quizMatch: {
      keywords: ['MAC', 'C5b', 'C5a', 'CD55', 'DAF', 'CD59', 'Protectina', 'PIGA', 'EPN', 'Eculizumab', 'Neisseria', 'Avacopan', 'Clusterina', 'Vitronectina'],
      lessonNumbers: [15, 16]
    },
    mechanism: {
      summary: 'La C5 convertasi (C4b2a3b / C3bBb3b) libera C5a (anafilatossina potentissima su C5aR1/CD88) e C5b, che recluta C6, C7 (inserimento lipidico), C8 e un anello polimerico di C9 (poro litico MAC). Le cellule self si proteggono con proteine ancorate a GPI: CD55/DAF (dissocia le convertasi) e CD59/Protectina (impedisce polimerizzazione C9).',
      domainsAndActors: ['C5b–C6–C7–C8–(C9)n (MAC)', 'CD55 (DAF, GPI-anchored)', 'CD59 (Protectina, GPI-anchored)', 'Vitronectina & Clusterina (fase fluida)'],
      kinasesAndTFs: ['Biosintesi ancora GPI dipendente dal gene PIGA (Xp22.2)'],
      cytokinesAndMediators: ['C5a (chemiotassi neutrofila, inattivata da Carboxipeptidasi N)', 'Lisi osmotica Neisseria']
    },
    knockout: {
      geneOrTarget: 'PIGA (mutazione somatica HSC → assenza CD55/CD59) · Deficit C5–C9',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Emoglobinuria Parossistica Notturna (EPN) · Sepsi da Neisseria (se deficit C5–C9)',
      downstreamShortCircuit: 'La perdita di CD55 e CD59 priva gli eritrociti del freno anti-MAC causando emolisi intravascolare complemento-mediata (specie notturna per lieve acidosi respiratoria) e trombosi venose atipiche.',
      labSignature: 'Citofluorimetria FLAER/CD55/CD59 negativa su globuli rossi e granulociti; LDH altissima, aptoglobina azzerata, emoglobinuria',
      oralExamPearl: 'I pazienti trattati con Eculizumab (anti-C5) hanno un rischio >1000× di meningite meningococcica: vaccinazione obbligatoria anti-Neisseria prima di iniziare!'
    },
    drugs: [
      {
        name: 'Eculizumab / Ravulizumab',
        drugClass: 'Anticorpi monoclonali anti-C5',
        action: 'Impediscono il clivaggio di C5 bloccando sia C5a sia la formazione del MAC',
        clinicalEffect: 'Terapia gold-standard di EPN, aHUS e Miastenia Gravis refrattaria.'
      },
      {
        name: 'Avacopan',
        drugClass: 'Piccola molecola orale antagonista C5aR1 (CD88)',
        action: 'Blocca selettivamente l’infiammazione neutrofila da C5a preservando il MAC',
        clinicalEffect: 'Terapia steroid-sparing nelle vasculiti ANCA-associate.'
      }
    ]
  },
  {
    id: 'n4-fcgr3a-adcc',
    chapterId: 4,
    code: 'FcγRIIIA · ADCC',
    label: 'Recettori Fc Attivatori (FcγRI / FcγRIIIA-CD16a)',
    subtitle: 'Opsonizzazione, ADCC NK-mediata e glicosilazione Asn297',
    category: 'receptor',
    x: 60,
    y: 380,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.3',
      sectionTitle: 'Classi Ig, Recettori Fc & Asn297',
      lessonNumber: 17,
      sectionId: 'sec-4-fcr-funzioni'
    },
    quizMatch: {
      keywords: ['CD16', 'Fc-gamma-RIIIA', 'ADCC', 'Asn297', '158V', 'Fc-gamma-RI', 'CD64', 'glicosilazione'],
      lessonNumbers: [17, 18, 21]
    },
    mechanism: {
      summary: 'I recettori Fcγ attivatori trasducono tramite motivi ITAM (catena γ o intrinseco in FcγRIIA) attivando Syk: FcγRI (CD64, alta affinità) media fagocitosi macrofagica, mentre FcγRIIIA (CD16a, bassa affinità, lega solo IgG aggregate/opsonizzanti) sulle cellule NK innesca ADCC. La N-glicosilazione su Asn297 (CH2) mantiene aperta la conformazione Fc; la rimozione del fucosio (afucosilazione) amplifica l’ADCC fino a 50×.',
      domainsAndActors: ['FcγRIIIA (CD16a) + catena γ/ζ (ITAM)', 'FcγRI (CD64)', 'N-glicosilazione Asn297 (CH2)', 'Polimorfismo 158V vs 158F'],
      kinasesAndTFs: ['Src → Syk → PI3K / PLCγ', 'Degranulazione Perforina/Granzimi'],
      cytokinesAndMediators: ['ADCC contro cellule tumorali o virali rivestite da IgG1/IgG3']
    },
    knockout: {
      geneOrTarget: 'Aglicosilazione Asn297 o polimorfismo FcγRIIIA-158F/F',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Ridotta risposta clinica a mAb antitumorali (Rituximab/Trastuzumab)',
      downstreamShortCircuit: 'La perdita del glicano su Asn297 collassa il dominio CH2 abolendo il legame a FcγR e C1q; la variante 158F lega IgG1 con affinità inferiore rispetto alla 158V.',
      labSignature: 'Bassa efficacia ADCC in vitro nei test citotossici con PBMC',
      oralExamPearl: 'Obinutuzumab (anti-CD20 di II generazione) è glico-ingegnerizzato AFUCOSILATO su Asn297 proprio per legare CD16a ad altissima affinità!'
    },
    drugs: [
      {
        name: 'Obinutuzumab / Mogamulizumab',
        drugClass: 'mAb glico-ingegnerizzati afucosilati',
        action: 'Assenza di fucosio su Asn297 → affinità potenziata per FcγRIIIA (CD16a)',
        clinicalEffect: 'ADCC nettamente superiore rispetto a Rituximab nella LLC e linfoma follicolare.'
      }
    ]
  },
  {
    id: 'n4-fcgr2b-itim',
    chapterId: 4,
    code: 'FcγRIIB · ITIM',
    label: 'Freno Umorale FcγRIIB (CD32b) & Feedback Anticorpale',
    subtitle: 'Unico FcγR inibitorio → SHIP-1 → Spegnimento BCR',
    category: 'checkpoint',
    x: 420,
    y: 380,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.3',
      sectionTitle: 'Classi Ig, Recettori Fc & Asn297',
      lessonNumber: 17,
      sectionId: 'sec-4-fcr-funzioni'
    },
    quizMatch: {
      keywords: ['Fc-gamma-RIIB', 'CD32b', 'SHIP-1', 'feedback anticorpale', 'ITIM', 'CD22'],
      lessonNumbers: [14, 17]
    },
    mechanism: {
      summary: 'FcγRIIB (CD32b) è l’unico recettore Fcγ inibitorio ed è l’unico FcγR espresso dai linfociti B. Quando un immunocomplesso IgG-antigene co-aggrega il BCR con FcγRIIB, il motivo ITIM viene fosforilato da Lyn e recluta la fosfatasi lipidica SHIP-1, che idrolizza PIP3 in PIP2 impedendo il reclutamento di BTK e spegnendo l’attivazione B.',
      domainsAndActors: ['FcγRIIB (CD32b, motivo ITIM)', 'BCR co-aggregato', 'CD22 (Siglec-2, altro freno ITIM con SHP-1)'],
      kinasesAndTFs: ['Lyn → fosforilazione ITIM', 'SHIP-1 (defosforilazione PIP3 → blocco BTK/PLCγ2)'],
      cytokinesAndMediators: ['Feedback anticorpale negativo (base fisiologica della profilassi anti-RhD)']
    },
    knockout: {
      geneOrTarget: 'FCGR2B (polimorfismo I232T che esclude il recettore dai lipid rafts)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Suscettibilità a Lupus Eritematoso Sistemico (LES) e autoimmunità B-mediata',
      downstreamShortCircuit: 'Venendo meno il freno SHIP-1, i linfociti B autoreattivi continuano a proliferare e produrre autoanticorpi IgG senza spegnimento a feedback (ma conferisce protezione evolutiva contro la malaria!).',
      labSignature: 'Ipergammaglobulinemia, titoli elevati di autoanticorpi anti-dsDNA',
      oralExamPearl: 'Applicazione clinica: le Ig anti-D somministrate alla madre Rh- dopo il parto prevengono l’alloimmunizzazione (MEN) anche co-aggregando BCR e FcγRIIB sui linfociti B anti-RhD materni!'
    },
    drugs: [
      {
        name: 'Immunoglobuline anti-RhD (Profilassi MEN) & IVIG ad alte dosi',
        drugClass: 'Immunomodulatori umorali',
        action: 'Sfruttano FcγRIIB (e upregolazione via IgG sialilate) per spegnere linfociti B e macrofagi',
        clinicalEffect: 'Prevengono la Malattia Emolitica del Neonato e trattano la porpora trombocitopenica immune (ITP).'
      }
    ]
  },
  {
    id: 'n4-fcrn-mabs',
    chapterId: 4,
    code: 'FcRn · BiTE/ADC',
    label: 'Riciclo FcRn (Emivita IgG) & Biotecnologia mAb/BiTE/ADC',
    subtitle: 'Salvataggio pH-dipendente (<6.5), Blinatumomab e coniugati ADC',
    category: 'receptor',
    x: 780,
    y: 380,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.4',
      sectionTitle: 'mAbs, BiTE, ADC & Teranostica',
      lessonNumber: 18,
      sectionId: 'sec-4-mabs-ingegneria'
    },
    quizMatch: {
      keywords: ['FcRn', 'emivita', 'BiTE', 'Blinatumomab', 'ADC', 'monoclonali', 'ibridoma', 'HAT', 'transplacentare'],
      lessonNumbers: [17, 18]
    },
    mechanism: {
      summary: 'FcRn (strutturalmente correlato a MHC-I + β2m) lega le IgG (e l’albumina) negli endosomi acidi (pH < 6.5) sottraendole alla degradazione lisosomiale e rilasciandole intatte nel plasma (pH 7.4): garantisce emivita di 21-28 giorni e trasporto transplacentare. Su questa piattaforma nascono mAb umanizzati/umani, BiTE bispecifici (es. CD19×CD3) e ADC (mAb + linker + payload citotossico).',
      domainsAndActors: ['FcRn + β2-microglobulina', 'Istidine Fc pH-sensibili', 'Costrutti BiTE (scFv-scFv)', 'Coniugati ADC (Trastuzumab Deruxtecan)'],
      kinasesAndTFs: ['Endocitosi fluida e riciclo endosomiale', 'Sinapsi citotossica MHC-indipendente (BiTE)'],
      cytokinesAndMediators: ['Protezione neonatale passiva (IgG1/IgG3/IgG4 materne)', 'Killing tumorale mirato']
    },
    knockout: {
      geneOrTarget: 'Blocco farmacologico FcRn (Efgartigimod) o mutazione β2m',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Abbattimento rapido delle IgG circolanti (inclusi autoanticorpi patogeni)',
      downstreamShortCircuit: 'Saturando FcRn, le IgG non vengono più riciclate ma degradate nei lisosomi endoteliali, crollando del 70-80% nel plasma ("plasmaferesi chimica").',
      labSignature: 'Riduzione selettiva delle IgG sieriche con IgM, IgA e albumina (se selettivo) preservate',
      oralExamPearl: 'Ricorda l’ingegneria FcRn in senso opposto: mutazioni "YTE" o "LS" sul frammento Fc AUMENTANO l’affinità per FcRn a pH acido triplicando l’emivita (es. Ravulizumab, Nirsevimab)!'
    },
    drugs: [
      {
        name: 'Efgartigimod / Rozanolixizumab',
        drugClass: 'Antagonisti di FcRn',
        action: 'Impediscono il riciclo endosomiale delle IgG accelerando la clearance di autoanticorpi',
        clinicalEffect: 'Terapia innovativa della Miastenia Gravis generalizzata anti-AChR+.'
      },
      {
        name: 'Blinatumomab (BiTE CD19×CD3) · Trastuzumab Deruxtecan (ADC)',
        drugClass: 'Anticorpi bispecifici & Antibody-Drug Conjugates',
        action: 'Forzano sinapsi CTL–blasto senza MHC (BiTE) o consegnano chemioterapico intracellulare (ADC)',
        clinicalEffect: 'Leucemia linfoblastica acuta B (Blinatumomab) e carcinoma mammario HER2+ (T-DXd).'
      }
    ]
  },

  // ================= CAPITOLO 5: IMMUNITÀ MUCOSALE, MICROBIOTA & VACCINI =================
  {
    id: 'n5-mcells-galt',
    chapterId: 5,
    code: 'GALT · Cell. M',
    label: 'Campionamento Antigenico: Cellule M & Placche di Peyer',
    subtitle: 'Transcitosi microbica nella tasca basolaterale verso DC CD103+',
    category: 'organ',
    x: 60,
    y: 120,
    manualLink: {
      chapterRoman: 'V',
      sectionCode: '5.1',
      sectionTitle: 'MALT/GALT, Homing & sIgA',
      lessonNumber: 23,
      sectionId: 'sec-5-mucosale-galt'
    },
    quizMatch: {
      keywords: ['cellule M', 'Peyer', 'GALT', 'MALT', 'CD103', 'lamina propria', 'mucosa', 'GP2'],
      lessonNumbers: [23, 22]
    },
    mechanism: {
      summary: 'Nell’epitelio associato ai follicoli (FAE) delle Placche di Peyer, le cellule M (prive di glicocalice spesso e microvilli, esprimenti GP2) campionano antigeni luminali per transcitosi consegnandoli nella loro tasca basolaterale alle cellule dendritiche CD103+ e ai linfociti della cupola subepiteliale.',
      domainsAndActors: ['Cellule M (recettore GP2)', 'Placche di Peyer (siti induttivi)', 'DC CD103+ (RALDH2+)', 'Cellule di Paneth (α-defensine)'],
      kinasesAndTFs: ['RANK–RANKL (differenziamento cellule M via Spi-B)'],
      cytokinesAndMediators: ['TGF-β', 'BAFF / APRIL', 'TSLP epiteliale (condizionamento tollerogenico delle DC)']
    },
    knockout: {
      geneOrTarget: 'Sfruttamento patogeno delle Cellule M (Salmonella, Shigella, Poliovirus, Prioni)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Invasione enterica (febbre tifoide / dissenteria bacillare)',
      downstreamShortCircuit: 'Patogeni enteroinvasivi usano le cellule M come "cavallo di Troia" per superare la barriera di muco; viceversa il deficit di campionamento GALT compromette la tolleranza orale agli antigeni alimentari.',
      labSignature: 'Ulcerazione delle placche di Peyer nella salmonellosi invasiva',
      oralExamPearl: 'Distinzione didattica fondamentale: le Placche di Peyer sono i SITI INDUTTIVI del GALT, mentre la lamina propria e i linfociti intraepiteliali (IEL) sono i SITI EFFETTORI!'
    },
    drugs: [
      {
        name: 'Vaccini mucosali orali (Rotavirus, Polio Sabin OPV, Colera)',
        drugClass: 'Vaccini a somministrazione mucosale',
        action: 'Vengono campionati direttamente dalle cellule M nelle Placche di Peyer',
        clinicalEffect: 'Unici vaccini capaci di generare robusta immunità sterilizzante mucosale sIgA.'
      }
    ]
  },
  {
    id: 'n5-homing-a4b7',
    chapterId: 5,
    code: 'RA · α4β7/CCR9',
    label: 'Imprinting Mucosale (Acido Retinoico → α4β7 & CCR9)',
    subtitle: 'Vitamina A → RALDH2 delle DC → Homing su MAdCAM-1/CCL25',
    category: 'receptor',
    x: 420,
    y: 120,
    manualLink: {
      chapterRoman: 'V',
      sectionCode: '5.1',
      sectionTitle: 'MALT/GALT, Homing & sIgA',
      lessonNumber: 23,
      sectionId: 'sec-5-mucosale-galt'
    },
    quizMatch: {
      keywords: ['alfa4-beta7', 'alfa-4', 'MAdCAM-1', 'CCR9', 'CCL25', 'acido retinoico', 'Vitamina A', 'Vedolizumab'],
      lessonNumbers: [23, 3]
    },
    mechanism: {
      summary: 'Le DC mucosali CD103+ esprimono l’enzima RALDH2 che converte la Vitamina A (retinolo) in Acido Retinoico (RA). Durante il priming nei linfonodi mesenterici, l’RA imprime sui linfociti T e B il "codice postale intestinale": integrina α4β7 (lega MAdCAM-1 sulle venule mucosali) e CCR9 (risponde a CCL25 dell’epitelio tenue).',
      domainsAndActors: ['Integrina α4β7 (LPAM-1)', 'MAdCAM-1 endoteliale', 'CCR9 / CCL25 (TECK)', 'Enzima RALDH2'],
      kinasesAndTFs: ['Recettori nucleari RAR/RXR', 'Sinergia RA + TGF-β → induzione pTreg FOXP3+'],
      cytokinesAndMediators: ['Acido Retinoico (metabolita dietetico)', 'TGF-β']
    },
    knockout: {
      geneOrTarget: 'Carenza severa di Vitamina A / Blocco α4β7',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Deficit di homing enterico (terapeutico nelle IBD tramite Vedolizumab)',
      downstreamShortCircuit: 'Senza acido retinoico i linfociti attivati non esprimono α4β7/CCR9 e non tornano alla lamina propria intestinale; nelle IBD il blocco mirato di α4β7 spegne la colite senza immunosoppressione sistemica del SNC.',
      labSignature: 'Ridotto infiltrato linfocitario nella lamina propria intestinale (biopsia colica)',
      oralExamPearl: 'Differenza chiave tra i due anti-integrina: Natalizumab (anti-α4) blocca sia α4β1 (SNC → rischio PML!) sia α4β7; Vedolizumab blocca SOLO l’eterodimero α4β7 (gut-selective, zero rischio PML)!'
    },
    drugs: [
      {
        name: 'Vedolizumab',
        drugClass: 'Anticorpo monoclonale anti-integrina α4β7',
        action: 'Impedisce l’interazione selettiva α4β7–MAdCAM-1 nella mucosa intestinale',
        clinicalEffect: 'Terapia biologica gut-selective di prima scelta in Colite Ulcerosa e Morbo di Crohn.'
      }
    ]
  },
  {
    id: 'n5-pigr-siga',
    chapterId: 5,
    code: 'pIgR · sIgA',
    label: 'Transcitosi pIgR & IgA Secretorie (sIgA)',
    subtitle: 'Dimero IgA + Catena J + Componente Secretoria (Esclusione Immune)',
    category: 'effector',
    x: 780,
    y: 120,
    manualLink: {
      chapterRoman: 'V',
      sectionCode: '5.1',
      sectionTitle: 'MALT/GALT, Homing & sIgA',
      lessonNumber: 23,
      sectionId: 'sec-5-mucosale-galt'
    },
    quizMatch: {
      keywords: ['pIgR', 'sIgA', 'IgA', 'catena J', 'componente secretoria', 'Deficit selettivo di IgA', 'esclusione immune'],
      lessonNumbers: [23, 17, 13]
    },
    mechanism: {
      summary: 'Le plasmacellule della lamina propria secernono IgA dimeriche unite dalla Catena J (switch guidato da TGF-β/APRIL). Sul polo basolaterale degli enterociti, il recettore polimerico pIgR lega il dimero e lo trasporta per transcitosi al lume, dove viene clivato lasciando la Componente Secretoria (SC) che protegge la sIgA dalle proteasi. La sIgA neutralizza patogeni senza attivare il complemento ("esclusione immune" non infiammatoria).',
      domainsAndActors: ['IgA dimerica (IgA2 prevalente nel colon)', 'Catena J', 'pIgR (recettore polimerico)', 'Componente Secretoria (SC)'],
      kinasesAndTFs: ['Switch ad IgA T-dipendente (TGF-β) e T-indipendente (APRIL/BAFF/TACI)'],
      cytokinesAndMediators: ['Esclusione immune luminale non-flogistica (~3-5 g/die di sIgA)']
    },
    knockout: {
      geneOrTarget: 'Deficit Selettivo di IgA (1:600) / Mutazioni TACI',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Deficit Selettivo di IgA (PID più frequente in assoluto)',
      downstreamShortCircuit: 'Spesso asintomatico grazie al compenso di IgM secretorie trasportate dallo stesso pIgR (anche le IgM hanno catena J!), ma predispone a giardiasi, infezioni sinopolmonari, celiachia e reazioni anafilattiche a trasfusioni contenenti IgA.',
      labSignature: 'IgA sieriche < 7 mg/dL con IgG e IgM normali in pazienti > 4 anni',
      oralExamPearl: 'Domanda trabocchetto: perché il deficit selettivo di IgA è spesso asintomatico? Perché pIgR trasporta anche le IgM pentameriche (che possiedono la catena J) nel lume intestinale!'
    },
    drugs: [
      {
        name: 'Emocomponenti lavati / IgA-depleted',
        drugClass: 'Precauzione trasfusionale clinica',
        action: 'Evitano l’esposizione ad IgA esogene in pazienti con anti-IgA preformati',
        clinicalEffect: 'Prevengono shock anafilattico trasfusionale nei pazienti con deficit assoluto di IgA.'
      }
    ]
  },
  {
    id: 'n5-microbiota-scfa',
    chapterId: 5,
    code: 'SCFA · GUT-BRAIN',
    label: 'Microbiota, SCFA (Butirrato) & Asse Gut-Brain',
    subtitle: 'Inibizione HDAC → pTreg FOXP3+, GPR43/109A e Nervo Vago',
    category: 'transcription',
    x: 220,
    y: 380,
    manualLink: {
      chapterRoman: 'V',
      sectionCode: '5.2',
      sectionTitle: 'Microbiota & Asse Gut-Brain',
      lessonNumber: 25,
      sectionId: 'sec-5-microbiota-gut-brain'
    },
    quizMatch: {
      keywords: ['SCFA', 'butirrato', 'HDAC', 'microbiota', 'Gut-Brain', 'pTreg', 'Bacteroides', 'Clostridia', 'barriera'],
      lessonNumbers: [25, 23, 19]
    },
    mechanism: {
      summary: 'I batteri anaerobi commensali (Clostridia, Faecalibacterium, Bacteroides) fermentano le fibre in acidi grassi a catena corta (SCFA: butirrato, propionato, acetato). Il butirrato nutre i colonociti, lega GPR43/GPR109A e agisce da inibitore delle istone deacetilasi (HDAC) acetilando il locus FOXP3 per espandere i pTreg tollerogenici e modulare microglia/asse Gut-Brain via nervo vago e triptofano.',
      domainsAndActors: ['Butirrato / Propionato / Acetato (SCFA)', 'Recettori GPR41 / GPR43 / GPR109A', 'AhR (metaboliti del triptofano)', 'Nervo Vago & Microglia'],
      kinasesAndTFs: ['Inibizione HDAC → iperacetilazione promotore/CNS1 di FOXP3', 'AhR → IL-22 (ILC3)'],
      cytokinesAndMediators: ['IL-10', 'TGF-β', 'IL-22 (integrità tight junctions/claudine)', 'Serotonina enterocromaffine']
    },
    knockout: {
      geneOrTarget: 'Disbiosi da antibiotici ad ampio spettro / Dieta priva di fibre',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Colite da Clostridioides difficile · Perdita tolleranza orale · Suscettibilità IBD/Allergie',
      downstreamShortCircuit: 'Crollo di butirrato e metaboliti del triptofano → riduzione pTreg e IL-22, assottigliamento dello strato di muco, traslocazione di LPS ("leaky gut") e neuroinfiammazione microgliale.',
      labSignature: 'Ridotta diversità α del microbioma, calprotectina fecale elevata in caso di flogosi mucosale',
      oralExamPearl: 'Il butirrato favorisce i pTreg con un meccanismo puramente EPIGENETICO (inibisce le istone deacetilasi HDAC mantenendo aperta la cromatina di FOXP3)!'
    },
    drugs: [
      {
        name: 'Trapianto di Microbiota Fecale (FMT) / Prebiotici-Postbiotici',
        drugClass: 'Terapia ecologica microbica',
        action: 'Ripristina flora commensale produttrice di SCFA e acidi biliari secondari',
        clinicalEffect: 'Efficacia > 85-90% nella colite ricorrente refrattaria da Clostridioides difficile.'
      }
    ]
  },
  {
    id: 'n5-vaccines-mrna',
    chapterId: 5,
    code: 'VACCINI · mRNA',
    label: 'Vaccinologia Razionale: mRNA-LNP & Glicoconiugati',
    subtitle: 'Effetto Aptene-Carrier (TI→TD), N1-metilpseudouridina & memoria',
    category: 'effector',
    x: 620,
    y: 380,
    manualLink: {
      chapterRoman: 'V',
      sectionCode: '5.5',
      sectionTitle: 'Vaccinologia Razionale & mRNA-LNP',
      lessonNumber: 24,
      sectionId: 'sec-5-vaccinologia'
    },
    quizMatch: {
      keywords: ['vaccini', 'mRNA', 'coniugati', 'aptene', 'carrier', 'adiuvanti', 'memoria', 'pseudouridina', 'LNP', 'herd'],
      lessonNumbers: [24, 14]
    },
    mechanism: {
      summary: 'I vaccini glicoconiugati (es. anti-Pneumococco/Meningococco) convertono polisaccaridi T-indipendenti (apteni) in risposte T-dipendenti con memoria coniugandoli a proteine carrier (es. CRM197) per reclutare Tfh. I vaccini a mRNA-LNP (Nobel Karikó/Weissman 2023) usano N1-metilpseudouridina per eludere TLR7/8, esprimendo l’antigene endogenamente su MHC-I e MHC-II.',
      domainsAndActors: ['Nanoparticelle lipidiche (LNP ionizzabili)', 'N1-metilpseudouridina (m1Ψ)', 'Complesso Polisaccaride–Carrier', 'Adiuvanti (Alum/NLRP3, AS01/MPL)'],
      kinasesAndTFs: ['Presentazione duale MHC-I (CTL) + MHC-II (Tfh/GC)', 'Generazione B memoria & LLPC'],
      cytokinesAndMediators: ['Anticorpi neutralizzanti ad alta affinità', 'Linfociti T TCM e TRM']
    },
    knockout: {
      geneOrTarget: 'Vaccini polisaccaridici NON coniugati nei bambini < 2 anni',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Mancata immunogenicità nei lattanti (immaturità zona marginale splenica)',
      downstreamShortCircuit: 'Sotto i 2 anni i linfociti B della zona marginale (MZ) sono immaturi: i polisaccaridi puri (TI-2) non inducono anticorpi né memoria; solo la coniugazione proteica abilita il centro germinativo.',
      labSignature: 'Titolo anticorpale protettivo assente dopo polisaccaride puro vs sieroconversione IgG robusta dopo coniugato',
      oralExamPearl: 'Spiega sempre la genialità di Karikó e Weissman: sostituire l’uridina con N1-metilpseudouridina impedisce l’attivazione distruttiva di TLR7/8 e PKR, massimizzando la traduzione proteica!'
    },
    drugs: [
      {
        name: 'Vaccini mRNA-LNP (BNT162b2 / mRNA-1273) · Coniugati (PCV20 / MenACWY)',
        drugClass: 'Immunizzazione attiva mirata',
        action: 'Inducono centri germinativi potenti, anticorpi neutralizzanti e memoria T/B',
        clinicalEffect: 'Prevenzione di malattie infettive invasive e sviluppo di vaccini personalizzati anti-neoantigeni tumorali.'
      }
    ]
  },

  // ================= CAPITOLO 6: IPERSENSIBILITÀ (I-IV) & CELIACHIA =================
  {
    id: 'n6-type1-fceri',
    chapterId: 6,
    code: 'TIPO I · FcεRI',
    label: 'Sensibilizzazione Tipo I: Allergeni, TSLP & IgE–FcεRI',
    subtitle: 'Proteasi Der p 1 → Allarmine → Th2/IgE → Armamento mastociti',
    category: 'receptor',
    x: 70,
    y: 110,
    manualLink: {
      chapterRoman: 'VI',
      sectionCode: '6.1',
      sectionTitle: 'Gell & Coombs, Allergeni & FcεRI',
      lessonNumber: 26,
      sectionId: 'sec-6-gell-coombs-tipo1-sens'
    },
    quizMatch: {
      keywords: ['Fc-epsilon-RI', 'FcεRI', 'IgE', 'TSLP', 'Der p 1', 'allergeni', 'Omalizumab', 'sensibilizzazione', 'IL-4', 'IL-13'],
      lessonNumbers: [26, 17]
    },
    mechanism: {
      summary: 'Allergeni proteasici (es. Der p 1) danneggiano le tight junctions epiteliali liberando allarmine (TSLP, IL-25, IL-33) che attivano ILC2 e DC pro-Th2. IL-4 e IL-13 inducono lo switch ad IgE nei linfociti B; le IgE monomeriche "armano" i mastociti e basofili legandosi con altissima affinità (Kd 10⁻¹⁰ M) a FcεRI (αβγ2).',
      domainsAndActors: ['Der p 1 (cisteina proteasi)', 'Allarmine: TSLP, IL-33, IL-25', 'FcεRI (αβγ2 con ITAM)', 'CD23 (FcεRII, bassa affinità)'],
      kinasesAndTFs: ['STAT6 / GATA-3', 'Switch ε mediato da AID + IL-4/IL-13'],
      cytokinesAndMediators: ['IL-4, IL-13 (muco da goblet cells), IL-5 (eosinofili)', 'IgE specifiche']
    },
    knockout: {
      geneOrTarget: 'Blocco IgE libere (Omalizumab) o TSLP (Tezepelumab)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Disarmamento mastocitario (downregulation recettoriale di FcεRI)',
      downstreamShortCircuit: 'Sequestrando le IgE libere prima che leghino FcεRI, i mastociti downregolano drasticamente il numero di recettori FcεRI in membrana prevenendo la degranulazione all’incontro con l’allergene.',
      labSignature: 'Crollo delle IgE libere sieriche e riduzione della densità di FcεRI sui basofili',
      oralExamPearl: 'Omalizumab lega il dominio CH3 delle IgE LIBERE ma NON può legare le IgE già ancorate a FcεRI: per questo non scatena anafilassi!'
    },
    drugs: [
      {
        name: 'Omalizumab (anti-IgE) · Tezepelumab (anti-TSLP)',
        drugClass: 'Anticorpi monoclonali anti-allergia',
        action: 'Impediscono l’armamento di FcεRI (Omalizumab) o bloccano l’allarmima epiteliale a monte (Tezepelumab)',
        clinicalEffect: 'Asma allergico grave, orticaria cronica spontanea e allergie alimentari severe.'
      }
    ]
  },
  {
    id: 'n6-mast-mediators',
    chapterId: 6,
    code: 'MAST · SRS-A',
    label: 'Scatenamento Mastocitario, SRS-A & Fase Tardiva',
    subtitle: 'Cross-linking FcεRI → Lyn/Syk → Istamina, LTC4/D4/E4 & Eosinofili',
    category: 'effector',
    x: 430,
    y: 110,
    manualLink: {
      chapterRoman: 'VI',
      sectionCode: '6.2',
      sectionTitle: 'Mediatori Mastocitari, Asma & Anafilassi',
      lessonNumber: 26,
      sectionId: 'sec-6-tipo1-scatenamento-clinica'
    },
    quizMatch: {
      keywords: ['mastociti', 'istamina', 'leucotrieni', 'SRS-A', 'triptasi', 'anafilassi', 'eosinofili', 'asma', '5-lipossigenasi'],
      lessonNumbers: [26]
    },
    mechanism: {
      summary: 'Al riesposizione, l’allergene multivalente induce cross-linking di ≥2 IgE su FcεRI attivando Lyn → Syk → PLCγ → Ca2+. Seguono: 1) Degranulazione immediata (minuti: Istamina, Triptasi, Eparina); 2) Sintesi lipidica (PGD2 e Leucotrieni cisteinilici LTC4/LTD4/LTE4 = SRS-A via 5-LOX); 3) Fase tardiva (4-8 ore: reclutamento eosinofili via IL-5/eotassina).',
      domainsAndActors: ['Cross-linking FcεRI', 'Granuli preformati (Istamina, Triptasi)', '5-Lipossigenasi (5-LOX) / COX', 'Eosinofili (MBP, ECP)'],
      kinasesAndTFs: ['Lyn → Syk → LAT → PLCγ1 → PKC / Ca2+', 'Fosfolipasi A2 (acido arachidonico)'],
      cytokinesAndMediators: ['Istamina (vasodilatazione, edema)', 'LTC4/LTD4/LTE4 (broncocostrizione prolungata)', 'PAF', 'IL-5 / TNF-α']
    },
    knockout: {
      geneOrTarget: 'Attivazione sistemica massiva (Anafilassi) / Mutazione KIT D816V',
      mutationType: 'Gain-of-Function',
      clinicalSyndrome: 'Shock Anafilattico / Asma Bronchiale Grave / Mastocitosi Sistemica',
      downstreamShortCircuit: 'Vasodilatazione sistemica, stravaso plasmatico (shock distributivo) e broncospasmo serrato potenzialmente fatali entro minuti.',
      labSignature: 'Triptasi sierica elevata entro 1-3 ore dall’evento acuto (marcatore gold-standard di degranulazione mastocitaria)',
      oralExamPearl: 'Farmaco salvavita assoluto nello shock anafilattico: ADRENALINA intramuscolare (vasocostrizione α1, broncodilatazione β2 e blocco diretto della degranulazione mastocitaria via cAMP)!'
    },
    drugs: [
      {
        name: 'Adrenalina IM · Antistaminici H1 · Montelukast (anti-CysLT1)',
        drugClass: 'Antagonisti dei mediatori di Tipo I',
        action: 'Contrasta shock e broncospasmo (Adrenalina) o blocca recettori H1/leucotrieni',
        clinicalEffect: 'Gestione acuta dell’anafilassi e controllo di mantenimento dell’asma/rinite.'
      }
    ]
  },
  {
    id: 'n6-type2-cytotoxic',
    chapterId: 6,
    code: 'TIPO II · IgG',
    label: 'Ipersensibilità Tipo II: Citotossica & Recettoriale',
    subtitle: 'AB0/Rh (MEN, Coombs) · Graves (Agonista) vs Miastenia (Antagonista)',
    category: 'pathology',
    x: 780,
    y: 110,
    manualLink: {
      chapterRoman: 'VI',
      sectionCode: '6.3',
      sectionTitle: 'Tipo II: Citotossicità, AB0/Rh & Recettori',
      lessonNumber: 27,
      sectionId: 'sec-6-tipo2'
    },
    quizMatch: {
      keywords: ['Tipo II', 'Graves', 'Basedow', 'TSHR', 'Miastenia', 'AChR', 'Coombs', 'Pemfigo', 'Desmogleina', 'Goodpasture', 'Rh'],
      lessonNumbers: [27, 31]
    },
    mechanism: {
      summary: 'Anticorpi IgG o IgM diretti contro antigeni FISSI di superficie cellulare o matrice extracellulare inducono danno tramite: 1) Opsonizzazione/fagocitosi o MAC (reazioni trasfusionali AB0, MEN anti-RhD, anemie emolitiche); 2) Infiammazione FcR/complemento (Goodpasture anti-collagene IV, Pemfigo anti-Desmogleina-3); 3) Disfunzione recettoriale senza lisi (Graves agonista TSHR; Miastenia antagonista AChR).',
      domainsAndActors: ['IgM/IgG anti-antigeni fissi', 'Recettore TSHR (Graves)', 'Recettore AChR / MuSK (Miastenia)', 'Desmogleina-3 (Pemfigo)'],
      kinasesAndTFs: ['Cross-linking e internalizzazione AChR', 'Attivazione cAMP costitutiva da anti-TSHR'],
      cytokinesAndMediators: ['Test di Coombs diretto (IgG/C3d su eritrociti) vs indiretto (anticorpi sierici)']
    },
    knockout: {
      geneOrTarget: 'Autoanticorpi anti-AChR (blocco placca) vs anti-TSHR (iperstimolazione)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Miastenia Gravis / Morbo di Basedow-Graves / Pemfigo Volgare / MEN',
      downstreamShortCircuit: 'Gli anticorpi anti-AChR degradano i recettori nicotinici e fissano il complemento sulla giunzione neuromuscolare (esauribilità muscolare); nel Graves mimano il TSH causando tireotossicosi ed esoftalmo (via IGF-1R).',
      labSignature: 'Test di Coombs positivo nelle anemie emolitiche; anti-AChR/anti-TSHR positivi; biopsia con depositi IgG lineari (Goodpasture)',
      oralExamPearl: 'Dicotomia d’esame della Prof.ssa Galandrini: Graves = anticorpi AGONISTI (stimolano TSHR); Miastenia = anticorpi ANTAGONISTI/DEPLETANTI (bloccano AChR)!'
    },
    drugs: [
      {
        name: 'Piridostigmina · Efgartigimod (anti-FcRn) · Eculizumab · Rituximab',
        drugClass: 'Terapie sintomatiche ed eziologiche Tipo II',
        action: 'Rimuovono autoanticorpi IgG patogeni o bloccano il danno complementare alla placca',
        clinicalEffect: 'Controllo delle crisi miasteniche, pemfigo grave e anemie emolitiche autoimmuni.'
      }
    ]
  },
  {
    id: 'n6-type3-ic',
    chapterId: 6,
    code: 'TIPO III · IC',
    label: 'Ipersensibilità Tipo III: Immunocomplessi Circolanti',
    subtitle: 'Curva di Heidelberger-Kendall, Reazione di Arthus & Malattia da Siero',
    category: 'pathology',
    x: 200,
    y: 380,
    manualLink: {
      chapterRoman: 'VI',
      sectionCode: '6.4',
      sectionTitle: 'Tipo III: Immunocomplessi & Malattia da Siero',
      lessonNumber: 27,
      sectionId: 'sec-6-tipo3'
    },
    quizMatch: {
      keywords: ['Tipo III', 'immunocomplessi', 'Arthus', 'malattia da siero', 'Heidelberger', 'vasculite', 'glomerulonefrite', 'CR1'],
      lessonNumbers: [27, 16]
    },
    mechanism: {
      summary: 'Anticorpi IgG legano antigeni SOLUBILI formando immunocomplessi (IC) di dimensioni intermedie in lieve eccesso di antigene (zona critica di Heidelberger-Kendall) che sfuggono alla clearance macrofagica via CR1 eritrocitario. Si depositano nelle pareti vascolari e nei glomeruli ad alta pressione, fissando il complemento (C3a/C5a) e richiamando neutrofili (necrosi fibrinoide, vasculite).',
      domainsAndActors: ['Immunocomplessi solubili (lieve eccesso Ag)', 'Depositi subendoteliali granulari ("lumpy-bumpy")', 'CR1 eritrocitario', 'Neutrofili (enzimi lisosomiali)'],
      kinasesAndTFs: ['Fissazione C1q → C3a/C5a', 'Ingaggio FcγRIII neutrofilo → frustrata fagocitosi'],
      cytokinesAndMediators: ['C5a', 'ROS e proteasi neutrofile', 'Consumo acuto di C3 e C4 sierici']
    },
    knockout: {
      geneOrTarget: 'Difetto clearance IC (Deficit C1q/C2/C4/CR1) o carico antigenico persistente',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Malattia da Siero / Nefrite Lupica / Glomerulonefrite post-streptococcica / Poliarterite Nodosa',
      downstreamShortCircuit: 'L’accumulo di IC nei capillari glomerulari, sinoviali e cutanei genera glomerulonefrite con depositi granulari, artrite, orticaria vasculitica e febbre a 7-14 giorni dall’esposizione.',
      labSignature: 'Ipocomplementemia marcata (C3 e C4 ridotti), immunofluorescenza renale GRANULARE (vs lineare nel Tipo II!)',
      oralExamPearl: 'Differenza istologica d’oro: Tipo II (Goodpasture) = depositi LINEARI regolari lungo la membrana basale; Tipo III (LES/PSGN) = depositi GRANULARI ("cielo stellato / lumpy-bumpy")!'
    },
    drugs: [
      {
        name: 'Corticosteroidi · Micofenolato · Rituximab · Plasmaferesi',
        drugClass: 'Immunosoppressori e rimozione IC',
        action: 'Arrestano la sintesi anticorpale e la vasculite neutrofila complemento-mediata',
        clinicalEffect: 'Salvano la funzione renale nella nefrite lupica e nelle vasculiti crioglobulinemiche.'
      }
    ]
  },
  {
    id: 'n6-type4-celiac',
    chapterId: 6,
    code: 'TIPO IV · tTG2',
    label: 'Ipersensibilità Tipo IV (Pichler IVa–IVd) & Celiachia',
    subtitle: 'DTH (Mantoux/DAC Nichel) · tTG2 + HLA-DQ2/DQ8 + IL-15/IEL',
    category: 'pathology',
    x: 620,
    y: 380,
    manualLink: {
      chapterRoman: 'VI',
      sectionCode: '6.5',
      sectionTitle: 'Tipo IV: Pichler, DAC, Mantoux & Celiachia',
      lessonNumber: 28,
      sectionId: 'sec-6-tipo4'
    },
    quizMatch: {
      keywords: ['Tipo IV', 'celiachia', 'transglutaminasi', 'tTG', 'DQ2', 'DQ8', 'Nichel', 'Mantoux', 'IGRA', 'Pichler', 'gliadina'],
      lessonNumbers: [28, 9]
    },
    mechanism: {
      summary: 'Reazioni cellulo-mediate ritardate (48-72h) indipendenti da anticorpi: IVa (Th1/macrofagi: Mantoux, granuloma TBC), IVb (Th2/eosinofili: DRESS), IVc (CTL CD8+: DAC da Nichel, SJS/TEN), IVd (Th17/neutrofili: AGEP/psoriasi). Nella Celiachia la Transglutaminasi tissutale 2 (tTG2) deamina la gliadina (Gln→Glu carica negativa) massimizzandone il legame a HLA-DQ2/DQ8 (tasche basiche), attivando T CD4+ e CTL intraepiteliali (IEL via IL-15/NKG2D-MICA) che atrofizzano i villi.',
      domainsAndActors: ['Transglutaminasi tissutale 2 (tTG2)', 'HLA-DQ2 (>90%) e HLA-DQ8', 'Gliadina deaminata', 'IEL CD8+ (NKG2D ↔ MICA)', 'Aptene Nichel (lega direttamente TLR4)'],
      kinasesAndTFs: ['T-bet / IFN-γ', 'IL-15 epiteliale (riprogramma IEL in killer NK-like)'],
      cytokinesAndMediators: ['IFN-γ', 'IL-15', 'Autoanticorpi diagnostici anti-tTG2 IgA (epifenomeno da effetto aptene-carrier!)']
    },
    knockout: {
      geneOrTarget: 'Assenza di HLA-DQ2 e HLA-DQ8 (Valore Predittivo Negativo > 99%)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Malattia Celiaca (Atrofia dei villi intestinali, malassorbimento) / Dermatite da Contatto',
      downstreamShortCircuit: 'In presenza di glutine + DQ2/DQ8, l’asse tTG2 → Th1 + IL-15/IEL distrugge gli enterociti; la rimozione del glutine dalla dieta spegne completamente l’intero circuito patogenetico.',
      labSignature: 'Anti-tTG2 IgA positivi (dosare sempre IgA totali per escludere deficit selettivo di IgA!), atrofia villosa Marsh 3',
      oralExamPearl: 'Perché nel celiaco si formano anticorpi anti-tTG2 se il trigger è il glutine? Perché tTG2 forma un complesso covalente con la gliadina agendo da "aptene-carrier" per i linfociti B anti-tTG2!'
    },
    drugs: [
      {
        name: 'Dieta rigorosamente priva di glutine · Inibitori tTG2 (ZED1227, trial)',
        drugClass: 'Rimozione dell’antigene scatenante / Blocco enzimatico',
        action: 'Elimina il substrato della tTG2 arrestando l’attivazione dei T DQ2/DQ8-ristretti',
        clinicalEffect: 'Rigenerazione completa dei villi intestinali e prevenzione del linfoma T enteropatia-associato (EATL).'
      }
    ]
  },

  // ================= CAPITOLO 7: TOLLERANZA, AUTOIMMUNITÀ & TRAPIANTI =================
  {
    id: 'n7-treg-foxp3',
    chapterId: 7,
    code: 'Treg · FOXP3',
    label: 'Linfociti T Regolatori (tTreg/pTreg) & FOXP3',
    subtitle: 'CNS2 demetilata, consumo IL-2, CTLA-4, CD39/CD73 & Nobel 2025',
    category: 'checkpoint',
    x: 80,
    y: 110,
    manualLink: {
      chapterRoman: 'VII',
      sectionCode: '7.3',
      sectionTitle: 'Tolleranza & 4 Sindromi Monogeniche',
      lessonNumber: 30,
      sectionId: 'sec-7-tolleranza-monogeniche'
    },
    quizMatch: {
      keywords: ['FOXP3', 'IPEX', 'Treg', 'tTreg', 'pTreg', 'CNS2', 'CD39', 'CD73', 'adenosina', 'IL-10', 'TGF-beta'],
      lessonNumbers: [30, 19]
    },
    mechanism: {
      summary: 'I linfociti Treg (CD4+CD25highCD127lowFOXP3+) mantengono la tolleranza periferica con 4 armi: 1) Sottrazione di B7 tramite CTLA-4; 2) Consumo competitivo di IL-2 ("sink" via CD25); 3) Generazione di adenosina immunosoppressiva via ectonucleotidasi CD39/CD73 (recettore A2AR); 4) Secrezione di IL-10, TGF-β e IL-35. I tTreg timici hanno la regione CNS2 (TSDR) del gene FOXP3 stabilmente demetilata.',
      domainsAndActors: ['FOXP3 (Xp11.23)', 'CD25high (IL-2Rα)', 'CD39 / CD73 → Adenosina', 'CTLA-4 costitutivo'],
      kinasesAndTFs: ['STAT5a/5b (induzione FOXP3 da IL-2)', 'Smad2/3 (pTreg da TGF-β)', 'Demetilazione CNS2 (stabilità tTreg)'],
      cytokinesAndMediators: ['IL-10', 'TGF-β', 'IL-35', 'Adenosina (A2AR)']
    },
    knockout: {
      geneOrTarget: 'FOXP3 (cromosoma X)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome IPEX (Immune dysregulation, Polyendocrinopathy, Enteropathy, X-linked)',
      downstreamShortCircuit: 'L’assenza di linfociti Treg funzionali toglie il freno maestro periferico: tempesta autoimmune neonatale fulminante contro pancreas endocrino, mucosa intestinale e cute.',
      labSignature: 'Triade clinica neonatale maschile: Diabete mellito tipo 1 neonatale + Enteropatia grave con diarrea intrattabile + Eczema/Dermatite + IgE ed eosinofili altissimi',
      oralExamPearl: 'Premio Nobel per la Medicina 2025 (Brunkow, Ramsdell, Sakaguchi): scoperta della tolleranza periferica mediata dai linfociti Treg CD4+CD25+ e del gene FOXP3!'
    },
    drugs: [
      {
        name: 'IL-2 a basse dosi (Aldesleuchina low-dose) · Rapamicina',
        drugClass: 'Espansori selettivi dei Treg',
        action: 'Attivano preferenzialmente i Treg (grazie all’alta affinità di CD25) senza espandere i T effettori',
        clinicalEffect: 'Protocolli terapeutici in GVHD cronica, vasculiti e autoimmunità; HSCT curativo nella IPEX.'
      }
    ]
  },
  {
    id: 'n7-fas-aicd',
    chapterId: 7,
    code: 'Fas · AICD',
    label: 'Morte Indotta da Attivazione (AICD): Fas (CD95) – FasL',
    subtitle: 'Complesso DISC → Caspasi-8 → Eliminazione cloni autoreattivi',
    category: 'checkpoint',
    x: 420,
    y: 110,
    manualLink: {
      chapterRoman: 'VII',
      sectionCode: '7.3',
      sectionTitle: 'Tolleranza & 4 Sindromi Monogeniche',
      lessonNumber: 30,
      sectionId: 'sec-7-tolleranza-monogeniche'
    },
    quizMatch: {
      keywords: ['Fas', 'CD95', 'FasL', 'CD178', 'AICD', 'ALPS', 'DISC', 'caspasi-8', 'doppi negativi'],
      lessonNumbers: [30, 20]
    },
    mechanism: {
      summary: 'La stimolazione ripetuta di linfociti T da parte di antigeni self persistenti induce la co-espressione di Fas (CD95) e FasL (CD178). La trimerizzazione di Fas recluta FADD e pro-caspasi-8 nel complesso DISC, innescando l’apoptosi estrinseca (AICD) per contrarre la risposta ed eliminare i linfociti autoreattivi.',
      domainsAndActors: ['Fas (CD95 / APO-1)', 'FasL (CD178)', 'FADD (Death Domain)', 'Complesso DISC / Pro-caspasi-8'],
      kinasesAndTFs: ['Autoattivazione Caspasi-8 → Caspasi-3', 'Via intrinseca Bim (deprivazione citochinica)'],
      cytokinesAndMediators: ['Contrazione omeostatica post-espansione clonale']
    },
    knockout: {
      geneOrTarget: 'FAS (TNFRSF6, dominante negativo) / FASLG / CASP10',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome Linfoproliferativa Autoimmune (ALPS)',
      downstreamShortCircuit: 'I linfociti T attivati non muoiono per apoptosi al termine della risposta: accumulo massivo in milza e linfonodi, citopenie autoimmuni (anemia/piastrinopenia) e alto rischio di linfomi.',
      labSignature: 'Espansione patognomonica di linfociti T αβ Doppi Negativi (CD3+ TCRαβ+ CD4− CD8− > 2.5%), vitamina B12 sierica elevata',
      oralExamPearl: 'Ricorda le 4 sindromi monogeniche della tolleranza chieste all’orale: APS-1 (AIRE), IPEX (FOXP3), ALPS (Fas/CD95) e CHAI (CTLA-4)!'
    },
    drugs: [
      {
        name: 'Sirolimus (Rapamicina) · Micofenolato Mofetile',
        drugClass: 'Immunomodulatori anti-linfoproliferativi',
        action: 'Inducono apoptosi mTOR-dipendente dei linfociti T doppi negativi accumulati',
        clinicalEffect: 'Riducono splenomegalia, linfoadenopatia e citopenie refrattarie nella sindrome ALPS.'
      }
    ]
  },
  {
    id: 'n7-les-xist',
    chapterId: 7,
    code: 'LES · Xist/IFN',
    label: 'Autoimmunità Sistemica: LES, lncRNA Xist & Dimorfismo',
    subtitle: 'Complesso Xist-81 RNP, difetto clearance NETs (DNasi I) & BAFF',
    category: 'pathology',
    x: 780,
    y: 110,
    manualLink: {
      chapterRoman: 'VII',
      sectionCode: '7.4',
      sectionTitle: 'Genetica HLA, Dimorfismo Xist & Trigger',
      lessonNumber: 31,
      sectionId: 'sec-7-eziopatogenesi-xist'
    },
    quizMatch: {
      keywords: ['Xist', 'LES', 'Lupus', 'DNasi', 'BAFF', 'Belimumab', 'dimorfismo', 'Artrite Reumatoide', 'Sclerosi Multipla', 'Diabete'],
      lessonNumbers: [31, 30]
    },
    mechanism: {
      summary: 'Nel LES la mancata rimozione di corpi apoptotici e NETs (deficit C1q/DNasi I) espone acidi nucleici self e il complesso femminile lncRNA Xist + 81 ribonucleoproteine (spiegazione molecolare del rapporto F:M ≈ 9:1!). Gli immunocomplessi vengono endocitati dalle pDC attivando TLR7/9 → IFN-I signature cronica e sovrapproduzione di BAFF con sopravvivenza di B autoreattivi (anti-dsDNA, anti-Sm).',
      domainsAndActors: ['Complesso lncRNA Xist + 81 RNP', 'NETs / DNasi I', 'TLR7 / TLR9 nelle pDC', 'Autoanticorpi ANA / anti-dsDNA / anti-Sm'],
      kinasesAndTFs: ['Type I IFN Signature (IRF5/STAT4)', 'PTPN22 R620W', 'HLA-DR2/DR3 (LES) · HLA-DR4 (AR)'],
      cytokinesAndMediators: ['IFN-α (pDC)', 'BAFF / BLyS', 'Immunocomplessi glomerulari (nefrite lupica)']
    },
    knockout: {
      geneOrTarget: 'DNASE1 / C1Q / TREX1 (Loss-of-Function) · Espressione Xist (XX)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Lupus Eritematoso Sistemico (LES) e Connettiviti Sistemiche',
      downstreamShortCircuit: 'Circolo vizioso autoalimentato: detriti nucleari → TLR7/9 → IFN-I → attivazione DC/B → più autoanticorpi → immunocomplessi renali e cutanei.',
      labSignature: 'ANA (sensibilità >95%), anti-dsDNA e anti-Sm (altissima specificità), C3/C4 bassi nelle riacutizzazioni',
      oralExamPearl: 'La Prof.ssa Galandrini cita espressamente il lavoro su Cell sul complesso ribonucleoproteico Xist-81 proteine per spiegare il dimorfismo sessuale dell’autoimmunità!'
    },
    drugs: [
      {
        name: 'Belimumab (anti-BAFF) · Anifrolumab (anti-IFNAR1) · Idrossiclorochina',
        drugClass: 'Biologici mirati anti-LES e modulatore TLR7/9',
        action: 'Interrompono la sopravvivenza B autoreattiva (BAFF) e la firma interferonica (IFNAR1/TLR)',
        clinicalEffect: 'Riducono le riacutizzazioni lupiche, il danno d’organo e il fabbisogno steroideo.'
      }
    ]
  },
  {
    id: 'n7-allorecognition',
    chapterId: 7,
    code: 'ALLO-MHC',
    label: 'Trapianti: Alloriconoscimento Diretto, Indiretto & Semidiretto',
    subtitle: 'APC passeggere del donatore (1-10% T) vs presentazione su MHC-II self',
    category: 'receptor',
    x: 200,
    y: 380,
    manualLink: {
      chapterRoman: 'VII',
      sectionCode: '7.1',
      sectionTitle: 'Alloriconoscimento & Rigetto',
      lessonNumber: 29,
      sectionId: 'sec-7-trapianti-alloriconoscimento'
    },
    quizMatch: {
      keywords: ['alloriconoscimento', 'diretto', 'indiretto', 'trapianto', 'rigetto', 'APC passeggere', 'cross-dressing', 'DSA'],
      lessonNumbers: [29]
    },
    mechanism: {
      summary: 'Nel riconoscimento DIRETTO i linfociti T del ricevente (altissima frequenza 1-10%) riconoscono intatte le molecole MHC allogeniche sulle APC passeggere del donatore (guida il rigetto acuto cellulare). Nell’INDIRETTO le APC del ricevente processano peptidi dell’MHC allogenico presentandoli sul proprio MHC-II ai T helper (guida la produzione di anticorpi DSA e il rigetto cronico). Nel SEMIDIRETTO le DC acquisiscono MHC intatti per trogocitosi/cross-dressing.',
      domainsAndActors: ['APC passeggere del donatore (Diretto)', 'APC del ricevente + MHC-II self (Indiretto)', 'Cross-dressing / Esosomi (Semidiretto)'],
      kinasesAndTFs: ['Cross-reattività TCR verso allo-MHC', 'Cooperazione Tfh–B → anticorpi donatore-specifici (DSA)'],
      cytokinesAndMediators: ['IL-2 / IFN-γ (rigetto acuto)', 'TGF-β / PDGF (proliferazione miointimale cronica)']
    },
    knockout: {
      geneOrTarget: 'Mismatch HLA-A, HLA-B, HLA-DR e AB0 tra donatore e ricevente',
      mutationType: 'Gain-of-Function',
      clinicalSyndrome: 'Rigetto Iperacuto, Acuto (cellulare o ABMR) e Cronico dell’alloinnesto',
      downstreamShortCircuit: 'L’alloriconoscimento innesca CTL CD8+ endoteliotossici e plasmacellule producenti DSA che fissano C1q sull’endotelio dell’organo trapiantato.',
      labSignature: 'Test Cross-Match linfocitotossico positivo (controindica il trapianto per rischio di rigetto iperacuto!)',
      oralExamPearl: 'Abbina sempre via e tempistica: Diretta = rigetto ACUTO cellulo-mediato (prime settimane); Indiretta = rigetto CRONICO (vasculopatia concentrica miointimale) e anticorpi DSA!'
    },
    drugs: [
      {
        name: 'Triplice terapia: Tacrolimus (CNI) + Micofenolato (IMPDH) + Cortisone',
        drugClass: 'Protocollo antirigetto standard',
        action: 'Blocca NFAT/IL-2 (Tacrolimus) e la sintesi de novo delle purine nei linfociti T/B (MMF)',
        clinicalEffect: 'Garantisce la sopravvivenza a lungo termine degli organi solidi trapiantati.'
      }
    ]
  },
  {
    id: 'n7-rejection-gvhd',
    chapterId: 7,
    code: 'C4d · GVHD/GvL',
    label: 'Rigetto Anticorpo-Mediato (C4d) & HSCT (GVHD vs GvL)',
    subtitle: 'Biomarcatore C4d capillare · T maturi del donatore (GVHD) vs NK KIR (GvL)',
    category: 'effector',
    x: 620,
    y: 380,
    manualLink: {
      chapterRoman: 'VII',
      sectionCode: '7.2',
      sectionTitle: 'Farmaci Antirigetto & HSCT (GVHD/GvL)',
      lessonNumber: 29,
      sectionId: 'sec-7-farmaci-trapianto-cse'
    },
    quizMatch: {
      keywords: ['C4d', 'ABMR', 'GVHD', 'GvL', 'HSCT', 'vasculopatia', 'miointimale', 'rigetto cronico', 'iperacuto', 'antigeni minori'],
      lessonNumbers: [29, 16, 21]
    },
    mechanism: {
      summary: 'Nel rigetto umorale (ABMR) gli anticorpi DSA fissano il complemento depositando covalentemente C4d sui capillari peritubulari; nel rigetto cronico la proliferazione miointimale occlude i vasi. Nel trapianto di cellule staminali (HSCT), i linfociti T maturi del donatore riconoscono antigeni minori di istocompatibilità (es. H-Y) aggredendo cute, fegato e intestino (GVHD), mentre le cellule NK alloreattive KIR-mismatched mediano effetto antitumorale GvL senza GVHD.',
      domainsAndActors: ['Depositi lineari di C4d (ABMR)', 'Antigeni minori di istocompatibilità (mHAg, es. H-Y)', 'Linfociti T maturi del donatore (GVHD)', 'NK alloreattive (GvL)'],
      kinasesAndTFs: ['Tempesta TNF-α/IL-1/IFN-γ nella GVHD acuta', 'Fibrosi TGF-β-mediata nella GVHD cronica'],
      cytokinesAndMediators: ['C4d (impronta covalente del complemento)', 'TNF-α, IL-6, IFN-γ']
    },
    knockout: {
      geneOrTarget: 'Deplezione T-cellulare del graft HSCT (o Ruxolitinib anti-JAK1/2)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Prevenzione della GVHD (con rischio di perdita parziale del GvL se deplezione non selettiva)',
      downstreamShortCircuit: 'Senza controllo della GVHD acuta, la tempesta citochinica distrugge l’epitelio intestinale (diarrea massiva), biliare (ittero) e cutaneo (eritrodermia).',
      labSignature: 'Biopsia renale C4d+ nei capillari peritubulari + DSA circolanti = diagnosi certa di ABMR',
      oralExamPearl: 'Anche un trapianto tra fratelli HLA-identici può sviluppare GVHD a causa degli antigeni MINORI di istocompatibilità (peptidi polimorfici self presentati su MHC identico, es. donatrice femmina → ricevente maschio H-Y)!'
    },
    drugs: [
      {
        name: 'Ruxolitinib (anti-JAK1/2) · Ciclofosfamide post-trapianto (PTCy)',
        drugClass: 'Terapia GVHD acuta/cronica & tolleranza aploidentica',
        action: 'PTCy elimina selettivamente i cloni T alloreattivi in rapida proliferazione preservando i Treg',
        clinicalEffect: 'Ha rivoluzionato il trapianto di midollo aploidentico riducendo drasticamente la GVHD.'
      }
    ]
  },

  // ================= CAPITOLO 8: IMMUNO-ONCOLOGIA, CAR-T, SCID & HIV =================
  {
    id: 'n8-immunoediting-tme',
    chapterId: 8,
    code: '3E · TME',
    label: 'Immunoediting Tumorale (3 E) & TME Immunosoppressivo',
    subtitle: 'Eliminazione → Equilibrio → Evasione · MDSC (ARG1), IDO & TAM-M2',
    category: 'pathology',
    x: 70,
    y: 110,
    manualLink: {
      chapterRoman: 'VIII',
      sectionCode: '8.1',
      sectionTitle: 'Immunoediting & Antigeni TSA/TAA',
      lessonNumber: 32,
      sectionId: 'sec-8-immunoediting-antigens'
    },
    quizMatch: {
      keywords: ['immunoediting', 'tre E', 'Equilibrio', 'MDSC', 'Arginasi', 'neoantigeni', 'mutanomi', 'TME', 'TSA', 'TAA', 'IDO'],
      lessonNumbers: [32]
    },
    mechanism: {
      summary: 'Secondo Schreiber l’interazione tumore-ospite attraversa 3 fasi: Eliminazione (immunosorveglianza NK/CTL contro neoantigeni TSA da mutazioni somatiche), Equilibrio (selezione darwiniana di varianti meno immunogeniche) ed Evasione (perdita di MHC-I/β2m, perdita di antigeni, e costruzione di un TME ostile con Treg, macrofagi M2, MDSC esprimenti Arginasi-1/iNOS ed enzima IDO che depaupera il triptofano).',
      domainsAndActors: ['Neoepitopi TSA (mutanomi privati)', 'Antigeni TAA (MAGE, NY-ESO-1, CEA)', 'MDSC (Arginasi-1)', 'TAM M2 & Treg', 'IDO (triptofano → chinurenina)'],
      kinasesAndTFs: ['Mutazioni inattivanti B2M (β2m) o JAK1/JAK2 (resistenza a IFN-γ)'],
      cytokinesAndMediators: ['TGF-β', 'IL-10', 'VEGF (blocca diapedesi T)', 'Adenosina (CD39/CD73)']
    },
    knockout: {
      geneOrTarget: 'Mutazione tumorale B2M (perdita MHC-I) o JAK1/JAK2',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Resistenza acquisita all’immunoterapia con Checkpoint Inhibitors',
      downstreamShortCircuit: 'Il tumore perde la capacità di presentare neoantigeni su MHC-I o di rispondere a IFN-γ, rendendo inutili i CTL CD8+ riattivati dagli anti-PD-1.',
      labSignature: 'TMB (Tumor Mutational Burden) alto correla con risposta; perdita di β2m correla con recidiva',
      oralExamPearl: 'I tumori con alto carico mutazionale (melanoma da UV, polmone da fumo, colon MSI-H con deficit del Mismatch Repair) generano moltissimi neoantigeni TSA e rispondono al meglio all’immunoterapia!'
    },
    drugs: [
      {
        name: 'Bevacizumab (anti-VEGF) + Atezolizumab · Vaccini mRNA neoantigeni',
        drugClass: 'Rimodellamento TME & Vaccini personalizzati',
        action: 'Normalizza i vasi tumorali favorendo l’infiltrazione CTL e amplia il priming contro TSA',
        clinicalEffect: 'Supera la resistenza dei tumori "esclusi" (epatocarcinoma, carcinoma renale, melanoma adiuvante).'
      }
    ]
  },
  {
    id: 'n8-pd1-pdl1',
    chapterId: 8,
    code: 'PD-1 ⊣ PD-L1',
    label: 'Checkpoint Periferico PD-1 (CD279) – PD-L1 / PD-L2',
    subtitle: 'Motivi ITIM/ITSM → SHP-2 → Esaurimento (Exhaustion) CTL',
    category: 'checkpoint',
    x: 420,
    y: 110,
    manualLink: {
      chapterRoman: 'VIII',
      sectionCode: '8.2',
      sectionTitle: 'Ciclo Cancro, TME & Checkpoint',
      lessonNumber: 32,
      sectionId: 'sec-8-tme-checkpoint'
    },
    quizMatch: {
      keywords: ['PD-1', 'PD-L1', 'SHP-2', 'ITSM', 'Honjo', 'Pembrolizumab', 'Nivolumab', 'checkpoint', 'exhaustion', 'TIGIT'],
      lessonNumbers: [32, 12]
    },
    mechanism: {
      summary: 'I tumori upregolano PD-L1 (spesso in risposta allo stesso IFN-γ prodotto dai CTL: resistenza adattativa!). Il legame con PD-1 (CD279) sui CTL infiltranti fosforila i motivi citosolici ITIM e soprattutto ITSM, reclutando la fosfatasi SHP-2 che defosforila preferenzialmente CD28 e PI3K/TCR inducendo esaurimento funzionale (exhaustion, fattore TOX).',
      domainsAndActors: ['PD-1 (CD279, monomerico)', 'PD-L1 (CD274) / PD-L2', 'Motivo ITSM → SHP-2', 'Altri checkpoint: LAG-3 (MHC-II), TIM-3, TIGIT'],
      kinasesAndTFs: ['SHP-2 (spegne segnalazione CD28 e PI3K/Akt)', 'TOX (programma epigenetico di exhaustion)'],
      cytokinesAndMediators: ['IFN-γ (induce PD-L1 tramite JAK1/2–STAT1)', 'Ripristino proliferazione e lisi CTL al blocco']
    },
    knockout: {
      geneOrTarget: 'Blocco farmacologico PD-1/PD-L1 (Nobel Honjo 2018)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Riattivazione CTL antitumorale (e rischio di eventi avversi immuno-relati, irAEs)',
      downstreamShortCircuit: 'Rimuovendo il freno SHP-2 direttamente nel letto tumorale, i CTL pre-esauriti riacquistano capacità proliferativa e citolitica contro le cellule neoplastiche (talora scatenando colite, tiroidite, polmonite o miocardite autoimmune).',
      labSignature: 'Espressione immunoistochimica PD-L1 (TPS/CPS) e instabilità dei microsatelliti (MSI-H/dMMR)',
      oralExamPearl: 'Target preferenziale della fosfatasi SHP-2 reclutata da PD-1: non solo il TCR ma soprattutto la coda del costimolatore CD28!'
    },
    drugs: [
      {
        name: 'Pembrolizumab / Nivolumab (anti-PD-1) · Atezolizumab / Durvalumab (anti-PD-L1)',
        drugClass: 'Immune Checkpoint Inhibitors (ICI)',
        action: 'Interrompono l’asse inibitorio PD-1/PD-L1 riattivando i CTL intratumorali',
        clinicalEffect: 'Hanno trasformato la prognosi di melanoma, NSCLC, carcinoma renale, linfoma di Hodgkin e tumori MSI-H.'
      },
      {
        name: 'Relatlimab (anti-LAG-3) + Nivolumab',
        drugClass: 'Doppio blocco checkpoint',
        action: 'Blocca simultaneamente LAG-3 e PD-1 superando l’exhaustion profonda',
        clinicalEffect: 'Approccio combinato approvato nel melanoma avanzato con tossicità inferiore ad anti-CTLA-4.'
      }
    ]
  },
  {
    id: 'n8-cart-crs',
    chapterId: 8,
    code: 'CAR-T · CRS',
    label: 'Terapia Cellulare CAR-T & Sindrome da Rilascio Citochinico',
    subtitle: 'scFv (MHC-indip.) + CD28/4-1BB + CD3ζ · IL-6 macrofagica → Tocilizumab',
    category: 'effector',
    x: 780,
    y: 110,
    manualLink: {
      chapterRoman: 'VIII',
      sectionCode: '8.3',
      sectionTitle: 'CAR-T Cells, Generazioni & CRS',
      lessonNumber: 32,
      sectionId: 'sec-8-cart-adoptive'
    },
    quizMatch: {
      keywords: ['CAR-T', 'CRS', 'Tocilizumab', '4-1BB', 'CD28', 'scFv', 'ICANS', 'CD19', 'rilascio di citochine'],
      lessonNumbers: [32, 18]
    },
    mechanism: {
      summary: 'I linfociti T autologhi ingegnerizzati esprimono un recettore chimerico (CAR) composto da un dominio extracellulare anticorpale scFv (riconosce antigeni nativi di membrana come CD19 o BCMA SENZA bisogno di MHC!), uno spaziatore/transmembrana e domini intracellulari in tandem: costimolatorio (CD28 = picco rapido; 4-1BB = persistenza lunga) + CD3ζ (2ª generazione). L’esplosione litica attiva i macrofagi peritumorali che rilasciano massivamente IL-6 (CRS) e IL-1 (neurotossicità ICANS).',
      domainsAndActors: ['Dominio scFv (anti-CD19 / anti-BCMA)', 'Costimolatore CD28 o 4-1BB (CD137)', 'Catena CD3ζ (ITAM)', 'Macrofagi bystander (IL-6/IL-1)'],
      kinasesAndTFs: ['Attivazione MHC-indipendente (aggira perdita HLA-I!)', 'CAR-T 4ª gen. TRUCK (secernono IL-12/IL-18)'],
      cytokinesAndMediators: ['IL-6 (driver principale della CRS)', 'IFN-γ', 'IL-1β (driver ICANS)']
    },
    knockout: {
      geneOrTarget: 'Iperattivazione CAR-T (CRS / ICANS) · Evasione per antigen loss (CD19−)',
      mutationType: 'Gain-of-Function',
      clinicalSyndrome: 'Sindrome da Rilascio di Citochine (CRS) & Neurotossicità ICANS · Aplasia B',
      downstreamShortCircuit: 'L’onda di IL-6 macrofagica innesca febbre maligna, ipotensione refrattaria, ipossia e danno endoteliale emato-encefalico (ICANS); la perdita dell’epitopo CD19 sul blasto causa recidiva.',
      labSignature: 'PCR, ferritina e IL-6 sierica alle stelle entro 2-7 giorni dall’infusione CAR-T; aplasia B persistente (marker di persistenza CAR-T)',
      oralExamPearl: 'Domanda d’esame certa: qual è il farmaco salvavita nella CRS da CAR-T? TOCILIZUMAB (anti-IL-6R), perché spegne la tempesta macrofagica SENZA uccidere le cellule CAR-T!'
    },
    drugs: [
      {
        name: 'Tocilizumab (anti-IL-6R) · Desametasone / Anakinra (per ICANS)',
        drugClass: 'Antidoti clinici di tossicità CAR-T',
        action: 'Blocca il recettore IL-6R arrestando la CRS in poche ore; Anakinra (anti-IL-1R) controlla ICANS',
        clinicalEffect: 'Permette l’impiego sicuro di Tisagenlecleucel / Axicabtagene in LLA-B, DLBCL e Mieloma (BCMA).'
      }
    ]
  },
  {
    id: 'n8-scid-trec',
    chapterId: 8,
    code: 'SCID · γc/ADA',
    label: 'Immunodeficienze Combinate Gravi (SCID) & Screening TREC',
    subtitle: 'X-SCID (γc/CD132), JAK3, Deficit ADA (dATP tossico) & TREC/KREC',
    category: 'pathology',
    x: 200,
    y: 380,
    manualLink: {
      chapterRoman: 'VIII',
      sectionCode: '8.4',
      sectionTitle: 'Immunodeficienze Primitive & TREC',
      lessonNumber: 32,
      sectionId: 'sec-8-pid-trec'
    },
    quizMatch: {
      keywords: ['SCID', 'gamma comune', 'CD132', 'JAK3', 'ADA', 'TREC', 'T- B+ NK-', 'dATP', 'immunodeficienza'],
      lessonNumbers: [32, 2, 7, 8]
    },
    mechanism: {
      summary: 'La catena γ comune (IL2RG/CD132) è condivisa dai recettori per IL-2, IL-4, IL-7, IL-9, IL-15 e IL-21 e segnala esclusivamente tramite JAK3. Il deficit di IL2RG (X-linked) o JAK3 (autosomico recessivo) impedisce la segnalazione di IL-7 (assenza T) e IL-15 (assenza NK) preservando numericamente i B nell’uomo (fenotipo T−B+NK−). Il deficit di Adenosina Deaminasi (ADA) accumula deossiadenosina/dATP tossici uccidendo tutti i linfociti (T−B−NK−).',
      domainsAndActors: ['IL2RG (γc / CD132)', 'JAK3 (ematopoietico-specifica)', 'ADA (metabolismo purine)', 'TREC (circoli di escissione TCR nel sangue neonatale)'],
      kinasesAndTFs: ['JAK3 → STAT5 (IL-7 / IL-15)', 'Tossicità dATP sulla ribonucleotide reduttasi'],
      cytokinesAndMediators: ['IL-7 (timopoiesi T)', 'IL-15 (sviluppo NK)']
    },
    knockout: {
      geneOrTarget: 'IL2RG (X-SCID) / JAK3 / ADA',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'SCID T−B+NK− (γc/JAK3) · SCID T−B−NK− (ADA)',
      downstreamShortCircuit: 'Assenza completa dell’immunità adattativa T (e B funzionale, mancando l’aiuto T helper): infezioni opportunistiche fatali nel primo anno di vita (Pneumocystis, CMV, candidosi, diarrea cronica, BCGite da vaccini vivi!).',
      labSignature: 'Screening neonatale su spot ematico: TREC assenti/indosabili; linfociti totali < 1500/μL; ombra timica assente all’RX torace',
      oralExamPearl: 'Schema mnemonico d’oro SCID: γc o JAK3 = T−B+NK−; IL-7Rα = T−B+NK+; RAG1/2 o Artemis = T−B−NK+; ADA = T−B−NK−!'
    },
    drugs: [
      {
        name: 'HSCT precoce · Terapia genica lentivirale (Strimvelis per ADA-SCID) · PEG-ADA',
        drugClass: 'Terapie curative / enzimatiche sostitutive',
        action: 'Ripristinano precursori T/B/NK funzionali prima dell’insorgenza di infezioni',
        clinicalEffect: 'Sopravvivenza > 90-95% se trattati entro i primi 3.5 mesi grazie allo screening TREC.'
      }
    ]
  },
  {
    id: 'n8-hiv-nef',
    chapterId: 8,
    code: 'HIV-1 · Nef',
    label: 'Patogenesi HIV-1: Tropismo R5/X4, Nef & Piroptosi CD4+',
    subtitle: 'gp120→CD4+CCR5/CXCR4, Trogocitosi Nef, IFI16/Caspasi-1 & HAART',
    category: 'pathology',
    x: 620,
    y: 380,
    manualLink: {
      chapterRoman: 'VIII',
      sectionCode: '8.5',
      sectionTitle: 'HIV-1, Nef, Patogenesi & Reservoir',
      lessonNumber: 33,
      sectionId: 'sec-8-hiv-aids'
    },
    quizMatch: {
      keywords: ['HIV', 'Nef', 'CCR5', 'CXCR4', 'delta-32', 'Teterina', 'BST-2', 'Trascrittasi', 'reservoir', 'GALT', 'piroptosi', 'gp120'],
      lessonNumbers: [33, 24]
    },
    mechanism: {
      summary: 'La glicoproteina gp120 lega CD4 e il corecettore CCR5 (ceppi R5 macrofago-tropici in fase iniziale, poi shift a CXCR4/X4). La trascrittasi inversa integra il DNA provirale creando un reservoir latente nei T CD4+ memoria. Il 95% della morte dei CD4+ nei linfonodi avviene per PIROPTOSI (sensore IFI16 → Caspasi-1 su infezione abortiva!). La proteina accessoria Nef degrada MHC-I (evasione CTL) e viene trasferita tramite filopodi macrofagici ai linfociti B bloccando lo switch isotipico; Vpu antagonizza la Teterina (BST-2).',
      domainsAndActors: ['gp120/gp41 → CD4 + CCR5/CXCR4', 'Trascrittasi Inversa & Integrasi', 'Proteina Nef (degrada MHC-I/CD4 + filopodi ai B)', 'Vpu ⊣ Teterina (BST-2)'],
      kinasesAndTFs: ['Sensore IFI16 → Inflammasoma/Caspasi-1 (piroptosi bystander)', 'Latenza provirale (HDAC)'],
      cytokinesAndMediators: ['Deplezione massiva precoce dei CD4+ nel GALT', 'Ipergammaglobulinemia policlonale inefficace']
    },
    knockout: {
      geneOrTarget: 'Mutazione omozigote CCR5-Δ32 (resistenza naturale) vs Infezione HIV-1 non trattata',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Resistenza naturale a ceppi R5 (CCR5-Δ32) · Progressione ad AIDS (< 200 CD4+/μL)',
      downstreamShortCircuit: 'La perdita progressiva dei T CD4+ (specie Th17/Tfh nel GALT) fa crollare sia la sorveglianza cellulo-mediata sia l’aiuto ai linfociti B: infezioni opportunistiche (Pneumocystis, Toxoplasma, CMV, sarcoma di Kaposi).',
      labSignature: 'Conta CD4+ < 200/μL (soglia AIDS), inversione rapporto CD4/CD8, carica virale HIV-RNA plasmatica',
      oralExamPearl: 'Chicca da 30 e lode della Prof.ssa Galandrini: i macrofagi infetti estendono filopodi che trasferiscono la proteina Nef ai linfociti B per trogocitosi, inibendo AID/class-switch!'
    },
    drugs: [
      {
        name: 'Terapia ART / HAART (Inibitori Integrasi + NRTI) · Maraviroc (anti-CCR5) · Lenacapavir',
        drugClass: 'Antiretrovirali combinati',
        action: 'Sopprimono la replicazione virale bloccando integrasi, trascrittasi inversa, ingresso CCR5 o capside',
        clinicalEffect: 'Carica virale irrilevabile (U=U), recupero dei CD4+ e aspettativa di vita sovrapponibile alla popolazione generale.'
      }
    ]
  }
];

// ============================================================================
// 3. TRACCE ELETTRICHE (ARCHI INTRA-CAPITOLO + PONTI TRASVERSALI)
// ============================================================================

export const CIRCUIT_EDGES: CircuitEdge[] = [
  // --- Cap. 0 ---
  {
    id: 'e-0-1',
    source: 'n0-hsc-cxcl12',
    target: 'n0-progenitors',
    type: 'activates',
    label: 'SCF / Flt3L → Differenziamento',
    mechanismDetail: 'Le HSC nella nicchia midollare generano progenitori multipotenti LMPP che si biforcano in CLP (linfoide) e CMP (mieloide).'
  },
  {
    id: 'e-0-2',
    source: 'n0-hsc-cxcl12',
    target: 'n0-trained-immunity',
    type: 'activates',
    label: 'Imprinting Epigenetico Centrale',
    mechanismDetail: 'Stimoli come BCG e β-glucani riprogrammano i progenitori mieloidi nel midollo (Trained Immunity centrale) trasmettendo H3K4me3 ai monociti figli.'
  },
  {
    id: 'e-0-3',
    source: 'n0-progenitors',
    target: 'n0-hev-homing',
    type: 'activates',
    label: 'Uscita Naive → HEV (CD62L/CCR7)',
    mechanismDetail: 'I linfociti maturi naive entrano nei linfonodi attraverso le venule ad endotelio alto guidati da L-selectina e CCR7.'
  },
  {
    id: 'e-0-4',
    source: 'n0-hev-homing',
    target: 'n0-s1p-egress',
    type: 'activates',
    label: 'Ricircolazione → Egresso S1P',
    mechanismDetail: 'Se non incontrano l’antigene entro 12-24h, i linfociti lasciano il linfonodo seguendo il gradiente di sfingosina-1-fosfato (S1P) via S1PR1.',
    interferingFactor: {
      factor: 'Fingolimod (FTY720) / CD69 precoce',
      action: 'Internalizza S1PR1 intrappolando i linfociti nei linfonodi',
      clinicalEffect: 'Blocca la migrazione dei linfociti autoreattivi verso il SNC nella Sclerosi Multipla.'
    }
  },
  // --- Cap. 1 ---
  {
    id: 'e-1-1',
    source: 'n1-tlr4-myd88',
    target: 'n1-nlrp3-pyroptosis',
    type: 'activates',
    label: 'Segnale 1 (Priming NF-κB)',
    mechanismDetail: 'TLR4/MyD88 attiva NF-κB trascrivendo NLRP3 e pro-IL-1β, pronti per il taglio da caspasi-1 al Segnale 2.'
  },
  {
    id: 'e-1-2',
    source: 'n1-nlrp3-pyroptosis',
    target: 'n1-cd18-extravasation',
    type: 'activates',
    label: 'IL-1β / TNF → E-Selectina & ICAM-1',
    mechanismDetail: 'IL-1β matura e TNF-α attivano l’endotelio venulare inducendo selectine e ICAM-1 per lo stravaso neutrofilo.',
    interferingFactor: {
      factor: 'Anakinra / Canakinumab (anti-IL-1)',
      action: 'Blocca il segnale IL-1R sull’endotelio',
      clinicalEffect: 'Spegne la cascata autoinfiammatoria in CAPS, gotta e pericardite ricorrente.'
    }
  },
  {
    id: 'e-1-3',
    source: 'n1-cd18-extravasation',
    target: 'n1-nox2-netosis',
    type: 'activates',
    label: 'Diapedesi → Fagocitosi & Burst NOX2',
    mechanismDetail: 'I neutrofili extravasati tramite CD18/LFA-1 raggiungono il focolaio infettivo attivando NOX2, MPO e NETosi.'
  },
  {
    id: 'e-1-4',
    source: 'n1-tlr4-myd88',
    target: 'n1-cgas-ifn1',
    type: 'activates',
    label: 'Via Endosomiale TRIF → IRF3',
    mechanismDetail: 'Dopo internalizzazione endosomiale, TLR4 recluta TRIF attivando TBK1/IRF3 e cooperando con la risposta IFN-I.'
  },
  {
    id: 'e-1-5',
    source: 'n1-cgas-ifn1',
    target: 'n1-nk-missing-self',
    type: 'activates',
    label: 'IFN-I + IL-15 → Attivazione NK',
    mechanismDetail: 'Gli interferoni di tipo I stimolano la trans-presentazione di IL-15 sulle DC potenziando la citotossicità delle cellule NK.'
  },
  {
    id: 'e-1-6',
    source: 'n1-nlrp3-pyroptosis',
    target: 'n1-nk-missing-self',
    type: 'activates',
    label: 'IL-18 (+ IL-12) → IFN-γ NK',
    mechanismDetail: 'L’IL-18 clivata dalla caspasi-1 sinergizza con IL-12 per massimizzare la secrezione di IFN-γ dalle cellule NK.'
  },
  // --- Cap. 2 ---
  {
    id: 'e-2-1',
    source: 'n2-rag-vdj',
    target: 'n2-prebcr-btk',
    type: 'activates',
    label: 'Riarrangiamento Catena μ → Pre-BCR',
    mechanismDetail: 'Il riarrangiamento produttivo V(D)J della catena pesante μ permette l’assemblaggio del Pre-BCR e l’attivazione di BTK.'
  },
  {
    id: 'e-2-2',
    source: 'n2-rag-vdj',
    target: 'n2-thymus-aire',
    type: 'activates',
    label: 'Riarrangiamento TCR αβ → Selezione Timica',
    mechanismDetail: 'I timociti che completano con successo il riarrangiamento RAG-dipendente di TCRβ e TCRα accedono alla selezione positiva e negativa timica.'
  },
  {
    id: 'e-2-3',
    source: 'n2-mhc1-tap',
    target: 'n2-cross-pres',
    type: 'activates',
    label: 'Caricamento Peptidi su MHC-I (cDC1)',
    mechanismDetail: 'Nella cross-presentazione, antigeni esogeni esportati nel citosol convergono sullo stesso macchinario proteasoma/TAP1-2/ERAP1.'
  },
  {
    id: 'e-2-4',
    source: 'n2-mhc2-hladm',
    target: 'n2-thymus-aire',
    type: 'activates',
    label: 'Presentazione TRA Self su MHC-II',
    mechanismDetail: 'Le mTEC e le DC timiche presentano peptidi self AIRE-dipendenti su MHC-I e MHC-II per testare i timociti autoreattivi.'
  },
  // --- Cap. 3 ---
  {
    id: 'e-3-1',
    source: 'n3-tcr-zap70',
    target: 'n3-calcineurin-il2',
    type: 'activates',
    label: 'PLCγ1 → IP3/Ca²⁺ → Calcineurina/NFAT',
    mechanismDetail: 'ZAP-70/LAT attiva PLCγ1 aprendo i canali ORAI1 e attivando la fosfatasi calcineurina che trasloca NFAT per trascrivere IL-2.',
    interferingFactor: {
      factor: 'Ciclosporina A / Tacrolimus (CNI)',
      action: 'Inibiscono la calcineurina bloccando la defosforilazione di NFAT',
      clinicalEffect: 'Arrestano la sintesi di IL-2 prevenendo il rigetto acuto dei trapianti.'
    }
  },
  {
    id: 'e-3-2',
    source: 'n3-cd28-ctla4',
    target: 'n3-calcineurin-il2',
    type: 'inhibits',
    label: 'CTLA-4 ⊣ B7/CD28 (Freno Priming)',
    mechanismDetail: 'Mentre CD28 amplifica IL-2, CTLA-4 (CD152) sottrae B7-1/B7-2 per trans-endocitosi spegnendo il Segnale 2 e bloccando la trascrizione di IL-2.',
    interferingFactor: {
      factor: 'Ipilimumab (anti-CTLA-4)',
      action: 'Blocca CTLA-4 togliendo il freno al priming T',
      clinicalEffect: 'Amplifica la risposta antitumorale nel melanoma (ma può scatenare autoimmunità irAEs).'
    }
  },
  {
    id: 'e-3-3',
    source: 'n3-calcineurin-il2',
    target: 'n3-th-polarization',
    type: 'activates',
    label: 'Espansione Clonale + Segnale 3 → Th',
    mechanismDetail: 'L’espansione IL-2/STAT5-dipendente affiancata alle citochine delle DC polarizza i CD4+ in Th1, Th2, Th17 o Tfh.'
  },
  {
    id: 'e-3-4',
    source: 'n3-th-polarization',
    target: 'n3-cd40l-cd40',
    type: 'activates',
    label: 'Tfh (BCL-6+) → CD40L & IL-21',
    mechanismDetail: 'I linfociti T helper follicolari esprimono CD40L e secernono IL-21 per attivare i linfociti B cognati.'
  },
  {
    id: 'e-3-5',
    source: 'n3-cd40l-cd40',
    target: 'n3-gc-aid',
    type: 'activates',
    label: 'NF-κB / IL-21 → Induzione AID (SHM/CSR)',
    mechanismDetail: 'L’ingaggio CD40L–CD40 è il segnale obbligatorio per formare il centro germinativo e trascrivere l’enzima AID.'
  },
  {
    id: 'e-3-6',
    source: 'n3-calcineurin-il2',
    target: 'n3-ctl-perforin',
    type: 'activates',
    label: 'IL-2 + Licenziamento → Differenziamento CTL',
    mechanismDetail: 'IL-2 e l’aiuto T helper armano i linfociti T CD8+ di granuli citotossici ricchi di Perforina e Granzima B.'
  },
  // --- Cap. 4 ---
  {
    id: 'e-4-1',
    source: 'n4-c1q-c1inh',
    target: 'n4-c3bbb-fh',
    type: 'activates',
    label: 'C4b2a → Clivaggio C3 → Loop C3bBb',
    mechanismDetail: 'La C3 convertasi classica/lectinica genera C3b che alimenta il loop esponenziale di amplificazione della via alternativa (C3bBb).'
  },
  {
    id: 'e-4-2',
    source: 'n4-c3bbb-fh',
    target: 'n4-mac-cd55-cd59',
    type: 'inhibits',
    label: 'Fattore H / Fattore I ⊣ Convertasi & MAC',
    mechanismDetail: 'Sulle cellule self, Fattore H + Fattore I degradano C3b impedendo la formazione della C5 convertasi e del poro litico MAC; la loro perdita scatena aHUS e lisi.'
  },
  {
    id: 'e-4-3',
    source: 'n4-c1q-c1inh',
    target: 'n4-mac-cd55-cd59',
    type: 'activates',
    label: 'C5 Convertasi → Assemblaggio MAC (C5b-9)',
    mechanismDetail: 'Il taglio di C5 innesca l’assemblaggio terminale C5b-9 (bloccato sulle cellule self da CD55/CD59 e in terapia da Eculizumab).',
    interferingFactor: {
      factor: 'Eculizumab / Ravulizumab (anti-C5) & CD59',
      action: 'Bloccano il taglio di C5 o la polimerizzazione di C9',
      clinicalEffect: 'Arrestano l’emolisi intravascolare nell’EPN e il danno microangiopatico nella aHUS.'
    }
  },
  {
    id: 'e-4-4',
    source: 'n4-fcgr2b-itim',
    target: 'n4-fcgr3a-adcc',
    type: 'inhibits',
    label: 'ITIM / SHIP-1 ⊣ Soglia Attivazione FcγR',
    mechanismDetail: 'FcγRIIB alza la soglia di attivazione dei recettori Fcγ attivatori e spegne il BCR tramite idrolisi di PIP3.'
  },
  {
    id: 'e-4-5',
    source: 'n4-fcrn-mabs',
    target: 'n4-fcgr3a-adcc',
    type: 'activates',
    label: 'Riciclo IgG (21-28 gg) → Disponibilità ADCC',
    mechanismDetail: 'FcRn mantiene elevate concentrazioni sieriche di IgG endogene e monoclonali terapeutici alimentando ADCC e fissazione di C1q.'
  },
  // --- Cap. 5 ---
  {
    id: 'e-5-1',
    source: 'n5-mcells-galt',
    target: 'n5-homing-a4b7',
    type: 'activates',
    label: 'DC CD103+ + Vit. A → Acido Retinoico',
    mechanismDetail: 'Le DC che catturano antigeni dalle cellule M convertono retinolo in acido retinoico imprimendo α4β7 e CCR9.'
  },
  {
    id: 'e-5-2',
    source: 'n5-homing-a4b7',
    target: 'n5-pigr-siga',
    type: 'activates',
    label: 'Homing Lamina Propria → Secrezione sIgA',
    mechanismDetail: 'I plasmablasti α4β7+ migrano nella lamina propria dove secernono IgA dimeriche trasportate nel lume da pIgR.'
  },
  {
    id: 'e-5-3',
    source: 'n5-microbiota-scfa',
    target: 'n5-pigr-siga',
    type: 'activates',
    label: 'SCFA / Microbiota → Omeostasi sIgA & Muco',
    mechanismDetail: 'Il microbiota commensale stimola la produzione basale di sIgA e rafforza la barriera epiteliale via IL-22 e butirrato.'
  },
  {
    id: 'e-5-4',
    source: 'n5-mcells-galt',
    target: 'n5-vaccines-mrna',
    type: 'activates',
    label: 'Immunizzazione Mucosale / Sistemica',
    mechanismDetail: 'La vaccinazione razionale sfrutta siti induttivi mucosali (vaccini orali) o linfonodali (mRNA-LNP/coniugati) per memoria duratura.'
  },
  // --- Cap. 6 ---
  {
    id: 'e-6-1',
    source: 'n6-type1-fceri',
    target: 'n6-mast-mediators',
    type: 'activates',
    label: 'Cross-linking FcεRI → Degranulazione & SRS-A',
    mechanismDetail: 'Il legame dell’allergene alle IgE legate su FcεRI scatena istamina, triptasi e leucotrieni cisteinilici (LTC4/D4/E4).',
    interferingFactor: {
      factor: 'Omalizumab (anti-IgE) / Adrenalina',
      action: 'Disarma FcεRI o blocca la degranulazione via cAMP',
      clinicalEffect: 'Previene l’asma allergico grave o risolve lo shock anafilattico.'
    }
  },
  {
    id: 'e-6-2',
    source: 'n6-type2-cytotoxic',
    target: 'n6-type3-ic',
    type: 'activates',
    label: 'Antigeni Fissi (II) vs Solubili (III)',
    mechanismDetail: 'Mentre il Tipo II colpisce superfici fisse (depositi lineari), gli stessi meccanismi FcR/complemento su antigeni solubili generano vasculiti da IC (Tipo III).'
  },
  // --- Cap. 7 ---
  {
    id: 'e-7-1',
    source: 'n7-treg-foxp3',
    target: 'n7-les-xist',
    type: 'inhibits',
    label: 'Treg FOXP3+ ⊣ Autoimmunità Sistemica',
    mechanismDetail: 'I linfociti Treg sopprimono l’espansione dei cloni autoreattivi tramite CTLA-4, IL-10, TGF-β e adenosina; il loro KO provoca IPEX e autoimmunità multipla.'
  },
  {
    id: 'e-7-2',
    source: 'n7-fas-aicd',
    target: 'n7-les-xist',
    type: 'inhibits',
    label: 'AICD (Fas/CD95) ⊣ Cloni Autoreattivi',
    mechanismDetail: 'L’apoptosi Fas-dipendente elimina i linfociti cronicamente stimolati dal self prevenendo ALPS e autoanticorpi.'
  },
  {
    id: 'e-7-3',
    source: 'n7-allorecognition',
    target: 'n7-rejection-gvhd',
    type: 'activates',
    label: 'Alloriconoscimento → Rigetto / GVHD',
    mechanismDetail: 'L’attivazione T diretta/indiretta scatena rigetto cellulare, produzione di DSA (depositi C4d) o GVHD post-HSCT.'
  },
  {
    id: 'e-7-4',
    source: 'n7-treg-foxp3',
    target: 'n7-rejection-gvhd',
    type: 'inhibits',
    label: 'Treg ⊣ Rigetto & GVHD',
    mechanismDetail: 'L’espansione dei Treg (es. con PTCy o IL-2 low-dose) frena la GVHD e favorisce la tolleranza al trapianto.'
  },
  // --- Cap. 8 ---
  {
    id: 'e-8-1',
    source: 'n8-immunoediting-tme',
    target: 'n8-pd1-pdl1',
    type: 'activates',
    label: 'Evasione TME → Upregulation PD-L1',
    mechanismDetail: 'Nella fase di fuga (Escape), le cellule tumorali e i macrofagi M2 espongono PD-L1 per spegnere i CTL infiltranti.'
  },
  {
    id: 'e-8-2',
    source: 'n8-pd1-pdl1',
    target: 'n8-cart-crs',
    type: 'inhibits',
    label: 'PD-1 / SHP-2 ⊣ Citotossicità CTL & CAR-T',
    mechanismDetail: 'L’asse PD-1/PD-L1 esaurisce sia i CTL endogeni sia le cellule CAR-T nei tumori solidi; gli ICI rimuovono questo freno.',
    interferingFactor: {
      factor: 'Pembrolizumab / Nivolumab (anti-PD-1)',
      action: 'Blocca PD-1 impedendo il reclutamento della fosfatasi SHP-2',
      clinicalEffect: 'Riattiva i CTL esauriti ottenendo risposte durevoli in melanoma, NSCLC e tumori MSI-H.'
    }
  },
  {
    id: 'e-8-3',
    source: 'n8-scid-trec',
    target: 'n8-hiv-nef',
    type: 'activates',
    label: 'Deficit T Congenito (SCID) vs Acquisito (AIDS)',
    mechanismDetail: 'Entrambi convergono sul crollo dell’immunità T helper CD4+ con vulnerabilità agli stessi patogeni opportunisti (Pneumocystis, CMV, funghi).'
  },

  // ================= PONTI FISIOLOGICI TRASVERSALI (VIOLA TRATTEGGIATO) =================
  {
    id: 'b-ifn-mhc1',
    source: 'n1-cgas-ifn1',
    target: 'n2-mhc1-tap',
    type: 'bridge',
    label: 'IFN-I → Upregulation Immunoproteasoma & TAP',
    mechanismDetail: 'Gli interferoni di tipo I (Cap. I) aumentano massivamente l’espressione di MHC-I, LMP2/7 e TAP1/2 (Cap. II) rendendo visibili le cellule infette ai CTL.'
  },
  {
    id: 'b-mhc1-nk',
    source: 'n2-mhc1-tap',
    target: 'n1-nk-missing-self',
    type: 'inhibits',
    label: 'HLA-I Self ⊣ KIR/NKG2A (Missing-Self)',
    mechanismDetail: 'Le molecole MHC-I caricate da TAP1/2 (Cap. II) inviano il segnale inibitorio "self" ai recettori KIR/NKG2A delle NK (Cap. I). Se MHC-I crolla (KO TAP o evasione virale/tumorale), le NK si scatenano!'
  },
  {
    id: 'b-cross-tcr',
    source: 'n2-cross-pres',
    target: 'n3-tcr-zap70',
    type: 'bridge',
    label: 'cDC1 pMHC-I → Priming TCR CD8+',
    mechanismDetail: 'La cross-presentazione sulle cDC1 (Cap. II) fornisce il Segnale 1 necessario ad attivare la sinapsi TCR–ZAP-70 dei CTL naive (Cap. III).'
  },
  {
    id: 'b-mhc2-tcr',
    source: 'n2-mhc2-hladm',
    target: 'n3-tcr-zap70',
    type: 'bridge',
    label: 'pMHC-II → Priming TCR CD4+',
    mechanismDetail: 'I complessi MHC-II caricati da HLA-DM (Cap. II) innescano il Segnale 1 dei linfociti T helper CD4+ (Cap. III).'
  },
  {
    id: 'b-prebcr-cd40l',
    source: 'n2-prebcr-btk',
    target: 'n3-cd40l-cd40',
    type: 'bridge',
    label: 'Linfocita B Maturo → Cooperazione Tfh',
    mechanismDetail: 'Solo i linfociti B che superano il checkpoint Pre-BCR/BTK (Cap. II) popolano i follicoli pronti a ricevere l’aiuto CD40L dei Tfh (Cap. III).'
  },
  {
    id: 'b-aid-c1q',
    source: 'n3-gc-aid',
    target: 'n4-c1q-c1inh',
    type: 'bridge',
    label: 'IgG3/IgG1 Switchate → Fissazione C1q',
    mechanismDetail: 'Lo switch isotipico AID-dipendente (Cap. III) genera IgG1/IgG3 ad alta affinità capaci di attivare la via classica del complemento (Cap. IV).'
  },
  {
    id: 'b-fcgr2b-aid',
    source: 'n4-fcgr2b-itim',
    target: 'n3-gc-aid',
    type: 'inhibits',
    label: 'FcγRIIB ⊣ Attivazione B (Feedback)',
    mechanismDetail: 'Le IgG prodotte dal centro germinativo (Cap. III) formano immunocomplessi che ingaggiano FcγRIIB (Cap. IV) spegnendo l’ulteriore attivazione dei linfociti B.'
  },
  {
    id: 'b-aire-treg',
    source: 'n2-thymus-aire',
    target: 'n7-treg-foxp3',
    type: 'bridge',
    label: 'mTEC AIRE+ → Selezione tTreg Timici',
    mechanismDetail: 'Oltre alla delezione clonale, i peptidi TRA espressi da AIRE (Cap. II) deviano i timociti ad affinità medio-alta verso il lignaggio tTreg FOXP3+ (Cap. VII).'
  },
  {
    id: 'b-ctla4-treg',
    source: 'n7-treg-foxp3',
    target: 'n3-cd28-ctla4',
    type: 'bridge',
    label: 'FOXP3 → Espressione Costitutiva CTLA-4',
    mechanismDetail: 'FOXP3 (Cap. VII) mantiene accesa costitutivamente la trascrizione di CTLA-4 (Cap. III), braccio soppressorio primario dei Treg sulle APC.'
  },
  {
    id: 'b-scfa-treg',
    source: 'n5-microbiota-scfa',
    target: 'n7-treg-foxp3',
    type: 'bridge',
    label: 'Butirrato (HDACi) → Espansione pTreg Colici',
    mechanismDetail: 'Il butirrato prodotto dal microbiota (Cap. V) inibisce le HDAC stabilizzando la trascrizione di FOXP3 nei pTreg intestinali (Cap. VII).'
  },
  {
    id: 'b-siga-allergy',
    source: 'n5-pigr-siga',
    target: 'n6-type1-fceri',
    type: 'inhibits',
    label: 'Esclusione Immune sIgA ⊣ Sensibilizzazione Allergica',
    mechanismDetail: 'Le sIgA mucosali (Cap. V) neutralizzano gli allergeni nel lume; la rottura della barriera o il deficit di IgA favoriscono la sensibilizzazione IgE di Tipo I (Cap. VI).'
  },
  {
    id: 'b-th-allergy',
    source: 'n3-th-polarization',
    target: 'n6-type1-fceri',
    type: 'bridge',
    label: 'Asse Th2 (IL-4/IL-13) → Switch IgE',
    mechanismDetail: 'La polarizzazione Th2/GATA-3 (Cap. III) fornisce IL-4 e IL-13 indispensabili per la sensibilizzazione allergica di Tipo I (Cap. VI).'
  },
  {
    id: 'b-nox2-type3',
    source: 'n1-nox2-netosis',
    target: 'n6-type3-ic',
    type: 'bridge',
    label: 'Neutrofili / ROS → Vasculite da IC (Tipo III)',
    mechanismDetail: 'I neutrofili richiamati da C5a negli immunocomplessi depositati rilasciano ROS e proteasi causando necrosi fibrinoide vascolare (Cap. VI).'
  },
  {
    id: 'b-type3-c3',
    source: 'n6-type3-ic',
    target: 'n4-c3bbb-fh',
    type: 'bridge',
    label: 'Immunocomplessi → Consumo Complemento & C5a',
    mechanismDetail: 'Gli immunocomplessi del Tipo III (Cap. VI) fissano massivamente C3 e C5 (Cap. IV) consumando il complemento sierico.'
  },
  {
    id: 'b-ctl-tme',
    source: 'n3-ctl-perforin',
    target: 'n8-immunoediting-tme',
    type: 'bridge',
    label: 'Sorveglianza CTL → Pressione Selettiva 3 E',
    mechanismDetail: 'I CTL CD8+ (Cap. III) eliminano i cloni tumorali immunogenici guidando la dinamica di Eliminazione/Equilibrio/Fuga (Cap. VIII).'
  },
  {
    id: 'b-tcr-pd1',
    source: 'n3-tcr-zap70',
    target: 'n8-pd1-pdl1',
    type: 'bridge',
    label: 'Stimolazione Cronica TCR → Espressione PD-1',
    mechanismDetail: 'La stimolazione antigenica cronica nel tumore (Cap. III) induce NFAT/TOX e l’upregolazione persistente del checkpoint PD-1 (Cap. VIII).'
  },
  {
    id: 'b-rag-scid',
    source: 'n2-rag-vdj',
    target: 'n8-scid-trec',
    type: 'bridge',
    label: 'Difetto V(D)J → SCID T−B−NK+ (TREC Assenti)',
    mechanismDetail: 'Mutazioni di RAG1/2 o Artemis (Cap. II) causano SCID combinata grave rilevabile allo screening neonatale TREC/KREC (Cap. VIII).'
  },
  {
    id: 'b-cd40l-hiv',
    source: 'n8-hiv-nef',
    target: 'n3-cd40l-cd40',
    type: 'inhibits',
    label: 'Nef (Trogocitosi) & Deplezione CD4+ ⊣ Switch B',
    mechanismDetail: 'HIV-1 (Cap. VIII) depleta i T helper CD4+ e trasferisce Nef ai linfociti B inibendo il segnale CD40L–AID (Cap. III).'
  },
  {
    id: 'b-mhc-allo',
    source: 'n2-mhc1-tap',
    target: 'n7-allorecognition',
    type: 'bridge',
    label: 'Polimorfismo HLA → Alloriconoscimento',
    mechanismDetail: 'Le differenze alleliche nelle molecole HLA-I e HLA-II (Cap. II) costituiscono il bersaglio molecolare del rigetto allogenico (Cap. VII).'
  },
  {
    id: 'b-allo-calcineurin',
    source: 'n7-allorecognition',
    target: 'n3-calcineurin-il2',
    type: 'bridge',
    label: 'Allo-attivazione T → Espansione IL-2 (Target CNI)',
    mechanismDetail: 'I linfociti T alloreattivi (Cap. VII) dipendono dalla cascata Calcineurina/NFAT/IL-2 (Cap. III), bersaglio di Tacrolimus e Ciclosporina.'
  },
  {
    id: 'b-nk-gvl',
    source: 'n1-nk-missing-self',
    target: 'n7-rejection-gvhd',
    type: 'bridge',
    label: 'NK Alloreattive KIR-Mismatch → Effetto GvL',
    mechanismDetail: 'Nel trapianto HSCT aploidentico (Cap. VII), il mismatch KIR/HLA-C attiva le NK del donatore (Cap. I) che eradicano la leucemia senza causare GVHD.'
  },
  {
    id: 'b-tlr-inflam-cd18',
    source: 'n0-progenitors',
    target: 'n1-tlr4-myd88',
    type: 'bridge',
    label: 'Effettori Mieloidi → Sorveglianza PRR',
    mechanismDetail: 'Monociti, macrofagi e neutrofili generati dal CMP midollare (Cap. 0) esprimono il repertorio PRR/TLR di prima linea (Cap. I).'
  }
];

// ============================================================================
// 4. 8 PERCORSI TRASVERSALI D'ESAME PRECONFIGURATI
// ============================================================================

export const CROSS_CHAPTER_PATHWAYS: CrossChapterPathway[] = [
  {
    id: 'path-antiviral',
    title: '1. Circuito Antivirale Completo',
    shortTitle: 'Circuito Antivirale',
    subtitle: 'IFN-I → Immunoproteasoma/MHC-I → NK Missing-Self → Cross-Presentazione → CTL',
    examFocus: 'Integrazione Innata-Adattativa contro patogeni intracellulari ed evasione virale (Soriani / Galandrini)',
    chaptersInvolved: [1, 2, 3],
    nodeIds: ['n1-cgas-ifn1', 'n2-mhc1-tap', 'n1-nk-missing-self', 'n2-cross-pres', 'n3-tcr-zap70', 'n3-ctl-perforin'],
    layout: {
      'n1-cgas-ifn1': { x: 60, y: 120 },
      'n2-mhc1-tap': { x: 420, y: 80 },
      'n1-nk-missing-self': { x: 420, y: 380 },
      'n2-cross-pres': { x: 770, y: 80 },
      'n3-tcr-zap70': { x: 770, y: 310 },
      'n3-ctl-perforin': { x: 770, y: 500 }
    }
  },
  {
    id: 'path-humoral-complement',
    title: '2. Circuito Umorale & Complemento',
    shortTitle: 'Umorale & Complemento',
    subtitle: 'Pre-BCR/BTK → CD40L-CD40 → Centro Germinativo AID → C1q/C3bBb → MAC (CD55/59) ⊣ FcγRIIB',
    examFocus: 'Dalla maturazione B (Bruton/Iper-IgM) agli effettori sierici (EPN, HAE, aHUS) e feedback ITIM (Molfetta / Morrone)',
    chaptersInvolved: [2, 3, 4],
    nodeIds: ['n2-prebcr-btk', 'n3-cd40l-cd40', 'n3-gc-aid', 'n4-c1q-c1inh', 'n4-c3bbb-fh', 'n4-mac-cd55-cd59', 'n4-fcgr2b-itim'],
    layout: {
      'n2-prebcr-btk': { x: 50, y: 100 },
      'n3-cd40l-cd40': { x: 340, y: 100 },
      'n3-gc-aid': { x: 630, y: 100 },
      'n4-c1q-c1inh': { x: 630, y: 340 },
      'n4-c3bbb-fh': { x: 340, y: 340 },
      'n4-mac-cd55-cd59': { x: 50, y: 340 },
      'n4-fcgr2b-itim': { x: 920, y: 220 }
    }
  },
  {
    id: 'path-oncology-checkpoint',
    title: '3. Circuito Checkpoint & Immuno-Oncologia',
    shortTitle: 'Checkpoint & Oncologia',
    subtitle: 'Cross-Pres. cDC1 → Sinapsi TCR → CD28/CTLA-4 → Immunoediting 3E → PD-1/PD-L1 → CAR-T/CRS',
    examFocus: 'Ciclo Cancro-Immunità, Nobel 2018 (CTLA-4 vs PD-1), resistenza B2M e gestione CRS da CAR-T (Galandrini)',
    chaptersInvolved: [2, 3, 8],
    nodeIds: ['n2-cross-pres', 'n3-tcr-zap70', 'n3-cd28-ctla4', 'n3-ctl-perforin', 'n8-immunoediting-tme', 'n8-pd1-pdl1', 'n8-cart-crs'],
    layout: {
      'n2-cross-pres': { x: 50, y: 100 },
      'n3-tcr-zap70': { x: 360, y: 100 },
      'n3-cd28-ctla4': { x: 360, y: 350 },
      'n3-ctl-perforin': { x: 670, y: 100 },
      'n8-immunoediting-tme': { x: 670, y: 350 },
      'n8-pd1-pdl1': { x: 950, y: 140 },
      'n8-cart-crs': { x: 950, y: 390 }
    }
  },
  {
    id: 'path-tolerance-monogenic',
    title: '4. Circuito Tolleranza & Sindromi Monogeniche',
    shortTitle: 'Tolleranza & Autoimmunità',
    subtitle: 'Selezione Timica AIRE (APS-1) → Treg FOXP3 (IPEX) → CTLA-4 (CHAI) → Fas/AICD (ALPS) → LES/Xist',
    examFocus: 'Le 4 sindromi monogeniche della tolleranza, Nobel 2025 Treg e dimorfismo Xist nel LES (Galandrini / Soriani)',
    chaptersInvolved: [2, 3, 7],
    nodeIds: ['n2-thymus-aire', 'n7-treg-foxp3', 'n3-cd28-ctla4', 'n7-fas-aicd', 'n7-les-xist'],
    layout: {
      'n2-thymus-aire': { x: 70, y: 220 },
      'n7-treg-foxp3': { x: 400, y: 90 },
      'n3-cd28-ctla4': { x: 400, y: 370 },
      'n7-fas-aicd': { x: 740, y: 370 },
      'n7-les-xist': { x: 740, y: 100 }
    }
  },
  {
    id: 'path-immunodeficiencies-hiv',
    title: '5. Circuito Immunodeficienze Primitive (PID) & HIV',
    shortTitle: 'PID, SCID & HIV-1',
    subtitle: 'RAG1/2 → SCID (γc/JAK3/ADA) → BTK (Bruton) → CD40L (HIGM1) → NOX2 (CGD) & HIV-1/Nef',
    examFocus: 'Diagnostica differenziale completa delle PID (TREC, DHR-123, fenotipi T/B/NK) e patogenesi HIV (Galandrini / Molfetta)',
    chaptersInvolved: [1, 2, 3, 8],
    nodeIds: ['n2-rag-vdj', 'n2-prebcr-btk', 'n3-cd40l-cd40', 'n8-scid-trec', 'n8-hiv-nef', 'n1-cd18-extravasation', 'n1-nox2-netosis'],
    layout: {
      'n2-rag-vdj': { x: 60, y: 90 },
      'n2-prebcr-btk': { x: 370, y: 90 },
      'n3-cd40l-cd40': { x: 680, y: 90 },
      'n8-scid-trec': { x: 60, y: 360 },
      'n8-hiv-nef': { x: 370, y: 360 },
      'n1-cd18-extravasation': { x: 680, y: 360 },
      'n1-nox2-netosis': { x: 960, y: 360 }
    }
  },
  {
    id: 'path-mucosal-allergy',
    title: '6. Circuito Mucose, Microbiota & Allergia',
    shortTitle: 'Mucose & Allergia',
    subtitle: 'Cellule M (GALT) → RA/α4β7 → pIgR/sIgA · Microbiota SCFA → pTreg FOXP3 ⊣ Tipo I (FcεRI)',
    examFocus: 'Equilibrio tra tolleranza orale (sIgA + butirrato/pTreg) e rottura di barriera allergica/celiaca (Soriani / Antonangeli)',
    chaptersInvolved: [5, 6, 7],
    nodeIds: ['n5-mcells-galt', 'n5-homing-a4b7', 'n5-pigr-siga', 'n5-microbiota-scfa', 'n7-treg-foxp3', 'n6-type1-fceri', 'n6-mast-mediators'],
    layout: {
      'n5-mcells-galt': { x: 50, y: 90 },
      'n5-homing-a4b7': { x: 350, y: 90 },
      'n5-pigr-siga': { x: 650, y: 90 },
      'n5-microbiota-scfa': { x: 50, y: 370 },
      'n7-treg-foxp3': { x: 350, y: 370 },
      'n6-type1-fceri': { x: 650, y: 370 },
      'n6-mast-mediators': { x: 940, y: 370 }
    }
  },
  {
    id: 'path-acute-inflammation',
    title: '7. Circuito Infiammazione Acuta & Danno da IC',
    shortTitle: 'Infiammazione & Tipo III',
    subtitle: 'TLR4/MyD88 → NLRP3 (IL-1β) → Stravaso CD18 → NOX2/NETs → Vasculite Tipo III → C3bBb/MAC',
    examFocus: 'Dalla flogosi innata fisiologica (LAD-1, CGD, CAPS) al danno vascolare da immunocomplessi (Soriani / Morrone)',
    chaptersInvolved: [1, 4, 6],
    nodeIds: ['n1-tlr4-myd88', 'n1-nlrp3-pyroptosis', 'n1-cd18-extravasation', 'n1-nox2-netosis', 'n6-type3-ic', 'n4-c3bbb-fh', 'n4-mac-cd55-cd59'],
    layout: {
      'n1-tlr4-myd88': { x: 50, y: 90 },
      'n1-nlrp3-pyroptosis': { x: 350, y: 90 },
      'n1-cd18-extravasation': { x: 650, y: 90 },
      'n1-nox2-netosis': { x: 940, y: 90 },
      'n6-type3-ic': { x: 650, y: 370 },
      'n4-c3bbb-fh': { x: 350, y: 370 },
      'n4-mac-cd55-cd59': { x: 50, y: 370 }
    }
  },
  {
    id: 'path-transplants-drugs',
    title: '8. Circuito Trapianti, Alloriconoscimento & Farmaci',
    shortTitle: 'Trapianti & Farmaci',
    subtitle: 'Polimorfismo MHC → Alloriconoscimento → Calcineurina/IL-2 → Rigetto C4d & GVHD vs NK GvL',
    examFocus: 'Vie diretta/indiretta, bersagli immunosoppressori (CNI, mTOR, CTLA-4-Ig), rigetto ABMR e NK KIR-mismatch (Morrone / Soriani)',
    chaptersInvolved: [1, 2, 3, 7],
    nodeIds: ['n2-mhc1-tap', 'n7-allorecognition', 'n3-calcineurin-il2', 'n7-treg-foxp3', 'n7-rejection-gvhd', 'n1-nk-missing-self'],
    layout: {
      'n2-mhc1-tap': { x: 60, y: 100 },
      'n7-allorecognition': { x: 400, y: 100 },
      'n3-calcineurin-il2': { x: 750, y: 100 },
      'n1-nk-missing-self': { x: 60, y: 370 },
      'n7-treg-foxp3': { x: 400, y: 370 },
      'n7-rejection-gvhd': { x: 750, y: 370 }
    }
  }
];

// ============================================================================
// 5. HELPER DI INTERROGAZIONE & PROPAGAZIONE GUASTI (KNOCK-OUT ENGINE)
// ============================================================================

export const CIRCUIT_NODE_MAP: Record<string, CircuitNode> = Object.fromEntries(
  CIRCUIT_NODES.map((n) => [n.id, n])
);

export type NodeSimulationState = 'normal' | 'knocked-out' | 'signal-cut' | 'hyperactive';
export type EdgeSimulationState = 'normal' | 'cut' | 'disinhibited';

/**
 * Calcola la propagazione a valle dei guasti (Knock-Out) sul grafo visibile:
 * - KO su nodo con uscita attivatoria/ponte -> linee a valle interrotte ('cut') e nodi a valle privi di segnale ('signal-cut')
 * - KO su nodo con uscita inibitoria ('inhibits', es. CTLA-4, FOXP3, C1-INH, Fattore H, CD55/59, PD-1) ->
 *   perdita del freno ('disinhibited') e cortocircuito iperattivo sul target ('hyperactive')!
 */
export function computeKnockoutPropagation(
  knockedOutIds: Set<string>,
  visibleEdges: CircuitEdge[]
): {
  nodeStates: Record<string, NodeSimulationState>;
  edgeStates: Record<string, EdgeSimulationState>;
} {
  const nodeStates: Record<string, NodeSimulationState> = {};
  const edgeStates: Record<string, EdgeSimulationState> = {};

  if (knockedOutIds.size === 0) {
    return { nodeStates, edgeStates };
  }

  const queue: Array<{ nodeId: string; mode: 'cut' | 'hyperactive' }> = [];

  knockedOutIds.forEach((id) => {
    nodeStates[id] = 'knocked-out';
    queue.push({ nodeId: id, mode: 'cut' });
  });

  const visited = new Set<string>();

  while (queue.length > 0) {
    const { nodeId, mode } = queue.shift()!;
    const visitKey = `${nodeId}:${mode}`;
    if (visited.has(visitKey)) continue;
    visited.add(visitKey);

    const outgoing = visibleEdges.filter((e) => e.source === nodeId);
    for (const edge of outgoing) {
      if (mode === 'cut') {
        if (edge.type === 'inhibits') {
          // Knockout di un freno inibitorio => cortocircuito iperattivo a valle!
          edgeStates[edge.id] = 'disinhibited';
          if (!knockedOutIds.has(edge.target)) {
            nodeStates[edge.target] = 'hyperactive';
            queue.push({ nodeId: edge.target, mode: 'hyperactive' });
          }
        } else {
          // Knockout di un attivatore => segnale interrotto a valle!
          edgeStates[edge.id] = 'cut';
          if (!knockedOutIds.has(edge.target) && nodeStates[edge.target] !== 'hyperactive') {
            nodeStates[edge.target] = 'signal-cut';
            queue.push({ nodeId: edge.target, mode: 'cut' });
          }
        }
      } else if (mode === 'hyperactive') {
        if (edge.type !== 'inhibits') {
          edgeStates[edge.id] = 'disinhibited';
          if (!knockedOutIds.has(edge.target)) {
            nodeStates[edge.target] = 'hyperactive';
            queue.push({ nodeId: edge.target, mode: 'hyperactive' });
          }
        }
      }
    }
  }

  return { nodeStates, edgeStates };
}
