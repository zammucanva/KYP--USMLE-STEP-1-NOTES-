/* Cardiovascular — CV13, topic cardiac-action-potentials (FULL pdf page 318
 * / book 296 — the Myocardial action potential + Pacemaker action potential
 * page). Census (pdfimages): ZERO raster images — both printed curves are
 * pure-vector figure composites, redrawn here as ORIGINAL KYP REDRAWS
 * (schematic curves, not copies). The phase definitions, the cardiac-vs-
 * skeletal differences, the If/HCN pacemaker mechanics, and the ACh/
 * catecholamine dial are the print's own text. The 'platwo' mnemonic is the
 * print's own. Nothing is reproduced from the book; purely presentational
 * (no props, no hooks, no external images). */

export const CardiacApMap = () => {
  const w = 1102;
  const h = 1074;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Cardiac action potentials — the ventricular action potential redrawn with phase 0 rapid sodium upstroke, phase 1 transient potassium notch, phase 2 calcium-potassium plateau ('platwo') with the effective refractory period, phase 3 delayed-rectifier potassium repolarization, and phase 4 resting potential at minus 85 mV, beside the pacemaker action potential redrawn with absent phases 1 and 2, the If funny current climbing through phase 4, threshold crossing into the slow L-type calcium phase 0 upstroke, and the ACh/catecholamine slope dials, plus the cardiac-versus-skeletal strip (plateau, calcium-induced calcium release, gap junctions) — an original KYP diagram of book 296." className="min-w-[1060px]">
      <title>Cardiac action potentials — ventricular vs pacemaker</title>
      <desc>
        Two redrawn curve panels side by side with per-phase current labels, the refractory period band, the autonomic slope dials, and the cardiac-vs-skeletal contrast strip.
      </desc>

      {/* header */}
      <g>
        <rect x="24" y="14" width="1054" height="46" rx="12" className="fill-card stroke-border" />
        <text x="42" y="42" fontSize="7" fontWeight="800" className="fill-foreground">Cardiac action potentials — two curves, one heart</text>
        <rect x="830" y="25" width="232" height="18" rx="6" className="fill-brand-soft" />
        <text x="946" y="37.5" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">fast Na+ ventricle · slow Ca2+ node</text>
      </g>

      {/* ===== ZONE A — ventricular AP ===== */}
      <g>
        <rect x="36" y="72" width="514" height="620" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">MYOCARDIAL ACTION POTENTIAL</text>
        <text x="52" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">occurs in all cardiac myocytes except those in the SA and AV nodes — redrawn schematic (KYP)</text>

        {/* axes */}
        <line x1="90" y1="320" x2="480" y2="320" className="stroke-foreground" strokeWidth="1" />
        <line x1="90" y1="110" x2="90" y2="320" className="stroke-foreground" strokeWidth="1" />
        <text x="60" y="154" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">0 mV</text>
        <text x="56" y="304" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">−85</text>
        <text x="330" y="342" textAnchor="middle" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">200 msec</text>
        <path d="M 90 300 L 118 300 L 126 146 L 134 146 L 142 178 L 150 142 L 158 146 L 250 150 L 330 154 L 396 220 L 430 282 L 470 300" fill="none" stroke="currentColor" strokeWidth="2.4" className="text-emergency" />

        {/* phase bands */}
        <line x1="158" y1="110" x2="158" y2="320" strokeDasharray="3 3" strokeWidth="0.7" className="stroke-muted-foreground" />
        <line x1="330" y1="110" x2="330" y2="320" strokeDasharray="3 3" strokeWidth="0.7" className="stroke-muted-foreground" />
        <line x1="400" y1="110" x2="400" y2="320" strokeDasharray="3 3" strokeWidth="0.7" className="stroke-muted-foreground" />
        <text x="122" y="124" fontSize="4" fontWeight="800" className="fill-brand">0</text>
        <text x="146" y="124" fontSize="4" fontWeight="800" className="fill-brand">1</text>
        <text x="230" y="124" fontSize="4" fontWeight="800" className="fill-brand">2</text>
        <text x="358" y="124" fontSize="4" fontWeight="800" className="fill-brand">3</text>
        <text x="436" y="124" fontSize="4" fontWeight="800" className="fill-brand">4</text>

        {/* refractory band */}
        <rect x="120" y="134" width="278" height="8" rx="3" className="fill-warning-soft/50" />
        <text x="126" y="140" fontSize="2.8" fontWeight="800" className="fill-warning">EFFECTIVE REFRACTORY PERIOD</text>

        {/* current labels */}
        <text x="104" y="168" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 0 (INa)</text>
        <text x="150" y="196" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 1 (IK)</text>
        <text x="200" y="176" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 2 (ICa and IK)</text>
        <text x="336" y="200" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 3 (IK)</text>
        <text x="404" y="290" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 4 (dominated by IK)</text>

        {/* phase cards */}
        <g>
          <rect x="52" y="362" width="238" height="88" rx="8" className="fill-card stroke-border" />
          <text x="62" y="380" fontSize="3.4" fontWeight="800" className="fill-brand">Phase 0 — rapid upstroke and depolarization</text>
          <text x="62" y="394" fontSize="2.8" fontWeight="700" className="fill-foreground/80">fast voltage-gated Na+ channels open.</text>
          <text x="62" y="412" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Phase 1 — initial repolarization: Na+ channels</text>
          <text x="62" y="424" fontSize="2.8" fontWeight="700" className="fill-foreground/80">inactivate; transient outward voltage-gated K+</text>
          <text x="62" y="436" fontSize="2.8" fontWeight="700" className="fill-foreground/80">channels begin to open.</text>
        </g>
        <g>
          <rect x="300" y="362" width="238" height="88" rx="8" className="fill-card stroke-border" />
          <text x="310" y="380" fontSize="3.4" fontWeight="800" className="fill-warning">Phase 2 — plateau (“platwo”)</text>
          <text x="310" y="394" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Ca2+ influx through voltage-gated Ca2+ channels</text>
          <text x="310" y="406" fontSize="2.8" fontWeight="700" className="fill-foreground/80">balances K+ efflux. Ca2+ influx triggers Ca2+</text>
          <text x="310" y="418" fontSize="2.8" fontWeight="700" className="fill-foreground/80">release from SR and myocyte contraction</text>
          <text x="310" y="430" fontSize="2.8" fontWeight="800" className="fill-warning">(excitation–contraction coupling).</text>
        </g>
        <g>
          <rect x="52" y="458" width="238" height="82" rx="8" className="fill-card stroke-border" />
          <text x="62" y="476" fontSize="3.4" fontWeight="800" className="fill-brand">Phase 3 — rapid repolarization</text>
          <text x="62" y="490" fontSize="2.8" fontWeight="700" className="fill-foreground/80">K+ efflux due to opening of voltage-gated slow</text>
          <text x="62" y="502" fontSize="2.8" fontWeight="700" className="fill-foreground/80">delayed-rectifier K+ channels and closure of</text>
          <text x="62" y="514" fontSize="2.8" fontWeight="700" className="fill-foreground/80">voltage-gated Ca2+ channels.</text>
        </g>
        <g>
          <rect x="300" y="458" width="238" height="82" rx="8" className="fill-card stroke-border" />
          <text x="310" y="476" fontSize="3.4" fontWeight="800" className="fill-brand">Phase 4 — resting potential</text>
          <text x="310" y="490" fontSize="2.8" fontWeight="700" className="fill-foreground/80">high K+ permeability through K+ channels;</text>
          <text x="310" y="502" fontSize="2.8" fontWeight="700" className="fill-foreground/80">−85 mV — stable until the next conducted</text>
          <text x="310" y="514" fontSize="2.8" fontWeight="700" className="fill-foreground/80">impulse (no spontaneous climb).</text>
        </g>

        {/* ion exchanges */}
        <g>
          <rect x="52" y="572" width="486" height="110" rx="8" className="fill-card stroke-border" />
          <text x="62" y="592" fontSize="3.4" fontWeight="800" className="fill-foreground">THE ION CHOREOGRAPHY (printed curve labels):</text>
          <text x="62" y="610" fontSize="2.9" fontWeight="800" className="fill-brand">Na+ in (phase 0) → K+ out (phase 1) → Ca2+ in ≈ K+ out (phase 2) → K+ out (phase 3) → K+ leak holds rest (phase 4)</text>
          <text x="62" y="632" fontSize="2.9" fontWeight="800" className="fill-warning">Phase 2 = plateau (“platwo”) — Ca2+ influx balances K+ efflux (the print&apos;s own pun)</text>
          <text x="62" y="650" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">ECF Ca2+ → L-type ICa → SR Ca2+ release → contraction: cardiac muscle NEEDS external calcium</text>
          <text x="62" y="668" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">Myocytes conduct excitation throughout the heart via gap junctions.</text>
        </g>
      </g>

      {/* ===== ZONE B — pacemaker AP ===== */}
      <g>
        <rect x="566" y="72" width="500" height="620" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="582" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">PACEMAKER ACTION POTENTIAL</text>
        <text x="582" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">occurs in the SA and AV nodes — phases 1 and 2 are ABSENT — redrawn schematic (KYP)</text>

        {/* axes */}
        <line x1="640" y1="320" x2="1020" y2="320" className="stroke-foreground" strokeWidth="1" />
        <line x1="640" y1="110" x2="640" y2="320" className="stroke-foreground" strokeWidth="1" />
        <text x="612" y="154" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">0 mV</text>
        <text x="604" y="200" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">−40</text>
        <text x="604" y="264" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">−60</text>
        <text x="604" y="304" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">−80</text>
        <path d="M 640 286 L 700 276 L 730 274 L 744 142 L 758 128 L 776 220 L 800 250 L 836 282 L 900 264 L 960 226 L 1010 168" fill="none" stroke="currentColor" strokeWidth="2.4" className="text-brand" />

        {/* threshold line */}
        <line x1="640" y1="200" x2="1020" y2="200" strokeDasharray="4 3" strokeWidth="0.8" className="stroke-warning" />
        <text x="826" y="196" fontSize="3" fontWeight="800" className="fill-warning">THRESHOLD</text>

        {/* phase labels */}
        <text x="660" y="246" fontSize="3.2" fontWeight="800" className="fill-warning">Phase 4</text>
        <text x="738" y="168" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 0 (ICa, L-type)</text>
        <text x="790" y="246" fontSize="3.2" fontWeight="800" className="fill-brand">Phase 3 (IK)</text>

        {/* the If ramp annotation */}
        <line x1="700" y1="278" x2="736" y2="210" stroke="currentColor" strokeWidth="1.6" className="stroke-warning" />
        <path d="M 734 216 L 737 206 L 741 215 Z" className="fill-warning" />
        <text x="648" y="290" fontSize="3.2" fontWeight="800" className="fill-warning">If (“funny current”) climbs</text>

        {/* cards */}
        <g>
          <rect x="582" y="362" width="230" height="118" rx="8" className="fill-card stroke-border" />
          <text x="592" y="380" fontSize="3.4" fontWeight="800" className="fill-warning">Phase 4 — slow spontaneous diastolic depolarization</text>
          <text x="592" y="394" fontSize="2.8" fontWeight="700" className="fill-foreground/80">due to If (“funny current”). HCN channels carry</text>
          <text x="592" y="406" fontSize="2.8" fontWeight="700" className="fill-foreground/80">a slow, mixed Na+/K+ inward current — different</text>
          <text x="592" y="418" fontSize="2.8" fontWeight="700" className="fill-foreground/80">from INa in phase 0 of ventricular AP.</text>
          <text x="592" y="436" fontSize="2.8" fontWeight="800" className="fill-warning">Accounts for automaticity of SA and AV nodes.</text>
          <text x="592" y="450" fontSize="2.8" fontWeight="800" className="fill-warning">The slope of phase 4 in the SA node determines HR.</text>
          <text x="592" y="468" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">ICa (T-type) contributes to the early climb (printed label)</text>
        </g>
        <g>
          <rect x="826" y="362" width="228" height="118" rx="8" className="fill-card stroke-border" />
          <text x="836" y="380" fontSize="3.4" fontWeight="800" className="fill-brand">Phase 0 — upstroke</text>
          <text x="836" y="394" fontSize="2.8" fontWeight="700" className="fill-foreground/80">opening of voltage-gated Ca2+ channels. Fast</text>
          <text x="836" y="406" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Na+ channels are PERMANENTLY INACTIVATED</text>
          <text x="836" y="418" fontSize="2.8" fontWeight="700" className="fill-foreground/80">(less negative resting potential) → slow conduction</text>
          <text x="836" y="430" fontSize="2.8" fontWeight="700" className="fill-foreground/80">velocity — used by the AV node to prolong</text>
          <text x="836" y="442" fontSize="2.8" fontWeight="700" className="fill-foreground/80">transmission from atria to ventricles.</text>
          <text x="836" y="462" fontSize="2.8" fontWeight="800" className="fill-brand">Phase 3 — repolarization: Ca2+ inactivation,</text>
          <text x="836" y="474" fontSize="2.8" fontWeight="800" className="fill-brand">↑ K+ efflux.</text>
        </g>

        {/* the autonomic dials */}
        <g>
          <rect x="582" y="494" width="472" height="86" rx="8" className="fill-card stroke-border" />
          <text x="592" y="514" fontSize="3.4" fontWeight="800" className="fill-foreground">THE AUTONOMIC DIALS ON THE SLOPE:</text>
          <rect x="592" y="526" width="222" height="20" rx="5" className="fill-success-soft/50 stroke-success" />
          <text x="600" y="539.5" fontSize="2.9" fontWeight="800" className="fill-success">ACh/adenosine ↓ slope → ↓ HR (brake)</text>
          <rect x="826" y="526" width="222" height="20" rx="5" className="fill-emergency-soft stroke-emergency" />
          <text x="834" y="539.5" fontSize="2.9" fontWeight="800" className="fill-emergency">CATECHOLAMINES ↑ slope → ↑ HR (pedal)</text>
          <text x="592" y="564" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">Sympathetic stimulation ↑ the chance that HCN channels are open and thus ↑ HR (printed sentence).</text>
          <text x="592" y="576" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the KYP reading: HR is not a number — it is a slope.</text>
        </g>
      </g>

      {/* ===== ZONE C — cardiac vs skeletal ===== */}
      <g>
        <rect x="36" y="704" width="1030" height="118" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="726" fontSize="5.4" fontWeight="800" className="fill-foreground">IN CONTRAST TO SKELETAL MUSCLE, CARDIAC MUSCLE — the three printed differences</text>
        <rect x="52" y="740" width="326" height="64" rx="8" className="fill-card stroke-border" />
        <text x="62" y="760" fontSize="3.2" fontWeight="800" className="fill-brand">1 · THE PLATEAU</text>
        <text x="62" y="774" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Action potential has a plateau due to Ca2+ influx</text>
        <text x="62" y="786" fontSize="2.8" fontWeight="700" className="fill-foreground/80">and opposing K+ efflux.</text>
        <rect x="392" y="740" width="326" height="64" rx="8" className="fill-card stroke-border" />
        <text x="402" y="760" fontSize="3.2" fontWeight="800" className="fill-brand">2 · CONTRACTION NEEDS ECF CALCIUM</text>
        <text x="402" y="774" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Contraction requires Ca2+ influx from ECF to induce</text>
        <text x="402" y="786" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Ca2+ release from SR (Ca2+-induced Ca2+ release).</text>
        <rect x="732" y="740" width="322" height="64" rx="8" className="fill-card stroke-border" />
        <text x="742" y="760" fontSize="3.2" fontWeight="800" className="fill-brand">3 · THE SYNCYTIUM</text>
        <text x="742" y="774" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Myocytes conduct excitation throughout the heart</text>
        <text x="742" y="786" fontSize="2.8" fontWeight="700" className="fill-foreground/80">via gap junctions.</text>
      </g>

      {/* ===== ZONE D — fast vs slow summary ===== */}
      <g>
        <rect x="36" y="834" width="1030" height="130" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="856" fontSize="5.4" fontWeight="800" className="fill-foreground">THE ONE-LINE FORK — node = calcium, ventricle = sodium</text>
        <rect x="52" y="870" width="486" height="72" rx="8" className="fill-card stroke-border" />
        <text x="62" y="890" fontSize="3.4" fontWeight="800" className="fill-brand">VENTRICULAR (working myocytes)</text>
        <text x="62" y="906" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Fast INa phase 0 · plateau · stable phase 4 · refractory period guards against tetanus</text>
        <text x="62" y="926" fontSize="2.9" fontWeight="800" className="fill-brand">drug map: class I Na+ blockers sit on phase 0</text>
        <rect x="552" y="870" width="502" height="72" rx="8" className="fill-card stroke-border" />
        <text x="562" y="890" fontSize="3.4" fontWeight="800" className="fill-warning">SA / AV NODAL (pacemaker cells)</text>
        <text x="562" y="906" fontSize="2.9" fontWeight="700" className="fill-foreground/80">If (HCN) phase 4 · slow ICa(L) phase 0 · phases 1-2 absent · automaticity</text>
        <text x="562" y="926" fontSize="2.9" fontWeight="800" className="fill-warning">drug map: class IV Ca2+ blockers and class II β-blockers sit on the node</text>
      </g>

      {/* footer */}
      <g>
        <rect x="24" y="976" width="1054" height="74" rx="12" className="fill-secondary/40 stroke-border" />
        <text x="42" y="994" fontSize="3.8" fontWeight="800" className="fill-foreground">Source &amp; census — First Aid for the USMLE Step 1 2026, Part 1 pdf 318 / book 296 (Cardiovascular—Physiology: Myocardial action potential; Pacemaker action potential).</text>
        <text x="42" y="1005" fontSize="3.8" className="fill-muted-foreground">Census (pdfimages): ZERO raster images — both printed curves are pure-vector composites, redrawn as ORIGINAL KYP REDRAWS (schematic curves, not copies of the print).</text>
        <text x="42" y="1016" fontSize="3.8" className="fill-muted-foreground">The raw text layer interleaves the two-column print (phase text + curve labels) — quotes pinned to the interleaved runs. 'platwo' and the HCN/If sentences are the print&apos;s own.</text>
        <text x="42" y="1027" fontSize="3.8" className="fill-muted-foreground">Footer slug carried: FAS1_2026_07-Cardio.indd 296 · 12/18/25 9:25 AM. Voltage tags (0 mV, −85 mV, −40, −60, threshold) as printed on the curves.</text>
      </g>
    </svg>
  );
};
