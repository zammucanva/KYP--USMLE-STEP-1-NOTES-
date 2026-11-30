/* Cardiovascular — CV15, topic baroreceptors-chemoreceptors (FULL pdf page
 * 320 / book 298 — the Baroreceptors and chemoreceptors page: afferent/
 * efferent reflex-arc figure, the baroreceptor/chemoreceptor text, and the
 * "Normal resting cardiac pressures" PCWP panel). Census (pdfimages): the
 * page is a RASTER-COMPOSITE (42 raster objects incl. soft masks) —
 * COPYRIGHTED_NO_REPUBLISH: the printed arc figure and pressure panel are
 * DESCRIBED, not reproduced; the reflex wiring is rebuilt here as an
 * ORIGINAL KYP ADAPTATION from the printed labels and the printed text.
 * The "Carotid bareoreceptor" print typo is carried and documented. The
 * three clinical chains (hypotension, carotid sinus hypersensitivity,
 * Cushing), the chemoreceptor split, and the PCWP rule are the print's own
 * text. Nothing is reproduced from the book; purely presentational (no
 * props, no hooks, no external images). */

export const BaroreceptorReflexMap = () => {
  const w = 1102;
  const h = 1330;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Baroreceptors and chemoreceptors — the reflex arc rebuilt from the printed labels (carotid sinus via the glossopharyngeal nerve IX and aortic arch via the vagus nerve X as afferents to the nucleus tractus solitarius, the medulla's cardiovascular center, with efferents from the dorsal motor nucleus of vagus and nucleus ambiguus back down X to the SA and AV nodes and the thoracic spinal cord sympathetic chain ganglia to the blood vessels), the three printed clinical chains (hypotension compensation, carotid sinus hypersensitivity from massage or a tight collar, and the Cushing reflex triad of hypertension, bradycardia, and respiratory depression), the peripheral-versus-central chemoreceptor split (↑ Pco2, ↓ pH, ↓ Po2 below 60 mm Hg peripherally; pH and Pco2 only centrally with no Po2 response and COPD desensitization), and the PCWP panel (estimates left atrial pressure and LVEDP via Swan-Ganz catheter, except in mitral stenosis where PCWP exceeds LVEDP; normal resting pressures aortic 120/80, PCWP 4-12) — an original KYP diagram of book 298." className="min-w-[1060px]">
      <title>Baroreceptors and chemoreceptors — the reflex arcs and the pressure box</title>
      <desc>
        Zone A the reflex arc wiring; Zone B the three printed behaviors as chains; Zone C the chemoreceptor split; Zone D the PCWP/Swan-Ganz panel.
      </desc>

      {/* header */}
      <g>
        <rect x="24" y="14" width="1054" height="46" rx="12" className="fill-card stroke-border" />
        <text x="42" y="42" fontSize="7" fontWeight="800" className="fill-foreground">Baroreceptors and chemoreceptors — two sensors, one medulla</text>
        <rect x="818" y="25" width="244" height="18" rx="6" className="fill-brand-soft" />
        <text x="940" y="37.5" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">IX + X afferents · NTS center · vagal + sympathetic out</text>
      </g>

      {/* ===== ZONE A — the reflex arc ===== */}
      <g>
        <rect x="36" y="72" width="1030" height="430" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">THE REFLEX ARC — afferents in, efferents out (rebuilt from the printed labels)</text>
        <text x="52" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">the printed arc figure is a RASTER COMPOSITE (pdfimages: 42 raster objects — described, not reproduced); every label below is the print&apos;s own text</text>

        {/* carotid sinus (left) */}
        <g>
          <rect x="52" y="122" width="220" height="92" rx="10" className="fill-card stroke-border" />
          <text x="66" y="144" fontSize="3.8" fontWeight="800" className="fill-brand">Carotid baroreceptor</text>
          <text x="66" y="158" fontSize="2.8" fontWeight="700" className="fill-warning">print typo carried: “Carotid bareoreceptor”</text>
          <text x="66" y="178" fontSize="2.9" fontWeight="700" className="fill-foreground/80">stretch sensor in the carotid sinus</text>
          <text x="66" y="192" fontSize="2.9" fontWeight="800" className="fill-brand">→ IX: Glossopharyngeal nerve</text>
        </g>

        {/* aortic arch (left, below) */}
        <g>
          <rect x="52" y="228" width="220" height="92" rx="10" className="fill-card stroke-border" />
          <text x="66" y="250" fontSize="3.8" fontWeight="800" className="fill-brand">Aortic baroreceptor</text>
          <text x="66" y="268" fontSize="2.9" fontWeight="700" className="fill-foreground/80">stretch sensor in the aortic arch</text>
          <text x="66" y="284" fontSize="2.9" fontWeight="800" className="fill-brand">→ X: Vagus nerve</text>
          <text x="66" y="304" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">(aortic chemoreceptor shares the arch)</text>
        </g>

        {/* carotid chemoreceptor */}
        <g>
          <rect x="52" y="334" width="220" height="80" rx="10" className="fill-card stroke-border" />
          <text x="66" y="356" fontSize="3.8" fontWeight="800" className="fill-warning">Carotid chemoreceptor</text>
          <text x="66" y="374" fontSize="2.9" fontWeight="700" className="fill-foreground/80">↑ Pco2 · ↓ pH · ↓ Po2 (&lt;60 mm Hg)</text>
          <text x="66" y="390" fontSize="2.9" fontWeight="800" className="fill-warning">→ IX (afferent)</text>
          <text x="66" y="406" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">“Normal resting cardiac pressures” panel is printed at right — see Zone D</text>
        </g>

        {/* NTS center */}
        <g>
          <rect x="392" y="150" width="300" height="128" rx="12" className="fill-card stroke-brand" />
          <text x="542" y="176" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">NUCLEUS TRACTUS SOLITARIUS</text>
          <text x="542" y="192" textAnchor="middle" fontSize="3.4" fontWeight="800" className="fill-brand">“Cardiovascular center” — Medulla</text>
          <text x="542" y="216" textAnchor="middle" fontSize="2.9" fontWeight="700" className="fill-muted-foreground">integrates stretch + chemistry, then dispatches</text>
          <text x="542" y="234" textAnchor="middle" fontSize="2.9" fontWeight="700" className="fill-muted-foreground">the autonomic answer in two directions</text>
          <text x="542" y="258" textAnchor="middle" fontSize="3.2" fontWeight="800" className="fill-warning">↓ stretch = sympathetic surge · ↑ stretch = vagal brake</text>
        </g>

        {/* efferent — vagus */}
        <g>
          <rect x="762" y="122" width="288" height="120" rx="10" className="fill-card stroke-border" />
          <text x="776" y="144" fontSize="3.8" fontWeight="800" className="fill-success">PARASYMPATHETIC EFFERENT</text>
          <text x="776" y="162" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Dorsal motor nucleus of vagus + Nucleus ambiguus</text>
          <text x="776" y="178" fontSize="2.9" fontWeight="800" className="fill-success">→ X: Vagus nerve → SA node · AV node</text>
          <text x="776" y="200" fontSize="2.9" fontWeight="700" className="fill-muted-foreground">ACh flattens the nodal phase-4 slope (book 296)</text>
          <text x="776" y="218" fontSize="2.9" fontWeight="800" className="fill-success">↑ AV node refractory period → ↓ HR</text>
          <text x="776" y="234" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">pre-ganglionic / post-ganglionic fibers as printed</text>
        </g>

        {/* efferent — sympathetic */}
        <g>
          <rect x="762" y="256" width="288" height="120" rx="10" className="fill-card stroke-border" />
          <text x="776" y="278" fontSize="3.8" fontWeight="800" className="fill-emergency">SYMPATHETIC EFFERENT</text>
          <text x="776" y="296" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Thoracic spinal cord → Sympathetic chain ganglion</text>
          <text x="776" y="312" fontSize="2.9" fontWeight="800" className="fill-emergency">→ Sympathetic nerves → Blood vessel</text>
          <text x="776" y="334" fontSize="2.9" fontWeight="700" className="fill-muted-foreground">vasoconstriction · ↑ HR · ↑ contractility</text>
          <text x="776" y="352" fontSize="2.9" fontWeight="800" className="fill-emergency">the shock-compensation exit</text>
          <text x="776" y="368" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">pre-ganglionic / post-ganglionic fibers as printed</text>
        </g>

        {/* wires */}
        <line x1="272" y1="168" x2="392" y2="196" stroke="currentColor" strokeWidth="2" className="stroke-brand" />
        <path d="M 386 192 L 398 198 L 388 204 Z" className="fill-brand" />
        <line x1="272" y1="274" x2="392" y2="234" stroke="currentColor" strokeWidth="2" className="stroke-brand" />
        <path d="M 386 232 L 398 230 L 390 241 Z" className="fill-brand" />
        <line x1="272" y1="374" x2="392" y2="262" stroke="currentColor" strokeWidth="2" strokeDasharray="5 3" className="stroke-warning" />
        <path d="M 386 258 L 398 258 L 391 269 Z" className="fill-warning" />
        <line x1="692" y1="182" x2="762" y2="178" stroke="currentColor" strokeWidth="2" className="stroke-success" />
        <path d="M 756 174 L 768 178 L 756 184 Z" className="fill-success" />
        <line x1="692" y1="244" x2="762" y2="312" stroke="currentColor" strokeWidth="2" className="stroke-emergency" />
        <path d="M 756 306 L 768 315 L 755 318 Z" className="fill-emergency" />
        <text x="316" y="178" fontSize="3" fontWeight="800" className="fill-brand">IX + X afferents</text>
        <text x="700" y="168" fontSize="3" fontWeight="800" className="fill-success">vagal brake</text>
        <text x="700" y="292" fontSize="3" fontWeight="800" className="fill-emergency">sympathetic pedal</text>

        {/* arc caption */}
        <g>
          <rect x="392" y="300" width="300" height="114" rx="10" className="fill-card stroke-border" />
          <text x="404" y="322" fontSize="3.2" fontWeight="800" className="fill-foreground">ONE INBOX, TWO EXITS (KYP reading):</text>
          <text x="404" y="342" fontSize="2.9" fontWeight="700" className="fill-foreground/80">fewer afferents (hypotension) → pedal wins</text>
          <text x="404" y="360" fontSize="2.9" fontWeight="700" className="fill-foreground/80">more afferents (massage/hypertension) → brake wins</text>
          <text x="404" y="378" fontSize="2.9" fontWeight="700" className="fill-foreground/80">brain-forced hypertension → brake answers (Cushing)</text>
          <text x="404" y="400" fontSize="2.9" fontWeight="800" className="fill-brand">the afferent number IS the answer&apos;s direction</text>
        </g>
      </g>

      {/* ===== ZONE B — the three printed chains ===== */}
      <g>
        <rect x="36" y="514" width="1030" height="300" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="536" fontSize="5.4" fontWeight="800" className="fill-foreground">THE THREE PRINTED BEHAVIORS — verbatim chains</text>

        {/* hypotension */}
        <g>
          <rect x="52" y="550" width="1000 " height="76" rx="10" className="fill-card stroke-border" />
          <text x="66" y="570" fontSize="3.4" fontWeight="800" className="fill-emergency">HYPOTENSION — key compensatory response in hypovolemic shock</text>
          <text x="66" y="590" fontSize="2.9" fontWeight="700" className="fill-foreground/80">↓ arterial pressure → ↓ stretch → ↓ afferent baroreceptor firing → ↑ efferent sympathetic and ↓ efferent parasympathetic outflow</text>
          <text x="66" y="608" fontSize="2.9" fontWeight="800" className="fill-emergency">→ ↑ vasoconstriction, ↑ HR, ↑ contractility → ↑ BP</text>
        </g>

        {/* hypersensitivity */}
        <g>
          <rect x="52" y="634" width="1000" height="86" rx="10" className="fill-card stroke-border" />
          <text x="66" y="654" fontSize="3.4" fontWeight="800" className="fill-warning">CAROTID SINUS HYPERSENSITIVITY — massage, shaving, tight necktie or shirt collar</text>
          <text x="66" y="674" fontSize="2.9" fontWeight="700" className="fill-foreground/80">↑ carotid sinus pressure → ↑ afferent baroreceptor firing → ↑ AV node refractory period → ↓ HR → ↓ CO</text>
          <text x="66" y="692" fontSize="2.9" fontWeight="700" className="fill-foreground/80">also leads to peripheral vasodilation → presyncope/syncope</text>
          <text x="66" y="710" fontSize="2.9" fontWeight="800" className="fill-warning">exaggerated in underlying atherosclerosis, prior neck surgery, older age</text>
        </g>

        {/* Cushing */}
        <g>
          <rect x="52" y="728" width="1000" height="76" rx="10" className="fill-card stroke-emergency" />
          <text x="66" y="748" fontSize="3.4" fontWeight="800" className="fill-emergency">CUSHING REFLEX (triad of hypertension, bradycardia, and respiratory depression)</text>
          <text x="66" y="768" fontSize="2.9" fontWeight="700" className="fill-foreground/80">↑ intracranial pressure constricts arterioles → cerebral ischemia → ↑ pCO2 and ↓ pH → central reflex sympathetic ↑ in perfusion pressure</text>
          <text x="66" y="786" fontSize="2.9" fontWeight="800" className="fill-emergency">(hypertension) → ↑ stretch → peripheral reflex baroreceptor–induced bradycardia — the hypertension CAUSES the bradycardia</text>
        </g>
      </g>

      {/* ===== ZONE C — chemoreceptor split ===== */}
      <g>
        <rect x="36" y="826" width="1030" height="230" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="848" fontSize="5.4" fontWeight="800" className="fill-foreground">CHEMORECEPTORS — the printed two-bullet split</text>
        <g>
          <rect x="52" y="862" width="500" height="176" rx="10" className="fill-card stroke-border" />
          <text x="66" y="884" fontSize="3.8" fontWeight="800" className="fill-warning">PERIPHERAL — carotid and aortic bodies</text>
          <text x="66" y="906" fontSize="2.9" fontWeight="700" className="fill-foreground/80">stimulated by ↑ Pco2, ↓ pH of blood, and ↓ Po2 (&lt;60 mm Hg)</text>
          <rect x="66" y="920" width="250" height="20" rx="5" className="fill-warning-soft/50 stroke-warning" />
          <text x="74" y="933.5" fontSize="2.9" fontWeight="800" className="fill-warning">THE ONLY Po2 SENSORS IN THE SYSTEM</text>
          <text x="66" y="962" fontSize="2.9" fontWeight="700" className="fill-foreground/80">afferents: carotid body (IX territory) · aortic body (X territory)</text>
          <text x="66" y="984" fontSize="2.9" fontWeight="800" className="fill-warning">COPD shift: become the ↑ dependence to detect ↓ O2 and drive respiration</text>
          <text x="66" y="1010" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">when central sensors desensitize, the bodies carry the drive</text>
        </g>
        <g>
          <rect x="566" y="862" width="484" height="176" rx="10" className="fill-card stroke-border" />
          <text x="580" y="884" fontSize="3.8" fontWeight="800" className="fill-brand">CENTRAL — brainstem sensors</text>
          <text x="580" y="906" fontSize="2.9" fontWeight="700" className="fill-foreground/80">stimulated by changes in pH and Pco2 of brain interstitial fluid,</text>
          <text x="580" y="922" fontSize="2.9" fontWeight="700" className="fill-foreground/80">influenced by arterial CO2 as H+ cannot cross the blood-brain barrier</text>
          <rect x="580" y="938" width="220" height="20" rx="5" className="fill-brand-soft stroke-brand" />
          <text x="588" y="951.5" fontSize="2.9" fontWeight="800" className="fill-brand">DO NOT RESPOND TO Po2</text>
          <text x="580" y="982" fontSize="2.9" fontWeight="800" className="fill-brand">become less sensitive with chronically ↑ Pco2 (eg, COPD)</text>
          <text x="580" y="1006" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the CSF re-equilibrates — the O2 question always routes peripherally</text>
          <text x="580" y="1024" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">high-flow O2 in a COPD retainer can remove the last drive (classic stem)</text>
        </g>
      </g>

      {/* ===== ZONE D — PCWP panel ===== */}
      <g>
        <rect x="36" y="1068" width="1030" height="196" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="1090" fontSize="5.4" fontWeight="800" className="fill-foreground">THE PRESSURE BOX — PCWP and the Swan-Ganz rule (the printed figure&apos;s panel)</text>
        <g>
          <rect x="52" y="1104" width="1000" height="74" rx="10" className="fill-card stroke-border" />
          <text x="66" y="1126" fontSize="3.4" fontWeight="800" className="fill-brand">THE RULE — Pulmonary capillary wedge pressure (PCWP; mm Hg) estimates left atrial pressure and LV end-diastolic pressure (LVEDP),</text>
          <text x="66" y="1144" fontSize="3.4" fontWeight="800" className="fill-emergency">EXCEPT IN MITRAL STENOSIS, WHERE PCWP &gt; LVEDP — the stenotic valve dams pressure upstream of the ventricle</text>
          <text x="66" y="1164" fontSize="2.9" fontWeight="700" className="fill-muted-foreground">measured via Swan-Ganz catheter — right-heart catheterization; the balloon-occluded wedge reads LA pressure through the capillary bed</text>
        </g>
        <g>
          <rect x="52" y="1186" width="200" height="56" rx="8" className="fill-card stroke-border" />
          <text x="62" y="1206" fontSize="3" fontWeight="800" className="fill-muted-foreground">AORTIC (printed)</text>
          <text x="62" y="1226" fontSize="4.6" fontWeight="800" className="fill-foreground">120 / 80</text>
          <rect x="266" y="1186" width="200" height="56" rx="8" className="fill-card stroke-border" />
          <text x="276" y="1206" fontSize="3" fontWeight="800" className="fill-muted-foreground">PCWP (printed)</text>
          <text x="276" y="1226" fontSize="4.6" fontWeight="800" className="fill-brand">4-12</text>
          <rect x="480" y="1186" width="200" height="56" rx="8" className="fill-card stroke-border" />
          <text x="490" y="1206" fontSize="3" fontWeight="800" className="fill-muted-foreground">PA (printed)</text>
          <text x="490" y="1226" fontSize="4.6" fontWeight="800" className="fill-foreground">25 / &lt;12</text>
          <rect x="694" y="1186" width="180" height="56" rx="8" className="fill-card stroke-border" />
          <text x="704" y="1206" fontSize="3" fontWeight="800" className="fill-muted-foreground">RA (printed)</text>
          <text x="704" y="1226" fontSize="4.6" fontWeight="800" className="fill-foreground">&lt;8</text>
          <rect x="888" y="1186" width="164" height="56" rx="8" className="fill-card stroke-border" />
          <text x="898" y="1206" fontSize="3" fontWeight="800" className="fill-muted-foreground">RV (printed)</text>
          <text x="898" y="1226" fontSize="4.6" fontWeight="800" className="fill-foreground">25 / &lt;5</text>
        </g>
      </g>

      {/* footer */}
      <g>
        <rect x="24" y="1276" width="1054" height="44" rx="12" className="fill-secondary/40 stroke-border" />
        <text x="42" y="1294" fontSize="3.8" fontWeight="800" className="fill-foreground">Source &amp; census — First Aid for the USMLE Step 1 2026, Part 1 pdf 320 / book 298. Footer slug: FAS1_2026_07-Cardio.indd 298 · 12/18/25 9:25 AM.</text>
        <text x="42" y="1305" fontSize="3.8" className="fill-muted-foreground">Census (pdfimages): 42 raster objects — raster-composite page, COPYRIGHTED_NO_REPUBLISH: the printed arc figure + pressure panel DESCRIBED not reproduced; all text chains carried verbatim. Quirk: “Carotid bareoreceptor” typo documented.</text>
      </g>
    </svg>
  );
};
