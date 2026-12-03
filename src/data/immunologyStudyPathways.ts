/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * ATLANTE DIDATTICO ANIMATO — 12 PERCORSI COMPLETI DI STUDIO (100% DEI 9 CAPITOLI)
 * Ogni percorso combina:
 * - Zone anatomiche / funzionali di sfondo (es. Barriera -> Linfonodo; 3 Colonne Complemento)
 * - Illustrazioni biologiche cellulari SVG (via BioCellIllustrations)
 * - Frecce concettuali leggibili come frasi (verbi d'azione)
 * - Box testuali & mnemonici integrati direttamente sulla tavola (con termini mascherabili per Ripasso Attivo)
 * - Sequenza guidata passo-passo (Play/Pausa) sincronizzata con narrazione didattica
 */

import {
  CIRCUIT_NODES,
  CIRCUIT_EDGES,
  CircuitNode,
  CircuitEdge
} from './immunologyCircuitData';

export interface PathwayZone {
  id: string;
  title: string;
  subtitle?: string;
  x: number;
  y: number;
  width: number;
  height: number;
  tone: 'emerald' | 'indigo' | 'amber' | 'rose' | 'purple' | 'teal' | 'sky' | 'slate';
}

export interface PathwayStudyNote {
  id: string;
  variant: 'explanation' | 'mnemonic' | 'cytokines' | 'legend';
  title: string;
  /** Testo con eventuali segmenti tra doppie parentesi quadre [[termine]] mascherabili in modalità Ripasso Attivo */
  body: string;
  x: number;
  y: number;
  width: number;
}

export interface PathwayGuidedStep {
  stepNumber: number;
  title: string;
  narrative: string;
  focusNodeIds: string[];
  focusEdgeIds: string[];
  focusNoteIds?: string[];
}

export interface StudyPathwayDefinition {
  id: string;
  number: number; // 1..12
  title: string;
  shortTitle: string;
  subtitle: string;
  examFocus: string;
  chaptersCovered: string; // es. "Cap. I · II · III"
  chaptersInvolved: number[];
  boardWidth: number;
  boardHeight: number;
  zones: PathwayZone[];
  nodeIds: string[];
  layout: Record<string, { x: number; y: number }>;
  /** Archi espliciti del percorso (se omessi, usa tutti gli archi fra i nodeIds) */
  edgeIds?: string[];
  /** Etichette concettuali leggibili come frasi per gli archi di questo percorso */
  edgeVerbs?: Record<string, string>;
  studyNotes: PathwayStudyNote[];
  guidedSteps: PathwayGuidedStep[];
}

// ============================================================================
// 1. NODI SUPPLEMENTARI AD ALTO RENDIMENTO (PER COPERTURA 100% CAP. 0 -> VIII)
// ============================================================================

export const EXTRA_STUDY_NODES: CircuitNode[] = [
  {
    id: 'nx-barrier-amps',
    chapterId: 1,
    code: 'BARRIERA · AMPs',
    label: 'Barriera Epiteliale, Peptidi AMPs & Effetto Bystander',
    subtitle: 'Giunzioni strette, defensine, DAMPs e allarme tissutale',
    category: 'organ',
    x: 60,
    y: 40,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.0',
      sectionTitle: 'Barriere Epiteliali & Peptidi (AMPs)',
      lessonNumber: 1,
      sectionId: 'sec-1-barriere'
    },
    quizMatch: {
      keywords: ['barriera', 'defensine', 'catelicidine', 'LL-37', 'DAMP', 'PAMP', 'lisozima', 'epitelio', 'bystander'],
      lessonNumbers: [1]
    },
    mechanism: {
      summary: 'Cute e mucose formano la prima barriera fisico-chimica (tight junctions, muco, pH acido, lisozima e peptidi antimicrobici cationici come α/β-defensine e catelicidina LL-37). Quando un patogeno supera l’epitelio, le cellule danneggiate rilasciano DAMPs (HMGB1, ATP, acido urico) che attivano macrofagi residenti, fibroblasti e pDC (effetto Bystander).',
      domainsAndActors: ['Giunzioni strette (Claudine / Occludine)', 'α/β-Defensine & Catelicidina LL-37', 'Lisozima & Lattoferrina', 'DAMPs (HMGB1, ATP, DNA libero)'],
      kinasesAndTFs: ['Attivazione PRR su cellule residenti', 'Segnale allarmine epiteliali (IL-33, TSLP, IL-25)'],
      cytokinesAndMediators: ['IFN-I (da pDC)', 'Chemochine reclutanti (CCL2, CXCL8)', 'TNF-α / IL-1β / IL-6']
    },
    knockout: {
      geneOrTarget: 'Filaggrina / Difetto defensine o fibrosi cistica (CFTR)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Dermatite Atopica / Infezioni mucosali ricorrenti (es. Pseudomonas in FC)',
      downstreamShortCircuit: 'La rottura della barriera facilita la penetrazione di allergeni e batteri, cronicizzando il rilascio di allarmine epiteliali (TSLP/IL-33) e infiammazione tissutale.',
      labSignature: 'Aumentata permeabilità epiteliale, colonizzazione S. aureus / P. aeruginosa, IgE elevate in deficit filaggrina',
      oralExamPearl: 'Le defensine e LL-37 sono peptidi cationici anfipatici che perforano elettrostaticamente le membrane batteriche ricche di lipidi anionici risparmiando il colesterolo eucariotico!'
    },
    drugs: [
      {
        name: 'Tezepelumab',
        drugClass: 'Anticorpo monoclonale anti-TSLP',
        action: 'Neutralizza l’allarmina epiteliale TSLP a monte della cascata infiammatoria',
        clinicalEffect: 'Riduce riacutizzazioni nell’asma grave indipendentemente dal fenotipo eosinofilico.'
      }
    ]
  },
  {
    id: 'nx-dc-migration',
    chapterId: 1,
    code: 'DC · CCR7',
    label: 'Cellula Dendritica (DC): Maturazione & Migrazione',
    subtitle: 'Cattura PAMP/DAMP → Switch CCR7 → Ingresso nel Linfonodo',
    category: 'sensor',
    x: 340,
    y: 40,
    manualLink: {
      chapterRoman: 'I',
      sectionCode: '1.1',
      sectionTitle: 'Sensori PRR & Ponte Innata-Adattativa',
      lessonNumber: 1,
      sectionId: 'sec-1-prr'
    },
    quizMatch: {
      keywords: ['dendritica', 'DC', 'CCR7', 'CCL19', 'CCL21', 'maturazione', 'B7', 'CD80', 'CD86', 'linfonodo'],
      lessonNumbers: [1, 10, 12]
    },
    mechanism: {
      summary: 'La DC immatura nei tessuti periferici cattura l’antigene per macropinocitosi/fagocitosi. Il legame PAMP/DAMP sui suoi PRR (potenziato da IFN-I e citochine dei macrofagi residenti) induce maturazione: spegne l’endocitosi, sovraesprime MHC-I/II e B7 (CD80/CD86) ed esprime CCR7 per migrare via linfatici afferenti verso la zona T del linfonodo (ricca di CCL19/CCL21).',
      domainsAndActors: ['PRR (TLR, CLR, NLR)', 'Recettore chemochinico CCR7', 'Molecole MHC-I & MHC-II stabilizzate', 'Costimolatori B7-1 (CD80) / B7-2 (CD86)'],
      kinasesAndTFs: ['MyD88/TRIF → NF-κB / IRF', 'Up-regolazione CCR7 e perdita E-caderina'],
      cytokinesAndMediators: ['IL-12 (polarizza Th1)', 'IL-6 / IL-23 (polarizza Th17)', 'IL-10 / TGF-β (DC tollerogeniche)']
    },
    knockout: {
      geneOrTarget: 'Assenza segnale PAMP/DAMP (DC immatura senza CD80/86)',
      mutationType: 'Blocco Farmacologico / Evasione',
      clinicalSyndrome: 'Anergia Clonale o Induzione di Treg (Tolleranza Periferica)',
      downstreamShortCircuit: 'Se la DC presenta il peptide su MHC senza esprimere B7 (Segnale 2), il linfocita T Naive riceve solo il Segnale 1 e diventa anergico anziché attivarsi.',
      labSignature: 'Bassa espressione CD80/CD86/MHC-II; mancata secrezione di IL-2 da parte dei T CD4+',
      oralExamPearl: 'Ecco perché i vaccini a subunità purificate richiedono ADIUVANTI: l’adiuvante fornisce il segnale PAMP/DAMP che fa maturare la DC ed esprimere CD80/CD86!'
    },
    drugs: [
      {
        name: 'Adiuvanti TLR4 (MPL / AS04) & Allume',
        drugClass: 'Immunomodulatori vaccinali',
        action: 'Attivano TLR4 o NLRP3 sulla DC stimolando migrazione CCR7 e costimolazione B7',
        clinicalEffect: 'Trasformano antigeni proteici puri in immunogeni capaci di generare memoria duratura.'
      }
    ]
  },
  {
    id: 'nx-th1-axis',
    chapterId: 3,
    code: 'Th1 · IFN-γ',
    label: 'Linfocita Th1: Difesa Intracellulare & Macrofagi M1',
    subtitle: 'Indotto da IL-12/IFN-γ → T-bet → Secerne IFN-γ e IL-2',
    category: 'effector',
    x: 420,
    y: 440,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.5',
      sectionTitle: 'Polarizzazione Th1/Th2/Th17/Tfh',
      lessonNumber: 19,
      sectionId: 'sec-3-polarizzazione-th'
    },
    quizMatch: {
      keywords: ['Th1', 'T-bet', 'IL-12', 'IFN-gamma', 'macrofagi', 'M1', 'STAT4', 'STAT1', 'micobatteri', 'MSMD'],
      lessonNumbers: [19]
    },
    mechanism: {
      summary: 'IL-12 (prodotta da DC/macrofagi) e IFN-γ (da NK) attivano STAT4 e STAT1 inducendo il fattore trascrizionale master T-bet. Il linfocita Th1 secerne IFN-γ (attiva l’uccisione fagolisosomiale M1 nei macrofagi e lo switch verso IgG opsonizzanti) e IL-2 (sostiene l’espansione dei CTL CD8+).',
      domainsAndActors: ['T-bet (TBX21)', 'Recettore IL-12Rβ1/β2', 'IFN-γR1/R2', 'CD40L su Th1'],
      kinasesAndTFs: ['IL-12 → JAK2/TYK2 → STAT4', 'IFN-γ → JAK1/JAK2 → STAT1 → T-bet'],
      cytokinesAndMediators: ['Inducenti: IL-12, IFN-γ, IFN-I', 'Effettrici: IFN-γ, IL-2, TNF-α']
    },
    knockout: {
      geneOrTarget: 'IL12RB1 / IFNGR1 / STAT1 (Asse IL-12/IFN-γ)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'MSMD (Suscettibilità Mendeliana alle Malattie Micobatteriche)',
      downstreamShortCircuit: 'I macrofagi non vengono potenziati da IFN-γ: micobatteri atipici, BCG vaccinale e Salmonella disseminano in modo grave senza formazione di granulomi efficaci.',
      labSignature: 'Test di produzione IFN-γ/IL-12 ridotto; infezioni disseminate da BCG o micobatteri ambientali',
      oralExamPearl: 'T-bet non solo accende i geni Th1, ma reprime attivamente GATA3 (bloccando il programma Th2)!'
    },
    drugs: [
      {
        name: 'Ustekinumab (anti-p40 IL-12/IL-23)',
        drugClass: 'Anticorpo monoclonale anti-subunità comune p40',
        action: 'Blocca simultaneamente l’asse Th1 (IL-12) e l’asse Th17 (IL-23)',
        clinicalEffect: 'Efficace in Malattia di Crohn, colite ulcerosa e psoriasi.'
      }
    ]
  },
  {
    id: 'nx-th2-th17-axis',
    chapterId: 3,
    code: 'Th2 · Th17',
    label: 'Assi Th2 (Elminti/Allergie) & Th17 (Funghi/Neutrofili)',
    subtitle: 'Th2: IL-4 → GATA3 (IL-4/5/13) · Th17: TGF-β/IL-6 → RORγt (IL-17/22)',
    category: 'effector',
    x: 680,
    y: 440,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.5',
      sectionTitle: 'Polarizzazione Th1/Th2/Th17/Tfh',
      lessonNumber: 19,
      sectionId: 'sec-3-polarizzazione-th'
    },
    quizMatch: {
      keywords: ['Th2', 'GATA3', 'IL-4', 'IL-5', 'IL-13', 'Th17', 'RORgt', 'IL-17', 'IL-22', 'IL-23', 'STAT3', 'Job', 'Candida'],
      lessonNumbers: [19, 22]
    },
    mechanism: {
      summary: 'Due assi specializzati per patogeni extracellulari: Th2 (indotto da IL-4 → STAT6 → GATA3) secerne IL-4 (switch IgE), IL-5 (eosinofili) e IL-13 (muco/peristalsi contro elminti); Th17 (indotto da TGF-β + IL-6 → STAT3 → RORγt e stabilizzato da IL-23) secerne IL-17A/F (reclutamento neutrofilo) e IL-22 (integrità epiteliale e AMPs contro Candida e batteri extracellulari).',
      domainsAndActors: ['GATA3 & STAT6 (Th2)', 'RORγt & STAT3 (Th17)', 'IL-23R (mantenimento Th17)'],
      kinasesAndTFs: ['IL-4 → JAK1/3 → STAT6 → GATA3', 'IL-6/IL-23 → STAT3 → RORγt'],
      cytokinesAndMediators: ['Th2: IL-4, IL-5, IL-13', 'Th17: IL-17A/F, IL-22']
    },
    knockout: {
      geneOrTarget: 'STAT3 dominante-negativo (Sindrome di Giobbe / HIES)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sindrome da Iper-IgE (Sindrome di Giobbe): assenza di Th17',
      downstreamShortCircuit: 'Senza STAT3 non si differenziano i Th17: mancano IL-17 e IL-22, causando ascessi stafilococcici "freddi" cutanei, candidosi mucocutanea cronica e IgE altissime.',
      labSignature: 'Th17 assenti in citofluorimetria, IgE > 2000 UI/mL, eosinofilia, facies caratteristica e fratture',
      oralExamPearl: 'Candidosi mucocutanea cronica = pensa subito a un difetto dell’asse Th17 (STAT3, IL-17RA/F, AIRE con auto-Ab anti-IL-17)!'
    },
    drugs: [
      {
        name: 'Dupilumab (anti-IL-4Rα) · Secukinumab (anti-IL-17A)',
        drugClass: 'Anticorpi monoclonali mirati su citochine Th2 / Th17',
        action: 'Bloccano rispettivamente il segnale IL-4/IL-13 (Th2) o IL-17A (Th17)',
        clinicalEffect: 'Terapie di riferimento per asma/dermatite atopica (Dupilumab) e psoriasi/spondiloartriti (Secukinumab).'
      }
    ]
  },
  {
    id: 'nx-tfh-bmem',
    chapterId: 3,
    code: 'Tfh → PC / B Mem',
    label: 'Linfocita Tfh (IL-21/Bcl-6) → Plasmacellule & B Memoria',
    subtitle: 'Aiuto follicolare → Switch IgG/IgE/IgA & immunità duratura',
    category: 'effector',
    x: 120,
    y: 440,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.3',
      sectionTitle: 'Centro Germinativo, Tfh & Destino Plasmacellulare',
      lessonNumber: 13,
      sectionId: 'sec-3-centro-germinativo'
    },
    quizMatch: {
      keywords: ['Tfh', 'Bcl-6', 'IL-21', 'CXCR5', 'Plasmacellule', 'Blimp-1', 'memoria', 'switch', 'IgE', 'IgG'],
      lessonNumbers: [13, 19]
    },
    mechanism: {
      summary: 'Indotti da IL-6 e IL-21 tramite il master regulator Bcl-6, i linfociti T Follicolari Helper (Tfh, CXCR5+) migrano nel follicolo B dove forniscono CD40L e IL-21 ai linfociti B Naive. Guidano la differenziazione in Plasmacellule (Blimp-1+, secernenti IgG, IgA o IgE secondo IFN-γ/TGF-β/IL-4) e in cellule B della Memoria a lunga vita.',
      domainsAndActors: ['Tfh (CXCR5+, PD-1+, ICOS+)', 'Bcl-6 (master TF Tfh e Centro Germinativo)', 'Blimp-1 / IRF4 (master TF Plasmacellula)'],
      kinasesAndTFs: ['IL-6 / IL-21 → STAT3 → Bcl-6', 'Antagonismo reciproco Bcl-6 ⊣ Blimp-1'],
      cytokinesAndMediators: ['IL-21 (proliferazione B e switch)', 'IFN-γ → IgG1/IgG3', 'IL-4 → IgE', 'TGF-β → IgA']
    },
    knockout: {
      geneOrTarget: 'ICOS / SH2D1A (SAP) / BCL6',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Deficit di Centri Germinativi / CVID / Malattia Linfoproliferativa X-linked (XLP)',
      downstreamShortCircuit: 'Senza cooperazione Tfh–B mancano i centri germinativi, non avviene maturazione d’affinità né produzione di cellule B memoria CD27+ switched e plasmacellule midollari.',
      labSignature: 'Ipogammaglobulinemia IgG/IgA, assenza di B memoria switched (CD19+CD27+IgD-), scarsa risposta vaccinale',
      oralExamPearl: 'Ricorda l’antagonismo molecolare: Bcl-6 mantiene il linfocita B nel Centro Germinativo, mentre Blimp-1 lo spegne e lo trasforma irreversibilmente in Plasmacellula!'
    },
    drugs: [
      {
        name: 'Belimumab (anti-BAFF) · Daratumumab (anti-CD38)',
        drugClass: 'Anticorpi monoclonali modulatori della sopravvivenza B / Plasmacellule',
        action: 'Blocca il fattore di sopravvivenza BAFF (LES) o depleta plasmacellule CD38+ (mieloma)',
        clinicalEffect: 'Riduce la produzione di autoanticorpi patogeni o cloni plasmacellulari neoplastici.'
      }
    ]
  },
  {
    id: 'nx-comp-lectin',
    chapterId: 4,
    code: 'MBL · MASP-2',
    label: 'Via Lectinica: MBL / Ficoline → MASP-1/2 → C4b2a',
    subtitle: 'Riconoscimento mannosio/zuccheri microbici (anticorpo-indipendente)',
    category: 'sensor',
    x: 820,
    y: 100,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.1',
      sectionTitle: 'Biochimica delle 3 Vie del Complemento',
      lessonNumber: 15,
      sectionId: 'sec-4-complemento-cascata'
    },
    quizMatch: {
      keywords: ['MBL', 'lectinica', 'MASP-2', 'MASP-1', 'ficoline', 'mannosio', 'C4b2a', 'C4', 'C2'],
      lessonNumbers: [15, 16]
    },
    mechanism: {
      summary: 'Sistema innato anticorpo-indipendente: la Mannose-Binding Lectin (MBL, strutturalmente omologa a C1q) e le Ficoline riconoscono residui terminali di mannosio e N-acetilglucosamina sui microbi. Attivano le serina-proteasi MASP-1 e MASP-2 (omologhe di C1r/C1s), che tagliano C4 (C4b + C4a) e C2 (C2a + C2b) generando la stessa C3 convertasi della via classica (C4b2a).',
      domainsAndActors: ['MBL (esamero/oligomero tipo C1q)', 'Ficoline (L, H, M)', 'Serina-proteasi MASP-1 / MASP-2'],
      kinasesAndTFs: ['Taglio proteolitico C4 → C4b + C4a', 'Taglio C2 → C2a + C2b → C4b2a (C3 convertasi)'],
      cytokinesAndMediators: ['C4a / C2b (rilasciati nel circolo)', 'C4b (legame tioestere covalente sul patogeno)']
    },
    knockout: {
      geneOrTarget: 'MBL2 (polimorfismi esone 1) / MASP2',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Deficit di MBL (infezioni respiratorie ricorrenti nella prima infanzia)',
      downstreamShortCircuit: 'Specie tra 6 e 24 mesi (quando calano le IgG materne e l’immunità adattativa è immatura), il deficit di MBL compromette l’opsonizzazione rapida dei batteri capsulati.',
      labSignature: 'Dosaggio sierico MBL ridotto (<100 ng/mL); CH50 e AH50 normali!',
      oralExamPearl: 'Attenzione alla nomenclatura storica di C2: oggi nei testi moderni (Abbas) il frammento grande catalitico che lega C4b è spesso chiamato C2a (o C2b in alcuni appunti classici), ma il concetto chiave è identico: la Via Classica e la Via Lectinica formano la STESSA C3 convertasi!'
    },
    drugs: [
      {
        name: 'Narsoplimab',
        drugClass: 'Anticorpo monoclonale anti-MASP-2',
        action: 'Inibisce selettivamente la via lectinica preservando via classica e alternativa',
        clinicalEffect: 'Studiato nelle microangiopatie trombotiche associate a trapianto HSCT e nefropatia da IgA.'
      }
    ]
  },
  {
    id: 'nx-comp-c3c5',
    chapterId: 4,
    code: 'C3b · C5a · C3a',
    label: 'Convergenza: C3/C5 Convertasi, Opsonizzazione & Anafilotossine',
    subtitle: 'C3 → C3b (opsonizza) + C3a (circolo) · C5 → C5b + C5a (chemiotassi)',
    category: 'effector',
    x: 420,
    y: 330,
    manualLink: {
      chapterRoman: 'IV',
      sectionCode: '4.1',
      sectionTitle: 'Convertasi, Legame Tioestere & Effettori Complemento',
      lessonNumber: 15,
      sectionId: 'sec-4-complemento-cascata'
    },
    quizMatch: {
      keywords: ['C3 convertasi', 'C5 convertasi', 'C3b', 'C3a', 'C5a', 'C5b', 'opsonizzazione', 'tioestere', 'CR1', 'CR2', 'CR3'],
      lessonNumbers: [15, 16]
    },
    mechanism: {
      summary: 'Tutte e 3 le vie convergono sul taglio di C3: la C3 convertasi (C4b2a o C3bBb) amplifica enormemente il segnale clivando migliaia di molecole di C3 in C3a (anafilatossina nel torrente circolatorio) e C3b (espone il legame tioestere e si fissa covalentemente sul patogeno per opsonizzarlo via CR1/CR3). L’aggiunta di un secondo C3b forma la C5 convertasi (C4b2a3b o C3bBb3b) che taglia C5 in C5a (potentissimo chemiotattico) e C5b (innesco del MAC).',
      domainsAndActors: ['C3 Convertasi (C4b2a / C3bBb)', 'C5 Convertasi (C4b2a3b / C3bBb3b)', 'Legame Tioestere reattivo di C3b/C4b', 'Recettori CR1 (CD35), CR2 (CD21), CR3 (CD11b/CD18)'],
      kinasesAndTFs: ['Amplificazione enzimatica a cascata di C3', 'Clivaggio di C5 → C5b + C5a'],
      cytokinesAndMediators: ['C3a & C5a → Mastociti & Chemiotassi neutrofila', 'C3b / iC3b → Fagocitosi opsonica', 'C3dg → Co-recettore B (abbassa soglia 1000×)']
    },
    knockout: {
      geneOrTarget: 'C3 (Deficit congenito di C3)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Deficit di C3: la più grave immunodeficienza del complemento',
      downstreamShortCircuit: 'Essendo C3 il crocevia obbligatorio di tutte e 3 le vie, la sua assenza azzera sia l’opsonizzazione C3b sia la formazione del MAC, provocando sepsi fulminanti da batteri piogeni capsulati (Pneumococco, Haemophilus) e glomerulonefriti da IC.',
      labSignature: 'CH50 = 0, AH50 = 0, C3 indosabile nel siero',
      oralExamPearl: 'Mnemonico d’oro: frammento "a" = va nel torrente circolatorio (Allarme/Anafilatossina); frammento "b" = si lega al Batterio (Opsonizzazione)!'
    },
    drugs: [
      {
        name: 'Pegcetacoplan (anti-C3) · Avacopan (anti-C5aR1)',
        drugClass: 'Inibitori prossimali e terminali del complemento',
        action: 'Pegcetacoplan arresta il clivaggio di C3; Avacopan blocca il recettore chemiotattico di C5a',
        clinicalEffect: 'Controllo completo di emolisi extravascolare (EPN) e vasculiti ANCA-associate.'
      }
    ]
  },
  {
    id: 'nx-ti-b1-mz',
    chapterId: 3,
    code: 'TI-1/2 · B-1/MZ',
    label: 'Risposte T-Indipendenti (TI-1/TI-2), B-1/MZ & Vaccini Coniugati',
    subtitle: 'Polisaccaridi batterici → IgM rapide · Coniugazione proteica → Switch IgG',
    category: 'effector',
    x: 820,
    y: 420,
    manualLink: {
      chapterRoman: 'III',
      sectionCode: '3.4',
      sectionTitle: 'Antigeni TI-1/TI-2, B-1/MZ & Freni ITIM',
      lessonNumber: 14,
      sectionId: 'sec-3-ti-b1-freni'
    },
    quizMatch: {
      keywords: ['TI-1', 'TI-2', 'polisaccaridi', 'B-1', 'zona marginale', 'MZ', 'glicoconiugati', 'coniugato', 'splenectomia', 'CD22'],
      lessonNumbers: [14, 24]
    },
    mechanism: {
      summary: 'Gli antigeni T-indipendenti attivano i linfociti B senza aiuto Tfh: i TI-1 (es. LPS) stimolano TLR + BCR; i TI-2 (polisaccaridi capsulari ripetitivi di Pneumococco/Haemophilus) cross-linkano decine di BCR sui linfociti B della Zona Marginale splenica (MZ) e B-1 generando soprattutto IgM a bassa affinità e scarsa memoria. I vaccini glicoconiugati legano il polisaccaride a una proteina carrier per reclutare i T helper (effetto aptene-carrier)!',
      domainsAndActors: ['Linfociti B della Zona Marginale (MZ splenica)', 'Linfociti B-1 (cavità sierose, IgM naturali)', 'Antigeni TI-1 (mitogeni/TLR) vs TI-2 (ripetitivi)'],
      kinasesAndTFs: ['Cross-linking estensivo BCR + co-recettore CR2/CD21', 'Effetto aptene-carrier nei vaccini coniugati'],
      cytokinesAndMediators: ['IgM naturali rapide', 'Switch IgG ad alta affinità + memoria solo se coniugati con proteina']
    },
    knockout: {
      geneOrTarget: 'Asplenia / Splenectomia o immaturità MZ (< 2 anni)',
      mutationType: 'Loss-of-Function',
      clinicalSyndrome: 'Sepsi fulminante post-splenectomia (OPSI) da batteri capsulati',
      downstreamShortCircuit: 'Senza la Zona Marginale della milza (o nei lattanti < 2 anni dove la MZ è immatura) i polisaccaridi TI-2 non inducono risposta anticorpale protettiva.',
      labSignature: 'Corpi di Howell-Jolly allo striscio periferico; suscettibilità a S. pneumoniae, N. meningitidis, H. influenzae',
      oralExamPearl: 'Nei bambini sotto i 2 anni i vaccini anti-Pneumococco e anti-Hib DEVONO essere glicoconiugati (polisaccaride + proteina) perché i linfociti B-MZ non sono ancora maturi!'
    },
    drugs: [
      {
        name: 'Vaccini Glicoconiugati (PCV13/20, Hib-TT, MenACWY)',
        drugClass: 'Vaccini polisaccaridici coniugati a proteina carrier',
        action: 'Il B lega lo zucchero via BCR, internalizza la proteina carrier e presenta peptidi su MHC-II al Tfh',
        clinicalEffect: 'Inducono switch isotipico IgG ad alta affinità e memoria duratura già nei neonati.'
      }
    ]
  }
];

export const EXTRA_STUDY_EDGES: CircuitEdge[] = [
  // Percorso 2: Ponte Innata -> Linfonodo -> Polarizzazione Th
  {
    id: 'ex-bar-dc',
    source: 'nx-barrier-amps',
    target: 'nx-dc-migration',
    type: 'activates',
    label: 'PAMP/DAMP + Effetto Bystander → Maturazione DC',
    mechanismDetail: 'I patogeni che superano la barriera epiteliale e i DAMPs delle cellule danneggiate attivano macrofagi residenti, fibroblasti e pDC, che con IFN-I e chemochine fanno maturare la DC verso il linfonodo.'
  },
  {
    id: 'ex-dc-mhc1',
    source: 'nx-dc-migration',
    target: 'n2-mhc1-tap',
    type: 'bridge',
    label: 'DC nel Linfonodo → Presenta su MHC-I',
    mechanismDetail: 'Nel linfonodo la DC matura espone peptidi endogeni o cross-presentati su MHC di classe I per attivare i linfociti T CD8+ Naive.'
  },
  {
    id: 'ex-dc-mhc2',
    source: 'nx-dc-migration',
    target: 'n2-mhc2-hladm',
    type: 'bridge',
    label: 'DC nel Linfonodo → Presenta su MHC-II',
    mechanismDetail: 'La DC processa antigeni esogeni negli endosomi acidi e li carica tramite HLA-DM sulle molecole MHC di classe II per i linfociti T CD4+ Naive.'
  },
  {
    id: 'ex-mhc1-ctl',
    source: 'n2-mhc1-tap',
    target: 'n3-ctl-perforin',
    type: 'activates',
    label: 'MHC-I + IL-2/IL-12/IFN-I → CTL CD8+ Effettori',
    mechanismDetail: 'Il riconoscimento di pMHC-I con costimolazione B7 e citochine (IL-2, IL-12, IFN-I, IL-21) differenzia il CD8+ Naive in linfocita T citotossico effettore.'
  },
  {
    id: 'ex-mhc2-tcr',
    source: 'n2-mhc2-hladm',
    target: 'n3-tcr-zap70',
    type: 'activates',
    label: 'MHC-II → Attiva Naive CD4+ (Segnale 1+2)',
    mechanismDetail: 'Il complesso pMHC-II sulla DC ingaggia TCR/CD4 e B7/CD28 sul linfocita T Naive CD4+ avviando l’espansione clonale.'
  },
  {
    id: 'ex-tcr-th1',
    source: 'n3-tcr-zap70',
    target: 'nx-th1-axis',
    type: 'activates',
    label: 'IL-12, IFN-γ, IFN-I → Differenzia in Th1',
    mechanismDetail: 'In presenza di IL-12 e interferoni, STAT4/STAT1 accendono T-bet orientando il CD4+ in Th1 (secernente IFN-γ e IL-2).'
  },
  {
    id: 'ex-tcr-th217',
    source: 'n3-tcr-zap70',
    target: 'nx-th2-th17-axis',
    type: 'activates',
    label: 'IL-4 → Th2 · TGF-β + IL-6 → Th17',
    mechanismDetail: 'IL-4 guida GATA3 (Th2: IL-4, IL-5, IL-13); TGF-β + IL-6 + IL-21 guidano RORγt (Th17: IL-17, IL-22).'
  },
  {
    id: 'ex-tcr-tfh',
    source: 'n3-tcr-zap70',
    target: 'nx-tfh-bmem',
    type: 'activates',
    label: 'IL-6, IL-21 → Tfh → Plasmacellule & B Memoria',
    mechanismDetail: 'IL-6 e IL-21 inducono Bcl-6 nel Tfh, che aiuta i linfociti B Naive a differenziare in Plasmacellule (IgG/IgE/IgA) e B della memoria.'
  },
  {
    id: 'ex-th1-ctl-il2',
    source: 'nx-th1-axis',
    target: 'n3-ctl-perforin',
    type: 'activates',
    label: 'IL-2 (da Th1) → Potenzia CD8+ Effettori',
    mechanismDetail: 'L’IL-2 secreta dai linfociti Th1 fornisce il supporto proliferativo cruciale per l’espansione clonale dei CD8+ citotossici.'
  },
  // Percorso 7: Complemento a 3 Vie -> Convergenza C3/C5 -> MAC
  {
    id: 'ex-c1q-c3c5',
    source: 'n4-c1q-c1inh',
    target: 'nx-comp-c3c5',
    type: 'activates',
    label: 'Cliva C4 e C2 → C4b2a (C3 Convertasi)',
    mechanismDetail: 'C1r/C1s tagliano C4 (C4b+C4a) e C2 (C2a+C2b) formando la C3 convertasi classica C4b2a che converge sul clivaggio di C3.'
  },
  {
    id: 'ex-alt-c3c5',
    source: 'n4-c3bbb-fh',
    target: 'nx-comp-c3c5',
    type: 'activates',
    label: 'Tick-over C3 + FB/FD → C3bBb (Amplificazione)',
    mechanismDetail: 'La via alternativa genera C3bBb stabilizzata dalla Properdina, amplificando esponenzialmente la generazione di C3b.'
  },
  {
    id: 'ex-lec-c3c5',
    source: 'nx-comp-lectin',
    target: 'nx-comp-c3c5',
    type: 'activates',
    label: 'MASP-2 cliva C4/C2 → C4b2a (C3 Convertasi)',
    mechanismDetail: 'MBL e Ficoline legate al mannosio microbico attivano MASP-2 che genera la stessa C3 convertasi C4b2a della via classica.'
  },
  {
    id: 'ex-c3c5-mac',
    source: 'nx-comp-c3c5',
    target: 'n4-mac-cd55-cd59',
    type: 'activates',
    label: 'C5 Convertasi → C5b recluta C6, C7, C8, (C9)n',
    mechanismDetail: 'C5b si lega alla membrana, richiama C6 e C7 (inserimento idrofobico), C8 e un anello polimerico di C9 formando il poro litico MAC.'
  },
  // Percorso 6: TI-1/TI-2 e freni ITIM
  {
    id: 'ex-cd40-ti',
    source: 'n3-gc-aid',
    target: 'nx-ti-b1-mz',
    type: 'bridge',
    label: 'Confronto: Dipendente (GC) vs Indipendente (TI)',
    mechanismDetail: 'A differenza della risposta T-dipendente nel Centro Germinativo (IgG ad alta affinità + memoria), gli antigeni TI-2 attivano direttamente i B-MZ splenici producendo IgM rapide.'
  },
  {
    id: 'ex-fcgr2b-ti',
    source: 'n4-fcgr2b-itim',
    target: 'nx-ti-b1-mz',
    type: 'inhibits',
    label: 'ITIM / SHIP-1 ⊣ Frena Attivazione B',
    mechanismDetail: 'Il co-ingaggio di FcγRIIB (o CD22) spegne il segnale del BCR tramite fosfatasi SHIP-1/SHP-1 limitando l’eccesso di produzione anticorpale.'
  },
  // Percorso 8: Effettori umorali e mAb
  {
    id: 'ex-gc-fcgr3a',
    source: 'n3-gc-aid',
    target: 'n4-fcgr3a-adcc',
    type: 'bridge',
    label: 'IgG1/IgG3 (Asn297) → Arma ADCC su NK',
    mechanismDetail: 'Le IgG prodotte dopo switch isotipico legano la cellula bersaglio con i Fab e reclutano le cellule NK tramite FcγRIIIA (CD16a).'
  },
  {
    id: 'ex-gc-fcrn',
    source: 'n3-gc-aid',
    target: 'n4-fcrn-mabs',
    type: 'bridge',
    label: 'IgG Sieriche → Riciclo FcRn (Emivita 21 gg)',
    mechanismDetail: 'Il recettore neonatale FcRn lega IgG a pH acido (6.0) negli endosomi salvandole dalla degradazione lisosomiale e trasferendole attraverso la placenta.'
  },
  {
    id: 'ex-fcgr3a-mabs',
    source: 'n4-fcgr3a-adcc',
    target: 'n4-fcrn-mabs',
    type: 'activates',
    label: 'Ingegneria Fc / BiTE / ADC → Terapie Mirate',
    mechanismDetail: 'La biotecnologia dei monoclonali potenzia l’ADCC (afucosilazione Asn297), l’emivita (mutazioni FcRn) o aggancia direttamente T-cell (BiTE) e citotossici (ADC).'
  },
  // Percorso 9: Vaccini collegati a Mucose / DC
  {
    id: 'ex-galt-vacc',
    source: 'n5-mcells-galt',
    target: 'n5-vaccines-mrna',
    type: 'bridge',
    label: 'Vaccini Mucosali vs Sistemici (mRNA-LNP)',
    mechanismDetail: 'I vaccini mucosali (es. polio orale, spray nasali) stimolano sIgA tramite Cellule M, mentre i vaccini mRNA-LNP inducono potenti risposte Tfh/IgG e CTL sistemiche.'
  },
  {
    id: 'ex-vacc-ti',
    source: 'nx-ti-b1-mz',
    target: 'n5-vaccines-mrna',
    type: 'bridge',
    label: 'Evoluzione Piattaforme: Coniugati → mRNA-LNP',
    mechanismDetail: 'Dalle piattaforme classiche e glicoconiugate (effetto aptene-carrier) fino alla vaccinologia inversa e ai vaccini mRNA-LNP.'
  },
  // Percorso 10: Ipersensibilità I-IV bridge comparativi
  {
    id: 'ex-bar-type1',
    source: 'nx-barrier-amps',
    target: 'n6-type1-fceri',
    type: 'bridge',
    label: 'Allergeni (Der p 1) + TSLP → Sensibilizzazione IgE',
    mechanismDetail: 'Le proteasi allergeniche danneggiano le tight junctions epiteliali inducendo TSLP/IL-33 che polarizzano Th2 e lo switch IgE su FcεRI.'
  },
  {
    id: 'ex-t2-t3',
    source: 'n6-type2-cytotoxic',
    target: 'n6-type3-ic',
    type: 'bridge',
    label: 'Ag Fisso Tissutale (II) vs Ag Solubile Circolante (III)',
    mechanismDetail: 'Mentre nel Tipo II IgG/IgM legano antigeni di superficie cellulare o matrice (AB0/Rh, Coombs, Graves/Miastenia), nel Tipo III formano immunocomplessi solubili che precipitano nei vasi.'
  },
  {
    id: 'ex-t3-t4',
    source: 'n6-type3-ic',
    target: 'n6-type4-celiac',
    type: 'bridge',
    label: 'Danno Umorale (I–III) vs Danno Cellulo-Mediato (IV)',
    mechanismDetail: 'Il Tipo IV (ritardato, 48–72 h) non è mediato da anticorpi ma da linfociti T (sottotipi di Pichler IVa–IVd, Mantoux/IGRA e malattia celiaca tTG2/HLA-DQ2).'
  },
  {
    id: 'ex-il2-cd40l',
    source: 'n3-calcineurin-il2',
    target: 'n3-cd40l-cd40',
    type: 'activates',
    label: 'T Attivato (NFAT) → Espone CD40L',
    mechanismDetail: 'L’attivazione di NFAT/AP-1 nel linfocita T helper induce l’espressione di superficie di CD40L (CD154), indispensabile per aiutare il linfocita B.'
  },
  {
    id: 'ex-pd1-ctl',
    source: 'n8-pd1-pdl1',
    target: 'n3-ctl-perforin',
    type: 'inhibits',
    label: 'PD-1 / SHP-2 ⊣ Esaurimento CTL',
    mechanismDetail: 'Il legame PD-L1 (tumore) → PD-1 (CTL) recluta la fosfatasi SHP-2 che spegne TCR/CD28 mandando il linfocita citotossico in esaurimento funzionale.'
  },
  {
    id: 'ex-bar-tlr4',
    source: 'nx-barrier-amps',
    target: 'n1-tlr4-myd88',
    type: 'activates',
    label: 'Superamento Epitelio → Attiva TLR4',
    mechanismDetail: 'Quando i batteri oltrepassano la barriera epiteliale, LPS e PAMPs attivano TLR4/MD-2 sui macrofagi residenti.'
  }
];

export const ALL_CIRCUIT_NODES: CircuitNode[] = [...CIRCUIT_NODES, ...EXTRA_STUDY_NODES];

export const ALL_CIRCUIT_NODE_MAP: Record<string, CircuitNode> = Object.fromEntries(
  ALL_CIRCUIT_NODES.map((n) => [n.id, n])
);

export const ALL_CIRCUIT_EDGES: CircuitEdge[] = [...CIRCUIT_EDGES, ...EXTRA_STUDY_EDGES];

// ============================================================================
// 2. I 12 PERCORSI DIDATTICI ANIMATI (COPERTURA 100% DEI 9 CAPITOLI)
// ============================================================================

export const STUDY_PATHWAYS_12: StudyPathwayDefinition[] = [
  // --------------------------------------------------------------------------
  // PERCORSO 1 · ARCHITETTURA, ORGANI LINFOIDI & TRAFFICKING (CAP. 0)
  // --------------------------------------------------------------------------
  {
    id: 'path-01-architecture',
    number: 1,
    title: '1. Architettura, Organi Linfoidi & Trafficking',
    shortTitle: 'Organi Linfoidi & Trafficking',
    subtitle: 'Midollo CXCL12 → Ematopoiesi & Trained Immunity → Timo → Linfonodo HEV/CCR7 → Uscita S1P',
    examFocus: 'Bussola strutturale: organi primari vs secondari, selezione clonale di Burnet e ricircolo linfocitario (Cap. 0)',
    chaptersCovered: 'Cap. 0 (Sez. 0.1–0.6)',
    chaptersInvolved: [0, 2],
    boardWidth: 1260,
    boardHeight: 740,
    zones: [
      {
        id: 'z1-primary',
        title: 'Organi Linfoidi Primari (Centrali)',
        subtitle: 'Midollo Osseo (B & Mieloidi) · Timo (T)',
        x: 25,
        y: 35,
        width: 585,
        height: 490,
        tone: 'indigo'
      },
      {
        id: 'z1-secondary',
        title: 'Organi Linfoidi Secondari (Periferici)',
        subtitle: 'Linfonodi, Milza, MALT · Incontro con l’Antigene',
        x: 635,
        y: 35,
        width: 595,
        height: 490,
        tone: 'emerald'
      }
    ],
    nodeIds: [
      'n0-hsc-cxcl12',
      'n0-progenitors',
      'n0-trained-immunity',
      'n2-thymus-aire',
      'n0-hev-homing',
      'n0-s1p-egress'
    ],
    layout: {
      'n0-hsc-cxcl12': { x: 55, y: 110 },
      'n0-progenitors': { x: 335, y: 110 },
      'n0-trained-immunity': { x: 55, y: 345 },
      'n2-thymus-aire': { x: 335, y: 345 },
      'n0-hev-homing': { x: 670, y: 145 },
      'n0-s1p-egress': { x: 950, y: 320 }
    },
    edgeVerbs: {
      'e-0-1': 'genera precursori (CLP & CMP)',
      'e-0-2': 'riprogramma epigeneticamente (H3K4me3)',
      'e-0-3': 'invia linfociti maturi alle HEV',
      'e-0-4': 'esce seguendo gradiente S1P'
    },
    studyNotes: [
      {
        id: 'sn1-burnet',
        variant: 'explanation',
        title: 'Teoria della Selezione Clonale (Burnet)',
        body: 'Ogni linfocita esprime un solo recettore [[antigen-specifico]] prima ancora di incontrare il patogeno. L’antigene seleziona ed espande solo il clone complementare generando cellule effettrici e [[cellule di memoria]].',
        x: 35,
        y: 555,
        width: 565
      },
      {
        id: 'sn1-mnemonic',
        variant: 'mnemonic',
        title: 'Regola Mnemonica: Ingresso vs Uscita dal Linfonodo',
        body: 'INGRESSO attraverso venule HEV = [[L-Selectina (CD62L)]] + [[CCR7]] (CCL19/21). USCITA verso la linfa efferente = gradiente lipidico [[S1P / S1PR1]] (bloccato da [[Fingolimod]] nella Sclerosi Multipla).',
        x: 645,
        y: 555,
        width: 575
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Nicchia Midollare & Staminali HSC',
        narrative: 'Le cellule staminali emopoietiche (HSC) risiedono nel midollo osseo trattenute dall’asse chemochinico CXCL12/CXCR4 (bersaglio di Plerixafor per mobilizzazione).',
        focusNodeIds: ['n0-hsc-cxcl12'],
        focusEdgeIds: []
      },
      {
        stepNumber: 2,
        title: 'Biforcazione CLP (Linfoide) e CMP (Mieloide)',
        narrative: 'Le HSC generano il progenitore mieloide (neutrofili, monociti, DC, mastociti) e il progenitore linfoide comune (linfociti B, T, NK e ILC).',
        focusNodeIds: ['n0-hsc-cxcl12', 'n0-progenitors'],
        focusEdgeIds: ['e-0-1']
      },
      {
        stepNumber: 3,
        title: 'Trained Immunity (Memoria Epigenetica Innata)',
        narrative: 'Stimoli come BCG o β-glucano lasciano segni epigenetici (H3K4me3, H3K27ac) sulle staminali/precursori mieloidi, potenziando per mesi le risposte innate future.',
        focusNodeIds: ['n0-hsc-cxcl12', 'n0-trained-immunity'],
        focusEdgeIds: ['e-0-2']
      },
      {
        stepNumber: 4,
        title: 'Educazione Timica & Ingresso nei Linfonodi (HEV)',
        narrative: 'I linfociti T maturano nel Timo (selezione positiva/negativa, AIRE); i linfociti Naive entrano nei linfonodi tramite venule ad alto endotelio (HEV) usando CD62L e CCR7.',
        focusNodeIds: ['n0-progenitors', 'n2-thymus-aire', 'n0-hev-homing'],
        focusEdgeIds: ['e-0-3'],
        focusNoteIds: ['sn1-burnet']
      },
      {
        stepNumber: 5,
        title: 'Uscita S1P-Dipendente & Ricircolo Continuo',
        narrative: 'Se il linfocita non trova l’antigene esce dal linfonodo seguendo l’alto gradiente di Sfingosina-1-Fosfato (S1P) tramite S1PR1; se si attiva, CD69 interiorizza S1PR1 per trattenerlo.',
        focusNodeIds: ['n0-hev-homing', 'n0-s1p-egress'],
        focusEdgeIds: ['e-0-4'],
        focusNoteIds: ['sn1-mnemonic']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 2 · PONTE INNATA -> LINFONODO -> POLARIZZAZIONE Th (CAP. I, II, III)
  // (Ispirato direttamente alla 1ª immagine biologica allegata!)
  // --------------------------------------------------------------------------
  {
    id: 'path-02-innate-adaptive',
    number: 2,
    title: '2. Ponte Innata → Linfonodo → Polarizzazione Th',
    shortTitle: 'Innata → Linfonodo → Th',
    subtitle: 'Barriera Epiteliale & DAMPs → DC matura → MHC-I/II → Th1, Th2, Th17, Tfh → B & CTL',
    examFocus: 'Visione integrata dall’ingresso del patogeno alla risposta adattativa differenziata (Soriani / Galandrini)',
    chaptersCovered: 'Cap. I · II · III (Sez. 1.0, 1.1, 2.5, 3.5)',
    chaptersInvolved: [1, 2, 3],
    boardWidth: 1280,
    boardHeight: 820,
    zones: [
      {
        id: 'z2-innate',
        title: 'IMMUNITÀ INNATA · Barriera Epiteliale & Tessuto Periferico',
        subtitle: 'Ingresso antigene, rilascio DAMPs & effetto Bystander (Macrofagi, Fibroblasti, pDC)',
        x: 24,
        y: 24,
        width: 1230,
        height: 225,
        tone: 'amber'
      },
      {
        id: 'z2-lymphnode',
        title: 'IMMUNITÀ ADATTATIVA · Linfonodo Secondario (Zona T & Follicolo B)',
        subtitle: 'Presentazione MHC-I / MHC-II, Differenziazione CD4+ (Th1, Th2, Th17, Tfh) & CD8+ Effettori',
        x: 24,
        y: 268,
        width: 1230,
        height: 525,
        tone: 'sky'
      }
    ],
    nodeIds: [
      'nx-barrier-amps',
      'nx-dc-migration',
      'n2-mhc2-hladm',
      'n2-mhc1-tap',
      'n3-tcr-zap70',
      'nx-tfh-bmem',
      'nx-th1-axis',
      'nx-th2-th17-axis',
      'n3-ctl-perforin'
    ],
    layout: {
      'nx-barrier-amps': { x: 65, y: 92 },
      'nx-dc-migration': { x: 460, y: 92 },
      'n2-mhc2-hladm': { x: 460, y: 325 },
      'n2-mhc1-tap': { x: 930, y: 325 },
      'n3-tcr-zap70': { x: 460, y: 485 },
      'nx-tfh-bmem': { x: 60, y: 635 },
      'nx-th1-axis': { x: 365, y: 635 },
      'nx-th2-th17-axis': { x: 670, y: 635 },
      'n3-ctl-perforin': { x: 965, y: 635 }
    },
    edgeIds: [
      'ex-bar-dc',
      'ex-dc-mhc2',
      'ex-dc-mhc1',
      'ex-mhc2-tcr',
      'ex-mhc1-ctl',
      'ex-tcr-tfh',
      'ex-tcr-th1',
      'ex-tcr-th217',
      'ex-th1-ctl-il2'
    ],
    edgeVerbs: {
      'ex-bar-dc': 'attiva via PAMP/DAMP + effetto Bystander',
      'ex-dc-mhc2': 'migra (CCR7) e presenta su MHC-II',
      'ex-dc-mhc1': 'cross-presenta su MHC-I',
      'ex-mhc2-tcr': 'attiva Naive CD4+',
      'ex-mhc1-ctl': 'IL-2, IL-12, IFN-I → differenzia CD8+',
      'ex-tcr-tfh': 'IL-6, IL-21 → Tfh → B & Plasmacellule',
      'ex-tcr-th1': 'IL-12, IFN-γ, IFN-I → Th1',
      'ex-tcr-th217': 'IL-4 → Th2 · TGF-β/IL-6 → Th17',
      'ex-th1-ctl-il2': 'IL-2 sostiene CD8+'
    },
    studyNotes: [
      {
        id: 'sn2-bystander',
        variant: 'explanation',
        title: 'Effetto Bystander & Segnali di Pericolo',
        body: 'Le cellule danneggiate rilasciano [[DAMPs]]. Macrofagi residenti, fibroblasti e pDC rilevano PAMP/DAMP e secernono [[IFN-I]], citochine pro-infiammatorie e chemochine che spingono la [[DC]] a maturare.',
        x: 840,
        y: 88,
        width: 380
      },
      {
        id: 'sn2-cytokines',
        variant: 'cytokines',
        title: 'Schema Rapido Citochine Effettrici CD4+',
        body: '• Th1 ([[T-bet]]): secerne [[IFN-γ]] e IL-2 (macrofagi M1, switch IgG).\n• Th2 ([[GATA3]]): secerne [[IL-4, IL-5, IL-13]] (switch IgE, eosinofili).\n• Th17 ([[RORγt]]): secerne [[IL-17, IL-22]] (neutrofili, funghi).\n• Tfh ([[Bcl-6]]): secerne [[IL-21]] (centro germinativo).',
        x: 55,
        y: 335,
        width: 345
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Rottura della Barriera & Rilascio DAMPs',
        narrative: 'I patogeni superano l’epitelio; le cellule danneggiate liberano DAMPs che, insieme ai PAMPs microbici, attivano le cellule residenti (effetto Bystander).',
        focusNodeIds: ['nx-barrier-amps'],
        focusEdgeIds: [],
        focusNoteIds: ['sn2-bystander']
      },
      {
        stepNumber: 2,
        title: 'Maturazione della Cellula Dendritica & Migrazione',
        narrative: 'La DC cattura l’antigene tramite PRR, riceve segnali dai macrofagi/pDC, esprime B7 (CD80/86) e CCR7 e migra nei vasi linfatici verso il linfonodo.',
        focusNodeIds: ['nx-barrier-amps', 'nx-dc-migration'],
        focusEdgeIds: ['ex-bar-dc']
      },
      {
        stepNumber: 3,
        title: 'Presentazione Bimodale nel Linfonodo (MHC-II e MHC-I)',
        narrative: 'Nel linfonodo la DC matura presenta il peptide su MHC-II ai linfociti CD4+ Naive e su MHC-I ai linfociti CD8+ Naive.',
        focusNodeIds: ['nx-dc-migration', 'n2-mhc2-hladm', 'n2-mhc1-tap'],
        focusEdgeIds: ['ex-dc-mhc2', 'ex-dc-mhc1']
      },
      {
        stepNumber: 4,
        title: 'Attivazione del Linfocita Naive CD4+ & Scelta del Destino',
        narrative: 'Ricevuti Segnale 1 (TCR-pMHC) e Segnale 2 (CD28-B7), il CD4+ Naive legge il microambiente citochinico (Segnale 3) per differenziarsi.',
        focusNodeIds: ['n2-mhc2-hladm', 'n3-tcr-zap70'],
        focusEdgeIds: ['ex-mhc2-tcr'],
        focusNoteIds: ['sn2-cytokines']
      },
      {
        stepNumber: 5,
        title: 'Polarizzazione Effettrice: Th1, Th2, Th17 e Tfh → B',
        narrative: 'IL-12/IFN-γ generano Th1; IL-4 genera Th2; TGF-β+IL-6 generano Th17; IL-6/IL-21 generano Tfh che guidano i B in Plasmacellule (IgG/IgE) e B della memoria.',
        focusNodeIds: ['n3-tcr-zap70', 'nx-tfh-bmem', 'nx-th1-axis', 'nx-th2-th17-axis'],
        focusEdgeIds: ['ex-tcr-tfh', 'ex-tcr-th1', 'ex-tcr-th217'],
        focusNoteIds: ['sn2-cytokines']
      },
      {
        stepNumber: 6,
        title: 'Differenziazione dei CD8+ Effettori Citotossici (CTL)',
        narrative: 'Grazie a MHC-I + IL-2 fornita dai Th1 (oltre a IL-12/IFN-I), i linfociti CD8+ espandono in CTL armati di Perforina e Granzima B.',
        focusNodeIds: ['n2-mhc1-tap', 'nx-th1-axis', 'n3-ctl-perforin'],
        focusEdgeIds: ['ex-mhc1-ctl', 'ex-th1-ctl-il2']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 3 · INFIAMMAZIONE ACUTA, INFLAMMASOMA, STRAVASO & NEUTROFILI (CAP. I)
  // --------------------------------------------------------------------------
  {
    id: 'path-03-inflammation',
    number: 3,
    title: '3. Infiammazione Acuta, Inflammasoma & Neutrofili',
    shortTitle: 'Infiammazione & Neutrofili',
    subtitle: 'Barriera → TLR4/MyD88 → NLRP3/Piroptosi (IL-1β) → Diapedesi CD18 (LAD-1) → NOX2/NETs (CGD)',
    examFocus: 'Dall’innesco PAMP/DAMP all’uccisione microbica neutrofila e patologie innate (CAPS, LAD-1, CGD)',
    chaptersCovered: 'Cap. I (Sez. 1.0–1.4)',
    chaptersInvolved: [1],
    boardWidth: 1260,
    boardHeight: 720,
    zones: [
      {
        id: 'z3-trigger',
        title: 'Fase 1 · Riconoscimento & Tempesta IL-1β',
        subtitle: 'Segnale 1 (TLR/NF-κB) + Segnale 2 (NLRP3/Caspasi-1)',
        x: 24,
        y: 30,
        width: 590,
        height: 465,
        tone: 'emerald'
      },
      {
        id: 'z3-effector',
        title: 'Fase 2 · Reclutamento Endoteliale & Killing Neutrofilo',
        subtitle: 'Rolling → Adesione CD18 → Burst Ossidativo NOX2 & NETosi',
        x: 640,
        y: 30,
        width: 595,
        height: 465,
        tone: 'amber'
      }
    ],
    nodeIds: [
      'nx-barrier-amps',
      'n1-tlr4-myd88',
      'n1-nlrp3-pyroptosis',
      'n1-cd18-extravasation',
      'n1-nox2-netosis'
    ],
    layout: {
      'nx-barrier-amps': { x: 55, y: 110 },
      'n1-tlr4-myd88': { x: 340, y: 110 },
      'n1-nlrp3-pyroptosis': { x: 200, y: 325 },
      'n1-cd18-extravasation': { x: 675, y: 150 },
      'n1-nox2-netosis': { x: 955, y: 315 }
    },
    edgeVerbs: {
      'ex-bar-tlr4': 'LPS supera barriera → attiva TLR4',
      'e-1-1': 'innesca Priming NF-κB (pro-IL-1β)',
      'e-1-2': 'IL-1β/TNF-α attivano endotelio (ICAM-1)',
      'e-1-3': 'diapedesi nel tessuto → attiva fagocitosi'
    },
    studyNotes: [
      {
        id: 'sn3-two-signal',
        variant: 'mnemonic',
        title: 'Regola dei 2 Segnali dell’Inflammasoma NLRP3',
        body: '• Segnale 1 (Priming): [[TLR4/NF-κB]] trascrive pro-IL-1β e NLRP3.\n• Segnale 2 (Attivazione): efflusso di [[K+]], cristalli di urato o ROS assemblano NLRP3 → [[Caspasi-1]] → taglio di [[Gasdermina D]] (piroptosi!).',
        x: 35,
        y: 525,
        width: 575
      },
      {
        id: 'sn3-pid',
        variant: 'explanation',
        title: 'Triade Clinica d’Esame (Neutrofili)',
        body: '• Difetto [[CD18]] = [[LAD-1]] (ritardo caduta cordone ombelicale, infezioni SENZA pus, neutrofilia altissima).\n• Difetto [[NOX2]] = [[CGD]] (test DHR-123 negativo, infezioni da batteri [[catalasi-positivi]]).',
        x: 645,
        y: 525,
        width: 585
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Superamento Barriera & Riconoscimento TLR4/MyD88',
        narrative: 'Il LPS batterico lega TLR4/MD-2 attivando MyD88 → NF-κB (TNF-α, IL-6, pro-IL-1β) e TRIF → IRF3.',
        focusNodeIds: ['nx-barrier-amps', 'n1-tlr4-myd88'],
        focusEdgeIds: ['ex-bar-tlr4']
      },
      {
        stepNumber: 2,
        title: 'Assemblaggio NLRP3, Caspasi-1 & Piroptosi',
        narrative: 'Un secondo segnale di stress (efflusso K+, cristalli urato) attiva NLRP3/ASC/Caspasi-1: si liberano IL-1β e IL-18 attraverso i pori di Gasdermina D.',
        focusNodeIds: ['n1-tlr4-myd88', 'n1-nlrp3-pyroptosis'],
        focusEdgeIds: ['e-1-1'],
        focusNoteIds: ['sn3-two-signal']
      },
      {
        stepNumber: 3,
        title: 'Cascata di Adesione Endoteliale & Diapedesi (CD18)',
        narrative: 'TNF-α e IL-1β inducono E/P-selectine (rolling) e ICAM-1 sull’endotelio. Le chemochine attivano l’integrina LFA-1 (CD11a/CD18) per l’arresto saldo e la diapedesi.',
        focusNodeIds: ['n1-nlrp3-pyroptosis', 'n1-cd18-extravasation'],
        focusEdgeIds: ['e-1-2'],
        focusNoteIds: ['sn3-pid']
      },
      {
        stepNumber: 4,
        title: 'Burst Respiratorio NOX2 & NETosi',
        narrative: 'Nel focolaio il neutrofilo fagocita il patogeno, genera anione superossido (NOX2 → MPO → ipoclorito) ed espelle reti di cromatina antimicrobiche (NETs).',
        focusNodeIds: ['n1-cd18-extravasation', 'n1-nox2-netosis'],
        focusEdgeIds: ['e-1-3'],
        focusNoteIds: ['sn3-pid']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 4 · DIFESA ANTIVIRALE COMPLETA & CELLULE NK (CAP. I, II, III, V)
  // --------------------------------------------------------------------------
  {
    id: 'path-04-antiviral',
    number: 4,
    title: '4. Difesa Antivirale Completa & Cellule NK',
    shortTitle: 'Circuito Antivirale & NK',
    subtitle: 'cGAS-STING / IFN-I → Immunoproteasoma/MHC-I → NK Missing-Self → Cross-Pres. cDC1 → CTL',
    examFocus: 'Doppia trappola antivirale (se il virus spegne MHC-I lo uccide la NK; se lo tiene lo uccide il CTL!)',
    chaptersCovered: 'Cap. I · II · III · V (Sez. 1.5, 1.6, 2.5, 2.6, 3.6, 5.4)',
    chaptersInvolved: [1, 2, 3, 5],
    boardWidth: 1260,
    boardHeight: 740,
    zones: [
      {
        id: 'z4-innate',
        title: 'Risposta Innata Precoce (Ore 0–48)',
        subtitle: 'Allarme IFN-I (PKR/OAS/MxA) & Sorveglianza NK Missing-Self',
        x: 24,
        y: 30,
        width: 605,
        height: 495,
        tone: 'teal'
      },
      {
        id: 'z4-adaptive',
        title: 'Risposta Adattativa Specifica (Giorni 4–10)',
        subtitle: 'Cross-Presentazione cDC1 → Sinapsi Litica CTL CD8+',
        x: 650,
        y: 30,
        width: 585,
        height: 495,
        tone: 'indigo'
      }
    ],
    nodeIds: [
      'n1-cgas-ifn1',
      'n2-mhc1-tap',
      'n1-nk-missing-self',
      'n2-cross-pres',
      'n3-tcr-zap70',
      'n3-ctl-perforin'
    ],
    layout: {
      'n1-cgas-ifn1': { x: 55, y: 115 },
      'n2-mhc1-tap': { x: 350, y: 115 },
      'n1-nk-missing-self': { x: 350, y: 355 },
      'n2-cross-pres': { x: 685, y: 115 },
      'n3-tcr-zap70': { x: 960, y: 195 },
      'n3-ctl-perforin': { x: 825, y: 375 }
    },
    edgeVerbs: {
      'b-ifn-mhc1': 'potenzia immunoproteasoma & MHC-I',
      'e-1-5': 'potenzia citotossicità NK',
      'b-mhc1-nk': 'inibisce NK via KIR (se MHC-I presente)',
      'e-2-3': 'carica peptidi esogeni su MHC-I',
      'b-cross-tcr': 'attiva TCR del CD8+ Naive',
      'ex-mhc1-ctl': 'riconosciuto dal CTL effettore'
    },
    studyNotes: [
      {
        id: 'sn4-trap',
        variant: 'mnemonic',
        title: 'La Doppia Trappola Antivirale (CTL vs NK)',
        body: '• Se la cellula infetta ESPRIME [[MHC-I]] con peptide virale → uccisa dal [[CTL CD8+]].\n• Se il virus (es. CMV, HIV-Nef) DOWN-REGOLA [[MHC-I]] → salta il freno [[KIR]] e la cellula viene lisata dalla [[Cellula NK]] (Missing-Self)!',
        x: 35,
        y: 555,
        width: 600
      },
      {
        id: 'sn4-isg',
        variant: 'cytokines',
        title: 'Stato Antivirale Indotto da IFN-I (α/β)',
        body: 'IFN-α/β attivano [[JAK1/TYK2 → STAT1/STAT2/IRF9 (ISGF3)]] accendendo 3 enzimi chiave: [[PKR]] (blocca sintesi proteica), [[2’-5’ OAS / RNasi L]] (degrada RNA virale) e [[MxA]] (blocca traffico virale).',
        x: 660,
        y: 555,
        width: 570
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Sensori Citosolici (cGAS-STING / RIG-I) & Stato Antivirale IFN-I',
        narrative: 'DNA o RNA virale nel citosol attivano STING/MAVS → IRF3/7 → IFN-α/β, che inducono PKR, OAS e MxA nelle cellule vicine.',
        focusNodeIds: ['n1-cgas-ifn1'],
        focusEdgeIds: [],
        focusNoteIds: ['sn4-isg']
      },
      {
        stepNumber: 2,
        title: 'Potenziamento MHC-I & Immunoproteasoma',
        narrative: 'IFN-I induce la sostituzione delle subunità del proteasoma (immunoproteasoma) e aumenta TAP1/2 e MHC-I per esporre al massimo i peptidi virali.',
        focusNodeIds: ['n1-cgas-ifn1', 'n2-mhc1-tap'],
        focusEdgeIds: ['b-ifn-mhc1']
      },
      {
        stepNumber: 3,
        title: 'Sorveglianza NK (Missing-Self & Bilancio KIR/NKG2D)',
        narrative: 'In condizioni sane MHC-I frena la NK tramite KIR (ITIM). Se un virus abbatte MHC-I e induce ligandi di stress (MICA/B → NKG2D), la NK libera Perforina e Granzimi.',
        focusNodeIds: ['n2-mhc1-tap', 'n1-nk-missing-self'],
        focusEdgeIds: ['e-1-5', 'b-mhc1-nk'],
        focusNoteIds: ['sn4-trap']
      },
      {
        stepNumber: 4,
        title: 'Cross-Presentazione cDC1 & Priming dei CD8+',
        narrative: 'Anche se non infettata, la dendritica cDC1 (XCR1+) fagocita detriti virali e li devia su MHC-I per attivare il TCR dei linfociti CD8+ Naive.',
        focusNodeIds: ['n2-cross-pres', 'n3-tcr-zap70'],
        focusEdgeIds: ['e-2-3', 'b-cross-tcr']
      },
      {
        stepNumber: 5,
        title: 'Sinapsi Litica CTL (Perforina/Granzima B) & Rischio HLH',
        narrative: 'Il CTL polarizza il MTOC e uccide la cellula infetta tramite Perforina/Granzima B. Se Perforina/Munc13-4 sono mutati, il CTL non uccide ma secerne IFN-γ senza fine (HLH!).',
        focusNodeIds: ['n2-mhc1-tap', 'n3-ctl-perforin'],
        focusEdgeIds: ['ex-mhc1-ctl'],
        focusNoteIds: ['sn4-trap']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 5 · ONTOGENESI LINFOCITARIA, V(D)J & PROCESSAZIONE MHC I/II (CAP. II)
  // --------------------------------------------------------------------------
  {
    id: 'path-05-vdj-mhc',
    number: 5,
    title: '5. Ontogenesi Linfocitaria, V(D)J & Processazione MHC',
    shortTitle: 'V(D)J, BTK & MHC I/II',
    subtitle: 'RAG1/2 & TdT → Checkpoint Pre-BCR/BTK (Bruton) & Timo/AIRE → Vie MHC-I (TAP) vs MHC-II (HLA-DM)',
    examFocus: 'Generazione della diversità recettoriale, errori congeniti (SCID/Omenn/Bruton) e tasche MHC (Molfetta / Galandrini)',
    chaptersCovered: 'Cap. II (Sez. 2.1–2.8)',
    chaptersInvolved: [2],
    boardWidth: 1260,
    boardHeight: 740,
    zones: [
      {
        id: 'z5-ontogeny',
        title: 'Ontogenesi & Ricombinazione Somatica V(D)J',
        subtitle: 'Midollo Osseo (B) & Timo (T) · Esclusione Allelica',
        x: 24,
        y: 30,
        width: 600,
        height: 495,
        tone: 'indigo'
      },
      {
        id: 'z5-mhc',
        title: 'Processazione & Presentazione Antigenica MHC (6p21.3)',
        subtitle: 'Via Citosolica (MHC-I) vs Via Endocitaria (MHC-II) & Cross-Presentazione',
        x: 645,
        y: 30,
        width: 590,
        height: 495,
        tone: 'sky'
      }
    ],
    nodeIds: [
      'n2-rag-vdj',
      'n2-prebcr-btk',
      'n2-thymus-aire',
      'n2-mhc1-tap',
      'n2-mhc2-hladm',
      'n2-cross-pres'
    ],
    layout: {
      'n2-rag-vdj': { x: 55, y: 125 },
      'n2-prebcr-btk': { x: 345, y: 115 },
      'n2-thymus-aire': { x: 345, y: 350 },
      'n2-mhc1-tap': { x: 675, y: 115 },
      'n2-mhc2-hladm': { x: 675, y: 350 },
      'n2-cross-pres': { x: 960, y: 225 }
    },
    edgeVerbs: {
      'e-2-1': 'assembla catena μ → testa Pre-BCR/BTK',
      'e-2-2': 'genera TCR → entra in selezione timica',
      'e-2-3': 'devia Ag esogeni su MHC-I',
      'e-2-4': 'presenta peptidi self su MHC-II nel Timo'
    },
    studyNotes: [
      {
        id: 'sn5-vdj',
        variant: 'mnemonic',
        title: 'Regola 12/23 & Diversità Giunzionale V(D)J',
        body: '• [[RAG1/2]] tagliano le RSS (regola 12/23); [[Artemis]] apre le forcine (nucleotidi P); [[TdT]] aggiunge nucleotidi [[N]] casuali; [[DNA-PK/Ligasi IV]] richiudono (NHEJ).\n• Mutazione parziale RAG = [[Sindrome di Omenn]] (eritrodermia + eosinofilia).',
        x: 35,
        y: 555,
        width: 590
      },
      {
        id: 'sn5-mhc-diff',
        variant: 'explanation',
        title: 'Confronto Rapido MHC-I vs MHC-II',
        body: '• [[MHC-I]] (tasca chiusa, 8–10 aa): Ag citosolico → Proteasoma → [[TAP1/2]] → Reticolo Endoplasmatico (Tapasina).\n• [[MHC-II]] (tasca aperta, 13–25 aa): Ag endocitato → catena invariante [[Ii/CLIP]] rimossa da [[HLA-DM]] negli endosomi MIIC.',
        x: 645,
        y: 555,
        width: 585
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Ricombinazione Somatica V(D)J (RAG1/2, Artemis, TdT)',
        narrative: 'Nei progenitori B e T il complesso RAG1/2 riarrangia i segmenti V, D, J; TdT massimizza la variabilità della regione CDR3.',
        focusNodeIds: ['n2-rag-vdj'],
        focusEdgeIds: [],
        focusNoteIds: ['sn5-vdj']
      },
      {
        stepNumber: 2,
        title: 'Checkpoint Pre-BCR & Tirosin-Chinasi BTK (Bruton)',
        narrative: 'La catena pesante μ si associa alla catena leggera surrogata (VpreB/λ5): il segnale via BTK blocca ulteriori riarrangiamenti (esclusione allelica). KO di BTK → Agammaglobulinemia X-linked.',
        focusNodeIds: ['n2-rag-vdj', 'n2-prebcr-btk'],
        focusEdgeIds: ['e-2-1']
      },
      {
        stepNumber: 3,
        title: 'Selezione Timica Positiva, Negativa & Fattore AIRE',
        narrative: 'Nel timo i timociti doppio-positivi (CD4+CD8+) subiscono selezione positiva (restrizione MHC) e selezione negativa (eliminazione autoreattivi grazie ad AIRE sulle mTEC).',
        focusNodeIds: ['n2-rag-vdj', 'n2-thymus-aire'],
        focusEdgeIds: ['e-2-2']
      },
      {
        stepNumber: 4,
        title: 'Via Citosolica (MHC-I / TAP) vs Via Endocitaria (MHC-II / HLA-DM)',
        narrative: 'I peptidi endogeni entrano nel RE tramite TAP1/2 su MHC-I; i peptidi esogeni spiazzano CLIP su MHC-II grazie a HLA-DM (sotto controllo di HLA-DO) guidando anche la selezione timica.',
        focusNodeIds: ['n2-mhc1-tap', 'n2-mhc2-hladm'],
        focusEdgeIds: ['e-2-4'],
        focusNoteIds: ['sn5-mhc-diff']
      },
      {
        stepNumber: 5,
        title: 'Cross-Presentazione (cDC1) & Vie Non Classiche',
        narrative: 'Le dendritiche cDC1 incrociano le due vie presentando antigeni extracellulari su MHC-I. Inoltre CD1 presenta lipidi e MR1 presenta metaboliti della vitamina B2 ai MAIT.',
        focusNodeIds: ['n2-mhc1-tap', 'n2-cross-pres'],
        focusEdgeIds: ['e-2-3']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 6 · SINAPSI T, COOPERAZIONE T-B, CENTRO GERMINATIVO (AID) & TI (CAP. III)
  // --------------------------------------------------------------------------
  {
    id: 'path-06-synapse-gc',
    number: 6,
    title: '6. Sinapsi T, Cooperazione T-B, Centro Germinativo & TI',
    shortTitle: 'Sinapsi T-B & Centro Germ.',
    subtitle: '3 Segnali T (Lck/ZAP-70, NFAT/IL-2, CD28 ⊣ CTLA-4) → CD40L–CD40 → AID (SHM/CSR) vs TI-1/2',
    examFocus: 'Segnalazione TCR, farmaci CNI, Sindrome Iper-IgM, dinamica Dark/Light Zone e risposte T-indipendenti (Galandrini / Molfetta)',
    chaptersCovered: 'Cap. III (Sez. 3.1–3.4)',
    chaptersInvolved: [3, 4],
    boardWidth: 1280,
    boardHeight: 750,
    zones: [
      {
        id: 'z6-tsynapse',
        title: 'Sinapsi Immunologica T (SMAC) & Segnali 1–2–3',
        subtitle: 'Segregazione cinetica CD45 · Cascata Lck/ZAP-70 · Calcineurina/IL-2',
        x: 24,
        y: 30,
        width: 600,
        height: 495,
        tone: 'sky'
      },
      {
        id: 'z6-bcenter',
        title: 'Cooperazione T-B, Centro Germinativo (AID) & Risposte TI',
        subtitle: 'Confine T-B → Dark/Light Zone (SHM/CSR) vs B-1/MZ & Freni ITIM',
        x: 645,
        y: 30,
        width: 610,
        height: 495,
        tone: 'indigo'
      }
    ],
    nodeIds: [
      'n3-tcr-zap70',
      'n3-calcineurin-il2',
      'n3-cd28-ctla4',
      'n3-cd40l-cd40',
      'n3-gc-aid',
      'nx-ti-b1-mz',
      'n4-fcgr2b-itim'
    ],
    layout: {
      'n3-tcr-zap70': { x: 55, y: 110 },
      'n3-calcineurin-il2': { x: 350, y: 110 },
      'n3-cd28-ctla4': { x: 205, y: 345 },
      'n3-cd40l-cd40': { x: 675, y: 110 },
      'n3-gc-aid': { x: 970, y: 110 },
      'nx-ti-b1-mz': { x: 970, y: 345 },
      'n4-fcgr2b-itim': { x: 675, y: 345 }
    },
    edgeIds: [
      'e-3-1',
      'e-3-2',
      'ex-il2-cd40l',
      'e-3-5',
      'ex-cd40-ti',
      'ex-fcgr2b-ti',
      'b-fcgr2b-aid'
    ],
    edgeVerbs: {
      'e-3-1': 'PLCγ1 / Ca2+ → Calcineurina → NFAT/IL-2',
      'e-3-2': 'CD28 amplifica · CTLA-4 frena (trans-endocitosi)',
      'ex-il2-cd40l': 'espone CD40L sul T helper attivato',
      'e-3-5': 'attiva NF-κB e trascrizione AID nel B',
      'ex-cd40-ti': 'vs risposta T-indipendente (solo IgM)',
      'ex-fcgr2b-ti': 'SHIP-1 ⊣ spegne il segnale B',
      'b-fcgr2b-aid': 'ITIM ⊣ frena maturazione B'
    },
    studyNotes: [
      {
        id: 'sn6-signals',
        variant: 'mnemonic',
        title: 'I 3 Segnali dell’Attivazione T & Farmaci Chiave',
        body: '1. [[TCR + pMHC]] (Lck → ITAM → [[ZAP-70]]).\n2. [[CD28 + B7]] (sopravvivenza Bcl-xL; frenato da [[CTLA-4]]).\n3. [[Citochine]] (IL-2 su CD25 → [[JAK1/3-STAT5]]). Tacrolimus/Ciclosporina bloccano [[Calcineurina/NFAT]].',
        x: 35,
        y: 555,
        width: 590
      },
      {
        id: 'sn6-gc',
        variant: 'explanation',
        title: 'Dark Zone vs Light Zone nel Centro Germinativo',
        body: '• [[Dark Zone]] (CXCR4+): centroblasti proliferano e [[AID]] esegue Ipermutazione Somatica (SHM).\n• [[Light Zone]] (CXCR5+): selezione d’affinità su FDC + Tfh e [[Switch Isotipico (CSR)]]. KO di CD40L/AID = [[Sindrome Iper-IgM]]!',
        x: 645,
        y: 555,
        width: 605
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Sinapsi SMAC & Cascata Lck → ZAP-70',
        narrative: 'Nella sinapsi immunologica la grande fosfatasi CD45 viene esclusa dal cSMAC: Lck fosforila gli ITAM di CD3/ζ reclutando ZAP-70 e l’adattatore LAT.',
        focusNodeIds: ['n3-tcr-zap70'],
        focusEdgeIds: [],
        focusNoteIds: ['sn6-signals']
      },
      {
        stepNumber: 2,
        title: 'Via Ca2+/Calcineurina/NFAT & Asse Autocrino IL-2',
        narrative: 'PLCγ1 libera IP3/Ca2+ attivando la Calcineurina che defosforila NFAT: parte la trascrizione di IL-2 e della catena α (CD25) ad alta affinità.',
        focusNodeIds: ['n3-tcr-zap70', 'n3-calcineurin-il2'],
        focusEdgeIds: ['e-3-1']
      },
      {
        stepNumber: 3,
        title: 'Bilancio Costimolatorio: CD28 (Acceleratore) vs CTLA-4 (Freno)',
        narrative: 'CD28 consolida l’attivazione; successivamente CTLA-4 (affinità 20× maggiore per B7) sottrae CD80/86 per trans-endocitosi spegnendo la risposta.',
        focusNodeIds: ['n3-cd28-ctla4', 'n3-calcineurin-il2'],
        focusEdgeIds: ['e-3-2']
      },
      {
        stepNumber: 4,
        title: 'Cooperazione T-B (CD40L–CD40) & Centro Germinativo (AID)',
        narrative: 'Il legame CD40L–CD40 accende l’enzima AID nel linfocita B per Ipermutazione Somatica (SHM) e Switch Isotipico (CSR). Un difetto causa Sindrome da Iper-IgM.',
        focusNodeIds: ['n3-cd40l-cd40', 'n3-gc-aid'],
        focusEdgeIds: ['ex-il2-cd40l', 'e-3-5'],
        focusNoteIds: ['sn6-gc']
      },
      {
        stepNumber: 5,
        title: 'Risposte T-Indipendenti (B-1/MZ) & Feedback Negativo FcγRIIB',
        narrative: 'I polisaccaridi capsulari (TI-2) attivano i B della zona marginale producendo IgM rapide senza memoria. Le IgG accumulate frenano nuovi B tramite il recettore ITIM FcγRIIB.',
        focusNodeIds: ['nx-ti-b1-mz', 'n4-fcgr2b-itim'],
        focusEdgeIds: ['ex-cd40-ti', 'ex-fcgr2b-ti', 'b-fcgr2b-aid']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 7 · IL SISTEMA DEL COMPLEMENTO: LE 3 VIE & PORO MAC (CAP. IV)
  // (Ispirato direttamente alla 3ª immagine degli appunti sul Complemento!)
  // --------------------------------------------------------------------------
  {
    id: 'path-07-complement',
    number: 7,
    title: '7. Il Complemento: Le 3 Vie, Convertasi & Poro MAC',
    shortTitle: 'Complemento (3 Vie & MAC)',
    subtitle: 'Via Classica (C1qrs) · Via Alternativa (Tick-over C3bBb) · Via Lectinica (MBL/MASP-2) → C3/C5 → MAC',
    examFocus: 'Cascata enzimatica passo-passo, regola mnemonica a/b, 7 regolatori self e patologie (HAE, aHUS, EPN) (Morrone / Soriani)',
    chaptersCovered: 'Cap. IV (Sez. 4.1, 4.2)',
    chaptersInvolved: [4],
    boardWidth: 1280,
    boardHeight: 830,
    zones: [
      {
        id: 'z7-classic',
        title: 'VIA CLASSICA (Anticorpo-Dipendente)',
        subtitle: 'C1q (IgM/IgG) → C1r/C1s → C4b2a · Freno: C1-INH',
        x: 24,
        y: 128,
        width: 390,
        height: 215,
        tone: 'indigo'
      },
      {
        id: 'z7-alt',
        title: 'VIA ALTERNATIVA (Innata · Tick-Over)',
        subtitle: 'C3(H2O) + Fattore B/D → C3bBb + Properdina · Freno: FH/FI',
        x: 444,
        y: 128,
        width: 390,
        height: 215,
        tone: 'emerald'
      },
      {
        id: 'z7-lectin',
        title: 'VIA LECTINICA (Innata · Mannosio)',
        subtitle: 'MBL / Ficoline → MASP-1/2 → C4b2a',
        x: 864,
        y: 128,
        width: 390,
        height: 215,
        tone: 'teal'
      },
      {
        id: 'z7-effector',
        title: 'CONVERGENZA & VIE EFFETTRICI COMUNI',
        subtitle: 'Amplificazione C3b (Opsonizzazione) · C3a/C5a (Anafilatossine) · Poro Litico MAC (C5b-6-7-8-9)',
        x: 24,
        y: 372,
        width: 1230,
        height: 295,
        tone: 'rose'
      }
    ],
    nodeIds: [
      'n4-c1q-c1inh',
      'n4-c3bbb-fh',
      'nx-comp-lectin',
      'nx-comp-c3c5',
      'n4-mac-cd55-cd59'
    ],
    layout: {
      'n4-c1q-c1inh': { x: 92, y: 196 },
      'n4-c3bbb-fh': { x: 515, y: 196 },
      'nx-comp-lectin': { x: 935, y: 196 },
      'nx-comp-c3c5': { x: 240, y: 455 },
      'n4-mac-cd55-cd59': { x: 780, y: 455 }
    },
    edgeIds: [
      'ex-c1q-c3c5',
      'ex-alt-c3c5',
      'ex-lec-c3c5',
      'ex-c3c5-mac'
    ],
    edgeVerbs: {
      'ex-c1q-c3c5': 'C4 → C4b+C4a · C2 → C4b2a',
      'ex-alt-c3c5': 'Tick-over C3 + FB/FD → C3bBb',
      'ex-lec-c3c5': 'MASP-2 taglia C4/C2 → C4b2a',
      'ex-c3c5-mac': 'C5b → recluta C6, C7, C8 e (C9)n'
    },
    studyNotes: [
      {
        id: 'sn7-header',
        variant: 'explanation',
        title: 'Il Sistema del Complemento in Sintesi',
        body: 'Famiglia di proteine plasmatiche inattive che si attivano a cascata enzimatica ([[3 vie]] convergenti su [[C3]]) controllate da [[7 regolatori]] che proteggono le cellule self (C1-INH, Fattore H, Fattore I, MCP/CD46, DAF/CD55, CD59, C4bp).',
        x: 24,
        y: 18,
        width: 730
      },
      {
        id: 'sn7-ab-rule',
        variant: 'mnemonic',
        title: 'Regola Mnemonica Frammenti "a" vs "b"',
        body: '• Frammento [[a]] (C3a, C4a, C5a) → torna nel [[torrente circolatorio]] (anafilatossina / chemiotassi).\n• Frammento [[b]] (C3b, C4b) → si lega covalentemente (tioestere) e [[opsonizza]] il patogeno.',
        x: 778,
        y: 18,
        width: 476
      },
      {
        id: 'sn7-diseases',
        variant: 'cytokines',
        title: 'Patologie da Guasto dei Freni (Test KO!)',
        body: '• KO [[C1-INH]] → [[Angioedema Ereditario (HAE)]] da eccesso di [[Bradichinina]] (no risposta a cortisone!).\n• KO [[Fattore H/I]] → [[aHUS]] (microangiopatia renale) & polimorfismo [[Y402H]] (AMD).\n• KO [[PIGA (CD55/CD59)]] → [[EPN]] (emolisi intravascolare, terapia: [[Eculizumab]] anti-C5).',
        x: 24,
        y: 690,
        width: 1230
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Via Classica: C1qrs → C4b2a (Frenata da C1-INH)',
        narrative: 'C1q lega IgM (1 sola molecola "a graffetta") o ≥2 IgG, attivando C1r/C1s che tagliano C4 e C2 per formare la C3 convertasi C4b2a. C1-INH inattiva C1r/C1s e la callicreina.',
        focusNodeIds: ['n4-c1q-c1inh'],
        focusEdgeIds: [],
        focusNoteIds: ['sn7-header']
      },
      {
        stepNumber: 2,
        title: 'Via Alternativa: Tick-Over di C3 → C3bBb + Properdina',
        narrative: 'Idrolisi spontanea lenta di C3 genera C3b che richiama Fattore B e Fattore D formando la C3 convertasi amplificatrice C3bBb (stabilizzata 10× dalla Properdina, frenata sulle cellule self dal Fattore H).',
        focusNodeIds: ['n4-c3bbb-fh'],
        focusEdgeIds: []
      },
      {
        stepNumber: 3,
        title: 'Via Lectinica: MBL / Ficoline → MASP-2 → C4b2a',
        narrative: 'Anticorpo-indipendente: MBL riconosce mannosio sui patogeni e attiva MASP-2, che cliva C4 e C2 generando esattamente la stessa C3 convertasi della via classica.',
        focusNodeIds: ['nx-comp-lectin'],
        focusEdgeIds: []
      },
      {
        stepNumber: 4,
        title: 'Convergenza su C3 & C5 Convertasi (Opsonizzazione & Anafilotossine)',
        narrative: 'Tutte e 3 le vie tagliano C3 (C3b opsonizza via legame tioestere + CR1/CR3; C3a infiamma) e assemblano la C5 convertasi (C4b2a3b / C3bBb3b) che libera C5a (chemiotattico) e C5b.',
        focusNodeIds: ['n4-c1q-c1inh', 'n4-c3bbb-fh', 'nx-comp-lectin', 'nx-comp-c3c5'],
        focusEdgeIds: ['ex-c1q-c3c5', 'ex-alt-c3c5', 'ex-lec-c3c5'],
        focusNoteIds: ['sn7-ab-rule']
      },
      {
        stepNumber: 5,
        title: 'Assemblaggio Poro Litico MAC (C5b-9) & Freni CD55/CD59',
        narrative: 'C5b recluta C6, C7 (idrofobico, entra in membrana), C8 e polimeri di C9 (omologo alla Perforina) causando lisi osmotica. Gli eritrociti self si difendono con CD55 (DAF) e CD59 (Protectina).',
        focusNodeIds: ['nx-comp-c3c5', 'n4-mac-cd55-cd59'],
        focusEdgeIds: ['ex-c3c5-mac'],
        focusNoteIds: ['sn7-diseases']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 8 · EFFETTORI UMORALI, RECETTORI Fc & MONOCLONALI mAb (CAP. IV)
  // --------------------------------------------------------------------------
  {
    id: 'path-08-fcr-mabs',
    number: 8,
    title: '8. Effettori Umorali, Recettori Fc & Monoclonali (mAb)',
    shortTitle: 'Recettori Fc & Monoclonali',
    subtitle: 'Switch Isotipico IgG (Asn297) → FcγRIIIA (ADCC NK) ⊣ FcγRIIB (ITIM) → FcRn & Ingegneria BiTE/ADC',
    examFocus: 'Funzioni degli isotipi Ig, glicosilazione Asn297, emivita FcRn, ibridomi HAT e anticorpi ingegnerizzati (Molfetta)',
    chaptersCovered: 'Cap. IV (Sez. 4.3, 4.4)',
    chaptersInvolved: [3, 4],
    boardWidth: 1260,
    boardHeight: 720,
    zones: [
      {
        id: 'z8-fcr',
        title: 'Biologia dei Recettori Fc (Attivatori ITAM vs Inibitore ITIM)',
        subtitle: 'Opsonizzazione, ADCC NK (CD16a) & Controllo a Feedback (FcγRIIB)',
        x: 24,
        y: 30,
        width: 785,
        height: 465,
        tone: 'amber'
      },
      {
        id: 'z8-biotech',
        title: 'Riciclo FcRn & Biotecnologia mAb',
        subtitle: 'Ibridomi HAT · Umanizzazione · BiTE · ADC',
        x: 830,
        y: 30,
        width: 405,
        height: 465,
        tone: 'indigo'
      }
    ],
    nodeIds: [
      'n3-gc-aid',
      'n4-fcgr3a-adcc',
      'n4-fcgr2b-itim',
      'n4-fcrn-mabs'
    ],
    layout: {
      'n3-gc-aid': { x: 60, y: 205 },
      'n4-fcgr3a-adcc': { x: 470, y: 115 },
      'n4-fcgr2b-itim': { x: 470, y: 335 },
      'n4-fcrn-mabs': { x: 890, y: 205 }
    },
    edgeIds: [
      'ex-gc-fcgr3a',
      'e-4-4',
      'ex-gc-fcrn',
      'ex-fcgr3a-mabs'
    ],
    edgeVerbs: {
      'ex-gc-fcgr3a': 'IgG1/IgG3 → lega CD16a (ADCC NK)',
      'e-4-4': 'ITIM / SHIP-1 ⊣ smorza ADCC & B',
      'ex-gc-fcrn': 'salva IgG a pH 6.0 (emivita 21 gg)',
      'ex-fcgr3a-mabs': 'ingegneria Fc → potenziamento terapeutico'
    },
    studyNotes: [
      {
        id: 'sn8-asn297',
        variant: 'mnemonic',
        title: 'Glicosilazione Asn297 & Gerarchia Isotipi',
        body: '• Il residuo [[Asn297]] sul dominio CH2 è indispensabile per legare i FcγR: l’[[afucosilazione]] aumenta l’affinità per CD16a (ADCC 50×, es. Obinutuzumab).\n• Fissazione Complemento: [[IgM > IgG3 > IgG1]] (IgG4 e IgA non fissano la via classica!).',
        x: 35,
        y: 525,
        width: 600
      },
      {
        id: 'sn8-mabs',
        variant: 'explanation',
        title: 'Nomenclatura & Piattaforme dei Monoclonali',
        body: '• Suffissi: [[-omab]] (murino), [[-ximab]] (chimerico), [[-zumab]] (umanizzato), [[-umab]] (umano).\n• [[BiTE]] (es. Blinatumomab CD19×CD3): ponte diretto T-tumore.\n• [[ADC]] (es. Trastuzumab-Deruxtecan): anticorpo + chemioterapico mirato.',
        x: 660,
        y: 525,
        width: 570
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Generazione degli Isotipi IgG ad Alta Affinità',
        narrative: 'Dal Centro Germinativo (AID) emergono IgG1/IgG3 ad alta affinità, la cui regione Fc determina la funzione effettrice (ADCC, fagocitosi, complemento, emivita).',
        focusNodeIds: ['n3-gc-aid'],
        focusEdgeIds: [],
        focusNoteIds: ['sn8-asn297']
      },
      {
        stepNumber: 2,
        title: 'FcγR Attivatori (ITAM) & ADCC delle Cellule NK',
        narrative: 'FcγRIIIA (CD16a) sulle cellule NK riconosce le IgG legate a cellule infette o tumorali e innesca la citotossicità cellulo-mediata anticorpo-dipendente (ADCC).',
        focusNodeIds: ['n3-gc-aid', 'n4-fcgr3a-adcc'],
        focusEdgeIds: ['ex-gc-fcgr3a']
      },
      {
        stepNumber: 3,
        title: 'FcγRIIB: L’Unico Recettore Fc Inibitore (ITIM)',
        narrative: 'Espresso su linfociti B e cellule mieloidi, recluta la fosfatasi SHIP-1 imponendo la soglia di attivazione e prevenendo l’autoimmunità da immunocomplessi.',
        focusNodeIds: ['n4-fcgr2b-itim', 'n4-fcgr3a-adcc'],
        focusEdgeIds: ['e-4-4']
      },
      {
        stepNumber: 4,
        title: 'Recettore FcRn & Ingegneria dei Monoclonali (BiTE / ADC)',
        narrative: 'FcRn lega le IgG a pH endosomiale acido (6.0) e le rilascia a pH neutro (7.4) garantendo 21 giorni di emivita e passaggio placentare. Le stesse proprietà guidano mAb, BiTE e ADC.',
        focusNodeIds: ['n4-fcgr3a-adcc', 'n4-fcrn-mabs'],
        focusEdgeIds: ['ex-gc-fcrn', 'ex-fcgr3a-mabs'],
        focusNoteIds: ['sn8-mabs']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 9 · MUCOSE (GALT), sIgA, MICROBIOTA & VACCINOLOGIA (CAP. V)
  // --------------------------------------------------------------------------
  {
    id: 'path-09-mucosal-vaccines',
    number: 9,
    title: '9. Mucose (GALT), sIgA, Microbiota & Vaccinologia',
    shortTitle: 'Mucose, Microbiota & Vaccini',
    subtitle: 'Cellule M (Peyer) → Homing α4β7/CCR9 → pIgR/sIgA · SCFA/Gut-Brain → Piattaforme Vaccinali (mRNA-LNP)',
    examFocus: 'Tolleranza orale, esclusione immune delle sIgA, 5 vie dell’asse intestino-cervello e vaccini moderni (Soriani)',
    chaptersCovered: 'Cap. V (Sez. 5.1–5.5)',
    chaptersInvolved: [5, 7],
    boardWidth: 1280,
    boardHeight: 740,
    zones: [
      {
        id: 'z9-galt',
        title: 'Circuito Mucosale GALT & Transcitosi sIgA',
        subtitle: 'Campionamento Cellule M → Imprinting Acido Retinoico → Esclusione Immune',
        x: 24,
        y: 30,
        width: 850,
        height: 235,
        tone: 'teal'
      },
      {
        id: 'z9-micro',
        title: 'Microbiota, SCFA & Tolleranza Orale',
        subtitle: 'Butirrato → pTreg FOXP3 & 5 Vie Gut-Brain',
        x: 24,
        y: 285,
        width: 850,
        height: 235,
        tone: 'emerald'
      },
      {
        id: 'z9-vacc',
        title: 'Vaccinologia Razionale',
        subtitle: 'Coniugati · Subunità · mRNA-LNP · Immunità di Gregge',
        x: 895,
        y: 30,
        width: 360,
        height: 490,
        tone: 'sky'
      }
    ],
    nodeIds: [
      'n5-mcells-galt',
      'n5-homing-a4b7',
      'n5-pigr-siga',
      'n5-microbiota-scfa',
      'n7-treg-foxp3',
      'nx-ti-b1-mz',
      'n5-vaccines-mrna'
    ],
    layout: {
      'n5-mcells-galt': { x: 48, y: 105 },
      'n5-homing-a4b7': { x: 330, y: 105 },
      'n5-pigr-siga': { x: 605, y: 105 },
      'n5-microbiota-scfa': { x: 48, y: 360 },
      'n7-treg-foxp3': { x: 380, y: 360 },
      'nx-ti-b1-mz': { x: 945, y: 105 },
      'n5-vaccines-mrna': { x: 945, y: 345 }
    },
    edgeIds: [
      'e-5-1',
      'e-5-2',
      'b-scfa-treg',
      'ex-galt-vacc',
      'ex-vacc-ti'
    ],
    edgeVerbs: {
      'e-5-1': 'DC CD103+ + Ac. Retinoico → α4β7/CCR9',
      'e-5-2': 'lamina propria → pIgR trasporta sIgA',
      'b-scfa-treg': 'Butirrato (HDACi) → induce pTreg FOXP3',
      'ex-galt-vacc': 'vaccini mucosali stimolano sIgA',
      'ex-vacc-ti': 'da glicoconiugati a mRNA-LNP'
    },
    studyNotes: [
      {
        id: 'sn9-siga',
        variant: 'mnemonic',
        title: 'Chiave d’Esame: Homing Intestinale & Componente Secretoria',
        body: '• [[Acido Retinoico]] (Vit. A) da DC CD103+ imprime [[α4β7]] (lega [[MAdCAM-1]], bersaglio di Vedolizumab) e [[CCR9]] (lega CCL25).\n• La [[Componente Secretoria]] (residuo del recettore [[pIgR]]) avvolge il dimero sIgA proteggendolo dalle proteasi intestinali.',
        x: 35,
        y: 550,
        width: 600
      },
      {
        id: 'sn9-vaccines',
        variant: 'explanation',
        title: 'Vaccini mRNA-LNP & Immunità di Gregge',
        body: '• I vaccini [[mRNA-LNP]] usano [[N1-metilpseudouridina]] (evita eccessiva attivazione TLR7/8 e blocco traduzione) e LNP come adiuvante intrinseco.\n• Soglia immunità di gregge: [[HIT = 1 − 1/R0]] (es. Morbillo R0≈15 → serve >93%).',
        x: 660,
        y: 550,
        width: 590
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Campionamento Mucosale tramite Cellule M (Placche di Peyer)',
        narrative: 'Le cellule M prive di microvilli e muco trasferiscono antigeni luminali per transcitosi alle DC CD103+ sottostanti.',
        focusNodeIds: ['n5-mcells-galt'],
        focusEdgeIds: []
      },
      {
        stepNumber: 2,
        title: 'Imprinting con Acido Retinoico & Homing Intestinale (α4β7/CCR9)',
        narrative: 'Nei linfonodi mesenterici le DC CD103+ secernono Acido Retinoico e TGF-β, inducendo lo switch IgA e i codici di rientro intestinale α4β7/CCR9.',
        focusNodeIds: ['n5-mcells-galt', 'n5-homing-a4b7'],
        focusEdgeIds: ['e-5-1'],
        focusNoteIds: ['sn9-siga']
      },
      {
        stepNumber: 3,
        title: 'Transcitosi pIgR & Esclusione Immune delle sIgA',
        narrative: 'Le IgA dimeriche (unite dalla catena J) legano pIgR sul polo basolaterale dell’enterocita e vengono secrete nel lume con la Componente Secretoria, neutralizzando i microbi senza infiammazione.',
        focusNodeIds: ['n5-homing-a4b7', 'n5-pigr-siga'],
        focusEdgeIds: ['e-5-2'],
        focusNoteIds: ['sn9-siga']
      },
      {
        stepNumber: 4,
        title: 'Microbiota, SCFA (Butirrato) & Tolleranza Orale (pTreg)',
        narrative: 'La fermentazione delle fibre genera SCFA (Butirrato): inibisce le HDAC promovendo l’acetilazione del locus FOXP3 (pTreg) e comunica col SNC lungo le 5 vie dell’Asse Gut-Brain.',
        focusNodeIds: ['n5-microbiota-scfa', 'n7-treg-foxp3'],
        focusEdgeIds: ['b-scfa-treg']
      },
      {
        stepNumber: 5,
        title: 'Piattaforme Vaccinali: dai Glicoconiugati agli mRNA-LNP',
        narrative: 'I vaccini mimano l’infezione in sicurezza: glicoconiugati (superano il limite TI-2 nei lattanti), subunità adiuvate e mRNA-LNP modificati con pseudouridina.',
        focusNodeIds: ['nx-ti-b1-mz', 'n5-vaccines-mrna'],
        focusEdgeIds: ['ex-galt-vacc', 'ex-vacc-ti'],
        focusNoteIds: ['sn9-vaccines']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 10 · IPERSENSIBILITÀ GELL & COOMBS (TIPI I–IV) & CELIACHIA (CAP. VI)
  // --------------------------------------------------------------------------
  {
    id: 'path-10-hypersensitivity',
    number: 10,
    title: '10. Ipersensibilità (Tipi I–IV di Gell & Coombs) & Celiachia',
    shortTitle: 'Ipersensibilità I–IV & Celiachia',
    subtitle: 'Tipo I (IgE/Mastociti) · Tipo II (AB0/Rh/Recettori) · Tipo III (Immunocomplessi) · Tipo IV (Pichler & Celiachia)',
    examFocus: 'Confronto completo dei 4 meccanismi di danno immuno-mediato, diagnostica (Coombs, Mantoux/IGRA) e celiachia (Antonangeli / Galandrini / Soriani)',
    chaptersCovered: 'Cap. VI (Sez. 6.1–6.6)',
    chaptersInvolved: [6],
    boardWidth: 1280,
    boardHeight: 760,
    zones: [
      {
        id: 'z10-t1',
        title: 'TIPO I · Immediata / Allergica (IgE)',
        subtitle: 'Minuti (fase immediata) & 6–24h (fase tardiva eosinofila)',
        x: 24,
        y: 28,
        width: 590,
        height: 235,
        tone: 'rose'
      },
      {
        id: 'z10-t23',
        title: 'TIPO II (Ag Fisso) & TIPO III (Ag Solubile / IC)',
        subtitle: 'Mediati da IgG / IgM + Complemento + FcγR',
        x: 640,
        y: 28,
        width: 615,
        height: 235,
        tone: 'amber'
      },
      {
        id: 'z10-t4',
        title: 'TIPO IV · Ritardata Cellulo-Mediata (48–72 h)',
        subtitle: 'Sottotipi di Pichler (IVa–IVd) · Dermatite da Contatto · Mantoux/IGRA · Celiachia',
        x: 24,
        y: 288,
        width: 1230,
        height: 220,
        tone: 'purple'
      }
    ],
    nodeIds: [
      'nx-barrier-amps',
      'n6-type1-fceri',
      'n6-mast-mediators',
      'n6-type2-cytotoxic',
      'n6-type3-ic',
      'n6-type4-celiac'
    ],
    layout: {
      'n6-type1-fceri': { x: 48, y: 105 },
      'n6-mast-mediators': { x: 340, y: 105 },
      'n6-type2-cytotoxic': { x: 668, y: 105 },
      'n6-type3-ic': { x: 975, y: 105 },
      'nx-barrier-amps': { x: 60, y: 358 },
      'n6-type4-celiac': { x: 520, y: 358 }
    },
    edgeIds: [
      'ex-bar-type1',
      'e-6-1',
      'ex-t2-t3',
      'ex-t3-t4'
    ],
    edgeVerbs: {
      'ex-bar-type1': 'Der p 1 + TSLP → sensibilizzazione IgE',
      'e-6-1': 'cross-linking IgE → degranulazione',
      'ex-t2-t3': 'Ag fisso cellulare vs IC circolanti',
      'ex-t3-t4': 'vs danno T-mediato senza anticorpi'
    },
    studyNotes: [
      {
        id: 'sn10-t123',
        variant: 'mnemonic',
        title: 'Regola Rapida Gell & Coombs (Tipi I–III)',
        body: '• [[Tipo I]]: [[IgE]] su FcεRI → Istamina (minuti), Leucotrieni LTC4/D4/E4 & Eosinofili (tardiva). Terapia emergenza: [[Adrenalina IM]].\n• [[Tipo II]]: [[IgG/IgM]] contro Ag fissi (AB0, Rh/MEN → Test di [[Coombs]], Miastenia anti-AChR, Graves anti-TSHR).\n• [[Tipo III]]: eccesso moderato di Ag solubile (curva [[Heidelberger-Kendall]]) → deposizione vascolare C3a/C5a (Arthus, Malattia da Siero).',
        x: 35,
        y: 535,
        width: 620
      },
      {
        id: 'sn10-t4',
        variant: 'explanation',
        title: 'Tipo IV (Pichler IVa–IVd) & Patogenesi Celiachia',
        body: '• [[IVa]] (Th1/Macrofagi: Mantoux), [[IVb]] (Th2/Eosinofili: DRESS), [[IVc]] (CTL: SJS/TEN, DAC), [[IVd]] (Th17/Neutrofili: AGEP).\n• [[Celiachia]]: [[tTG2]] deamida la gliadina → cariche negative si incastrano in [[HLA-DQ2/DQ8]] → CD4+ + [[IL-15]] epiteliale attivano IEL CD8+ (atrofia villi).',
        x: 680,
        y: 535,
        width: 575
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Tipo I · Sensibilizzazione Allergica (Allarmine & IgE su FcεRI)',
        narrative: 'Allergeni proteasici (es. Der p 1) inducono TSLP/IL-33 epiteliali → Th2 (IL-4/IL-13) → switch IgE che armano i recettori ad alta affinità FcεRI su mastociti e basofili.',
        focusNodeIds: ['nx-barrier-amps', 'n6-type1-fceri'],
        focusEdgeIds: ['ex-bar-type1'],
        focusNoteIds: ['sn10-t123']
      },
      {
        stepNumber: 2,
        title: 'Tipo I · Scatenamento, Mediatori Mastocitari & Fase Tardiva',
        narrative: 'Alla riesposizione il cross-linking di 2 IgE libera in pochi minuti istamina e triptasi, seguiti da prostaglandine/leucotrieni e reclutamento eosinofilo (IL-5) dopo 6–24h.',
        focusNodeIds: ['n6-type1-fceri', 'n6-mast-mediators'],
        focusEdgeIds: ['e-6-1']
      },
      {
        stepNumber: 3,
        title: 'Tipo II · Danno Citotossico & Disfunzioni Recettoriali',
        narrative: 'IgG/IgM contro antigeni fissi causano emolisi/opsonizzazione (AB0, Rh/MEN diagnosticata con Coombs) oppure alterano recettori senza lisi (blocco AChR in Miastenia; stimolo TSHR in Graves).',
        focusNodeIds: ['n6-type2-cytotoxic'],
        focusEdgeIds: [],
        focusNoteIds: ['sn10-t123']
      },
      {
        stepNumber: 4,
        title: 'Tipo III · Immunocomplessi Solubili & Vasculiti',
        narrative: 'In moderato eccesso di antigene gli IC sfuggono alla clearance CR1, si depositano in glomeruli/vasi/articolazioni e attivano Complemento (C5a) e neutrofili.',
        focusNodeIds: ['n6-type2-cytotoxic', 'n6-type3-ic'],
        focusEdgeIds: ['ex-t2-t3']
      },
      {
        stepNumber: 5,
        title: 'Tipo IV · Pichler (IVa–IVd), Mantoux/IGRA & Malattia Celiaca',
        narrative: 'Danno T-mediato ritardato (48–72h). Nella celiachia tTG2 deamida la gliadina rendendola affine a HLA-DQ2/DQ8, mentre IL-15 attiva i linfociti intraepiteliali citotossici.',
        focusNodeIds: ['n6-type4-celiac'],
        focusEdgeIds: ['ex-t3-t4'],
        focusNoteIds: ['sn10-t4']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 11 · TOLLERANZA, AUTOIMMUNITÀ & TRAPIANTI (CAP. VII)
  // --------------------------------------------------------------------------
  {
    id: 'path-11-tolerance-transplants',
    number: 11,
    title: '11. Tolleranza, Autoimmunità (LES/Xist) & Trapianti',
    shortTitle: 'Tolleranza, Autoimmunità & Trapianti',
    subtitle: 'AIRE (APS-1) → Treg FOXP3 (IPEX) · CTLA-4 (CHAI) · Fas (ALPS) → LES/Xist & Rigetto/GVHD vs GvL',
    examFocus: 'Le 4 sindromi monogeniche della tolleranza, Nobel 2025 Treg, dimorfismo Xist, alloriconoscimento e farmaci antirigetto (Galandrini / Soriani)',
    chaptersCovered: 'Cap. VII (Sez. 7.1–7.6)',
    chaptersInvolved: [2, 3, 7],
    boardWidth: 1280,
    boardHeight: 760,
    zones: [
      {
        id: 'z11-tol',
        title: 'Tolleranza Centrale & Periferica (4 Sindromi Monogeniche)',
        subtitle: 'APS-1 (AIRE) · IPEX (FOXP3) · CHAI (CTLA-4) · ALPS (Fas)',
        x: 24,
        y: 28,
        width: 790,
        height: 480,
        tone: 'purple'
      },
      {
        id: 'z11-tx',
        title: 'Immunologia dei Trapianti & HSCT',
        subtitle: 'Alloriconoscimento · Rigetto (C4d) · GVHD vs GvL',
        x: 835,
        y: 28,
        width: 420,
        height: 480,
        tone: 'indigo'
      }
    ],
    nodeIds: [
      'n2-thymus-aire',
      'n7-treg-foxp3',
      'n3-cd28-ctla4',
      'n7-fas-aicd',
      'n7-les-xist',
      'n7-allorecognition',
      'n7-rejection-gvhd'
    ],
    layout: {
      'n2-thymus-aire': { x: 48, y: 115 },
      'n7-treg-foxp3': { x: 350, y: 105 },
      'n3-cd28-ctla4': { x: 48, y: 345 },
      'n7-fas-aicd': { x: 350, y: 345 },
      'n7-les-xist': { x: 560, y: 225 },
      'n7-allorecognition': { x: 920, y: 115 },
      'n7-rejection-gvhd': { x: 920, y: 345 }
    },
    edgeIds: [
      'b-aire-treg',
      'b-ctla4-treg',
      'e-7-1',
      'e-7-2',
      'e-7-3',
      'e-7-4'
    ],
    edgeVerbs: {
      'b-aire-treg': 'genera tTreg timiche ad alta affinità',
      'b-ctla4-treg': 'esprime costitutivamente CTLA-4',
      'e-7-1': 'sopprime cloni autoreattivi (IL-10/TGF-β)',
      'e-7-2': 'elimina cloni cronicamente stimolati (AICD)',
      'e-7-3': 'via diretta/indiretta → rigetto & GVHD',
      'e-7-4': 'Treg ⊣ frena rigetto allogenico'
    },
    studyNotes: [
      {
        id: 'sn11-monogenic',
        variant: 'mnemonic',
        title: 'Le 4 Sindromi Monogeniche della Tolleranza (Esame Orale)',
        body: '• KO [[AIRE]] → [[APS-1]] (candidosi da auto-Ab anti-IL-17, ipoparatiroidismo, Addison).\n• KO [[FOXP3]] → [[IPEX]] (enteropatia, diabete neonatale, eczema · Nobel 2025).\n• KO [[Fas/CD95]] → [[ALPS]] (linfoadenopatia + T doppio-negativi CD4-CD8-).\n• KO [[CTLA-4]] → [[CHAI]] · Dimorfismo LES: ribonucleoproteine [[lncRNA Xist]].',
        x: 35,
        y: 535,
        width: 650
      },
      {
        id: 'sn11-tx',
        variant: 'explanation',
        title: 'Trapianti: 3 Vie & Bersagli Antirigetto',
        body: '• [[Diretta]] (APC donatore → rigetto acuto) vs [[Indiretta]] (APC ricevente → rigetto cronico/Ab C4d+).\n• Farmaci: [[Tacrolimus/Ciclosporina]] (CNI), [[Sirolimus]] (mTOR), [[Micofenolato]] (sintesi purine), [[Belatacept]] (CTLA-4-Ig). Nel trapianto HSCT le NK KIR-mismatch danno [[GvL]] senza GVHD!',
        x: 705,
        y: 535,
        width: 550
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Tolleranza Centrale Timica (AIRE) & Generazione tTreg',
        narrative: 'AIRE sulle mTEC timiche esprime antigeni tessuto-specifici (insulina, enzimi surrenalici) eliminando i T autoreattivi o deviandoli in tTreg FOXP3+.',
        focusNodeIds: ['n2-thymus-aire', 'n7-treg-foxp3'],
        focusEdgeIds: ['b-aire-treg'],
        focusNoteIds: ['sn11-monogenic']
      },
      {
        stepNumber: 2,
        title: 'Freni Periferici: Treg FOXP3 (IPEX), CTLA-4 (CHAI) & Fas (ALPS)',
        narrative: 'In periferia le Treg consumano IL-2 (CD25 high) e usano CTLA-4/IL-10/TGF-β; i cloni stimolati cronicamente muoiono per apoptosi Fas/FasL (AICD).',
        focusNodeIds: ['n7-treg-foxp3', 'n3-cd28-ctla4', 'n7-fas-aicd'],
        focusEdgeIds: ['b-ctla4-treg', 'e-7-1', 'e-7-2'],
        focusNoteIds: ['sn11-monogenic']
      },
      {
        stepNumber: 3,
        title: 'Breakdown Autoimmune: LES, IFN-I Signature & Complesso Xist',
        narrative: 'Nel LES difetti di clearance apoptotica (C1q), TLR7/9 e l’immunogenicità del complesso ribonucleoproteico lncRNA Xist (espresso solo in cellule XX) guidano la firma IFN-I e gli anti-dsDNA.',
        focusNodeIds: ['n7-les-xist'],
        focusEdgeIds: ['e-7-1', 'e-7-2']
      },
      {
        stepNumber: 4,
        title: 'Trapianti: Alloriconoscimento, Rigetto (C4d) & GVHD vs GvL',
        narrative: 'Il polimorfismo HLA innesca rigetto iperacuto (Ab preformati), acuto (T/ABMR C4d+) o cronico (arteriosclerosi del graft). Nel trapianto HSCT bisogna bilanciare GVHD ed effetto antitumorale GvL.',
        focusNodeIds: ['n7-allorecognition', 'n7-rejection-gvhd'],
        focusEdgeIds: ['e-7-3', 'e-7-4'],
        focusNoteIds: ['sn11-tx']
      }
    ]
  },

  // --------------------------------------------------------------------------
  // PERCORSO 12 · IMMUNO-ONCOLOGIA, CAR-T, PID & HIV-1 (CAP. VIII)
  // --------------------------------------------------------------------------
  {
    id: 'path-12-onco-pid-hiv',
    number: 12,
    title: '12. Immuno-Oncologia, CAR-T, PID/SCID & HIV-1',
    shortTitle: 'Oncologia, CAR-T, PID & HIV',
    subtitle: 'Immunoediting 3E → PD-1/PD-L1 (Nobel 2018) → CAR-T/CRS · Diagnostica SCID (TREC) & Patogenesi HIV-1/Nef',
    examFocus: 'Ciclo cancro-immunità, resistenza B2M, tossicità CAR-T (Tocilizumab), screening TREC e storia trifasica HIV (Galandrini / Antonangeli)',
    chaptersCovered: 'Cap. VIII (Sez. 8.1–8.6)',
    chaptersInvolved: [2, 3, 8],
    boardWidth: 1280,
    boardHeight: 760,
    zones: [
      {
        id: 'z12-onco',
        title: 'Immuno-Oncologia & Immunoterapia (Nobel 2018 & CAR-T)',
        subtitle: '3E di Schreiber · TME · Checkpoint PD-1/CTLA-4 · CAR-T & CRS',
        x: 24,
        y: 28,
        width: 785,
        height: 480,
        tone: 'rose'
      },
      {
        id: 'z12-def',
        title: 'Immunodeficienze Primitive (SCID) & Acquisite (HIV-1)',
        subtitle: 'Screening TREC/KREC · Tropismo CCR5/CXCR4 · Nef & Reservoir',
        x: 835,
        y: 28,
        width: 420,
        height: 480,
        tone: 'amber'
      }
    ],
    nodeIds: [
      'n3-ctl-perforin',
      'n8-immunoediting-tme',
      'n8-pd1-pdl1',
      'n8-cart-crs',
      'n8-scid-trec',
      'n8-hiv-nef'
    ],
    layout: {
      'n3-ctl-perforin': { x: 48, y: 115 },
      'n8-immunoediting-tme': { x: 48, y: 345 },
      'n8-pd1-pdl1': { x: 440, y: 115 },
      'n8-cart-crs': { x: 440, y: 345 },
      'n8-scid-trec': { x: 920, y: 115 },
      'n8-hiv-nef': { x: 920, y: 345 }
    },
    edgeIds: [
      'b-ctl-tme',
      'e-8-1',
      'e-8-2',
      'ex-pd1-ctl',
      'e-8-3'
    ],
    edgeVerbs: {
      'b-ctl-tme': 'pressione selettiva (Eliminazione → Evasione)',
      'e-8-1': 'induce PD-L1 nel TME (esaurimento T)',
      'e-8-2': 'elude perdita MHC-I con recettore CAR',
      'ex-pd1-ctl': 'SHP-2 ⊣ spegne CTL effettore',
      'e-8-3': 'PID Congenite (SCID) vs Acquisite (HIV)'
    },
    studyNotes: [
      {
        id: 'sn12-onco',
        variant: 'explanation',
        title: 'Checkpoint (Nobel 2018) & Gestione Tossicità CAR-T',
        body: '• [[CTLA-4]] agisce nel [[linfonodo]] (priming); [[PD-1/PD-L1]] agisce nel [[tessuto tumorale]] (esaurimento). Resistenza: mutazioni [[B2M]] o [[JAK1/2]].\n• [[CAR-T]] (scFv anti-CD19 + CD28/4-1BB + CD3ζ): bypassano MHC! Tossicità [[CRS]] (IL-6 da macrofagi) trattata con [[Tocilizumab]] (anti-IL-6R).',
        x: 35,
        y: 535,
        width: 635
      },
      {
        id: 'sn12-pid-hiv',
        variant: 'mnemonic',
        title: 'Fenotipi SCID & Patogenesi HIV-1',
        body: '• SCID [[γc/JAK3]] = [[T− B+ NK−]]; [[ADA]] = [[T− B− NK−]]; [[RAG1/2]] = [[T− B− NK+]]. Screening neonatale: [[TREC]] (assenti!).\n• [[HIV-1]]: lega CD4 + [[CCR5]] (ceppi R5 precoci) / [[CXCR4]] (tardivi). Proteina [[Nef]] abbatte MHC-I e CD4; morte dei CD4+ bystander per [[piroptosi]] (IFI16/Caspasi-1).',
        x: 695,
        y: 535,
        width: 560
      }
    ],
    guidedSteps: [
      {
        stepNumber: 1,
        title: 'Immunoediting Tumorale (Le 3 E di Schreiber) & TME',
        narrative: 'Il sistema immunitario elimina i cloni immunogenici (Eliminazione), tiene a bada i residui (Equilibrio) finché emergono varianti prive di MHC-I o ricche di Treg/MDSC/TGF-β (Evasione).',
        focusNodeIds: ['n3-ctl-perforin', 'n8-immunoediting-tme'],
        focusEdgeIds: ['b-ctl-tme']
      },
      {
        stepNumber: 2,
        title: 'Asse PD-1 / PD-L1 & Inibitori dei Checkpoint (Nobel 2018)',
        narrative: 'Il tumore espone PD-L1 che lega PD-1 sui CTL reclutando SHP-2 (esaurimento funzionale). Anti-PD-1 (Pembrolizumab/Nivolumab) e anti-CTLA-4 (Ipilimumab) tolgono il freno.',
        focusNodeIds: ['n8-immunoediting-tme', 'n8-pd1-pdl1', 'n3-ctl-perforin'],
        focusEdgeIds: ['e-8-1', 'ex-pd1-ctl'],
        focusNoteIds: ['sn12-onco']
      },
      {
        stepNumber: 3,
        title: 'Terapia Adottiva CAR-T & Gestione della CRS',
        narrative: 'I linfociti T del paziente ingegnerizzati con recettore CAR riconoscono CD19/BCMA in modo MHC-indipendente. L’attivazione macrofagica libera IL-6 (CRS) controllata da Tocilizumab.',
        focusNodeIds: ['n8-pd1-pdl1', 'n8-cart-crs'],
        focusEdgeIds: ['e-8-2'],
        focusNoteIds: ['sn12-onco']
      },
      {
        stepNumber: 4,
        title: 'Immunodeficienze Primitive (SCID) & Screening TREC',
        narrative: 'Mutazioni di IL2RG (γc), JAK3, ADA o RAG bloccano l’ontogenesi T: emergenza pediatrica identificabile alla nascita tramite l’assenza dei cerchi escissi del TCR (TREC).',
        focusNodeIds: ['n8-scid-trec'],
        focusEdgeIds: [],
        focusNoteIds: ['sn12-pid-hiv']
      },
      {
        stepNumber: 5,
        title: 'HIV-1: Tropismo R5/X4, Proteina Nef, Piroptosi & Reservoir',
        narrative: 'HIV-1 infetta CD4+ e macrofagi via CCR5/CXCR4; Nef internalizza CD4 e MHC-I (lasciando HLA-C/E per eludere le NK!). La terapia HAART sopprime la viremia ma non eradica il reservoir latente.',
        focusNodeIds: ['n8-scid-trec', 'n8-hiv-nef'],
        focusEdgeIds: ['e-8-3'],
        focusNoteIds: ['sn12-pid-hiv']
      }
    ]
  }
];
