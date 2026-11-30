/* Cardiovascular — CV14, topic electrocardiogram (FULL pdf page 319 / book
 * 297 — the Electrocardiogram page: conduction pathway figure + labeled ECG
 * complex + the ANP/BNP natriuretic-peptide blocks). Census (pdfimages):
 * ZERO raster images — the printed heart-pathway figure and the ECG complex
 * are pure-vector composites, redrawn here as ORIGINAL KYP REDRAWS. The
 * pathway text, the wave glossary, the printed calibration (5 mm = 0.2
 * seconds), the 'He Parks At Ventura AVenue' mnemonic, and both peptide
 * blocks are the print's own. Nothing is reproduced from the book; purely
 * presentational (no props, no hooks, no external images). */

export const EcgConductionMap = () => {
  const w = 1102;
  const h = 1330;

  // ECG complex schematic: P, QRS, T, U across x 60..520, baseline 210
  const ecgTrace =
    "M 60 210 L 88 210 Q 100 194 112 210 L 150 210 L 196 210 " +
    "L 204 218 L 214 150 L 224 226 L 232 210 L 268 210 " +
    "Q 300 208 330 172 Q 356 208 388 210 L 420 210 Q 434 204 448 210 L 520 210";

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Electrocardiogram — the conduction pathway (SA node in the upper crista terminalis near the SVC, internodal tracts to the right atrium and the Bachmann bundle to the left atrium, AV node in the interatrial septum near the coronary sinus opening with PDA blood supply and the 100-msec delay, bundle of His, right bundle branch and left bundle branch dividing into left anterior and posterior fascicles, Purkinje fibers to the ventricles) redrawn beside the labeled ECG complex (P wave, PR interval 120-200 msec, QRS complex ≤100 msec, QT interval, T wave, J point, ST segment, U wave) with the printed calibration 5 mm = 0.2 seconds, the pacemaker-rate and conduction-speed rankings with the He Parks At Ventura AVenue mnemonic, and the ANP and BNP natriuretic peptide blocks — an original KYP diagram of book 297." className="min-w-[1060px]">
      <title>Electrocardiogram — conduction pathway and wave glossary</title>
      <desc>
        Left: the redrawn heart with the conduction route; right: the redrawn ECG complex with every component labeled; bottom: the peptide blocks.
      </desc>

      {/* header */}
      <g>
        <rect x="24" y="14" width="1054" height="46" rx="12" className="fill-card stroke-border" />
        <text x="42" y="42" fontSize="7" fontWeight="800" className="fill-foreground">Electrocardiogram — one pathway, one strip</text>
        <rect x="830" y="25" width="232" height="18" rx="6" className="fill-brand-soft" />
        <text x="946" y="37.5" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">PR 120-200 · QRS ≤100 msec</text>
      </g>

      {/* ===== ZONE A — the conduction pathway (redrawn heart) ===== */}
      <g>
        <rect x="36" y="72" width="514" height="700" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">CONDUCTION PATHWAY — the printed route, redrawn</text>
        <text x="52" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">SA node → right atrium (internodal tracts) and left atrium (interatrial bundle/Bachmann bundle) → AV node → bundle of His → right + left bundle branches → Purkinje fibers → ventricles</text>

        {/* schematic heart outline */}
        <path d="M 150 200 C 120 260 130 360 190 430 C 240 490 300 520 340 560 C 380 520 440 490 490 430 C 550 360 560 260 530 200 C 500 140 430 130 400 170 C 380 196 360 210 340 210 C 320 210 300 196 280 170 C 250 130 180 140 150 200 Z" fill="none" strokeWidth="1.4" className="stroke-muted-foreground" />

        {/* SA node */}
        <circle cx="238" cy="188" r="10" className="fill-brand-soft stroke-brand" />
        <text x="238" y="191" textAnchor="middle" fontSize="4.4" fontWeight="800" className="fill-brand">SA</text>
        <text x="130" y="160" fontSize="3.2" fontWeight="800" className="fill-brand">Sinoatrial (SA) node —</text>
        <text x="130" y="172" fontSize="3" fontWeight="700" className="fill-muted-foreground">upper crista terminalis near SVC;</text>
        <text x="130" y="184" fontSize="3" fontWeight="700" className="fill-muted-foreground">dominant “pacemaker,” slow upstroke</text>

        {/* AV node */}
        <circle cx="330" cy="268" r="9" className="fill-warning-soft/50 stroke-warning" />
        <text x="330" y="271" textAnchor="middle" fontSize="4" fontWeight="800" className="fill-warning">AV</text>
        <text x="404" y="248" fontSize="3.2" fontWeight="800" className="fill-warning">Atrioventricular (AV) node —</text>
        <text x="404" y="260" fontSize="3" fontWeight="700" className="fill-muted-foreground">interatrial septum near coronary sinus opening;</text>
        <text x="404" y="272" fontSize="3" fontWeight="700" className="fill-muted-foreground">blood supply via PDA;</text>
        <text x="404" y="284" fontSize="3" fontWeight="800" className="fill-warning">100-msec delay allows time for ventricular filling</text>

        {/* Bachmann bundle */}
        <path d="M 250 196 C 300 180 380 180 430 200" fill="none" strokeWidth="2" strokeDasharray="5 3" className="stroke-brand" />
        <text x="330" y="174" textAnchor="middle" fontSize="3" fontWeight="800" className="fill-brand">Bachmann bundle (interatrial → LA)</text>

        {/* internodal */}
        <path d="M 244 200 L 326 262" fill="none" strokeWidth="2" strokeDasharray="4 3" className="stroke-brand" />
        <text x="238" y="236" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">internodal tracts (→ RA)</text>

        {/* His + branches */}
        <path d="M 334 276 L 340 320 L 300 380 M 340 320 L 390 380" fill="none" strokeWidth="2.4" className="stroke-foreground" />
        <text x="352" y="316" fontSize="3.2" fontWeight="800" className="fill-foreground">Bundle of His</text>
        <text x="212" y="392" fontSize="3.2" fontWeight="800" className="fill-foreground">Left bundle branch</text>
        <text x="212" y="404" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">→ left anterior + posterior fascicles</text>
        <text x="404" y="392" fontSize="3.2" fontWeight="800" className="fill-foreground">Right bundle branch</text>

        {/* Purkinje network */}
        <g className="stroke-foreground" strokeWidth="1.6">
          <path d="M 300 380 L 280 430 L 262 468" fill="none" />
          <path d="M 390 380 L 410 430 L 428 468" fill="none" />
          <path d="M 262 468 L 240 470 M 262 468 L 268 492 M 262 468 L 244 498" fill="none" />
          <path d="M 428 468 L 450 470 M 428 468 L 422 492 M 428 468 L 446 498" fill="none" />
        </g>
        <text x="286" y="516" fontSize="3.2" fontWeight="800" className="fill-foreground">Purkinje fibers → ventricles</text>

        {/* coronary sinus + SVC labels */}
        <text x="416" y="304" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">coronary sinus oriﬁce nearby</text>
        <text x="238" y="140" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">superior vena cava above</text>

        {/* station facts card */}
        <g>
          <rect x="52" y="560" width="484" height="196" rx="8" className="fill-card stroke-border" />
          <text x="62" y="580" fontSize="3.4" fontWeight="800" className="fill-foreground">STATION FACTS (printed):</text>
          <text x="62" y="598" fontSize="2.9" fontWeight="700" className="fill-foreground/80">• SA node — upper crista terminalis near SVC; dominant “pacemaker”; slow phase of upstroke</text>
          <text x="62" y="616" fontSize="2.9" fontWeight="700" className="fill-foreground/80">• AV node — interatrial septum near coronary sinus opening; blood supply via PDA; 100-msec delay</text>
          <text x="62" y="634" fontSize="2.9" fontWeight="700" className="fill-foreground/80">• LBB divides into left anterior and left posterior fascicles</text>
          <text x="62" y="652" fontSize="2.9" fontWeight="800" className="fill-brand">Pacemaker rates: SA &gt; atria &gt; AV &gt; bundle of His/Purkinje/ventricles</text>
          <text x="62" y="670" fontSize="2.9" fontWeight="800" className="fill-warning">Speed of conduction: His-Purkinje &gt; Atria &gt; Ventricles &gt; AV node.</text>
          <rect x="62" y="682" width="298" height="20" rx="5" className="fill-brand-soft stroke-brand" />
          <text x="72" y="695.5" fontSize="3" fontWeight="800" className="fill-brand">“He Parks At Ventura AVenue” (the print&apos;s own)</text>
          <text x="62" y="722" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">the slowest conductor is the most automatic — the mirror-image rankings decide who leads and who gates</text>
          <text x="62" y="740" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">census: pdfimages = ZERO raster images — the printed figure is a pure-vector composite, redrawn here</text>
        </g>
      </g>

      {/* ===== ZONE B — the ECG complex ===== */}
      <g>
        <rect x="566" y="72" width="500" height="700" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="582" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">THE WAVES — printed glossary on a redrawn complex</text>
        <text x="582" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">printed calibration: 5 mm = 0.2 seconds (1 mm = 0.04 s — count boxes)</text>

        {/* grid */}
        <g>
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={`v${i}`} x1={596 + i * 40} y1="120" x2={596 + i * 40} y2="320" strokeWidth="0.4" className="stroke-muted-foreground/30" />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <line key={`h${i}`} x1="596" y1={120 + i * 40} x2="1036" y2={120 + i * 40} strokeWidth="0.4" className="stroke-muted-foreground/30" />
          ))}
        </g>
        <line x1="596" y1="280" x2="1036" y2="280" className="stroke-muted-foreground/50" strokeWidth="0.8" />
        <path d={ecgTrace} fill="none" stroke="currentColor" strokeWidth="2" className="text-emergency" transform="translate(500 70)" />

        {/* wave labels */}
        <text x="606" y="196" fontSize="3.6" fontWeight="800" className="fill-brand">P</text>
        <text x="606" y="208" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">atrial depolarization</text>
        <text x="690" y="140" fontSize="3.6" fontWeight="800" className="fill-foreground">QRS</text>
        <text x="678" y="152" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">ventricular depolarization (≤100 msec)</text>
        <text x="806" y="176" fontSize="3.6" fontWeight="800" className="fill-brand">T</text>
        <text x="770" y="188" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">ventricular repolarization</text>
        <text x="936" y="256" fontSize="3.6" fontWeight="800" className="fill-brand">U</text>
        <text x="880" y="268" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">hypokalemia (“hyp”U“kalemia”), bradycardia</text>

        {/* interval brackets */}
        <line x1="612" y1="330" x2="700" y2="330" className="stroke-brand" strokeWidth="1.2" />
        <line x1="612" y1="324" x2="612" y2="336" className="stroke-brand" strokeWidth="1.2" />
        <line x1="700" y1="324" x2="700" y2="336" className="stroke-brand" strokeWidth="1.2" />
        <text x="656" y="344" textAnchor="middle" fontSize="3" fontWeight="800" className="fill-brand">PR 120-200 msec</text>
        <line x1="770" y1="330" x2="810" y2="330" className="stroke-foreground" strokeWidth="1.2" />
        <line x1="770" y1="324" x2="770" y2="336" className="stroke-foreground" strokeWidth="1.2" />
        <line x1="810" y1="324" x2="810" y2="336" className="stroke-foreground" strokeWidth="1.2" />
        <text x="856" y="344" fontSize="3" fontWeight="800" className="fill-foreground">J point → ST segment (isoelectric)</text>
        <line x1="712" y1="360" x2="928" y2="360" className="stroke-warning" strokeWidth="1.2" strokeDasharray="4 3" />
        <text x="820" y="374" textAnchor="middle" fontSize="3" fontWeight="800" className="fill-warning">QT — depolarization, contraction, repolarization</text>

        {/* glossary card */}
        <g>
          <rect x="582" y="396" width="468" height="360" rx="8" className="fill-card stroke-border" />
          <text x="592" y="416" fontSize="3.4" fontWeight="800" className="fill-foreground">THE PRINTED GLOSSARY:</text>
          <text x="592" y="436" fontSize="2.9" fontWeight="700" className="fill-foreground/80">P wave — atrial depolarization</text>
          <text x="592" y="454" fontSize="2.9" fontWeight="700" className="fill-foreground/80">PR interval — start of atrial depolarization → start of ventricular depolarization (120-200 msec)</text>
          <text x="592" y="472" fontSize="2.9" fontWeight="700" className="fill-foreground/80">QRS complex — ventricular depolarization (normally ≤100 msec)</text>
          <text x="592" y="490" fontSize="2.9" fontWeight="700" className="fill-foreground/80">QT interval — ventricular depolarization, contraction, repolarization</text>
          <text x="592" y="508" fontSize="2.9" fontWeight="800" className="fill-brand">T wave — ventricular repolarization; inversion may indicate ischemia or recent MI</text>
          <text x="592" y="526" fontSize="2.9" fontWeight="700" className="fill-foreground/80">J point — junction between end of QRS complex and start of ST segment</text>
          <text x="592" y="544" fontSize="2.9" fontWeight="700" className="fill-foreground/80">ST segment — isoelectric; ventricles depolarized</text>
          <text x="592" y="562" fontSize="2.9" fontWeight="800" className="fill-warning">U wave — prominent in hypokalemia (think hyp“U”kalemia), bradycardia</text>
          <text x="592" y="588" fontSize="2.9" fontWeight="800" className="fill-foreground">MAPPING (KYP): atrial route = P/PR · the nodal pause = PR segment · His-Purkinje highway = QRS spike · recovery = T</text>
          <rect x="592" y="602" width="250" height="20" rx="5" className="fill-warning-soft/50 stroke-warning" />
          <text x="600" y="615.5" fontSize="2.9" fontWeight="800" className="fill-warning">PR &gt; 200 = 1st-degree block territory</text>
          <rect x="852" y="602" width="186" height="20" rx="5" className="fill-warning-soft/50 stroke-warning" />
          <text x="860" y="615.5" fontSize="2.9" fontWeight="800" className="fill-warning">QRS &gt; 100 = wide territory</text>
          <text x="592" y="644" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">the two numbers above are the exam&apos;s favorite thresholds — both come straight from this glossary</text>
          <text x="592" y="664" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">Aorta sits above the pathway in the printed figure; the strip runs beneath the printed heart.</text>
          <text x="592" y="684" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">census: zero rasters — vector composite page; the complex here is a KYP schematic redraw</text>
          <text x="592" y="702" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">printed figure furniture carried as labels: 5 mm / 0.2 seconds; +1.0 / 0 / −0.5 / +0.5 mV scale tags</text>
          <text x="592" y="720" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">atrial and ventricular depolarization + ventricular repolarization captions map to P / QRS / T</text>
          <text x="592" y="738" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">P-R interval · QRS interval · Q-T interval printed brackets reproduced as the three brackets above</text>
        </g>
      </g>

      {/* ===== ZONE C — ANP / BNP ===== */}
      <g>
        <rect x="36" y="784" width="1030" height="410" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="806" fontSize="5.4" fontWeight="800" className="fill-foreground">THE NATRIURETIC PEPTIDES — the page&apos;s two printed blocks, carried verbatim</text>

        {/* ANP */}
        <g>
          <rect x="52" y="822" width="500" height="190" rx="10" className="fill-card stroke-border" />
          <text x="66" y="844" fontSize="4.4" fontWeight="800" className="fill-brand">Atrial natriuretic peptide (ANP)</text>
          <text x="66" y="858" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the P-wave chambers — atrial myocytes</text>
          <text x="66" y="878" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Released from atrial myocytes in response to ↑ blood volume and atrial pressure. Acts via cGMP.</text>
          <text x="66" y="894" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Causes vasodilation and ↓ Na+ reabsorption at the renal collecting tubule. Dilates afferent renal</text>
          <text x="66" y="910" fontSize="2.8" fontWeight="700" className="fill-foreground/80">arterioles and constricts efferent arterioles, promoting diuresis and contributing to</text>
          <text x="66" y="926" fontSize="2.8" fontWeight="800" className="fill-brand">“aldosterone escape” mechanism.</text>
          <rect x="66" y="942" width="200" height="18" rx="5" className="fill-brand-soft stroke-brand" />
          <text x="74" y="954.5" fontSize="2.9" fontWeight="800" className="fill-brand">TRIGGER: ↑ BLOOD VOLUME / ATRIAL PRESSURE</text>
          <text x="66" y="982" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">KYP mapping: the atria that make the P wave are the atria that make ANP.</text>
        </g>

        {/* BNP */}
        <g>
          <rect x="566" y="822" width="486" height="190" rx="10" className="fill-card stroke-border" />
          <text x="580" y="844" fontSize="4.4" fontWeight="800" className="fill-warning">B-type (brain) natriuretic peptide (BNP)</text>
          <text x="580" y="858" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the QRS chambers — ventricular myocytes</text>
          <text x="580" y="878" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Released from ventricular myocytes in response to ↑ tension. Similar physiologic action to ANP,</text>
          <text x="580" y="894" fontSize="2.8" fontWeight="700" className="fill-foreground/80">with longer half-life.</text>
          <rect x="580" y="906" width="260" height="18" rx="5" className="fill-warning-soft/50 stroke-warning" />
          <text x="588" y="918.5" fontSize="2.9" fontWeight="800" className="fill-warning">BNP BLOOD TEST FOR DIAGNOSING HF (VERY GOOD NPV)</text>
          <text x="580" y="946" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">the longer half-life is WHY the test works — ANP&apos;s shorter pulse makes it a poor clinical analyte</text>
          <text x="580" y="964" fontSize="2.8" fontWeight="800" className="fill-warning">low BNP argues strongly AGAINST heart failure (negative predictive value)</text>
          <text x="580" y="982" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">KYP mapping: the ventricle under tension is the chamber the QRS records.</text>
        </g>

        {/* shared cGMP strip */}
        <g>
          <rect x="52" y="1026" width="1000" height="60" rx="10" className="fill-card stroke-border" />
          <text x="66" y="1046" fontSize="3.2" fontWeight="800" className="fill-foreground">SHARED MACHINERY — both act via cGMP: vasodilation · ↓ Na+ reabsorption (collecting tubule) · afferent dilation + efferent constriction → diuresis</text>
          <text x="66" y="1064" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">the physiologic counterweight to the RAAS axis — “aldosterone escape” is the printed phrase</text>
          <text x="860" y="1072" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">see renal chapter for the tubule detail</text>
        </g>

        <text x="52" y="1112" fontSize="2.8" fontWeight="800" className="fill-foreground">THE ONE-LINE FORK (KYP): P = atrium = ANP · QRS = ventricle = BNP — the ECG is the mnemonic.</text>
        <text x="52" y="1130" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">printed block furniture: the peptide table prints directly beneath the heart figure — carried here as the two cards above</text>
        <text x="52" y="1148" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">raw layer quirk: “ﬁbers” ligature in “Purkinje ﬁbers” (the ﬁ ligature extracts as U+FB01) — documented, normalized in prose</text>
      </g>

      {/* footer */}
      <g>
        <rect x="24" y="1206" width="1054" height="74" rx="12" className="fill-secondary/40 stroke-border" />
        <text x="42" y="1224" fontSize="3.8" fontWeight="800" className="fill-foreground">Source &amp; census — First Aid for the USMLE Step 1 2026, Part 1 pdf 319 / book 297 (Cardiovascular—Physiology: Electrocardiogram).</text>
        <text x="42" y="1235" fontSize="3.8" className="fill-muted-foreground">Census (pdfimages): ZERO raster images — pure-vector composite page; the heart-pathway figure and the ECG complex redrawn as ORIGINAL KYP REDRAWS.</text>
        <text x="42" y="1246" fontSize="3.8" className="fill-muted-foreground">All pathway, glossary, and peptide text is the print&apos;s own; “He Parks At Ventura AVenue” is the print&apos;s own mnemonic. Footer slug: FAS1_2026_07-Cardio.indd 297 · 12/18/25 9:25 AM.</text>
        <text x="42" y="1257" fontSize="3.8" className="fill-muted-foreground">Quirks carried: “AVenue” capital-V artifact as printed; ﬁ ligature; the doubled left-fascicle labels in the raw layer (jumbled two-column extraction).</text>
      </g>
    </svg>
  );
};
