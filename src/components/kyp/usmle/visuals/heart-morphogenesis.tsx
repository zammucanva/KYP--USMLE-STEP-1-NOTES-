/* Cardiovascular — CV1, topic heart-morphogenesis (pdf 306-307 / book 284-285
 * — the Heart morphogenesis pages: looping / outflow tract / valves table +
 * the septation sequence with figure panels). Census (pdfimages): pdf 306
 * ZERO rasters (pure-vector septation figure); pdf 307 carries 3 raster
 * objects (the heart-tube stage figure — described not reproduced). The
 * printed table rows, the 7-step septation sequence, and the PFO block are
 * carried verbatim on the cards. Nothing is reproduced; purely
 * presentational (no props, no hooks, no external images). */

export const HeartMorphogenesisMap = () => {
  const w = 1102;
  const h = 1180;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Heart morphogenesis — the four-stage table (cardiac looping week 4 with the left-right dynein defect causing dextrocardia in Kartagener syndrome; outflow tract formation by neural crest cell migrations into truncal and bulbar ridges that spiral and fuse into the aorticopulmonary septum giving the ascending aorta and pulmonary trunk, with the conotruncal abnormality triad of transposition of great arteries, tetralogy of Fallot, and persistent truncus arteriosus when migration fails; valve development with aortic and pulmonary valves from outflow-tract endocardial cushions and mitral and tricuspid valves from fused AV-canal endocardial cushions, and valvular anomalies stenotic, regurgitant, atretic as in tricuspid atresia, or displaced as in Ebstein anomaly) plus the atrial septation choreography (septum primum grows narrowing ostium primum; ostium secundum forms by cell death; septum secundum covers it leaving the foramen ovale as a one-way valve of septum primum; step six closes it at birth from raised LA pressure and lowered RA pressure; step seven fuses the septa in infancy) and the patent foramen ovale block (failure of fusion after birth, 25 percent of the population, mostly asymptomatic, paradoxical emboli) — an original KYP diagram of book 284-285." className="min-w-[1060px]">
      <title>Heart morphogenesis — stages and septation</title>
      <desc>
        Zone A the three-stage defect table; Zone B the septation steps; Zone C the PFO block and the one-structure-one-lesion key.
      </desc>

      <g>
        <rect x="24" y="14" width="1054" height="46" rx="12" className="fill-card stroke-border" />
        <text x="42" y="42" fontSize="7" fontWeight="800" className="fill-foreground">Heart morphogenesis — first organ, four stages, one septation choreography</text>
        <rect x="812" y="25" width="250" height="18" rx="6" className="fill-brand-soft" />
        <text x="937" y="37.5" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">beats by week 4-5 · conotruncal triad · PFO 25%</text>
      </g>

      {/* ZONE A — stages */}
      <g>
        <rect x="36" y="72" width="1030" height="330" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">THE STAGE TABLE — what happens × what fails (printed rows, verbatim)</text>
        <text x="52" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">census: pdf 306 = ZERO rasters (vector septation figure); pdf 307 = 3 raster objects (heart-tube stage figure, described not reproduced)</text>

        <g>
          <rect x="52" y="118" width="500" height="128" rx="10" className="fill-card stroke-border" />
          <text x="66" y="138" fontSize="4.4" fontWeight="800" className="fill-brand">Cardiac looping</text>
          <text x="66" y="156" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Primary heart tube loops to establish left-right polarity;</text>
          <text x="66" y="168" fontSize="2.9" fontWeight="700" className="fill-foreground/80">begins in week 4 of development.</text>
          <rect x="66" y="182" width="380" height="24" rx="6" className="fill-warning-soft/50 stroke-warning" />
          <text x="74" y="192" fontSize="2.9" fontWeight="800" className="fill-warning">DEFECT: left-right dynein → dextrocardia</text>
          <text x="74" y="202" fontSize="2.9" fontWeight="800" className="fill-warning">(as seen in Kartagener syndrome)</text>
        </g>
        <g>
          <rect x="566" y="118" width="500" height="128" rx="10" className="fill-card stroke-border" />
          <text x="580" y="138" fontSize="4.4" fontWeight="800" className="fill-brand">Outflow tract formation</text>
          <text x="580" y="156" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Neural crest cell migrations → truncal and bulbar ridges that</text>
          <text x="580" y="168" fontSize="2.9" fontWeight="700" className="fill-foreground/80">spiral and fuse → aorticopulmonary septum → ascending aorta + pulmonary trunk.</text>
          <rect x="580" y="182" width="420" height="24" rx="6" className="fill-emergency-soft stroke-emergency" />
          <text x="588" y="192" fontSize="2.9" fontWeight="800" className="fill-emergency">CONOTRUNCAL TRIAD (failed neural crest migration):</text>
          <text x="588" y="202" fontSize="2.9" fontWeight="800" className="fill-emergency">TGA · Tetralogy of Fallot · Persistent truncus arteriosus</text>
        </g>
        <g>
          <rect x="52" y="256" width="500" height="128" rx="10" className="fill-card stroke-border" />
          <text x="66" y="276" fontSize="4.4" fontWeight="800" className="fill-brand">Valve development</text>
          <text x="66" y="294" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Aortic/pulmonary: endocardial cushions of the outflow tract.</text>
          <text x="66" y="306" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Mitral/tricuspid: fused endocardial cushions of the AV canal.</text>
          <rect x="66" y="320" width="430" height="24" rx="6" className="fill-warning-soft/50 stroke-warning" />
          <text x="74" y="330" fontSize="2.9" fontWeight="800" className="fill-warning">ANOMALIES: stenotic · regurgitant · atretic (tricuspid atresia)</text>
          <text x="74" y="340" fontSize="2.9" fontWeight="800" className="fill-warning">· displaced (Ebstein anomaly)</text>
        </g>
        <g>
          <rect x="566" y="256" width="500" height="128" rx="10" className="fill-card stroke-brand" />
          <text x="580" y="276" fontSize="4.4" fontWeight="800" className="fill-brand">THE ONE-STRUCTURE-ONE-LESION KEY (KYP)</text>
          <text x="580" y="296" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Neural crest (migrate) → great-vessel alignment (conotruncal triad)</text>
          <text x="580" y="310" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Endocardial cushions (fuse) → AV junction septa + valves</text>
          <text x="580" y="324" fontSize="2.9" fontWeight="700" className="fill-foreground/80">Dynein (left-right axis) → dextrocardia / Kartagener</text>
          <text x="580" y="338" fontSize="2.9" fontWeight="800" className="fill-brand">Primum + secundum (fuse after birth) → PFO 25% + paradoxical emboli</text>
        </g>
      </g>

      {/* ZONE B — septation steps */}
      <g>
        <rect x="36" y="414" width="1030" height="420" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="436" fontSize="5.4" fontWeight="800" className="fill-foreground">ATRIAL SEPTATION — the printed choreography (steps 5-7 carried; the two keys verbatim)</text>

        {[
          { n: "1", t: "Septum primum grows", d: "toward endocardial cushions, narrowing ostium primum." },
          { n: "2", t: "Ostium secundum forms", d: "in septum primum due to cell death (ostium primum regresses)." },
          { n: "3", t: "Septum secundum develops", d: "on the right side of septum primum, as ostium secundum maintains right-to-left shunt." },
          { n: "4", t: "Septum secundum expands", d: "covering most of ostium secundum — the residual foramen is the FORAMEN OVALE." },
          { n: "5", t: "The one-way valve forms", d: "remaining portion of septum primum forms the valve of the foramen ovale." },
        ].map((s, i) => (
          <g key={s.n}>
            <rect x="52" y={448 + i * 56} width="498" height="48" rx="8" className="fill-card stroke-border" />
            <circle cx="72" cy={448 + i * 56 + 24} r="9" className="fill-brand-soft stroke-brand" />
            <text x="72" y={448 + i * 56 + 26.5} textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-brand">{s.n}</text>
            <text x="88" y={448 + i * 56 + 20} fontSize="3.4" fontWeight="800" className="fill-brand">{s.t}</text>
            <text x="88" y={448 + i * 56 + 34} fontSize="2.8" fontWeight="700" className="fill-foreground/80">{s.d}</text>
          </g>
        ))}

        <g>
          <rect x="566" y="448" width="500" height="104" rx="8" className="fill-card stroke-border" />
          <circle cx="586" cy="470" r="9" className="fill-success-soft/50 stroke-success" />
          <text x="586" y="472.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-success">6</text>
          <text x="602" y="468" fontSize="3.4" fontWeight="800" className="fill-success">Step 6 — closure at birth</text>
          <text x="602" y="482" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Septum primum closes against septum secundum, sealing the foramen ovale</text>
          <text x="602" y="494" fontSize="2.8" fontWeight="700" className="fill-foreground/80">soon after birth because of ↑ LA pressure and ↓ RA pressure.</text>
          <rect x="602" y="504" width="420" height="20" rx="5" className="fill-success-soft/50 stroke-success" />
          <text x="610" y="517.5" fontSize="2.9" fontWeight="800" className="fill-success">the PRESSURE flip closes the door (functionally)</text>
        </g>
        <g>
          <rect x="566" y="562" width="500" height="104" rx="8" className="fill-card stroke-border" />
          <circle cx="586" cy="584" r="9" className="fill-success-soft/50 stroke-success" />
          <text x="586" y="586.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-success">7</text>
          <text x="602" y="582" fontSize="3.4" fontWeight="800" className="fill-success">Step 7 — fusion in infancy</text>
          <text x="602" y="596" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Septum secundum and septum primum fuse during infancy/early childhood,</text>
          <text x="602" y="608" fontSize="2.8" fontWeight="700" className="fill-foreground/80">forming the atrial septum.</text>
          <rect x="602" y="618" width="420" height="20" rx="5" className="fill-warning-soft/50 stroke-warning" />
          <text x="610" y="631.5" fontSize="2.9" fontWeight="800" className="fill-warning">failure of THIS step = patent foramen ovale</text>
        </g>
        <text x="52" y="748" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">figure furniture carried as labels: septum primum · ostium primum · ostium secundum · RA / LA · dorsal endocardial cushion · developing septum secundum · foramen ovale · degenerating septum primum (After birth panel)</text>
        <text x="52" y="764" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the printed figure is a pure-vector composite (pdf 306) — its labels are quoted in the manifest; the numbered-step ladder here is the KYP arrangement of the printed sequence</text>
      </g>

      {/* ZONE C — PFO */}
      <g>
        <rect x="36" y="846" width="1030" height="220" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="868" fontSize="5.4" fontWeight="800" className="fill-foreground">PATENT FORAMEN OVALE — the printed warning block, verbatim</text>
        <g>
          <rect x="52" y="882" width="600" height="164" rx="10" className="fill-card stroke-border" />
          <text x="66" y="904" fontSize="3.4" fontWeight="800" className="fill-warning">Patent foramen ovale = failure of septum primum and septum secundum to fuse after birth</text>
          <text x="66" y="922" fontSize="2.9" fontWeight="700" className="fill-foreground/80">seen in 25% of population. Most are asymptomatic and remain undetected.</text>
          <rect x="66" y="936" width="330" height="20" rx="5" className="fill-emergency-soft stroke-emergency" />
          <text x="74" y="949.5" fontSize="2.9" fontWeight="800" className="fill-emergency">CAN LEAD TO PARADOXICAL EMBOLI</text>
          <text x="66" y="972" fontSize="2.9" fontWeight="700" className="fill-foreground/80">(venous thromboemboli entering the systemic arterial circulation through</text>
          <text x="66" y="986" fontSize="2.9" fontWeight="700" className="fill-foreground/80">right-to-left shunt) — as can occur in atrial septal defect (ASD).</text>
          <text x="66" y="1020" fontSize="2.8" fontWeight="700" className="fill-muted-foreground">the two exam anchors: 25% prevalence · the paradoxical-embolus mechanism</text>
        </g>
        <g>
          <rect x="666" y="882" width="400" height="164" rx="10" className="fill-card stroke-border" />
          <text x="680" y="904" fontSize="3.4" fontWeight="800" className="fill-brand">BRIDGE TO THE FETAL PAGE (book 286)</text>
          <text x="680" y="924" fontSize="2.9" fontWeight="700" className="fill-foreground/80">The foramen ovale is fetal shunt #2 (highly oxygenated IVC blood → LA).</text>
          <text x="680" y="942" fontSize="2.9" fontWeight="700" className="fill-foreground/80">At birth the same pressure flip that closes it (LA &gt; RA) is the fetal page&apos;s</text>
          <text x="680" y="960" fontSize="2.9" fontWeight="700" className="fill-foreground/80">shut-down cascade — one choreography, two pages.</text>
          <text x="680" y="990" fontSize="2.9" fontWeight="800" className="fill-brand">PFO is NOT an ASD: two normal septa that never fused,</text>
          <text x="680" y="1008" fontSize="2.9" fontWeight="800" className="fill-brand">vs a structural hole — both carry paradoxical emboli.</text>
          <text x="680" y="1036" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">footer slug carried: FAS1_2026_07-Cardio.indd 284 · 12/18/25 9:25 AM</text>
        </g>
      </g>

      {/* footer */}
      <g>
        <rect x="24" y="1078" width="1054" height="74" rx="12" className="fill-secondary/40 stroke-border" />
        <text x="42" y="1096" fontSize="3.8" fontWeight="800" className="fill-foreground">Source &amp; census — First Aid 2026, Part 1 pdf 306-307 / book 284-285 (Cardiovascular—Embryology: Heart morphogenesis + continued).</text>
        <text x="42" y="1107" fontSize="3.8" className="fill-muted-foreground">Census (pdfimages): pdf 306 ZERO raster objects (pure-vector septation figure); pdf 307 carries 3 raster objects (heart-tube stage figure — COPYRIGHTED_NO_REPUBLISH, described not reproduced).</text>
        <text x="42" y="1118" fontSize="3.8" className="fill-muted-foreground">All table rows, the septation sequence, and the PFO block carried verbatim; the stage-ladder arrangement and the one-structure-one-lesion key are ORIGINAL KYP ADAPTATIONS (documented).</text>
        <text x="42" y="1129" fontSize="3.8" className="fill-muted-foreground">Quirk carried: the '▶ CARDIOVASCULAR—EMBRYOLOGY' banner extracts TWICE on pdf 306 (doubled banner text layer — documented, not two banner instances).</text>
      </g>
    </svg>
  );
};
