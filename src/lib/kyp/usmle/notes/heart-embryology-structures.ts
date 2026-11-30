import type { KypUsMLENote } from "../types";

// KYP USMLE 2026 — cardiovascular batch cv2 (pdf 307 / book 285).
// Source: First Aid 2026, Part 1 pdf 307 (book 285) — Heart embryology (structures table).

export const heartEmbryologyStructures: KypUsMLENote = {
  id: "heart-embryology-structures",
  title: "Heart Embryology Structures",
  subtitle: "One mapping table, ten rows: every embryonic structure names its adult address — from cardinal veins to the sinus venosus horns, the cushions, and the truncus arteriosus.",
  subject: "Cardiovascular · Embryology",
  system: "Section III · Cardiovascular — Embryology",
  pilotCategory: "Embryology",
  difficulty: 2,
  readTime: 10,
  sourceRef: "First Aid 2026, Part 1 pp. 285 (heart embryology structures)",
  tags: [
    "sinus venosus",
    "bulbus cordis",
    "truncus arteriosus",
    "endocardial cushion",
    "cardinal veins",
    "coronary sinus",
  ],
  core: {
    what: "The printed embryonic-structure → adult-derivative table: Right common/anterior cardinal veins → SVC; posterior/subcardinal/supracardinal veins → IVC; right horn of sinus venosus → smooth part of RA (sinus venarum); left horn of sinus venosus → coronary sinus; primitive pulmonary vein → smooth part of LA; primitive atrium → trabeculated LA + RA; endocardial cushion → atrial septum + membranous interventricular septum + AV and semilunar valves; primitive ventricle → trabeculated LV + RV; bulbus cordis → smooth outflow-tract parts of LV + RV; truncus arteriosus → ascending aorta + pulmonary trunk.",
    why: "This table is the address book of cardiac embryology — questions pair a structure with a derivative (or an adult anomaly with its embryonic origin), and the coronary-sinus and sinus-venarum rows are the two most-tested 'odd pairings'.",
    keyIdea: "Sort by region: VEINS feed the RA (cardinal → SVC; posterior cardinal complex → IVC; right sinus horn → smooth RA); the LEFT sinus horn becomes the coronary sinus (the vein that drains the heart itself); the primitive pulmonary vein becomes the smooth LA; TRABECULATED chambers come from primitive atrium/ventricle while SMOOTH parts come from sinus venosus (RA), pulmonary vein (LA), and bulbus cordis (ventricular outflow); endocardial cushion builds the septa + valves; truncus arteriosus becomes the two great vessels.",
  },
  blocks: [
    {
      kind: "visual",
      visualId: "embryology-structures-map",
      title: "The embryology address book",
      caption: "The printed ten-row mapping rebuilt as a region-organized map (venous inflow → atria → valves/septa → ventricles → outflow), with the early heart-tube figure's stage tags (22/24/35/50 days).",
      notice: "The two horn asymmetries: right horn → smooth RA, LEFT horn → coronary sinus — the heart's own vein is an embryologic leftover. And 'smooth vs trabeculated' is the organizing axis of the whole table.",
    },
    {
      kind: "table",
      title: "The printed mapping, verbatim (all ten rows)",
      columns: ["Embryonic structure", "Gives rise to"],
      rows: [
        ["Right common/anterior cardinal veins", "Superior vena cava (SVC)"],
        ["Posterior cardinal, subcardinal, and supracardinal veins", "Inferior vena cava (IVC)"],
        ["Right horn of sinus venosus", "Smooth part of RA (sinus venarum)"],
        ["Left horn of sinus venosus", "Coronary sinus"],
        ["Primitive pulmonary vein", "Smooth part of LA"],
        ["Primitive atrium", "Trabeculated part of LA and RA"],
        ["Endocardial cushion", "Atrial septum, membranous interventricular septum; AV and semilunar valves"],
        ["Primitive ventricle", "Trabeculated part of LV and RV"],
        ["Bulbus cordis", "Smooth parts (outflow tract) of LV and RV"],
        ["Truncus arteriosus", "Ascending aorta and pulmonary trunk"],
      ],
      caption: "All ten printed rows carried exactly; the printed heart-tube figure's stage tags (22 days → 24 days → 35 days → 50 days) ride alongside as the timeline.",
    },
    {
      kind: "text",
      title: "Ventricular septation recap (the continued-morphogenesis block on this page)",
      body: [
        "The muscular interventricular septum forms; its opening is the interventricular foramen. The aorticopulmonary septum rotates and fuses with the muscular septum to form the membranous interventricular septum, closing the foramen. Growth of endocardial cushions separates atria from ventricles and contributes to both atrial septation and the membranous portion.",
        "The lesion column: ventricular septal defect — the most common congenital cardiac anomaly — usually occurs in the membranous septum (the last part to close). Atrioventricular septal defect (endocardial cushion / AV canal defect) = incomplete cushion fusion → defects in septa and AV valves; COMPLETE form = common AV valve with ASD and VSD; PARTIAL form = primum ASD with cleft mitral valve → mitral regurgitation, no VSD — associated with Down syndrome.",
      ],
    },
    {
      kind: "callout",
      variant: "exam",
      title: "The two 'address mismatches' the exam loves",
      body: "LEFT horn of sinus venosus → CORONARY SINUS (a venous drainage channel born from the venous inflow pole) and PRIMITIVE PULMONARY VEIN → SMOOTH LA (the LA's smooth wall is venous in origin). If a stem asks 'which adult structure derives from the left horn of the sinus venosus', the answer is the coronary sinus — nothing else.",
    },
    {
      kind: "callout",
      variant: "memory",
      title: "Smooth vs trabeculated — the table's hidden axis",
      body: "Every SMOOTH segment is a late immigrant (sinus venosus right horn → RA smooth; primitive pulmonary vein → LA smooth; bulbus cordis → ventricular smooth outflow). Every TRABECULATED segment is the original resident (primitive atrium → RA+LA trabeculated; primitive ventricle → RV+LV trabeculated). The exam tests exactly this contrast.",
    },
  ],
  clinical: [
    {
      kind: "list",
      title: "Stems that run through this page",
      items: [
        {
          lead: "Which vessel drains into the RA and carries the most deoxygenated blood?",
          text: "The coronary sinus — the left horn of the sinus venosus (book 288 repeats the deoxygenation point).",
        },
        {
          lead: "Most common congenital cardiac anomaly, holosystolic harsh murmur at the left sternal border",
          text: "VSD — usually MEMBRANOUS (the last region the aorticopulmonary septum closure reaches).",
        },
        {
          lead: "Down syndrome + common AV valve + ASD + VSD",
          text: "Complete AV septal defect (endocardial cushion defect) — the printed complete/partial split.",
        },
        {
          lead: "Primum ASD with cleft mitral valve and mitral regurgitation (no VSD)",
          text: "PARTIAL AV septal defect — the printed partial row.",
        },
        {
          lead: "Smooth-walled RA chamber name",
          text: "Sinus venarum — the right horn of the sinus venosus.",
        },
      ],
    },
  ],
  usmle: {
    patterns: [
      {
        stem: "A structures table asks which embryonic structure gives rise to the coronary sinus.",
        discriminator: "LEFT horn asymmetry",
        concept: "The venous inflow pole's left horn is absorbed as the cardiac venous confluence",
        answer: "Left horn of sinus venosus",
      },
      {
        stem: "A newborn's VSD is localized to the membranous septum on echo.",
        discriminator: "Membranous location + 'most common congenital cardiac anomaly'",
        concept: "The membranous septum forms LAST (aorticopulmonary septum fusion with the muscular septum)",
        answer: "Membranous VSD — the usual type",
      },
      {
        stem: "A child with Down syndrome has a single common AV valve with both ASD and VSD.",
        discriminator: "Complete AV canal defect + trisomy 21",
        concept: "Incomplete endocardial cushion fusion",
        answer: "Complete atrioventricular septal defect",
      },
      {
        stem: "Which embryonic structure becomes the smooth outflow-tract parts of both ventricles?",
        discriminator: "Bulbus cordis row",
        concept: "The table's smooth-vs-trabeculated axis",
        answer: "Bulbus cordis",
      },
    ],
    traps: [
      {
        a: "Right horn of sinus venosus (smooth RA)",
        b: "Left horn of sinus venosus (coronary sinus)",
        whyConfused: "Both are 'sinus venosus horns' — same structure, two fates.",
        keyDifference: "Right horn is ABSORBED into the RA wall (sinus venarum); left horn becomes the CORONARY SINUS drainage channel.",
        clue: "Right = wall; Left = vein. The exam's favorite asymmetry.",
      },
      {
        a: "Bulbus cordis (ventricular smooth outflow)",
        b: "Truncus arteriosus (aorta + pulmonary trunk)",
        whyConfused: "Both are 'outflow' embryonic structures.",
        keyDifference: "Bulbus cordis builds the smooth INSIDE-WALL of the ventricular outflow tracts; truncus arteriosus becomes the two GREAT VESSELS themselves (separated by the aorticopulmonary septum).",
        clue: "Chamber wall = bulbus; vessels = truncus.",
      },
      {
        a: "Partial AVSD (primum ASD + cleft mitral valve, NO VSD)",
        b: "Complete AVSD (common AV valve + ASD + VSD)",
        whyConfused: "Both are 'endocardial cushion defects' associated with Down syndrome.",
        keyDifference: "The print's own split: Partial = primum ASD + cleft mitral valve → MR, NO VSD; Complete = common AV valve with ASD AND VSD.",
        clue: "'Complete' = one common valve bridging both septal defects.",
      },
    ],
    pivots: [
      {
        lookAlike: "Any 'which embryonic structure gives rise to X' question",
        differentiator: "Is X a vein, a smooth wall, a trabeculated wall, a septum/valve, or a great vessel?",
        correctPath: "Veins: cardinal veins → SVC/IVC; left horn → coronary sinus. Smooth walls: right horn → sinus venarum; pulmonary vein → smooth LA; bulbus → outflow walls. Trabeculated: primitive atrium/ventricle. Septa+valves: endocardial cushion. Great vessels: truncus arteriosus.",
      },
      {
        lookAlike: "Membranous vs muscular VSD localization",
        differentiator: "WHEN the septum closes",
        correctPath: "Muscular septum forms first (opening = interventricular foramen); the membranous part closes LAST via aorticopulmonary-septum fusion — so defects persist most often in the membranous septum.",
      },
    ],
    miniCase: {
      vignette: "A 4-year-old with Down syndrome is found to have a primum-type ASD, a cleft anterior mitral valve leaflet with moderate mitral regurgitation, but an intact ventricular septum on echo.",
      question: "Which embryologic mechanism explains this lesion set?",
      options: [
        {
          label: "A",
          text: "Incomplete fusion of the endocardial cushions — partial AV septal defect",
          why: "Correct — the printed partial row: primum ASD with cleft mitral valve → mitral regurgitation, NO VSD; cushion-derived structures (atrial septum, membranous septum, AV valves) are all involved.",
          correct: true,
        },
        {
          label: "B",
          text: "Failed neural crest migration into the truncal and bulbar ridges",
          why: "Conotruncal failure produces TGA/ToF/truncus — great-vessel malalignment, not AV-valve clefts.",
        },
        {
          label: "C",
          text: "Failure of the left horn of the sinus venosus to form the coronary sinus",
          why: "That row addresses venous drainage anatomy, not septal or valvular defects.",
        },
        {
          label: "D",
          text: "Persistence of the interventricular foramen with a common AV valve",
          why: "That combination IS the COMPLETE AVSD (common AV valve + ASD + VSD) — the vignette explicitly states the ventricular septum is intact.",
        },
        {
          label: "E",
          text: "Absorption of the primitive pulmonary vein into the left atrium",
          why: "That normal process builds the smooth LA — its failure causes anomalous pulmonary venous return, not this lesion set.",
        },
      ],
      reasoning: "Primum ASD + cleft mitral valve + intact septum = the printed PARTIAL AV septal defect. The involved structures (atrial septum, mitral valve) are exactly the endocardial cushion's derivative list.",
    },
  },
  mnemonics: [
    {
      code: "“Right horn in the WALL, left horn down the DRAIN”",
      meaning: "Right horn of sinus venosus is absorbed into the RA wall (sinus venarum — the smooth part); left horn becomes the coronary sinus (the heart's own drainage).",
      memorizes: "The sinus-venosus horn asymmetry (the most-tested row)",
      whenToUse: "Any coronary-sinus or sinus-venarum embryology question.",
      clinical: "KYP original — the print lists both rows without a rule.",
    },
    {
      code: "“Smooth = immigrant, trabeculated = resident”",
      meaning: "Smooth segments come from late-absorbed structures (right horn → RA, pulmonary vein → LA, bulbus cordis → ventricular outflow); trabeculated segments are the original primitive atrium and ventricle.",
      memorizes: "The whole ten-row table's organizing axis",
      whenToUse: "Any 'smooth part of ___' or 'trabeculated part of ___' row question.",
      clinical: "KYP original.",
    },
  ],
  rapidReview: {
    s30: [
      "Cardinal veins (right common/anterior) → SVC; posterior/subcardinal/supracardinal → IVC.",
      "Right horn of sinus venosus → smooth RA (sinus venarum); LEFT horn → coronary sinus.",
      "Primitive pulmonary vein → smooth LA; primitive atrium → trabeculated LA+RA; primitive ventricle → trabeculated LV+RV.",
      "Endocardial cushion → atrial septum + membranous IV septum + AV and semilunar valves.",
      "Bulbus cordis → smooth outflow-tract parts of LV+RV; truncus arteriosus → ascending aorta + pulmonary trunk.",
      "VSD = most common congenital cardiac anomaly, usually MEMBRANOUS. AVSD = cushion defect; complete (common AV valve + ASD + VSD) vs partial (primum ASD + cleft mitral valve, no VSD) — Down syndrome association.",
    ],
    m3: [
      "The membranous septum forms when the aorticopulmonary septum rotates and fuses with the muscular septum — closing the interventricular foramen.",
      "Cushion growth separates atria from ventricles AND contributes to atrial septation — one structure, two septa.",
      "The printed heart-tube figure stages the loop: 22 days → 24 days → 35 days → 50 days (atrium → ventricle differentiation visible).",
      "Sinus venarum = the smooth RA's name — 'venous' in the name because it IS absorbed sinus venosus.",
      "The partial AVSD's cleft mitral valve causes mitral regurgitation — the printed consequence.",
    ],
    m10: [
      "Full table (verbatim ten rows): Right common/anterior cardinal veins → SVC · posterior/subcardinal/supracardinal veins → IVC · right horn of sinus venosus → smooth RA (sinus venarum) · left horn → coronary sinus · primitive pulmonary vein → smooth LA · primitive atrium → trabeculated LA+RA · endocardial cushion → atrial septum + membranous IV septum + AV/semilunar valves · primitive ventricle → trabeculated LV+RV · bulbus cordis → smooth outflow LV+RV · truncus arteriosus → ascending aorta + pulmonary trunk.",
      "Ventricular septation recap verbatim: muscular septum forms (opening = interventricular foramen) → aorticopulmonary septum rotates and fuses with it → membranous septum closes the foramen; cushion growth separates atria from ventricles and contributes to both atrial septation and the membranous portion.",
      "AVSD split verbatim: complete = common AV valve with ASD and VSD; partial = primum ASD with cleft mitral valve → mitral regurgitation, no VSD; associated with Down syndrome.",
      "VSD verbatim: most common congenital cardiac anomaly, usually in the membranous septum.",
      "Bridge: the coronary-sinus row connects to heart anatomy (coronary sinus runs in the left AV groove, drains into RA — book 287) — embryology and adult anatomy name the same channel.",
    ],
  },
  recall: [
    {
      q: "Left horn of sinus venosus → ?",
      a: "Coronary sinus.",
    },
    {
      q: "Right horn of sinus venosus → ?",
      a: "Smooth part of RA (sinus venarum).",
    },
    {
      q: "Which embryonic structure builds BOTH the atrial septum and the membranous interventricular septum (plus the AV and semilunar valves)?",
      a: "Endocardial cushion.",
    },
    {
      q: "Most common congenital cardiac anomaly and its usual location?",
      a: "VSD — usually membranous septum.",
    },
    {
      q: "Partial vs complete AVSD?",
      a: "Partial: primum ASD + cleft mitral valve (→ MR), no VSD. Complete: common AV valve + ASD + VSD. Both associated with Down syndrome.",
    },
    {
      q: "Bulbus cordis → ?",
      a: "Smooth parts (outflow tract) of LV and RV.",
    },
    {
      q: "Truncus arteriosus → ?",
      a: "Ascending aorta and pulmonary trunk.",
    },
  ],
  related: [
    {
      title: "Heart Morphogenesis",
      note: "The previous page — the septation and cushion mechanics that produce the structures this table maps.",
      topicId: "heart-morphogenesis",
    },
    {
      title: "Heart Anatomy",
      note: "The adult anatomy page — the table's derivatives are exactly the labeled chambers and vessels there.",
      topicId: "heart-anatomy",
    },
    {
      title: "Heart murmurs",
      note: "The VSD and AVSD lesions named here are murmurs on the auscultation catalog (holosystolic harsh at the tricuspid area).",
      topicId: "heart-murmurs",
    },
  ],
  crossLinks: [
    {
      subject: "Genetics",
      connection: "Down syndrome's AVSD association — the endocardial cushion row is the trisomy-21 cardiac phenotype.",
    },
    {
      subject: "Anatomy",
      connection: "Coronary sinus, sinus venarum, SVC/IVC — the derivative table names structures the anatomy page maps.",
    },
    {
      subject: "Pathology",
      connection: "Congenital lesion geography (membranous VSD, primum ASD) follows directly from the derivative map.",
    },
  ],
  mechanisms: [
    {
      id: "membranous-septum-closure",
      title: "Why the membranous septum is where VSDs live",
      context: "Ventricular septation, weeks 5-8",
      flow: {
        nodes: [
          {
            id: "trigger",
            label: "Muscular interventricular septum forms first",
            sublabel: "Its opening = the interventricular foramen (a working fetal shunt between ventricles).",
            variant: "input",
          },
          {
            id: "s1",
            label: "Aorticopulmonary septum rotates and fuses",
            sublabel: "With the muscular septum's superior edge — building the membranous interventricular septum.",
            variant: "process",
          },
          {
            id: "s2",
            label: "Endocardial cushions grow simultaneously",
            sublabel: "Separating atria from ventricles and contributing to the membranous portion — two builders, one wall.",
            variant: "process",
          },
          {
            id: "o1",
            label: "Membranous septum closes the foramen LAST",
            sublabel: "The final step of ventricular septation — and therefore the most common site of failure.",
            variant: "output",
          },
          {
            id: "o2",
            label: "VSD: most common congenital cardiac anomaly",
            sublabel: "Usually membranous — the print's lesion column for this stage.",
            variant: "output",
          },
        ],
        edges: [
          { from: "trigger", to: "s1" },
          { from: "s1", to: "o1" },
          { from: "s2", to: "o1" },
          { from: "o1", to: "o2" },
        ],
        caption:
          "The wall that closes last fails most often — the membranous septum is the interventricular foramen's final door, and VSDs live in its hinges.",
      },
    },
    {
      id: "avsd-cushion-spectrum",
      title: "Cushion fusion failure → the AVSD spectrum",
      context: "Endocardial cushions, AV canal",
      flow: {
        nodes: [
          {
            id: "trigger",
            label: "Endocardial cushions must fuse",
            sublabel: "They build the lower atrial septum, the membranous septum, and the AV valves (mitral + tricuspid).",
            variant: "input",
          },
          {
            id: "s1",
            label: "Incomplete fusion",
            sublabel: "Defects appear in the septa AND the AV valves — the print's AVSD definition.",
            variant: "process",
          },
          {
            id: "o1",
            label: "Complete form",
            sublabel: "Common AV valve with ASD and VSD — one valve bridging both defects.",
            variant: "output",
          },
          {
            id: "o2",
            label: "Partial form",
            sublabel: "Primum ASD with cleft mitral valve → mitral regurgitation; NO VSD.",
            variant: "output",
          },
          {
            id: "o3",
            label: "Down syndrome association",
            sublabel: "The printed clinical link for the AVSD family.",
            variant: "output",
          },
        ],
        edges: [
          { from: "trigger", to: "s1" },
          { from: "s1", to: "o1" },
          { from: "s1", to: "o2" },
          { from: "o1", to: "o3" },
          { from: "o2", to: "o3" },
        ],
        caption:
          "One fusion event, two failure grades — complete (everything open) or partial (primum ASD + cleft mitral valve only) — both pointing at Down syndrome.",
      },
    },
  ],
};
