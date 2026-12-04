/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ARRICCHIMENTI DIDATTICI COMPLETI PER I 58 PASSI & SEZIONE 0 (ORIENTAMENTO)
 * - Sezione 0: I Giocatori, La Linea Temporale (Minuti/Ore/Giorni), La Mappa del Viaggio.
 * - Tutti i 58 passi (43 Immunologia + 15 Immunopatologia) con:
 *   • concettoChiave + fisiologiaBase (2-3 righe scansionabili, zero muri di testo)
 *   • hasSpecificDrugs (rendering condizionale pulito della pillola Farmaci)
 *   • quizMcq (1 domanda A/B/C/D mirata con spiegazione immediata)
 *   • quizOrale (1 domanda stile esame orale + risposta modello con **parole chiave**)
 */

import type { MasterBoardId } from './immunologyMasterBoards';

export interface StepMcqQuiz {
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface StepOralQuestion {
  question: string;
  /** Supporta **grassetto** per evidenziare le parole chiave d'esame */
  modelAnswer: string;
}

export interface StepStudyEnrichment {
  /** Concetto chiave mostrato in grassetto all'inizio della card */
  concettoChiave: string;
  /** 2-3 righe essenziali di fisiologia base sempre visibili nella card */
  fisiologiaBase: string;
  /** Se false, nasconde la pillola Farmaci su questa card (evitando contenuto forzato) */
  hasSpecificDrugs: boolean;
  /** Nota clinica/gestionale aggiuntiva migrata in Clinica quando non esiste un farmaco mirato */
  clinicalManagementNote?: string;
  /** Quiz Rapido a scelta multipla (A/B/C/D) */
  quizMcq: StepMcqQuiz;
  /** Domanda secca da esame orale universitario */
  quizOrale: StepOralQuestion;
}

export interface OverviewPlayerCategory {
  group: 'Immunità Innata' | 'Ponte & Presentazione' | 'Immunità Adattativa' | 'Regolazione & Controllo';
  role: string;
  summary: string;
  tone: 'emerald' | 'indigo' | 'purple' | 'amber';
}

export interface OverviewTimelineStage {
  windowLabel: string;
  title: string;
  mechanism: string;
  keyActors: string;
  tone: 'emerald' | 'sky' | 'purple';
}

export interface JourneyMapNode {
  id: string;
  boardId: MasterBoardId;
  targetCompartmentId: string;
  stepLabel: string;
  title: string;
  subtitle: string;
  tone: 'teal' | 'emerald' | 'indigo' | 'purple' | 'sky' | 'rose' | 'amber';
}

// ============================================================================
// SEZIONE 0: PANORAMICA & MAPPA DI ORIENTAMENTO
// ============================================================================

export const SECTION_0_PLAYERS: OverviewPlayerCategory[] = [
  {
    group: 'Immunità Innata',
    role: 'Barriere, Neutrofili, Macrofagi & Cellule NK',
    summary: 'Prima linea rapida e pre-programmata: riconosce motivi microbici comuni (PAMP/DAMP) e contiene subito l’infezione.',
    tone: 'emerald'
  },
  {
    group: 'Ponte & Presentazione',
    role: 'Cellule Dendritiche (DC) & Molecole MHC-I / MHC-II',
    summary: 'Catturano l’antigene nel tessuto infetto, migrano al linfonodo e traducono il pericolo in peptidi leggibili dai linfociti T.',
    tone: 'indigo'
  },
  {
    group: 'Immunità Adattativa',
    role: 'Linfociti T (CD4+ Helper, CD8+ CTL) & Linfociti B (Anticorpi)',
    summary: 'Difesa ad alta precisione con recettori clonali V(D)J: elimina selettivamente il patogeno e costruisce memoria duratura.',
    tone: 'purple'
  },
  {
    group: 'Regolazione & Controllo',
    role: 'Linfociti Treg (Foxp3), CTLA-4, PD-1 & Freni del Complemento',
    summary: 'Spengono la risposta a infezione risolta e impediscono al sistema immunitario di danneggiare i tessuti sani (autoimmunità).',
    tone: 'amber'
  }
];

export const SECTION_0_TIMELINE: OverviewTimelineStage[] = [
  {
    windowLabel: '0 – 30 Minuti',
    title: 'Allarme Immediato & Barriere',
    mechanism: 'Cute/mucose, peptidi antimicrobici, sensori TLR, via alternativa del Complemento e degranulazione dei mastociti.',
    keyActors: 'Epitelio · Complemento · Macrofagi residenti',
    tone: 'emerald'
  },
  {
    windowLabel: '1 – 24 Ore',
    title: 'Infiammazione Acuta & Stato Antivirale',
    mechanism: 'Extravasazione dei neutrofili (ROS e NETs), produzione di Interferoni-I, attivazione Cellule NK e migrazione della DC al linfonodo.',
    keyActors: 'Neutrofili · NK · IFN-I · Cellula Dendritica',
    tone: 'sky'
  },
  {
    windowLabel: '3 – 14 Giorni',
    title: 'Risposta Adattativa & Memoria',
    mechanism: 'Sinapsi T-DC nel linfonodo, polarizzazione Th1/Th2/Th17, citotossicità CTL CD8+, Centro Germinativo (IgG/IgA/IgE) e memoria a lungo termine.',
    keyActors: 'Linfociti T CD4+/CD8+ · Plasmacellule · B Memoria',
    tone: 'purple'
  }
];

export const SECTION_0_IMMUNOLOGY_JOURNEY: JourneyMapNode[] = [
  {
    id: 'jm-1',
    boardId: 'immunology',
    targetCompartmentId: 'comp-marrow-thymus',
    stepLabel: 'Compartimento 1',
    title: 'Midollo & Timo',
    subtitle: 'Nascita cellule, V(D)J & selezione',
    tone: 'teal'
  },
  {
    id: 'jm-2',
    boardId: 'immunology',
    targetCompartmentId: 'comp-epithelium-tissue',
    stepLabel: 'Compartimento 2',
    title: 'Epitelio & Tessuto',
    subtitle: 'TLR, NLRP3, NETs, IFN-I & NK',
    tone: 'emerald'
  },
  {
    id: 'jm-3',
    boardId: 'immunology',
    targetCompartmentId: 'comp-blood-dendritic',
    stepLabel: 'Compartimento 3',
    title: 'Sangue & MHC',
    subtitle: 'Extravasazione, DC & MHC-I/II',
    tone: 'indigo'
  },
  {
    id: 'jm-4',
    boardId: 'immunology',
    targetCompartmentId: 'comp-lymph-node',
    stepLabel: 'Compartimento 4',
    title: 'Linfonodo',
    subtitle: 'Sinapsi T, Th1/2/17, CTL & AID',
    tone: 'purple'
  },
  {
    id: 'jm-5',
    boardId: 'immunology',
    targetCompartmentId: 'comp-complement-mucosa',
    stepLabel: 'Compartimento 5',
    title: 'Complemento & Mucose',
    subtitle: 'MAC, FcR, sIgA & Vaccini',
    tone: 'sky'
  }
];

export const SECTION_0_PATHOLOGY_JOURNEY: JourneyMapNode[] = [
  {
    id: 'jm-p1',
    boardId: 'immunopathology',
    targetCompartmentId: 'comp-hypersensitivity',
    stepLabel: 'Isola 1',
    title: 'Ipersensibilità I–IV',
    subtitle: 'Allergia, Citotossica, IC, T',
    tone: 'rose'
  },
  {
    id: 'jm-p2',
    boardId: 'immunopathology',
    targetCompartmentId: 'comp-tolerance-autoimmunity',
    stepLabel: 'Isola 2',
    title: 'Tolleranza & LES',
    subtitle: 'Treg Foxp3, Fas/ALPS & Autoimmunità',
    tone: 'amber'
  },
  {
    id: 'jm-p3',
    boardId: 'immunopathology',
    targetCompartmentId: 'comp-transplants-drugs',
    stepLabel: 'Isola 3',
    title: 'Trapianti & HLA',
    subtitle: 'Alloriconoscimento, Rigetti & GvHD',
    tone: 'indigo'
  },
  {
    id: 'jm-p4',
    boardId: 'immunopathology',
    targetCompartmentId: 'comp-onco-pid-hiv',
    stepLabel: 'Isola 4',
    title: 'Oncologia, PID & HIV',
    subtitle: 'PD-1, CAR-T, SCID & HIV-1',
    tone: 'purple'
  }
];

// ============================================================================
// ARRICCHIMENTO DIDATTICO DI TUTTI I 58 PASSI (43 IMMUNOLOGIA + 15 PATOLOGIA)
// ============================================================================

export const STEP_STUDY_ENRICHMENTS: Record<string, StepStudyEnrichment> = {
  // --------------------------------------------------------------------------
  // COMPARTIMENTO 1: MIDOLLO OSSEO & TIMO (8 passi)
  // --------------------------------------------------------------------------
  'n0-hsc-cxcl12': {
    concettoChiave: 'Le staminali emopoietiche (HSC) restano ancorate nella nicchia midollare grazie all’asse CXCL12/CXCR4.',
    fisiologiaBase:
      'Tutte le cellule del sangue e del sistema immunitario nascono nel midollo osseo. Le cellule stromali producono la chemochina CXCL12, che lega il recettore CXCR4 sulle HSC mantenendole quiescenti e protette fino al differenziamento.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale meccanismo sfrutta il farmaco Plerixafor per mobilizzare le staminali HSC nel sangue periferico prima di un autotrapianto?',
      options: [
        'Stimola la proliferazione dei linfociti B tramite BTK',
        'Antagonizza il recettore CXCR4 rompendo l’ancoraggio con CXCL12',
        'Blocca il recettore S1PR1 nei linfonodi',
        'Inibisce la ricombinazione V(D)J nel midollo osseo'
      ],
      correctIndex: 1,
      explanation: 'Plerixafor è un antagonista reversibile di CXCR4: stacca le HSC dal legame con CXCL12 midollare consentendone la raccolta per aferesi.'
    },
    quizOrale: {
      question: 'Come vengono trattenute le cellule staminali HSC nel midollo osseo e quale sindrome genetica colpisce questo asse?',
      modelAnswer:
        'Le HSC sono trattenute dalla chemochina stromale **CXCL12** legata al recettore **CXCR4**. Una mutazione gain-of-function di CXCR4 impedisce il rilascio dei neutrofili maturi causando la **sindrome WHIM** (verruche, ipogammaglobulinemia, infezioni e **mielokatessi**).'
    }
  },

  'n0-progenitors': {
    concettoChiave: 'Dalla staminale HSC la strada si biforca subito in linea Linfoide (CLP) e linea Mieloide (CMP).',
    fisiologiaBase:
      'Il progenitore CLP origina linfociti B, linfociti T e cellule NK (e ILC), mentre il progenitore CMP genera neutrofili, monociti/macrofagi, eosinofili, basofili, mastociti ed eritrociti/piastrine. Il destino dipende dall’equilibrio tra fattori trascrizionali come PU.1, Ikaros e Notch-1.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale segnale di membrana è indispensabile per indirizzare un progenitore linfoide verso la linea dei linfociti T nel timo?',
      options: [
        'Segnale Notch-1 indotto dai ligandi dell’epitelio timico',
        'Attivazione del recettore FcγRIIB',
        'Esposizione a cristalli di urato monosodico',
        'Legame dell’IgA secretoria al recettore pIgR'
      ],
      correctIndex: 0,
      explanation: 'Notch-1 spegne il programma B (Pax5) e avvia il differenziamento in linea T nei timociti precoci.'
    },
    quizOrale: {
      question: 'Quali cellule derivano dal progenitore linfoide comune (CLP) rispetto al progenitore mieloide comune (CMP)?',
      modelAnswer:
        'Dal **CLP** derivano **linfociti B, linfociti T, cellule NK e ILC**; dal **CMP** derivano **fagociti (neutrofili, monociti/macrofagi), granulociti (eosinofili, basofili), mastociti**, oltre a globuli rossi e piastrine. Le cellule dendritiche hanno origine prevalentemente mieloide (Flt3L-dipendente).'
    }
  },

  'n0-trained-immunity': {
    concettoChiave: 'Anche l’immunità innata possiede una memoria aspecifica basata su riprogrammazione epigenetica e metabolica.',
    fisiologiaBase:
      'Dopo l’incontro con stimoli come il vaccino BCG o i β-glucani fungini, monociti e progenitori midollari passano alla glicolisi aerobica e aprono la cromatina sui geni infiammatori (H3K4me3). A una seconda infezione, anche da patogeno diverso, reagiscono in modo più rapido e intenso.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'In cosa differisce la Trained Immunity dalla memoria immunologica adattativa classica?',
      options: [
        'Richiede il riarrangiamento somatico dei geni RAG1/RAG2',
        'È mediata da modificazioni epigenetiche (es. H3K4me3) e non è antigene-specifica',
        'Avviene esclusivamente nelle plasmacellule del centro germinativo',
        'Dipende dalla produzione di anticorpi IgE ad alta affinità'
      ],
      correctIndex: 1,
      explanation: 'La Trained Immunity non modifica la sequenza del DNA né crea cloni antigene-specifici: agisce tramite segni epigenetici e switch metabolico (mTOR/glicolisi).'
    },
    quizOrale: {
      question: 'Cos’è la Trained Immunity e quali vie cellulari la sostengono?',
      modelAnswer:
        'È la **memoria epigenetica dell’immunità innata**: stimoli come **BCG** o **β-glucani** attivano la via **Akt-mTOR-HIF-1α**, spostano il metabolismo verso la **glicolisi** e depositano segni cromatinici permissivi (**H3K4me3**, **H3K27ac**) nei macrofagi e nei progenitori midollari.'
    }
  },

  'n2-rag-vdj': {
    concettoChiave: 'La ricombinazione V(D)J genera milioni di recettori BCR e TCR diversi prima ancora di incontrare i patogeni.',
    fisiologiaBase:
      'Negli organi linfoidi primari, gli enzimi RAG1/RAG2 tagliano e riassemblano casualmente i segmenti genici V, D e J delle immunoglobuline e del TCR. L’enzima TdT aggiunge nucleotidi casuali (diversità giunzionale) e il sistema NHEJ (Artemis, DNA-PKcs) ricuce il DNA.',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'Nei difetti gravi di RAG1/RAG2 o Artemis (SCID T⁻B⁻NK⁺) l’unico trattamento risolutivo è il trapianto allogenico di cellule staminali emopoietiche (HSCT) o la terapia genica precoce, evitando rigorosamente i vaccini vivi.',
    quizMcq: {
      question: 'Quale enzima crea la massima diversità nella regione CDR3 aggiungendo nucleotidi non templati durante la ricombinazione V(D)J?',
      options: [
        'AID (Activation-Induced Cytidine Deaminase)',
        'TdT (Desossinucleotidil Transferasi Terminale)',
        'HLA-DM',
        'Caspasi-1'
      ],
      correctIndex: 1,
      explanation: 'TdT inserisce nucleotidi N casuali alle giunzioni V-D-J generando la diversità giunzionale; AID agisce invece dopo l’attivazione nel centro germinativo.'
    },
    quizOrale: {
      question: 'Che differenza clinica esiste tra un deficit completo e un deficit parziale (ipomorfo) di RAG1/RAG2?',
      modelAnswer:
        'Il deficit **completo** impedisce la formazione di BCR e TCR causando una **SCID T⁻B⁻NK⁺**; un deficit **parziale (ipomorfo)** genera pochi cloni T oligoclonali autoreattivi causando la **Sindrome di Omenn** (eritrodermia, linfoadenopatia, eosinofilia ed elevate **IgE**).'
    }
  },

  'n2-prebcr-btk': {
    concettoChiave: 'Nel midollo osseo il checkpoint Pre-BCR verifica la catena pesante μ tramite la tirosina chinasi BTK.',
    fisiologiaBase:
      'Dopo aver riarrangiato correttamente la catena pesante μ, il linfocita pre-B la abbina a una catena leggera surrogata formando il Pre-BCR. Il segnale tonico trasmesso dalla chinasi BTK promuove la sopravvivenza, blocca il secondo allele (esclusione allelica) e avvia il riarrangiamento della catena leggera.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è il quadro immunologico tipico dell’Agammaglobulinemia X-linked di Bruton (mutazione di BTK)?',
      options: [
        'Assenza di linfociti T CD8+ con linfociti B normali',
        'Blocco allo stadio pre-B, assenza di linfociti B maturi (CD19+) e panipogammaglobulinemia',
        'Aumento isolato di IgM con assenza di IgG e IgA',
        'Eccesso di complemento C3 e angioedema ricorrente'
      ],
      correctIndex: 1,
      explanation: 'Senza BTK il segnale del Pre-BCR fallisce: non maturano linfociti B né plasmacellule e il bambino sviluppa infezioni batteriche capsulate dopo i 6 mesi (esaurite le IgG materne).'
    },
    quizOrale: {
      question: 'Perché i neonati con malattia di Bruton (deficit di BTK) iniziano ad avere infezioni gravi solo dopo i 4–6 mesi di vita?',
      modelAnswer:
        'Nei primi mesi il neonato è protetto dalle **IgG materne** trasferite attraverso la placenta tramite il recettore **FcRn**. Quando queste si catabolizzano, l’assenza di **BTK** (blocco allo stadio **pre-B**) lascia il paziente privo di **linfociti B** e **immunoglobuline**, esponendolo a batteri capsulati ed enterovirus.'
    }
  },

  'n2-thymus-aire': {
    concettoChiave: 'Nel timo i timociti superano due esami opposti: selezione positiva (utilità) e selezione negativa (sicurezza).',
    fisiologiaBase:
      'Nella corticale le cellule cTEC salvano solo i timociti capaci di riconoscere debolmente l’MHC proprio (restrizione MHC, selezione positiva). Nella midollare le cellule mTEC, grazie al fattore AIRE, espongono antigeni di tessuti periferici per eliminare per apoptosi i cloni fortemente autoreattivi (selezione negativa).',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'Nella sindrome APS-1/APECED da mutazione di AIRE non esistono farmaci che ripristinino AIRE: la gestione clinica si basa su terapia endocrina sostitutiva mirata, controllo degli autoanticorpi anti-IFN-I e antifungini (azoli) per la candidosi mucocutanea cronica.',
    quizMcq: {
      question: 'Quale funzione svolge il fattore trascrizionale AIRE nelle cellule epiteliali midollari del timo (mTEC)?',
      options: [
        'Induce lo scambio di classe anticorpale da IgM a IgG',
        'Promuove l’espressione ectopica di antigeni tessuto-specifici per la selezione negativa dei linfociti T',
        'Attiva la cascata del complemento sulla superficie timica',
        'Media il legame del linfocita T alle venule HEV'
      ],
      correctIndex: 1,
      explanation: 'AIRE permette alle mTEC di esprimere antigeni periferici (es. insulina, enzimi surrenalici) così da eliminare i timociti autoreattivi prima che escano in periferia.'
    },
    quizOrale: {
      question: 'Spiega la differenza tra selezione positiva e selezione negativa nel timo e cosa comporta la mutazione di AIRE.',
      modelAnswer:
        'La **selezione positiva** nella corticale (**cTEC**) salva i timociti che legano debolmente l’**MHC proprio** (determinando CD4 vs CD8); la **selezione negativa** nella midollare (**mTEC**) elimina i cloni ad alta affinità per il **self**. La mutazione di **AIRE** causa la sindrome **APECED (APS-1)** con candidosi cronica, ipoparatiroidismo e morbo di Addison.'
    }
  },

  'n0-hev-homing': {
    concettoChiave: 'I linfociti naïve entrano nei linfonodi dal sangue attraversando le venule HEV grazie a CD62L e CCR7.',
    fisiologiaBase:
      'Per pattugliare i linfonodi, i linfociti naïve rallentano sulle venule ad endotelio alto (HEV) con la L-Selectina (CD62L). Le chemochine CCL19 e CCL21 legano il recettore CCR7, attivano l’integrina LFA-1 su ICAM-1 e permettono l’ingresso ordinato nelle aree T e B.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale coppia molecolare guida l’ingresso dei linfociti T naïve nei linfonodi attraverso le venule HEV?',
      options: [
        'CD62L (L-Selectina) e recettore chemochinico CCR7',
        'Perforina e Granzima B',
        'Recettore FcεRI e IgE',
        'CD55 (DAF) e CD59 (Protectina)'
      ],
      correctIndex: 0,
      explanation: 'CD62L media il rolling sulle addressine (PNAd) delle HEV e CCR7 risponde a CCL19/CCL21 attivando l’adesione stabile LFA-1/ICAM-1.'
    },
    quizOrale: {
      question: 'Come fa un linfocita T naïve a entrare nel linfonodo e in che modo cambia il suo trafficking quando diventa effettore?',
      modelAnswer:
        'Il linfocita naïve entra via **venule HEV** grazie a **CD62L (L-Selectina)** e **CCR7** (ligandi **CCL19/CCL21**). Una volta attivato in linfocita effettore, spegne CCR7 e CD62L ed esprime recettori di homing tissutale (es. **integrina α4β7** per l’intestino o **CLA** per la cute) per raggiungere il focolaio infetto.'
    }
  },

  'n0-s1p-egress': {
    concettoChiave: 'L’uscita dal linfonodo segue il gradiente lipidico S1P/S1PR1, frenato da CD69 se il linfocita si attiva.',
    fisiologiaBase:
      'Se il linfocita non incontra il suo antigene, il recettore S1PR1 percepisce l’alta concentrazione di Sfingosina-1-Fosfato (S1P) nella linfa efferente e lo guida fuori verso il circolo. Se invece viene attivato, esprime CD69 che internalizza S1PR1 trattenendolo nel linfonodo per proliferare.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Come agisce il Fingolimod nella Sclerosi Multipla?',
      options: [
        'Distrugge tutti i linfociti B per lisi mediata dal complemento',
        'Induce l’internalizzazione di S1PR1 intrappolando i linfociti nei linfonodi',
        'Blocca il trasporto di peptidi tramite TAP1/2',
        'Inibisce la sintesi di istamina nei mastociti'
      ],
      correctIndex: 1,
      explanation: 'Fingolimod agisce come antagonista funzionale di S1PR1: i linfociti autoreattivi non possono uscire dai linfonodi e non raggiungono il sistema nervoso centrale.'
    },
    quizOrale: {
      question: 'Qual è il ruolo fisiologico del bilanciamento tra S1PR1 e CD69 durante una risposta immunitaria nel linfonodo?',
      modelAnswer:
        'Il gradiente di **S1P** richiama i linfociti fuori dal linfonodo tramite **S1PR1**. Quando un linfocita riconosce l’antigene (o riceve **IFN-I**), esprime **CD69**, che degrada **S1PR1** trattenendo il clone nel linfonodo per completare espansione e differenziamento (meccanismo mimato dal **Fingolimod**).'
    }
  },

  // --------------------------------------------------------------------------
  // COMPARTIMENTO 2: EPITELIO & TESSUTO INFIAMMATO (6 passi)
  // --------------------------------------------------------------------------
  'nx-barrier-amps': {
    concettoChiave: 'Epitelio integro e peptidi antimicrobici (Defensine, LL-37) bloccano i microbi; il danno libera allarmine (DAMP).',
    fisiologiaBase:
      'Giunzioni strette, muco, pH acido e peptidi cationici perforano le membrane batteriche già sulla superficie. Se la barriera si rompe, le cellule epiteliali stressate rilasciano DAMP e allarmine (IL-33, TSLP, HMGB1) che svegliano macrofagi e dendritiche residenti.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale molecola epiteliale funge da allarmina pro-Th2 nell’asma grave ed è il bersaglio dell’anticorpo Tezepelumab?',
      options: [
        'TSLP (Linfopoietina Stromale Timica)',
        'Perforina',
        'C1-Inibitore',
        'Fattore H del complemento'
      ],
      correctIndex: 0,
      explanation: 'TSLP è rilasciata dall’epitelio respiratorio danneggiato e polarizza le dendritiche verso risposte Th2 allergiche; Tezepelumab la blocca a monte.'
    },
    quizOrale: {
      question: 'Che differenza passa tra PAMP e DAMP nell’innesco dell’immunità innata?',
      modelAnswer:
        'I **PAMP** (Pathogen-Associated Molecular Patterns, es. **LPS**, dsRNA) sono strutture conservate ed essenziali dei microbi; i **DAMP** (Damage-Associated Molecular Patterns, es. **HMGB1**, ATP extracellulare, acido urico) sono molecole endogene liberate da cellule necrotiche o stressate che segnalano **danno tissutale**.'
    }
  },

  'n1-tlr4-myd88': {
    concettoChiave: 'I recettori Toll-Like (TLR) traducono il segnale microbico in due vie: MyD88 (infiammazione) e TRIF (antivirale).',
    fisiologiaBase:
      'Sulla membrana plasmatica, TLR4 lega il lipopolisaccaride (LPS) batterico con CD14/MD-2 e recluta MyD88 attivando NF-κB (TNF-α, IL-1β, IL-6). Una volta endocitato nell’endosoma, TLR4 (come TLR3) usa l’adattatore TRIF per attivare IRF3 e produrre Interferone-β.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale TLR è l’unico capace di segnalare sia attraverso la via MyD88 (in membrana) sia attraverso la via TRIF (nell’endosoma)?',
      options: [
        'TLR3',
        'TLR4',
        'TLR5',
        'TLR9'
      ],
      correctIndex: 1,
      explanation: 'TLR4 usa MyD88 in superficie per accendere NF-κB e, dopo internalizzazione endosomale, usa TRIF per attivare IRF3 e produrre IFN-β. TLR3 usa solo TRIF.'
    },
    quizOrale: {
      question: 'Confronta la via MyD88-dipendente e la via TRIF-dipendente nella segnalazione dei TLR.',
      modelAnswer:
        'La via **MyD88** (usata da tutti i TLR tranne **TLR3**) recluta **IRAK4/TRAF6** e attiva **NF-κB** e **AP-1**, producendo citochine pro-infiammatorie (**TNF-α, IL-1β, IL-6**). La via **TRIF** (TLR3 e TLR4 endosomale) attiva **TBK1/IRF3**, inducendo **Interferoni di Tipo I (IFN-β)**.'
    }
  },

  'n1-nlrp3-pyroptosis': {
    concettoChiave: 'L’inflammasoma NLRP3 richiede due segnali per attivare Caspasi-1, maturare IL-1β e innescare la piroptosi.',
    fisiologiaBase:
      'Il Segnale 1 (es. TLR → NF-κB) sintetizza i precursori inattivi pro-IL-1β e NLRP3 (Priming). Il Segnale 2 (efflusso di K⁺, cristalli di urato nella gotta, danno mitocondriale) assembla il complesso NLRP3-ASC-Caspasi-1, che libera IL-1β/IL-18 mature e taglia Gasdermina D aprendo pori litici (piroptosi).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale proteina viene tagliata dalla Caspasi-1 per formare pori nella membrana plasmatica causando piroptosi?',
      options: [
        'Gasdermina D (GSDMD)',
        'Catena Invariante (Ii)',
        'Properdina',
        'Selectina E'
      ],
      correctIndex: 0,
      explanation: 'Il frammento N-terminale della Gasdermina D oligomerizza in membrana formando pori che consentono il rilascio di IL-1β e causano lisi osmotica infiammatoria.'
    },
    quizOrale: {
      question: 'Perché l’inflammasoma NLRP3 è regolato da un meccanismo a due segnali e come si tratta la sua iperattivazione?',
      modelAnswer:
        'Il **Segnale 1 (Priming via NF-κB)** trascrive **pro-IL-1β** e NLRP3; il **Segnale 2** (efflusso di **K⁺**, **cristalli di urato**, ROS) assembla **NLRP3/ASC/Caspasi-1** generando **IL-1β** e **piroptosi (Gasdermina D)**. Si blocca con **Anakinra** (anti-IL-1R), **Canakinumab** (anti-IL-1β) o **Colchicina** nella gotta.'
    }
  },

  'n1-nox2-netosis': {
    concettoChiave: 'I neutrofili uccidono i microbi dentro il fagolisosoma con i ROS (NOX2/MPO) e all’esterno con le reti di DNA (NETs).',
    fisiologiaBase:
      'Nel fagosoma il complesso NADPH ossidasi (NOX2) genera anione superossido (O₂•⁻), che la mieloperossidasi (MPO) converte in acido ipocloroso (HOCl) microbicida. Contro patogeni troppo grandi, l’enzima PAD4 decondensa la cromatina espellendo trappole extracellulari di DNA e istoni (NETosi).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale patologia congenita deriva da un difetto del complesso NADPH ossidasi (NOX2) e si diagnostica con il test DHR-123?',
      options: [
        'Deficit di adesione leucocitaria di tipo 1 (LAD-1)',
        'Malattia Granulomatosa Cronica (CGD)',
        'Angioedema Ereditario',
        'Sindrome di DiGeorge'
      ],
      correctIndex: 1,
      explanation: 'Nella CGD i fagociti ingeriscono i batteri ma non generano ROS: i batteri catalasi-positivi (S. aureus, Aspergillus) sopravvivono formando granulomi.'
    },
    quizOrale: {
      question: 'Perché i pazienti con Malattia Granulomatosa Cronica (CGD) soffrono soprattutto di infezioni da microrganismi catalasi-positivi?',
      modelAnswer:
        'Senza **NADPH ossidasi (NOX2)** il fagocita non produce **ROS** propri. I batteri catalasi-negativi producono H₂O₂ da soli (usato dalla **MPO** dell’ospite per ucciderli), mentre i **catalasi-positivi** (**S. aureus, Aspergillus, Burkholderia**) distruggono il proprio H₂O₂ e sopravvivono intatti nel fagosoma.'
    }
  },

  'n1-cgas-ifn1': {
    concettoChiave: 'I sensori citosolici cGAS-STING (DNA) e RIG-I/MDA5 (RNA) scatenano gli Interferoni di Tipo I e lo stato antivirale.',
    fisiologiaBase:
      'Quando un virus rilascia acidi nucleici nel citosol, cGAS-STING o RIG-I attivano TBK1/IRF3 inducendo IFN-α e IFN-β. Legandosi al recettore IFNAR (via JAK1/TYK2 → STAT1/STAT2), gli IFN-I accendono centinaia di geni ISG (PKR, OAS/RNasi L) che bloccano la traduzione e degradano l’RNA virale.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Come agisce il sistema antivirale indotto dagli Interferoni-I sulle cellule vicine non ancora infette?',
      options: [
        'Stimola la produzione di anticorpi IgA nel lume intestinale',
        'Attiva enzimi come PKR (blocco sintesi proteica) e OAS/RNasi L (degradazione RNA virale)',
        'Rimuove le molecole MHC-I dalla superficie cellulare',
        'Inibisce completamente l’attività delle cellule NK'
      ],
      correctIndex: 1,
      explanation: 'Gli IFN-I agiscono in modo paracrino tramite JAK1/TYK2 inducendo lo stato antivirale (PKR, OAS, Mx) e aumentando l’espressione di MHC-I.'
    },
    quizOrale: {
      question: 'Descrivi il percorso da cGAS-STING all’induzione dello stato antivirale tramite Interferoni di Tipo I.',
      modelAnswer:
        'Il DNA citosolico lega **cGAS**, che sintetizza **cGAMP** attivando **STING** sul reticolo endoplasmatico. STING recluta **TBK1 → IRF3**, inducendo **IFN-α/β** che via **IFNAR → JAK1/TYK2 → STAT1/2 (ISGF3)** attivano **PKR** (stop traduzione) e **OAS/RNasi L** (taglio RNA virale), potenziando **MHC-I** e cellule **NK**.'
    }
  },

  'n1-nk-missing-self': {
    concettoChiave: 'Le Cellule NK uccidono le cellule infette o tumorali che perdono MHC-I (“Missing-Self”) o espongono segnali di stress.',
    fisiologiaBase:
      'Le NK integrano due segnali opposti: i recettori inibitori (KIR, NKG2A) riconoscono MHC-I sano e bloccano la lisi; i recettori attivatori (NKG2D) rilevano ligandi da stress (MICA/B). Se un virus o un tumore spegne MHC-I per sfuggire ai CTL CD8+, il freno KIR salta e la NK rilascia perforina e granzimi.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Perché le Cellule NK rappresentano il complemento strategico perfetto dei linfociti T citotossici (CTL CD8+)?',
      options: [
        'Perché uccidono selettivamente le cellule che sottoregolano MHC-I per nascondersi dai CTL',
        'Perché producono anticorpi IgG ad alta affinità',
        'Perché riconoscono esclusivamente antigeni presentati su MHC-II',
        'Perché bloccano il recettore CD28 nei linfonodi'
      ],
      correctIndex: 0,
      explanation: 'I CTL CD8+ richiedono MHC-I per uccidere; se il patogeno/tumore elimina MHC-I, attiva la regola del Missing-Self scatenando la citotossicità delle cellule NK.'
    },
    quizOrale: {
      question: 'Cos’è l’ipotesi del “Missing-Self” e quali recettori controllano l’attivazione di una cellula NK?',
      modelAnswer:
        'Sulle cellule sane l’**MHC-I** lega i recettori inibitori **KIR** e **NKG2A** (domini **ITIM**), bloccando la NK. Se un virus o un tumore abbatte MHC-I (**Missing-Self**) o espone ligandi di stress (**MICA/B** legati da **NKG2D**, **Induced-Self**), prevale l’attivazione con rilascio di **perforina/granzimi** e **IFN-γ**.'
    }
  },

  // --------------------------------------------------------------------------
  // COMPARTIMENTO 3: VASO SANGUIGNO & PONTE DENDRITICO (5 passi)
  // --------------------------------------------------------------------------
  'n1-cd18-extravasation': {
    concettoChiave: 'I leucociti escono dal vaso sanguigno in 4 tappe: Rolling, Attivazione chemochinica, Arresto integrino-mediato e Diapedesi.',
    fisiologiaBase:
      'TNF-α e IL-1β inducono l’endotelio a esporre Selectine E/P che fanno rotolare i neutrofili (Rolling). Le chemochine (CXCL8) cambiano conformazione alle integrine β2 (LFA-1/CD18), che si ancorano saldamente a ICAM-1 (Arresto), seguite dal passaggio tra le cellule endoteliali via PECAM-1 (Diapedesi).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale segno clinico neonatale è classico nel deficit dell’integrina β2 (CD18, sindrome LAD-1)?',
      options: [
        'Caduta ritardata del cordone ombelicale, infezioni senza pus e marcata neutrofilia ematica',
        'Assenza totale di neutrofili nel sangue periferico',
        'Porpora piastrinopenica con eczema e microtrombocitopenia',
        'Edema laringeo ricorrente senza orticaria'
      ],
      correctIndex: 0,
      explanation: 'Senza CD18 (LFA-1/Mac-1) i neutrofili non aderiscono all’endotelio: restano intrappolati nel sangue (neutrofilia altissima) e non formano pus nei tessuti.'
    },
    quizOrale: {
      question: 'Elenca le 4 fasi dell’extravasazione leucocitaria con le rispettive molecole chiave e il difetto della LAD-1.',
      modelAnswer:
        '1) **Rolling**: **Selectine E/P** endoteliali + **Sialil-Lewis X**; 2) **Attivazione**: **chemochine (CXCL8)** su GPCR (inside-out signaling); 3) **Arresto stabile**: **LFA-1 (CD11a/CD18)** + **ICAM-1**; 4) **Diapedesi**: **PECAM-1 (CD31)**. Il difetto di **CD18** causa **LAD-1** (neutrofilia senza pus, ritardo caduta cordone).'
    }
  },

  'nx-dc-migration': {
    concettoChiave: 'La Cellula Dendritica è il ponte fisico tra immunità innata e adattativa: cattura nel tessuto e presenta nel linfonodo.',
    fisiologiaBase:
      'Immatura nel tessuto, la DC è specializzata nella fagocitosi. Quando i suoi TLR percepiscono il patogeno, matura: smette di fagocitare, espone alti livelli di MHC-peptide e costimolatori B7 (CD80/86) e accende CCR7 per migrare nei vasi linfatici fino alla zona T del linfonodo.',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'In vaccinologia questo passaggio è potenziato dagli adiuvanti (es. MPL agonista TLR4, allume, LNP), che simulano un segnale di pericolo per indurre la maturazione della DC e l’espressione di B7 (Segnale 2).',
    quizMcq: {
      question: 'Quale recettore chemochinico viene espresso dalla Cellula Dendritica matura per migrare dal tessuto infetto alla zona T del linfonodo?',
      options: [
        'CCR7 (guidato da CCL19 e CCL21)',
        'CXCR4',
        'FcεRI',
        'S1PR1'
      ],
      correctIndex: 0,
      explanation: 'CCR7 porta la DC matura verso la stessa area paracorticale del linfonodo dove arrivano i linfociti T naïve (anch’essi CCR7+), massimizzando l’incontro.'
    },
    quizOrale: {
      question: 'Quali trasformazioni funzionali subisce una Cellula Dendritica nel passaggio da immatura (tessuto) a matura (linfonodo)?',
      modelAnswer:
        'Riduce la capacità fagocitica, aumenta stabilmente i complessi **MHC-peptide** in superficie, upregola i costimolatori **B7 (CD80/CD86)** (indispensabili per il **Segnale 2**) ed esprime **CCR7** per migrare via linfatici afferenti nella **zona T del linfonodo**.'
    }
  },

  'n2-mhc1-tap': {
    concettoChiave: 'La via MHC Classe I mostra ai T CD8+ ciò che viene prodotto dentro la cellula (virus e proteine tumorali).',
    fisiologiaBase:
      'Presente su tutte le cellule nucleate, MHC-I ha una tasca chiusa (8–10 aminoacidi). Le proteine citosoliche sono degradate dall’immunoproteasoma, pompate nel reticolo endoplasmatico dal trasportatore TAP1/TAP2 e caricate su MHC-I tramite la tapasina prima di raggiungere la membrana.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è la funzione del complesso TAP1/TAP2 nella presentazione antigenica?',
      options: [
        'Rimuove il peptide CLIP dalla tasca dell’MHC-II',
        'Trasporta i peptidi dal citosol al reticolo endoplasmatico per il caricamento su MHC-I',
        'Taglia il complemento C3 in C3a e C3b',
        'Attiva la calcineurina nel linfocita T'
      ],
      correctIndex: 1,
      explanation: 'TAP1/TAP2 è un trasportatore ATP-dipendente sulla membrana del RE; il suo deficit (o il blocco da parte di virus come HSV/CMV) abbatte l’espressione di MHC-I.'
    },
    quizOrale: {
      question: 'Ricostruisci i passaggi della via endogena di presentazione su MHC-I e spiega perché molti virus bloccano TAP.',
      modelAnswer:
        'Le proteine citosoliche sono ubiquitinate, tagliate dall’**immunoproteasoma**, trasportate nel **RE** tramite **TAP1/TAP2**, rifinite da **ERAP1** e caricate nella tasca chiusa (**8–10 aa**) dell’**MHC-I** (con **β2-microglobulina**) per i **CTL CD8+**. Virus come HSV/CMV bloccano TAP per evadere i CTL (esponendosi però alle **NK**).'
    }
  },

  'n2-cross-pres': {
    concettoChiave: 'La Cross-Presentazione permette alle dendritiche cDC1 di caricare antigeni extracellulari su MHC-I per attivare i T CD8+.',
    fisiologiaBase:
      'Se un virus infetta solo cellule epiteliali o se un tumore rilascia detriti cellulari, la cellula dendritica cDC1 (CD141+/XCR1+) fagocita i frammenti esterni e li devia dal fagosoma al citosol, caricandoli su MHC-I per innescare il priming dei T CD8+ naïve nel linfonodo.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Perché la Cross-Presentazione operata dalle cellule dendritiche cDC1 è cruciale contro tumori e molti virus?',
      options: [
        'Perché consente di attivare i linfociti T CD8+ naïve anche senza che la DC sia direttamente infettata o neoplastica',
        'Perché sostituisce completamente la produzione di anticorpi IgG',
        'Perché blocca l’espressione di MHC-II sui macrofagi',
        'Perché impedisce la formazione di cellule della memoria'
      ],
      correctIndex: 0,
      explanation: 'I T CD8+ naïve possono essere attivati solo da APC professionali con B7; la cross-presentazione permette alla cDC1 di presentare su MHC-I antigeni captati dall’esterno.'
    },
    quizOrale: {
      question: 'Cos’è la cross-presentazione, quale sottopopolazione cellulare la esegue e che ruolo ha in immuno-oncologia?',
      modelAnswer:
        'È la deviazione di un **antigene esogeno fagocitato** verso la via **MHC-I** (via citosolica/TAP o vacuolare) operata dalle dendritiche **cDC1**. È essenziale per attivare i **CTL CD8+ naïve** contro **cellule tumorali** e virus che non infettano direttamente le APC.'
    }
  },

  'n2-mhc2-hladm': {
    concettoChiave: 'La via MHC Classe II mostra ai T CD4+ i patogeni catturati dall’esterno e digeriti nel fagolisosoma.',
    fisiologiaBase:
      'Espressa dalle APC professionali (DC, macrofagi, linfociti B), MHC-II ha una tasca aperta (13–25 aminoacidi). Nel RE la Catena Invariante (Ii) ne protegge la tasca; nell’endosoma acido resta il frammento CLIP, che il catalizzatore HLA-DM scambia con il peptide microbico.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è il compito della molecola HLA-DM nell’endosoma delle cellule presentanti l’antigene?',
      options: [
        'Degradare le proteine nel proteasoma citosolico',
        'Catalizzare il rilascio del peptide CLIP e il caricamento di peptidi esogeni ad alta affinità su MHC-II',
        'Trasportare le IgA attraverso l’epitelio intestinale',
        'Legare la catena pesante delle IgE sui mastociti'
      ],
      correctIndex: 1,
      explanation: 'HLA-DM agisce come editor peptidico nell’endosoma (MIIC), rimuovendo CLIP dalla tasca MHC-II e stabilizzando il legame con il peptide antigenico.'
    },
    quizOrale: {
      question: 'Perché la Catena Invariante (Ii) e HLA-DM sono indispensabili per la presentazione su MHC-II?',
      modelAnswer:
        'La **Catena Invariante (Ii)** blocca la tasca dell’**MHC-II** nel RE impedendo il legame prematuro di peptidi endogeni e indirizza MHC-II agli endosomi. Lì viene degradata lasciando **CLIP**, che **HLA-DM** rimuove per caricare i **peptidi esogeni** (13–25 aa) destinati ai **T CD4+**. (Clorochina/Idrossiclorochina alcalinizzano l’endosoma riducendo questo processo).'
    }
  },

  // --------------------------------------------------------------------------
  // COMPARTIMENTO 4: LINFONODO & RISPOSTA ADATTATIVA (11 passi)
  // --------------------------------------------------------------------------
  'n3-tcr-zap70': {
    concettoChiave: 'Il Segnale 1 nella sinapsi immunologica parte dal riconoscimento MHC-TCR e accende la cascata Lck → ZAP-70 → LAT.',
    fisiologiaBase:
      'Il TCR riconosce il complesso MHC-peptide ma non ha coda segnalatoria: usa il complesso CD3 (motivi ITAM). Il corecettore CD4 o CD8 avvicina la chinasi Lck, che fosforila gli ITAM reclutando ZAP-70; ZAP-70 fosforila lo scaffold LAT avviando le vie del Ca²⁺, PKC-θ e Ras/MAPK.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale chinasi viene reclutata sugli ITAM fosforilati della catena CD3ζ del TCR ed è difettosa in una rara forma di immunodeficienza con assenza selettiva di T CD8+?',
      options: [
        'ZAP-70',
        'BTK',
        'PAD4',
        'MASP-2'
      ],
      correctIndex: 0,
      explanation: 'ZAP-70 si lega tramite i suoi domini SH2 agli ITAM fosforilati da Lck; il suo deficit causa assenza di T CD8+ e T CD4+ non funzionali.'
    },
    quizOrale: {
      question: 'Descrivi l’organizzazione della sinapsi immunologica (Segnale 1) dal legame MHC-TCR alla fosforilazione di LAT.',
      modelAnswer:
        'Nel centro (**cSMAC**) il **TCR** lega **MHC-peptide**, mentre **LFA-1/ICAM-1** formano l’anello adesivo (**pSMAC**). Il corecettore **CD4/CD8** porta la chinasi **Lck**, che fosforila gli **ITAM** di **CD3/ζ**; qui si lega **ZAP-70**, che fosforila **LAT** attivando **PLCγ1** (Ca²⁺/NFAT, DAG/NF-κB) e **Ras/MAPK** (AP-1).'
    }
  },

  'n3-cd28-ctla4': {
    concettoChiave: 'Il Segnale 2 (CD28 su B7) autorizza l’attivazione T; senza di esso il linfocita va in anergia, mentre CTLA-4 frena la risposta.',
    fisiologiaBase:
      'Riconoscere l’antigene non basta: il T naïve deve ricevere costimolazione da CD28 legato a B7 (CD80/86) sulla DC matura. Dopo l’attivazione, il linfocita espone CTLA-4, che lega B7 con affinità molto maggiore spegnendo il segnale per evitare proliferazioni eccessive.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Cosa accade a un linfocita T naïve che riceve il Segnale 1 (MHC-TCR) su una cellula tissutale priva di B7 (assenza di Segnale 2)?',
      options: [
        'Si trasforma immediatamente in plasmacellula',
        'Entra in uno stato di non-responsività funzionale chiamato Anergia Clonale',
        'Innesca una degranulazione massiva di istamina',
        'Attiva la via lectinica del complemento'
      ],
      correctIndex: 1,
      explanation: 'L’assenza del Segnale 2 è un meccanismo chiave di tolleranza periferica: il linfocita T autoreattivo diventa anergico invece di attaccare il tessuto sano.'
    },
    quizOrale: {
      question: 'Confronta il meccanismo d’azione opposto dei farmaci Ipilimumab e Abatacept sull’asse CD28/CTLA-4.',
      modelAnswer:
        '**Ipilimumab** (anti-**CTLA-4**) blocca il freno nel **linfonodo**, liberando il legame **CD28-B7** per potenziare i linfociti T contro i **tumori**. **Abatacept/Belatacept** (**CTLA-4-Ig**) mimano il freno sequestrando **B7** sulle APC, bloccando la costimolazione nell’**artrite reumatoide** e nel **trapianto**.'
    }
  },

  'n3-calcineurin-il2': {
    concettoChiave: 'L’ingresso di Ca²⁺ attiva la Calcineurina che sblocca NFAT, accendendo il gene dell’IL-2 per l’espansione clonale.',
    fisiologiaBase:
      'L’aumento del calcio citosolico attiva la fosfatasi Calcineurina, che defosforila il fattore trascrizionale NFAT permettendogli di entrare nel nucleo. Insieme a NF-κB e AP-1, NFAT induce l’interleuchina-2 (IL-2) e la catena α del suo recettore (CD25), spingendo il clone T a proliferare rapidamente.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è il bersaglio molecolare di Tacrolimus e Ciclosporina A nella profilassi del rigetto d’organo?',
      options: [
        'La fosfatasi Calcineurina, impedendo la traslocazione nucleare di NFAT e la trascrizione di IL-2',
        'La tirosina chinasi BTK nei linfociti pre-B',
        'Il fattore C5 della cascata del complemento',
        'L’enzima AID nel centro germinativo'
      ],
      correctIndex: 0,
      explanation: 'Ciclosporina (via ciclofilina) e Tacrolimus (via FKBP12) inibiscono la Calcineurina bloccando la sintesi di IL-2 e l’espansione clonale T.'
    },
    quizOrale: {
      question: 'Perché il recettore dell’IL-2 passa da bassa ad alta affinità dopo l’attivazione del linfocita T e quali farmaci colpiscono questo asse?',
      modelAnswer:
        'Il T attivato sintetizza la catena **CD25 (IL-2Rα)**, che si unisce a β e γc creando il recettore trimerico ad **alta affinità** per la proliferazione autocrina. I farmaci colpiscono tre livelli: **Ciclosporina/Tacrolimus** (bloccano **Calcineurina → IL-2**), **Basiliximab** (blocca **CD25**) e **Sirolimus** (blocca **mTOR** a valle).'
    }
  },

  'n3-th-polarization': {
    concettoChiave: 'Il Segnale 3 (citochine della DC) accende specifici fattori trascrizionali che specializzano il T CD4+ in Th1, Th2, Th17 o Tfh.',
    fisiologiaBase:
      'Le citochine del microambiente attivano vie JAK-STAT e master regulators dedicati: IL-12 guida T-bet (Th1), IL-4 guida GATA-3 (Th2), TGF-β + IL-6/IL-23 guidano RORγt (Th17) e IL-6/IL-21 guidano Bcl-6 (Tfh). Ogni braccio coordina la cellula effettrice più adatta al tipo di patogeno.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale abbinamento tra sottopopolazione T Helper, fattore trascrizionale master e citochina effettrice è CORRETTO?',
      options: [
        'Th1 → GATA-3 → IL-4',
        'Th17 → RORγt → IL-17A / IL-22',
        'Th2 → T-bet → IFN-γ',
        'Tfh → FOXP3 → Perforina'
      ],
      correctIndex: 1,
      explanation: 'Th1 usa T-bet (IFN-γ), Th2 usa GATA-3 (IL-4/5/13), Th17 usa RORγt (IL-17/22), Tfh usa Bcl-6 (IL-21) e Treg usa FOXP3 (IL-10/TGF-β).'
    },
    quizOrale: {
      question: 'Riassumi la “bussola della polarizzazione Th”: citochina inducente, fattore master e bersaglio di Th1, Th2, Th17 e Tfh.',
      modelAnswer:
        '**Th1** (**IL-12** → **T-bet** → **IFN-γ**, attiva macrofagi contro microbi intracellulari); **Th2** (**IL-4** → **GATA-3** → **IL-4/5/13**, elminti e allergie); **Th17** (**TGF-β+IL-6/23** → **RORγt** → **IL-17/22**, recluta neutrofili contro funghi/batteri extracellulari); **Tfh** (**IL-6/21** → **Bcl-6** → aiuto ai B nel centro germinativo).'
    }
  },

  'nx-th1-axis': {
    concettoChiave: 'I linfociti Th1 armano i macrofagi M1 con IFN-γ e CD40L per distruggere batteri intracellulari come i micobatteri.',
    fisiologiaBase:
      'Contro patogeni che sopravvivono dentro i fagosomi (es. M. tuberculosis, Salmonella), i Th1 secernono IFN-γ e offrono CD40L al macrofago. Questo induce fusione fagolisosomiale, ossido nitrico (iNOS) e ROS; un difetto dell’asse IL-12/IFN-γ causa suscettibilità mendeliana ai micobatteri (MSMD).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale condizione clinica insorge in caso di difetto genetico del recettore per IL-12 (IL-12Rβ1) o per IFN-γ (IFNGR1)?',
      options: [
        'Infezioni gravi e disseminate da micobatteri atipici e vaccino BCG (MSMD)',
        'Anafilassi immediata da arachidi',
        'Angioedema ereditario da bradichinina',
        'Emoglobinuria parossistica notturna'
      ],
      correctIndex: 0,
      explanation: 'Il circuito positivo macrofago (IL-12) ↔ Th1 (IFN-γ) è indispensabile per contenere i micobatteri nei granulomi; la sua interruzione causa MSMD.'
    },
    quizOrale: {
      question: 'Come funziona il circuito di amplificazione reciproca tra macrofago e linfocita Th1 nella difesa dai micobatteri?',
      modelAnswer:
        'Il macrofago infetto secerne **IL-12**, che induce i T CD4+ a diventare **Th1** (**T-bet**). Il Th1 risponde con **IFN-γ** e contatto **CD40L-CD40**, polarizzando il macrofago in **M1** (alta **iNOS/NO**, **ROS** ed enzimi lisosomiali) capace di uccidere il micobatterio o confinarlo in un **granuloma**.'
    }
  },

  'n3-ctl-perforin': {
    concettoChiave: 'I linfociti T citotossici (CTL CD8+) uccidono selettivamente le cellule infette o tumorali per apoptosi mirata.',
    fisiologiaBase:
      'Dopo aver riconosciuto il peptide estraneo su MHC-I, il CTL polarizza i granuli litici sulla sinapsi e rilascia Perforina (che forma pori) e Granzimi (che attivano le caspasi/Bid). Un secondo meccanismo complementare usa il ligando FasL (CD95L) sul recettore di morte Fas della cellula bersaglio.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale emergenza iperinfiammatoria pediatrica è causata da mutazioni di Perforina (PRF1) che impediscono ai CTL/NK di eliminare le cellule bersaglio?',
      options: [
        'Linfoistiocitosi Emofagocitica Familiare (HLH) con tempesta di IFN-γ',
        'Sindrome di Bruton',
        'Malattia celiaca refrattaria',
        'Orticaria cronica spontanea'
      ],
      correctIndex: 0,
      explanation: 'Senza Perforina i CTL restano cronicamente agganciati alla cellula target secernendo enormi quantità di IFN-γ che iperattivano i macrofagi (emofagocitosi, ferritina elevatissima).'
    },
    quizOrale: {
      question: 'Quali sono i due meccanismi di uccisione dei CTL CD8+ e perché evitano di danneggiare le cellule sane circostanti?',
      modelAnswer:
        '1) Esocitosi direzionale di **Perforina** + **Granzima B** (attiva **Caspasi-3** e **Bid**); 2) Interazione **FasL-Fas (CD95)**. La precisione deriva dalla **sinapsi immunologica** focalizzata sul singolo complesso **MHC-I/peptide** e dalla morte per **apoptosi** pulita (non necrosi).'
    }
  },

  'nx-th2-th17-axis': {
    concettoChiave: 'Th2 combatte i parassiti extracellulari (eosinofili, muco, IgE), mentre Th17 difende le barriere da funghi e batteri (neutrofili).',
    fisiologiaBase:
      'I Th2 secernono IL-4 (switch IgE), IL-5 (reclutamento eosinofili) e IL-13 (muco e peristalsi espulsiva), ma in eccesso causano allergia e asma. I Th17 secernono IL-17 (richiamo neutrofili) e IL-22 (integrità epiteliale e peptidi antimicrobici), fondamentali contro Candida e S. aureus.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale citochina Th2 è selettivamente responsabile della maturazione e sopravvivenza degli eosinofili (bersaglio di Mepolizumab)?',
      options: [
        'IL-5',
        'IL-12',
        'IL-17A',
        'IFN-γ'
      ],
      correctIndex: 0,
      explanation: 'IL-5 controlla la linea eosinofila; IL-4 e IL-13 guidano switch IgE, rimodellamento e ipersecrezione mucosa (bloccate insieme da Dupilumab anti-IL-4Rα).'
    },
    quizOrale: {
      question: 'Quale sindrome clinica si manifesta quando manca la risposta Th17 (es. mutazione STAT3 / Sindrome di Giobbe)?',
      modelAnswer:
        'Il deficit di **STAT3** blocca il differenziamento **Th17** (**RORγt** → **IL-17/IL-22**), causando la **Sindrome da Iper-IgE (di Giobbe)**: **ascessi stafilococcici “freddi”** (senza adeguato reclutamento neutrofilo), **candidosi mucocutanea cronica**, eczema severo e IgE altissime.'
    }
  },

  'n3-cd40l-cd40': {
    concettoChiave: 'La stretta di mano CD40L (sul T helper) – CD40 (sul linfocita B) è l’interruttore che sblocca lo scambio di classe anticorpale.',
    fisiologiaBase:
      'Il linfocita B presenta su MHC-II il peptide dello stesso patogeno riconosciuto dal proprio BCR (riconoscimento associato). Il T helper gli fornisce il segnale CD40L-CD40 insieme alle citochine: solo così il B attiva l’enzima AID, abbandona le sole IgM e costruisce il Centro Germinativo.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale profilo anticorpale caratterizza la Sindrome da Iper-IgM X-linked (mutazione di CD40L / CD154)?',
      options: [
        'Assenza di tutti gli isotipi anticorpali comprese le IgM',
        'IgM normali o elevate, con assenza di IgG, IgA e IgE e suscettibilità a Pneumocystis jirovecii',
        'Aumento isolato di IgE con IgG normali',
        'Assenza selettiva di IgA con IgG normali'
      ],
      correctIndex: 1,
      explanation: 'Senza CD40L il B non fa switch isotipico né maturazione di affinità; inoltre manca l’attivazione dei macrofagi (anche essi CD40+), predisponendo a opportunisti come Pneumocystis.'
    },
    quizOrale: {
      question: 'Perché la Sindrome da Iper-IgM X-linked (deficit di CD40L) predispone anche a infezioni opportunistiche come Pneumocystis e Cryptosporidium?',
      modelAnswer:
        'Perché **CD40L** sui linfociti T attivati non stimola solo il **CD40** dei linfociti B (per **switch isotipico** e **Centro Germinativo**), ma anche il **CD40** di **macrofagi e dendritiche**, riducendo quindi sia la risposta umorale (**solo IgM**) sia l’immunità cellulo-mediata.'
    }
  },

  'nx-tfh-bmem': {
    concettoChiave: 'I linfociti T follicolari helper (Tfh, Bcl-6, IL-21) selezionano i cloni B migliori generando plasmacellule longeve e B memoria.',
    fisiologiaBase:
      'Grazie al recettore CXCR5, i Tfh entrano nel follicolo B e nella Zona Chiara del Centro Germinativo forniscono IL-21 e segnali di sopravvivenza solo ai linfociti B che catturano più antigene. I vincitori diventano plasmacellule a lunga vita (nel midollo osseo) o cellule B della memoria.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale coppia definisce il programma molecolare del linfocita T follicolare helper (Tfh) nel centro germinativo?',
      options: [
        'Fattore trascrizionale Bcl-6, recettore CXCR5 e citochina IL-21',
        'Fattore trascrizionale FOXP3 e perforina',
        'Fattore trascrizionale T-bet e rilascio di istamina',
        'Enzima PAD4 e integrina CD18'
      ],
      correctIndex: 0,
      explanation: 'CXCR5 guida il Tfh nel follicolo (verso CXCL13), Bcl-6 mantiene l’identità Tfh e IL-21 sostiene proliferazione e differenziamento plasmacellulare.'
    },
    quizOrale: {
      question: 'Che differenza c’è tra le plasmacellule a vita breve (extrafollicolari) e quelle a lunga vita originate dal Centro Germinativo?',
      modelAnswer:
        'I plasmablasti **extrafollicolari** producono rapidamente **IgM** a bassa affinità per tamponare l’infezione acuta. Dal **Centro Germinativo** (con aiuto **Tfh / IL-21**) nascono **plasmacellule longeve** (nicchia midollare, **IgG/IgA** ad alta affinità per anni) e **linfociti B memoria** pronti a riespandersi.'
    }
  },

  'n3-gc-aid': {
    concettoChiave: 'L’enzima AID guida nel Centro Germinativo sia l’Ipermutazione Somatica (affinità) sia lo Scambio di Classe (funzione).',
    fisiologiaBase:
      'Nella Zona Scura, AID introduce mutazioni puntiformi nella regione variabile del BCR (Ipermutazione Somatica); nella Zona Chiara sopravvivono solo i B che legano meglio l’antigene sulle cellule dendritiche follicolari (FDC). Inoltre AID ricombina la regione costante scegliendo IgG, IgA o IgE in base alle citochine.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale citochina indirizza lo scambio isotipico (CSR) dei linfociti B verso la produzione di IgA a livello mucosale?',
      options: [
        'TGF-β (insieme a BAFF/APRIL e acido retinoico)',
        'IL-4 da sola',
        'IFN-α',
        'C5a'
      ],
      correctIndex: 0,
      explanation: 'TGF-β guida lo switch verso IgA; IL-4/IL-13 guidano verso IgE; IFN-γ favorisce IgG opsonizzanti/fissanti il complemento.'
    },
    quizOrale: {
      question: 'Spiega il ciclo Zona Scura ↔ Zona Chiara del Centro Germinativo e il doppio ruolo dell’enzima AID.',
      modelAnswer:
        'Nella **Zona Scura** i centroblasti proliferano e l’enzima **AID** esegue l’**Ipermutazione Somatica (SHM)**; nella **Zona Chiara** i centrociti competono per l’antigene sulle **FDC** e per l’aiuto **Tfh** (selezione dell’alta affinità). **AID** media anche lo **Scambio di Classe (CSR)** della regione Fc (**IgM → IgG/IgA/IgE**).'
    }
  },

  'nx-ti-b1-mz': {
    concettoChiave: 'I linfociti B-1 e della Zona Marginale splenica rispondono subito ai polisaccaridi batterici senza aspettare i T helper.',
    fisiologiaBase:
      'Gli antigeni polisaccaridici ripetitivi (TI-2, come le capsule di Pneumococco o Meningococco) cross-linkano direttamente molti BCR attivando i B della Zona Marginale nella milza a produrre IgM rapide. Non creano però vera memoria finché non vengono legati a una proteina carrier (vaccini coniugati).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Perché i pazienti splenectomizzati e i bambini sotto i 2 anni sono particolarmente vulnerabili ai batteri capsulati (S. pneumoniae, N. meningitidis, H. influenzae)?',
      options: [
        'Per assenza o immaturità dei linfociti B della Zona Marginale splenica deputati alle risposte TI-2',
        'Per eccesso di linfociti Treg nel midollo osseo',
        'Per mutazione della Gasdermina D nei neutrofili',
        'Per iperespressione di CD55 e CD59 sugli eritrociti'
      ],
      correctIndex: 0,
      explanation: 'I B della Zona Marginale splenica sono la prima difesa contro i polisaccaridi capsulari; per proteggere i neonati si usano vaccini glicoconiugati che reclutano i T helper.'
    },
    quizOrale: {
      question: 'Come fa un vaccino glicoconiugato (es. anti-Pneumococco o anti-Hib) a superare il limite degli antigeni T-indipendenti nel lattante?',
      modelAnswer:
        'Il linfocita B riconosce con il BCR il **polisaccaride capsulare**, internalizza l’intero coniugato e presenta su **MHC-II** i peptidi della **proteina carrier** ai **T helper CD4+** (riconoscimento aptene-carrier). Così trasforma una risposta **TI-2** (solo IgM, no memoria) in una **T-dipendente** (**IgG ad alta affinità + memoria**).'
    }
  },

  // --------------------------------------------------------------------------
  // COMPARTIMENTO 5: COMPLEMENTO, RECETTORI Fc, MUCOSE & VACCINI (13 passi)
  // --------------------------------------------------------------------------
  'n4-c1q-c1inh': {
    concettoChiave: 'La Via Classica parte dal complesso C1q legato agli anticorpi IgM/IgG ed è tenuta a freno dall’inibitore C1-INH.',
    fisiologiaBase:
      'C1q aggancia una singola IgM pentamerica o almeno due IgG vicine sulla superficie microbica, attivando le proteasi C1r e C1s che tagliano C4 e C2 generando la C3-convertasi C4b2a. L’inibitore C1-INH spegne C1r/C1s e anche la callicreina plasmatica.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale mediatore causa gli attacchi di edema sottocutaneo e laringeo (senza orticaria) nell’Angioedema Ereditario da deficit di C1-INH?',
      options: [
        'Bradichinina (iperattivazione incontrollata del sistema della callicreina)',
        'Istamina rilasciata tramite IgE',
        'Interferone-γ',
        'Acido ipocloroso neutrofilo'
      ],
      correctIndex: 0,
      explanation: 'C1-INH frena sia C1r/C1s sia la callicreina: il suo deficit genera eccesso di bradichinina (non risponde ad antistaminici/cortisone; si tratta con Icatibant o C1-INH concentrato).'
    },
    quizOrale: {
      question: 'Perché il deficit di C1q si associa fortissimamente al Lupus Eritematoso Sistemico (LES), mentre il deficit di C1-INH causa Angioedema Ereditario?',
      modelAnswer:
        '**C1q** è essenziale per opsonizzare e ripulire i **corpi apoptotici**: senza C1q il DNA nucleare si accumula scatenando autoanticorpi (**LES** >90%). **C1-INH** frena invece **C1r/C1s** e la **callicreina**: il suo deficit libera **bradichinina** causando **Angioedema Ereditario** (C4 basso, C1q normale).'
    }
  },

  'nx-comp-lectin': {
    concettoChiave: 'La Via Lectinica riconosce zuccheri microbici (mannosio) con MBL e ficoline senza bisogno di anticorpi.',
    fisiologiaBase:
      'Proteine solubili simili a C1q (MBL e ficoline) si legano ai residui di mannosio esposti su batteri, funghi e virus, ma assenti sulle cellule umane sane. Attivano così le proteasi MASP-1 e MASP-2, che tagliano C4 e C2 convergendo sulla stessa C3-convertasi C4b2a della via classica.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale complesso enzimatico della Via Lectinica svolge il ruolo equivalente di C1r/C1s tagliando C4 e C2?',
      options: [
        'MASP-1 e MASP-2 (proteasi associate a MBL)',
        'Fattore B e Fattore D',
        'Caspasi-1 e Gasdermina D',
        'Lck e ZAP-70'
      ],
      correctIndex: 0,
      explanation: 'MBL/ficoline funzionano come C1q, mentre MASP-1/MASP-2 funzionano come C1r/C1s formando la C3-convertasi C4b2a già nelle prime ore dell’infezione.'
    },
    quizOrale: {
      question: 'In cosa coincidono e in cosa differiscono la Via Classica e la Via Lectinica del Complemento?',
      modelAnswer:
        'Differiscono nell’**innesco**: la Via Classica richiede **anticorpi (IgM/IgG)** legati da **C1q** (immunità adattativa), mentre la Via Lectinica è **anticorpo-indipendente** (**MBL/ficoline** su **mannosio** microbico + **MASP-1/2**). Entrambe convergono sulla stessa **C3-convertasi (C4b2a)**.'
    }
  },

  'n4-c3bbb-fh': {
    concettoChiave: 'La Via Alternativa è un amplificatore sempre acceso (tick-over) che distrugge i microbi ma risparmia il self grazie al Fattore H.',
    fisiologiaBase:
      'Nel plasma C3 si idrolizza spontaneamente a bassa velocità depositando C3b sulle superfici; sui microbi C3b lega il Fattore B (tagliato dal Fattore D) formando la C3-convertasi C3bBb, stabilizzata dalla Properdina. Sulle nostre cellule l’acido sialico recluta il Fattore H e il Fattore I, che inattivano subito C3b.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale sindrome renale microangiopatica è causata da mutazioni con perdita di funzione del Fattore H (freno della Via Alternativa)?',
      options: [
        'Sindrome Emolitico-Uremica atipica (SEUa)',
        'Agammaglobulinemia di Bruton',
        'Sindrome IPEX',
        'Dermatite allergica da contatto'
      ],
      correctIndex: 0,
      explanation: 'Senza il freno del Fattore H, la via alternativa resta accesa sull’endotelio glomerulare provocando emolisi microangiopatica, piastrinopenia e danno renale (SEUa).'
    },
    quizOrale: {
      question: 'Come distingue la Via Alternativa del complemento una superficie microbica da una cellula umana sana?',
      modelAnswer:
        'Il deposito di **C3b** (da **tick-over**) è casuale: sulle cellule umane ricche di **acido sialico**, il **Fattore H** si lega a C3b e recluta la proteasi **Fattore I** per inattivarlo. Sui microbi (privi di acido sialico), prevale l’assemblaggio della convertasi **C3bBb** stabilizzata dalla **Properdina** (loop di amplificazione).'
    }
  },

  'nx-comp-c3c5': {
    concettoChiave: 'Tutte e tre le vie convergono sul taglio di C3 e C5: nascono le opsonine (C3b) e le anafilotossine (C3a, C5a).',
    fisiologiaBase:
      'C3b riveste il batterio come un’etichetta (opsonizzazione) riconosciuta dal recettore CR1 dei fagociti per mangiarlo rapidamente. I frammenti solubili C3a e soprattutto C5a richiamano neutrofili e attivano i mastociti, mentre C5b avvia l’assemblaggio del poro litico terminale.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale frammento del complemento è la più potente anafilotossina e fattore chemiotattico per i neutrofili (bloccato dal farmaco Avacopan)?',
      options: [
        'C5a',
        'C3b',
        'C1q',
        'Fattore D'
      ],
      correctIndex: 0,
      explanation: 'C5a lega il recettore C5aR1 (CD88) attivando chemiotassi neutrofila, burst ossidativo e permeabilità vascolare (Avacopan è un antagonista orale di C5aR1 nelle vasculiti ANCA).'
    },
    quizOrale: {
      question: 'Riassumi le 3 funzioni biologiche generate a partire dal taglio di C3 e C5 nella cascata del complemento.',
      modelAnswer:
        '1) **Opsonizzazione & fagocitosi**: **C3b** (e iC3b) legati ai recettori **CR1/CR3**; 2) **Infiammazione & chemiotassi**: anafilotossine **C3a** e **C5a**; 3) **Lisi osmotica**: **C5b** avvia il complesso **MAC (C5b–C9)**. Un deficit di **C3** è il più grave perché abbatte tutte e tre le funzioni.'
    }
  },

  'n4-mac-cd55-cd59': {
    concettoChiave: 'Il complesso MAC (C5b–C9) perfora i batteri Gram-negativi, mentre CD55 e CD59 proteggono i nostri globuli rossi.',
    fisiologiaBase:
      'C5b recluta in sequenza C6, C7, C8 e molte subunità C9 creando un canale transmembrana (MAC) che lisa il patogeno (cruciale contro Neisseria). Le cellule umane espongono due freni ancorati via GPI: CD55 (DAF) smonta le convertasi e CD59 (Protectina) blocca la polimerizzazione di C9.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Cosa causa l’Emoglobinuria Parossistica Notturna (EPN) e quale farmaco blocca l’emolisi intravascolare?',
      options: [
        'Mutazione somatica di PIGA (perdita ancore GPI → assenza CD55/CD59); trattata con Eculizumab/Ravulizumab (anti-C5)',
        'Mutazione di BTK; trattata con Ibrutinib',
        'Mutazione di AIRE; trattata con steroidi topici',
        'Mutazione di RAG1; trattata con Plerixafor'
      ],
      correctIndex: 0,
      explanation: 'Senza ancora GPI (gene PIGA), gli eritrociti perdono CD55 e CD59 e vengono lisati dal MAC; Eculizumab blocca il taglio di C5 impedendo la formazione del MAC.'
    },
    quizOrale: {
      question: 'Quale infezione ricorrente deve far sospettare un deficit dei fattori terminali del complemento (C5–C9) o essere prevenuta prima di iniziare Eculizumab?',
      modelAnswer:
        'Infezioni invasive ricorrenti da **Neisseria** (**N. meningitidis** e **N. gonorrhoeae**), batteri Gram-negativi a parete sottile che dipendono dalla lisi da **MAC (C5b–C9)** per essere eliminati. Prima di prescrivere **Eculizumab/Ravulizumab** è obbligatoria la **vaccinazione antimeningococcica**.'
    }
  },

  'n4-fcgr3a-adcc': {
    concettoChiave: 'I recettori Fc attivatori (soprattutto FcγRIIIa / CD16a sulle NK) collegano gli anticorpi IgG alla distruzione cellulare (ADCC).',
    fisiologiaBase:
      'Quando le IgG1/IgG3 rivestono una cellula infetta da virus o una cellula tumorale, le loro code Fc vengono agganciate dal recettore FcγRIIIa (CD16a) sulle cellule NK (segnale ITAM). La NK si attiva subito rilasciando perforina e granzimi: è il meccanismo chiave di molti anticorpi antitumorali (Rituximab, Trastuzumab).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Perché gli anticorpi monoclonali glico-ingegnerizzati “afucosilati” (es. Obinutuzumab) uccidono più efficacemente le cellule tumorali?',
      options: [
        'Rimuovere il fucosio dalla regione Fc aumenta enormemente l’affinità per FcγRIIIa (CD16a) potenziando l’ADCC delle cellule NK',
        'Bloccano il recettore S1PR1 nel timo',
        'Impediscono il legame dell’anticorpo con il proprio antigene bersaglio',
        'Eliminano il legame con FcRn riducendo l’emivita a 2 ore'
      ],
      correctIndex: 0,
      explanation: 'L’afucosilazione della coda Fc potenzia l’interazione con CD16a sulle NK, amplificando la citotossicità cellulo-mediata anticorpo-dipendente (ADCC).'
    },
    quizOrale: {
      question: 'Spiega il meccanismo dell’ADCC (Antibody-Dependent Cellular Cytotoxicity) e cita un esempio farmacologico.',
      modelAnswer:
        'Nell’**ADCC** gli anticorpi **IgG1/IgG3** si legano con il Fab a un bersaglio cellulare (virus/tumore), mentre la coda **Fc** attiva il recettore **FcγRIIIa (CD16a)** (via **ITAM**) sulle **cellule NK**, inducendo il rilascio di **perforina e granzimi**. È sfruttata da **Rituximab/Obinutuzumab** (anti-CD20) e **Trastuzumab**.'
    }
  },

  'n4-fcgr2b-itim': {
    concettoChiave: 'FcγRIIB (CD32b) è l’unico recettore Fc inibitorio (ITIM): frena i linfociti B quando nel sangue ci sono già abbastanza IgG.',
    fisiologiaBase:
      'Quando un immunocomplesso (antigene + IgG) aggancia contemporaneamente il BCR e il recettore inibitorio FcγRIIB sullo stesso linfocita B, il motivo ITIM recluta la fosfatasi SHIP-1 spegnendo l’attivazione. È il meccanismo del feedback negativo anticorpale e della profilassi anti-RhD in gravidanza.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Come previene la malattia emolitica del neonato (MEN) la somministrazione di immunoglobuline anti-RhD alla madre Rh-negativa?',
      options: [
        'Rimuove i globuli rossi fetali Rh+ e co-aggancia BCR + FcγRIIB (ITIM) impedendo la sensibilizzazione dei linfociti B materni',
        'Distrugge tutti i linfociti T citotossici della madre',
        'Inibisce il trasporto placentare mediato da FcRn',
        'Blocca l’enzima PAD4 nei neutrofili'
      ],
      correctIndex: 0,
      explanation: 'Le IgG anti-RhD eliminano le emazie fetali prima della sensibilizzazione e attivano il freno inibitorio FcγRIIB (SHIP-1) sui linfociti B naïve materni.'
    },
    quizOrale: {
      question: 'Che cosa distingue FcγRIIB (CD32b) da tutti gli altri recettori Fcγ e quale ruolo clinico ha?',
      modelAnswer:
        '**FcγRIIB** è l’unico recettore Fcγ puramente **inibitorio**: contiene un motivo **ITIM** che recluta la fosfatasi **SHIP-1** bloccando il segnale del BCR. Regola il **feedback anticorpale** (sfruttato dalla profilassi **anti-RhD** e dalle **IVIG** ad alte dosi); un suo deficit favorisce l’**autoimmunità (LES)**.'
    }
  },

  'n4-fcrn-mabs': {
    concettoChiave: 'Il recettore FcRn salva le IgG dalla degradazione prolungandone l’emivita a 21 giorni e le trasporta dalla madre al feto.',
    fisiologiaBase:
      'Nelle vescicole endosomiali acide (pH 6,0) dell’endotelio, FcRn lega le IgG (e l’albumina) salvandole dal lisosoma e rilasciandole di nuovo nel sangue (pH 7,4). Nella placenta fa lo stesso portando le IgG materne al feto; bloccare FcRn abbatte rapidamente gli autoanticorpi patogeni.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è l’effetto terapeutico di un antagonista del recettore FcRn (es. Efgartigimod) nella Miastenia Gravis?',
      options: [
        'Impedisce il riciclo endosomiale delle IgG accelerando la degradazione degli autoanticorpi patogeni',
        'Aumenta l’emivita delle IgG patogene fino a 60 giorni',
        'Blocca la sintesi di IgM nei linfociti B-1',
        'Stimola la produzione di istamina mastocitaria'
      ],
      correctIndex: 0,
      explanation: 'Bloccando FcRn, gli autoanticorpi IgG (es. anti-AChR) non vengono riciclati ma degradati nei lisosomi, abbattendone rapidamente il titolo sierico (una “plasmaferesi farmacologica”).'
    },
    quizOrale: {
      question: 'Spiega come il pH controlla il funzionamento del recettore FcRn e quali due conseguenze fisiologiche fondamentali determina.',
      modelAnswer:
        '**FcRn** lega le **IgG** solo a **pH acido (6,0)** negli endosomi (salvandole dai lisosomi) e le rilascia a **pH fisiologico (7,4)** in membrana. Determina: 1) la lunga **emivita sierica delle IgG (~21 giorni)** (e dei mAb terapeutici); 2) il **trasferimento transplacentare** dell’immunità passiva al feto.'
    }
  },

  'n5-mcells-galt': {
    concettoChiave: 'Le Cellule M delle Placche di Peyer campionano gli antigeni dal lume intestinale e li consegnano alle DC sottostanti.',
    fisiologiaBase:
      'Prive di microvilli e strato denso di muco, le Cellule M (Microfold) trasportano per transcitosi batteri e antigeni alimentari dal lume dell’intestino verso la tasca basolaterale del GALT, dove le cellule dendritiche decidono se tollerare (cibo/commensali) o produrre IgA protettive.',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'Le Cellule M sono la porta d’ingresso sfruttata dai vaccini mucosali orali (Rotavirus, Polio orale Sabin, Colera) per indurre immunità locale sIgA, ma anche da patogeni enterici invasivi come Salmonella, Shigella e Poliovirus.',
    quizMcq: {
      question: 'Quale caratteristica strutturale permette alle Cellule M delle Placche di Peyer di campionare efficacemente gli antigeni luminali?',
      options: [
        'Assenza di glicocalice spesso e microvilli, con tasca basolaterale ricca di DC e linfociti',
        'Secrezione massiva di acido cloridrico',
        'Espressione esclusiva di Perforina e Granzima B',
        'Produzione diretta di C3-convertasi nel lume'
      ],
      correctIndex: 0,
      explanation: 'Le Cellule M fungono da “finestre” di transcitosi epiteliale che consegnano antigeni intatti alle APC della cupola sub-epiteliale del GALT.'
    },
    quizOrale: {
      question: 'Che ruolo svolgono le Cellule M nelle Placche di Peyer e perché sono sia un vantaggio difensivo sia un punto vulnerabile?',
      modelAnswer:
        'Le **Cellule M** eseguono **transcitosi** degli antigeni dal lume intestinale alle **DC del GALT** per avviare la risposta **sIgA** o la tolleranza orale. Mancando di muco e microvilli, sono però sfruttate come porta d’ingresso da patogeni come **Salmonella, Shigella, Yersinia** e **Poliovirus**.'
    }
  },

  'n5-homing-a4b7': {
    concettoChiave: 'Le dendritiche intestinali imprimono ai linfociti un “codice postale” (α4β7 + CCR9) usando l’Acido Retinoico.',
    fisiologiaBase:
      'Durante l’attivazione nel GALT e nei linfonodi mesenterici, le DC convertono la vitamina A in Acido Retinoico, che accende nei linfociti T e B l’integrina α4β7 e il recettore CCR9. Tornati nel sangue, questi linfociti riconoscono l’addressina MAdCAM-1 e la chemochina CCL25 rientrando esattamente nella mucosa intestinale.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Perché il farmaco Vedolizumab (anti-integrina α4β7) è così sicuro nelle malattie infiammatorie croniche intestinali (IBD) rispetto a Natalizumab (anti-α4)?',
      options: [
        'Blocca selettivamente il legame α4β7–MAdCAM-1 nell’intestino senza interferire con la sorveglianza immunitaria del SNC (α4β1–VCAM-1)',
        'Stimola la produzione di TNF-α nel colon',
        'Agisce solo sulle cellule NK del midollo osseo',
        'Depleta completamente i linfociti B circolanti'
      ],
      correctIndex: 0,
      explanation: 'Vedolizumab impedisce il traffico linfocitario solo verso la mucosa intestinale (MAdCAM-1), evitando il rischio di PML cerebrale tipico di Natalizumab.'
    },
    quizOrale: {
      question: 'Come avviene l’imprinting dell’homing intestinale e quale farmaco biologico sfrutta selettivamente questo meccanismo?',
      modelAnswer:
        'Le DC intestinali producono **Acido Retinoico** (da vitamina A), che induce nei linfociti **integrina α4β7** e **CCR9**. Questi legano rispettivamente **MAdCAM-1** e **CCL25** nell’intestino. **Vedolizumab** (anti-**α4β7**) blocca selettivamente questo rientro in **Crohn e Rettocolite Ulcerosa** senza immunosoppressione sistemica.'
    }
  },

  'n5-pigr-siga': {
    concettoChiave: 'Il recettore pIgR trasporta le IgA dimeriche nel muco come sIgA, neutralizzando i patogeni senza infiammare.',
    fisiologiaBase:
      'Le plasmacellule della lamina propria secernono IgA dimeriche unite dalla catena J. Il recettore poli-Ig (pIgR) sul lato basolaterale degli enterociti le trasporta al lume e lascia attaccato il componente secretorio, che protegge le sIgA dagli enzimi digestivi per realizzare l’esclusione immune.',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'Nel Deficit Selettivo di IgA (la più frequente immunodeficienza primaria) non si somministrano IgA sostitutive: il paziente può sviluppare anticorpi anti-IgA con rischio di anafilassi trasfusionale, richiedendo emocomponenti lavati o IgA-depleted.',
    quizMcq: {
      question: 'Quale rischio clinico acuto deve essere prevenuto durante una trasfusione in un paziente con Deficit Selettivo di IgA?',
      options: [
        'Reazione anafilattica grave mediata da anticorpi anti-IgA del ricevente (usare emocomponenti lavati/IgA-depleted)',
        'Rigetto cronico fibrotico dopo 5 anni',
        'Crisi di gotta da cristalli di urato',
        'Linfopenia selettiva dei soli T CD8+'
      ],
      correctIndex: 0,
      explanation: 'I soggetti con deficit assoluto di IgA possono produrre anticorpi anti-IgA che reagiscono violentemente contro le IgA presenti nel plasma o negli emocomponenti standard.'
    },
    quizOrale: {
      question: 'Perché le IgA secretorie (sIgA) proteggono l’intestino senza danneggiarlo e qual è la funzione del componente secretorio?',
      modelAnswer:
        'Le **sIgA** fanno **esclusione immune** (impediscono l’adesione dei microbi all’epitelio) senza attivare la via classica del complemento né scatenare infiammazione. Il **componente secretorio** (residuo del **pIgR** dopo transcitosi) le protegge dalle **proteasi digestive** e le ancora al muco.'
    }
  },

  'n5-microbiota-scfa': {
    concettoChiave: 'Il microbiota sano fermenta le fibre in acidi grassi a catena corta (butirrato), che inducono Treg e tolleranza orale.',
    fisiologiaBase:
      'I batteri commensali competono con i patogeni e producono metaboliti come il butirrato (SCFA). Il butirrato inibisce le istone deacetilasi (HDAC) favorendo il differenziamento di Treg intestinali (FOXP3+), il rafforzamento delle giunzioni strette epiteliali e la produzione di muco.',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'In clinica la disbiosi severa (come le infezioni ricorrenti da Clostridioides difficile) si tratta ripristinando l’ecologia microbica tramite Trapianto di Microbiota Fecale (FMT), prebiotici e strategie nutrizionali ad alto contenuto di fibre.',
    quizMcq: {
      question: 'In che modo il butirrato prodotto dal microbiota intestinale promuove la tolleranza mucosale?',
      options: [
        'Inibisce le HDAC favorendo l’espressione di FOXP3 e l’espansione dei linfociti Treg intestinali',
        'Attiva l’inflammasoma NLRP3 causando piroptosi degli enterociti',
        'Stimola il rilascio di istamina dai mastociti',
        'Distrugge il recettore pIgR sulla membrana basolaterale'
      ],
      correctIndex: 0,
      explanation: 'Gli SCFA (soprattutto butirrato) nutrono gli enterociti e agiscono epigeneticamente sui linfociti T inducendo Treg periferici (pTreg) antinfiammatori.'
    },
    quizOrale: {
      question: 'Cos’è la tolleranza orale e come collaborano Acido Retinoico, TGF-β e microbiota (SCFA) nel mantenerla?',
      modelAnswer:
        'La **tolleranza orale** è la soppressione attiva delle risposte infiammatorie contro antigeni alimentari e commensali. Le DC intestinali (con **TGF-β** e **Acido Retinoico**) insieme al **butirrato (SCFA)** del microbiota convertono i T naïve in **pTreg (FOXP3+)** che secernono **IL-10**.'
    }
  },

  'n5-vaccines-mrna': {
    concettoChiave: 'I vaccini simulano l’infezione in sicurezza per generare anticorpi neutralizzanti e memoria T/B prima del patogeno reale.',
    fisiologiaBase:
      'Un vaccino efficace fornisce sia l’antigene (Segnale 1) sia uno stimolo innato/adiuvante (Segnale 2). I vaccini a mRNA-LNP fanno produrre la proteina virale direttamente dentro le cellule (attivando sia MHC-I/CTL sia MHC-II/anticorpi), mentre i coniugati rendono T-dipendenti i polisaccaridi batterici.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Perché i vaccini vivi attenuati sono rigorosamente controindicati nei pazienti con immunodeficienze combinate gravi (SCID)?',
      options: [
        'Perché il microrganismo attenuato può replicarsi in modo incontrollato causando malattia disseminata letale',
        'Perché non contengono alcun antigene proteico',
        'Perché causano sempre la formazione di anticorpi anti-RhD',
        'Perché inattivano i vaccini a mRNA somministrati successivamente'
      ],
      correctIndex: 0,
      explanation: 'Senza immunità T funzionale (SCID, AIDS avanzato, forte immunosoppressione), anche ceppi attenuati come BCG, Morbillo-Parotite-Rosolia o Rotavirus possono causare infezione disseminata.'
    },
    quizOrale: {
      question: 'Quali vantaggi immunologici offrono i vaccini a mRNA-LNP rispetto a un semplice vaccino a subunità proteica?',
      modelAnswer:
        'L’**mRNA** tradotto nel citosol produce antigene **endogeno** (presentato su **MHC-I** ai **CTL CD8+**) e antigene secreto (presentato su **MHC-II** per **Tfh e anticorpi**); inoltre le **nanoparticelle lipidiche (LNP)** fungono da **adiuvante intrinseco** senza integrarsi nel genoma né usare patogeni vivi.'
    }
  },

  // --------------------------------------------------------------------------
  // TAVOLA 2 — ISOLA CLINICA 1: IPERSENSIBILITÀ I–IV (5 passi)
  // --------------------------------------------------------------------------
  'n6-type1-fceri': {
    concettoChiave: 'Nell’Ipersensibilità Tipo I l’allergene induce IgE che armano i mastociti su FcεRI; al secondo contatto scatta il crosslinking.',
    fisiologiaBase:
      'Nella prima fase (sensibilizzazione, asintomatica) l’epitelio libera TSLP/IL-33, i Th2 producono IL-4/IL-13 e i linfociti B sintetizzano IgE che si fissano saldamente al recettore FcεRI sui mastociti. Alla riesposizione, l’allergene fa ponte tra due IgE scatenando la degranulazione immediata.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Come agisce Omalizumab nel trattamento dell’asma allergico severo e dell’orticaria cronica?',
      options: [
        'Lega la regione Fc delle IgE circolanti impedendo loro di agganciarsi al recettore FcεRI dei mastociti',
        'Distrugge i linfociti B tramite legame a CD20',
        'Inibisce la ciclossigenasi piastrinica',
        'Stimola il rilascio di istamina per desensibilizzare rapidamente il paziente'
      ],
      correctIndex: 0,
      explanation: 'Omalizumab sequestra le IgE libere senza cross-linkare quelle già legate ai mastociti, causando nel tempo la riduzione dei recettori FcεRI.'
    },
    quizOrale: {
      question: 'Distinguere la fase di sensibilizzazione dalla fase di scatenamento nell’Ipersensibilità di Tipo I.',
      modelAnswer:
        'Nella **sensibilizzazione** (asintomatica) i **Th2 (IL-4/IL-13)** inducono **IgE** allergene-specifiche che rivestono i **mastociti** tramite **FcεRI**. Nello **scatenamento** (minuti), l’allergene provoca il **crosslinking** di due IgE adiacenti attivando **Lyn/Syk** e la degranulazione immediata.'
    }
  },

  'n6-mast-mediators': {
    concettoChiave: 'Il mastocita scatena due ondate: mediatori preformati in minuti (Istamina) e fase tardiva dopo ore (Leucotrieni, Eosinofili).',
    fisiologiaBase:
      'Entro pochi minuti la degranulazione libera Istamina e triptasi (vasodilatazione, edema, broncospasmo: shock anafilattico). Tra 4 e 12 ore dopo, leucotrieni (LTC4/D4/E4), prostaglandina D2 e citochine Th2 richiamano eosinofili sostenendo l’infiammazione cronica delle vie aeree.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è il farmaco salvavita di primissima scelta nello shock anafilattico?',
      options: [
        'Adrenalina intramuscolare (vasocostrizione α1, broncodilatazione β2 e blocco di ulteriore degranulazione)',
        'Antistaminico H1 per via orale da solo',
        'Montelukast per via orale',
        'Rituximab endovena'
      ],
      correctIndex: 0,
      explanation: 'L’Adrenalina IM è l’unico farmaco che inverte immediatamente sia l’ipotensione (α1) sia il broncospasmo/edema (β2) e innalza cAMP frenando i mastociti.'
    },
    quizOrale: {
      question: 'Qual è la differenza tra mediatori preformati e neosintetizzati nel mastocita e perché si dosa la triptasi sierica?',
      modelAnswer:
        'I **preformati** (**Istamina, triptasi, eparina**) agiscono in **minuti** (fase immediata); i **neosintetizzati** (**leucotrieni CysLT**, **PGD2**, **PAF**, **IL-4/5/13**) sostengono la **fase tardiva** (eosinofili, broncospasmo persistente). La **triptasi** ha emivita più lunga dell’istamina ed è il marker di laboratorio dell’**anafilassi**.'
    }
  },

  'n6-type2-cytotoxic': {
    concettoChiave: 'Nell’Ipersensibilità Tipo II anticorpi IgG/IgM colpiscono antigeni fissi su cellule o tessuti causando lisi o alterazione recettoriale.',
    fisiologiaBase:
      'Gli anticorpi si legano a un bersaglio immobilizzato su membrana o matrice (es. eritrociti, membrana basale glomerulare) attivando complemento/fagocitosi/ADCC. Nella variante non-citotossica modulano un recettore senza distruggere la cellula: lo stimolano (Graves) o lo bloccano (Miastenia Gravis).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale malattia autoimmune rappresenta l’esempio classico di Ipersensibilità di Tipo II con anticorpi STIMOLANTI il recettore?',
      options: [
        'Morbo di Graves (autoanticorpi anti-recettore del TSH → ipertiroidismo)',
        'Miastenia Gravis (blocco AChR)',
        'Malattia da Siero',
        'Dermatite allergica da nichel'
      ],
      correctIndex: 0,
      explanation: 'Nel Morbo di Graves le IgG mimano il TSH causando ipertiroidismo; nella Miastenia Gravis invece le IgG bloccano/degradano il recettore nicotinico AChR.'
    },
    quizOrale: {
      question: 'Distingui i tre sottomeccanismi dell’Ipersensibilità di Tipo II portando un esempio clinico per ciascuno.',
      modelAnswer:
        '1) **Opsonizzazione/fagocitosi o lisi da complemento**: **Anemia emolitica autoimmune**, **MEN Rh**, reazione trasfusionale ABO; 2) **Infiammazione da anticorpi fissi su matrice**: **Sindrome di Goodpasture** (anti-collagene IV); 3) **Disfunzione recettoriale**: **Morbo di Graves** (stimolante TSH-R) e **Miastenia Gravis** (bloccante AChR).'
    }
  },

  'n6-type3-ic': {
    concettoChiave: 'Nell’Ipersensibilità Tipo III immunocomplessi circolanti (Ag-Ab) precipitano nei piccoli vasi accendendo complemento e neutrofili.',
    fisiologiaBase:
      'Quando l’antigene è solubile e in leggero eccesso, si formano immunocomplessi medio-piccoli che sfuggono alla rimozione splenica e si depositano dove la pressione di filtrazione è alta (glomeruli, sinovia, venule cutanee). Attivano complemento (consumando C3/C4) e reclutano neutrofili causando vasculite.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale reperto di laboratorio aiuta a riconoscere una riacutizzazione attiva di danno da Immunocomplessi (Tipo III, es. nefrite lupica)?',
      options: [
        'Consumo dei fattori del complemento sierico (C3 e C4 ridotti)',
        'Aumento isolato di eosinofili con C3 e C4 elevati',
        'Test cutaneo della tubercolina positivo a 72 ore',
        'Assenza totale di linfociti B CD19+'
      ],
      correctIndex: 0,
      explanation: 'Il massivo deposito di immunocomplessi attiva la via classica del complemento consumando C3 e C4 nel siero.'
    },
    quizOrale: {
      question: 'Spiega la differenza fondamentale tra Ipersensibilità di Tipo II e di Tipo III rispetto alla sede dell’antigene.',
      modelAnswer:
        'Nel **Tipo II** l’antigene è **fisso** su una cellula o membrana basale (danno organo-specifico); nel **Tipo III** l’antigene è **solubile** nel circolo, quindi il danno dipende da dove si **depositano gli immunocomplessi** (**glomeruli, articolazioni, vasi cutanei** → **nefrite lupica, Malattia da Siero, reazione di Arthus**).'
    }
  },

  'n6-type4-celiac': {
    concettoChiave: 'L’Ipersensibilità Tipo IV è ritardata (48–72 ore) e priva di anticorpi: il danno è eseguito direttamente da linfociti T.',
    fisiologiaBase:
      'Richiede il reclutamento di linfociti T memoria nel tessuto (es. test di Mantoux, dermatite da nichel, rigetto acuto). Un modello chiave è la Celiachia: l’enzima tTG2 deamida la gliadina rendendola affine a HLA-DQ2/DQ8, attivando T CD4+ e linfociti intraepiteliali (IL-15) che distruggono i villi intestinali.',
    hasSpecificDrugs: false,
    clinicalManagementNote:
      'La terapia cardine della malattia celiaca è la dieta rigorosamente priva di glutine a vita (rimozione dell’antigene scatenante); sono in studio clinico inibitori orali della transglutaminasi tTG2 (es. ZED1227).',
    quizMcq: {
      question: 'Perché la deamidazione della gliadina operata dalla transglutaminasi tissutale (tTG2) è cruciale nella patogenesi della Celiachia?',
      options: [
        'Introduce cariche negative che permettono al peptide di incastrarsi perfettamente nelle tasche positive di HLA-DQ2 e HLA-DQ8',
        'Trasforma la gliadina in un anticorpo IgE',
        'Blocca la secrezione di IL-15 dagli enterociti',
        'Inattiva la cascata del complemento nella mucosa'
      ],
      correctIndex: 0,
      explanation: 'tTG2 converte glutammina in acido glutammico (carico negativamente), creando il legame ad alta affinità con HLA-DQ2/DQ8 che scatena la risposta T CD4+ e l’atrofia dei villi.'
    },
    quizOrale: {
      question: 'Quali sono i 4 sottotipi (Pichler IVa–IVd) dell’Ipersensibilità di Tipo IV e come si spiega la sierologia anti-tTG2 nella Celiachia?',
      modelAnswer:
        'Pichler distingue **IVa** (Th1 → macrofagi, es. Mantoux), **IVb** (Th2 → eosinofili, es. DRESS), **IVc** (CTL CD8+ → apoptosi, es. Stevens-Johnson) e **IVd** (Th17 → neutrofili, es. pustolosi). Nella **Celiachia**, i B anti-tTG2 internalizzano il complesso **gliadina-tTG2** ricevendo aiuto dai T anti-gliadina (meccanismo **aptene-carrier**).'
    }
  },

  // --------------------------------------------------------------------------
  // ISOLA CLINICA 2: TOLLERANZA & AUTOIMMUNITÀ (3 passi)
  // --------------------------------------------------------------------------
  'n7-treg-foxp3': {
    concettoChiave: 'I linfociti T regolatori (CD4+ CD25+ FOXP3+) spengono i cloni autoreattivi fuggiti dal timo mantenendo la pace periferica.',
    fisiologiaBase:
      'I Treg agiscono con 4 armi: secernono citochine soppressive (IL-10, TGF-β), sequestrano l’IL-2 grazie all’alta espressione di CD25 affamando i T effettori, e strappano fisicamente le molecole B7 dalle APC tramite CTLA-4 (trans-endocitosi).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale grave sindrome autoimmune neonatale X-linked deriva dalla mutazione del gene FOXP3?',
      options: [
        'Sindrome IPEX (enteropatia severa, diabete tipo 1 neonatale ed eczema)',
        'Sindrome ALPS',
        'Malattia Granulomatosa Cronica',
        'Sindrome di Bruton'
      ],
      correctIndex: 0,
      explanation: 'FOXP3 è il fattore trascrizionale master dei Treg: la sua perdita causa poliautoimmunità precoce letale (IPEX).'
    },
    quizOrale: {
      question: 'Con quali meccanismi i linfociti Treg (FOXP3+) inibiscono i linfociti T effettori autoreattivi?',
      modelAnswer:
        '1) Citochine antinfiammatorie (**IL-10, TGF-β, IL-35**); 2) Consumo competitivo di **IL-2** tramite alta espressione di **CD25**; 3) **CTLA-4** costitutivo che rimuove **B7** dalle APC (**trans-endocitosi**); 4) Produzione di **adenosina** immunosoppressiva (**CD39/CD73**).'
    }
  },

  'n7-fas-aicd': {
    concettoChiave: 'La via Fas (CD95) – FasL elimina per apoptosi i linfociti cronicamente stimolati dal self (morte indotta da attivazione, AICD).',
    fisiologiaBase:
      'Quando un linfocita T o B viene stimolato ripetutamente da un antigene self abbondante, co-esprime il recettore di morte Fas e il suo ligando FasL. Il legame assembla il complesso DISC attivando la Caspasi-8 e inducendo il suicidio apoptotico controllato del clone pericoloso.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale popolazione linfocitaria anomala nel sangue periferico è il marker diagnostico della Sindrome ALPS (mutazione di Fas/CD95)?',
      options: [
        'Linfociti T αβ doppio-negativi (CD3+ CD4− CD8−) accompagnati da linfoadenopatia, splenomegalia e citopenie autoimmuni',
        'Assenza completa di linfociti B CD19+',
        'Eccesso di mastociti circolanti',
        'Aumento isolato di cellule M nel sangue'
      ],
      correctIndex: 0,
      explanation: 'La mancata apoptosi via Fas/FasL accumula linfociti T αβ doppio-negativi e cloni autoreattivi (Sindrome Linfoproliferativa Autoimmune, ALPS).'
    },
    quizOrale: {
      question: 'Metti a confronto le 3 sindromi autoimmuni monogeniche d’esame: APECED, IPEX e ALPS.',
      modelAnswer:
        '**APECED (APS-1)** = mutazione **AIRE** (salta la tolleranza centrale timica → endocrinopatie + candidosi); **IPEX** = mutazione **FOXP3** (mancano i **Treg** → diabete/enteropatia neonatali); **ALPS** = mutazione **Fas/FasL** (salta l’apoptosi periferica **AICD** → splenomegalia, citopenie e **T doppio-negativi**).'
    }
  },

  'n7-les-xist': {
    concettoChiave: 'Nel LES la mancata pulizia dei detriti nucleari (e NETs) accende i TLR7/9 generando autoanticorpi anti-dsDNA e una firma IFN-I.',
    fisiologiaBase:
      'Difetti di clearance apoptotica (es. deficit C1q) espongono DNA e RNA propri ai linfociti B e alle dendritiche plasmacitoidi (pDC), che inondano l’organismo di Interferoni-I. La forte prevalenza femminile (9:1) coinvolge la fuga di TLR7 dall’inattivazione del cromosoma X e gli autoantigeni del complesso XIST.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quali cellule innate sono la fonte principale della “firma Interferone di Tipo I” nel Lupus Eritematoso Sistemico (LES)?',
      options: [
        'Cellule Dendritiche Plasmacitoidi (pDC) attivate da immunocomplessi nucleari via TLR7/TLR9',
        'Eosinofili mucosali',
        'Cellule epiteliali corticali del timo (cTEC)',
        'Eritrociti privi di CD59'
      ],
      correctIndex: 0,
      explanation: 'Le pDC internalizzano immunocomplessi DNA/RNA-IgG attivando TLR7/TLR9 e rilasciando massicce quantità di IFN-α/β (bersaglio di Anifrolumab anti-IFNAR1).'
    },
    quizOrale: {
      question: 'Quali sono i pilastri patogenetici del LES e perché colpisce le donne con un rapporto 9:1?',
      modelAnswer:
        'Nel **LES** si sommano mancata clearance di **corpi apoptotici/NETs** → attivazione **TLR7/9** su **pDC** → **firma IFN-I** → autoanticorpi (**ANA, anti-dsDNA, anti-Sm**) → danno da **immunocomplessi (Tipo III)**. Il bias femminile dipende dalla doppia dose di **TLR7** sul cromosoma X (escape dall’inattivazione) e dal complesso ribonucleoproteico **XIST**.'
    }
  },

  // --------------------------------------------------------------------------
  // ISOLA CLINICA 3: TRAPIANTI, GENETICA HLA & IMMUNOSOPPRESSORI (2 passi)
  // --------------------------------------------------------------------------
  'n7-allorecognition': {
    concettoChiave: 'I linfociti del ricevente riconoscono l’organo trapiantato per Via Diretta (rigetto acuto) o Indiretta (rigetto cronico).',
    fisiologiaBase:
      'Nella Via Diretta i T del ricevente agganciano direttamente l’MHC estraneo intatto sulle cellule dendritiche del donatore migrate dall’organo (reazione rapidissima e massiccia). Nella Via Indiretta le APC del ricevente catturano e processano l’HLA del donatore come un antigene esogeno, guidando anticorpi e danno cronico.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale via di alloriconoscimento è la principale responsabile del rigetto cellulare acuto nelle prime settimane dopo il trapianto?',
      options: [
        'Via Diretta (riconoscimento diretto dell’MHC intatto del donatore sulle APC passeggeri del graft)',
        'Esclusivamente la via alternativa del complemento senza linfociti T',
        'La via delle IgA secretorie intestinali',
        'La selezione positiva timica'
      ],
      correctIndex: 0,
      explanation: 'Una quota enorme di linfociti T (1–10%) cross-reagisce direttamente con le molecole MHC allogeniche sulle APC del donatore, innescando il rigetto acuto precoce.'
    },
    quizOrale: {
      question: 'Confronta Via Diretta e Via Indiretta di alloriconoscimento nel trapianto d’organo e collegale ai farmaci immunosoppressori standard.',
      modelAnswer:
        'La **Via Diretta** (T del ricevente su **MHC intatto del donatore**) è potente ma transitoria e guida il **rigetto acuto**; la **Via Indiretta** (APC del ricevente presentano peptidi HLA estranei ai **T CD4+**) dura per tutta la vita dell’organo guidando **anticorpi e rigetto cronico**. Si controllano con triplice terapia: **Tacrolimus (CNI)** + **Micofenolato** + **Corticosteroidi**.'
    }
  },

  'n7-rejection-gvhd': {
    concettoChiave: 'Il rigetto segue 3 finestre temporali (Iperacuto, Acuto, Cronico); nel trapianto di midollo avviene l’inverso (GvHD).',
    fisiologiaBase:
      'Il rigetto Iperacuto (minuti) è causato da anticorpi preformati (trombosi da complemento); l’Acuto (settimane) da CTL CD8+ o anticorpi de novo (depositi C4d); il Cronico (anni) da arteriosclerosi fibrotica. Nell’HSCT allogenico sono invece i T del donatore ad attaccare l’ospite (GvHD su cute, fegato, intestino), ma eliminano anche la leucemia (effetto GvL).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale marcatore istologico sui capillari peritubulari renali è l’impronta diagnostica del Rigetto Acuto Anticorpo-Mediato (ABMR)?',
      options: [
        'Deposizione lineare di C4d (frammento del complemento)',
        'Accumulo di cristalli di urato monosodico',
        'Presenza di Cellule M epiteliali',
        'Assenza di CD55 sugli eritrociti'
      ],
      correctIndex: 0,
      explanation: 'C4d si lega covalentemente all’endotelio quando gli anticorpi anti-HLA del donatore attivano la via classica del complemento, lasciando una traccia stabile alla biopsia.'
    },
    quizOrale: {
      question: 'Differenzia i 3 tipi di rigetto per tempistica/meccanismo e spiega il paradosso GvHD vs GvL nel trapianto di midollo.',
      modelAnswer:
        '**Iperacuto** (minuti: **Ab preformati ABO/HLA** → trombosi, evitato col **Crossmatch**); **Acuto** (settimane: **CTL CD8+** o Ab de novo con **C4d+**); **Cronico** (anni: **fibrosi/arteriosclerosi**). Nel midollo (**HSCT**), i T del donatore causano **GvHD** (rash, ittero, diarrea), ma garantiscono l’effetto antitumorale **Graft-versus-Leukemia (GvL)**.'
    }
  },

  // --------------------------------------------------------------------------
  // ISOLA CLINICA 4: ONCOLOGIA (CHECKPOINT & CAR-T) + PID & HIV (5 passi)
  // --------------------------------------------------------------------------
  'n8-immunoediting-tme': {
    concettoChiave: 'Il rapporto tra sistema immunitario e tumore evolve nelle 3 “E”: Eliminazione, Equilibrio ed Evasione.',
    fisiologiaBase:
      'All’inizio CTL e NK distruggono le cellule trasformate (Eliminazione); i cloni più resistenti restano dormienti (Equilibrio) fino a selezionare varianti che perdono MHC-I, attirano Treg/MDSC nel microambiente tumorale (TME) ed espongono PD-L1 (Evasione).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale tra i seguenti meccanismi consente a un tumore di entrare nella fase di “Evasione” immunologica?',
      options: [
        'Perdita di MHC-I / β2-microglobulina, secrezione di TGF-β/VEGF e iperespressione di PD-L1',
        'Aumento massivo di presentazione antigenica con alta espressione di B7',
        'Attivazione spontanea dell’inflammasoma NLRP3 contro sé stesso',
        'Produzione di perforina e granzimi da parte delle cellule neoplastiche'
      ],
      correctIndex: 0,
      explanation: 'Il tumore sfugge nascondendo l’MHC-I, reclutando cellule soppressive (Treg, MDSC, macrofagi M2) e attivando i checkpoint inibitori sui linfociti infiltranti.'
    },
    quizOrale: {
      question: 'Spiega le 3 fasi dell’Immunoediting tumorale e come il microambiente tumorale (TME) spegne i linfociti infiltranti.',
      modelAnswer:
        '1) **Eliminazione** (immunosorveglianza attiva di CTL/NK); 2) **Equilibrio** (pressione selettiva darwiniana sui cloni tumorali); 3) **Evasione** (clinicamente manifesta). Il **TME** sopprime i T reclutando **Treg, MDSC, macrofagi M2**, secernendo **TGF-β, IL-10, VEGF** e consumando nutrienti (**IDO/triptofano**).'
    }
  },

  'n8-pd1-pdl1': {
    concettoChiave: 'L’asse PD-1 / PD-L1 esaurisce i linfociti T dentro il tumore; gli anticorpi anti-PD-1 tolgono il freno riattivando l’attacco.',
    fisiologiaBase:
      'Nei tessuti periferici i T attivati esprimono il recettore inibitorio PD-1; molti tumori esprimono PD-L1 per indurre l’esaurimento (exhaustion) dei CTL tramite la fosfatasi SHP-2. Farmaci come Pembrolizumab e Nivolumab bloccano questo freno direttamente nel letto tumorale.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è la principale differenza anatomica e funzionale tra il blocco di CTLA-4 (Ipilimumab) e il blocco di PD-1 (Pembrolizumab/Nivolumab)?',
      options: [
        'Anti-CTLA-4 agisce nel linfonodo durante il priming; anti-PD-1 agisce nel tessuto tumorale riattivando i CTL esausti',
        'Anti-PD-1 agisce solo nel midollo osseo sui precursori B',
        'Anti-CTLA-4 blocca esclusivamente le cellule NK nel sangue',
        'Entrambi sono inibitori del complemento C5'
      ],
      correctIndex: 0,
      explanation: 'CTLA-4 regola il priming iniziale nel linfonodo (fase precoce), mentre PD-1/PD-L1 frena la fase effettrice periferica nel microambiente tumorale.'
    },
    quizOrale: {
      question: 'Come funzionano gli Immune Checkpoint Inhibitors (anti-PD-1 / anti-CTLA-4) e quale categoria di effetti collaterali tipici possono causare?',
      modelAnswer:
        'Rimuovono i freni fisiologici **CTLA-4** (priming nel **linfonodo**) e **PD-1/PD-L1** (fase effettrice nel **tumore**, blocco della fosfatasi **SHP-2**). Abbassando la tolleranza periferica, causano **irAE (eventi avversi immuno-mediati)**: **colite, tiroidite, polmonite, epatite e ipofisite autoimmuni**.'
    }
  },

  'n8-cart-crs': {
    concettoChiave: 'I linfociti CAR-T sono T del paziente ingegnerizzati con un recettore chimerico che uccide il tumore senza bisogno di MHC.',
    fisiologiaBase:
      'Il recettore CAR unisce un frammento anticorpale (scFv, es. anti-CD19 nelle leucemie/linfomi B) ai domini segnalatori CD3ζ + costimolatore (CD28 o 4-1BB). L’espansione esplosiva in vivo può scatenare la Sindrome da Rilascio Citochinico (CRS, dominata da IL-6) e neurotossicità (ICANS).',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Qual è l’antidoto biologico mirato per la Sindrome da Rilascio Citochinico (CRS) indotta da terapia CAR-T?',
      options: [
        'Tocilizumab (anticorpo monoclonale anti-recettore dell’IL-6)',
        'Omalizumab (anti-IgE)',
        'Plerixafor (anti-CXCR4)',
        'Icatibant (anti-bradichinina)'
      ],
      correctIndex: 0,
      explanation: 'La CRS è amplificata dall’IL-6 prodotta dai macrofagi attivati: Tocilizumab (anti-IL-6R) spegne febbre, ipotensione e ipossia senza uccidere le cellule CAR-T.'
    },
    quizOrale: {
      question: 'Come è costruito un recettore CAR di seconda generazione, perché supera l’evasione tumorale basata su MHC-I e quali tossicità causa?',
      modelAnswer:
        'Combina un **scFv anticorpale** (riconosce antigeni di superficie come **CD19** in modo **MHC-indipendente**) con **CD3ζ** (Segnale 1) e **CD28 o 4-1BB** (Segnale 2). Le tossicità principali sono **CRS** (trattata con **Tocilizumab** anti-IL-6R), **ICANS** (neurotossicità → **Desametasone/Anakinra**) e **aplasia B**.'
    }
  },

  'n8-scid-trec': {
    concettoChiave: 'Le SCID sono emergenze pediatriche per assenza di linfociti T funzionali, identificabili alla nascita con lo screening TREC.',
    fisiologiaBase:
      'Mutazioni di geni essenziali per lo sviluppo T (catena γc/IL2RG X-linked, ADA, RAG1/2) bloccano sia l’immunità cellulare sia l’aiuto ai linfociti B. Il test neonatale sui TREC (anelli di DNA prodotti durante il riarrangiamento TCR nel timo) individua i neonati prima che insorgano infezioni fatali.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Cosa misura il test di screening neonatale TREC per individuare precocemente la SCID?',
      options: [
        'I circoli di escissione del DNA generati nel timo durante il riarrangiamento del TCR (indice di nuovi linfociti T naïve)',
        'Il livello sierico di IgE totali',
        'La concentrazione di istamina nel cordone ombelicale',
        'L’attività del complemento C1-INH'
      ],
      correctIndex: 0,
      explanation: 'Se il timo non produce nuovi linfociti T naïve, i TREC sul cartoncino di Guthrie risultano assenti o bassissimi, permettendo un trapianto HSCT salvavita precoce.'
    },
    quizOrale: {
      question: 'Spiega le 3 principali varianti fenotipiche di SCID (T/B/NK) e perché il difetto di catena γc (IL2RG) elimina anche le cellule NK.',
      modelAnswer:
        '1) **SCID X-linked (IL2RG / γc)**: **T⁻B⁺NK⁻** perché γc è condivisa dai recettori di **IL-7** (sviluppo T) e **IL-15** (sviluppo NK); 2) **Deficit RAG1/2**: **T⁻B⁻NK⁺** (salta V(D)J); 3) **Deficit ADA**: **T⁻B⁻NK⁻** (accumulo metaboliti tossici dATP). Screening con **TREC**; cura con **HSCT** o **terapia genica**.'
    }
  },

  'n8-hiv-nef': {
    concettoChiave: 'HIV-1 infetta e distrugge progressivamente i linfociti T CD4+ usando gp120 (CD4 + CCR5/CXCR4), fino allo stadio AIDS (<200/μL).',
    fisiologiaBase:
      'Il virus entra nei T CD4+ e nei macrofagi tramite CD4 e un corecettore (CCR5 in fase iniziale, CXCR4 in fase avanzata). La proteina virale Nef internalizza MHC-I per eludere i CTL CD8+, mentre i T CD4+ non produttivi muoiono massivamente per piroptosi (Caspasi-1) esaurendo il tessuto linfoide intestinale.',
    hasSpecificDrugs: true,
    quizMcq: {
      question: 'Quale mutazione umana conferisce resistenza naturale all’infezione da ceppi R5-tropici di HIV-1?',
      options: [
        'Delezione omozigote CCR5-Δ32 (assenza del corecettore CCR5 sulla membrana)',
        'Mutazione del gene AIRE',
        'Mutazione del gene PIGA',
        'Delezione del recettore FcRn'
      ],
      correctIndex: 0,
      explanation: 'I soggetti CCR5-Δ32 omozigoti non esprimono CCR5 in membrana; questo meccanismo è mimato dal farmaco antiretrovirale Maraviroc.'
    },
    quizOrale: {
      question: 'Descrivi l’ingresso cellulare di HIV-1, il ruolo della proteina Nef nell’evasione immune e il meccanismo principale di perdita dei T CD4+.',
      modelAnswer:
        '**gp120** lega **CD4** e il corecettore **CCR5** (o **CXCR4**), permettendo a **gp41** la fusione. **Nef** degrada **MHC-I** (evasione CTL) e **CD4**. La maggior parte dei CD4+ (soprattutto nel **GALT**) muore per **piroptosi** (sensore IFI16 → **Caspasi-1**). Sotto **200 CD4+/μL** compaiono opportunisti (**AIDS**), prevenuti dalla terapia **ART**.'
    }
  }
};
