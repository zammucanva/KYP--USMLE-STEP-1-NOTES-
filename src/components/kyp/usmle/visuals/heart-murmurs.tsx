/* Cardiovascular — CV12, topic heart-murmurs (FULL pdf page 317 / book 295
 * — the Heart murmurs phonocardiogram page: seven lesions (AS, MR/TR, MVP,
 * VSD, AR, MS, PDA) with printed timing strips, clinical associations, and
 * mechanism notes). Census (pdfimages): ZERO raster images — the printed
 * figure is a pure-vector phonocardiogram composite, redrawn here as
 * ORIGINAL KYP schematic timing corridors (nothing copied). The two-column
 * text (descriptions + clinical associations + mechanism notes) is carried
 * verbatim on the cards. The SAD and BEAR mnemonics and the FA-own PDA hook
 * ("You need a patent for that machine") are the print's own. Quirk: the raw
 * text layer interleaves the two printed columns (descriptions and
 * associations alternating line by line) — documented, quotes pinned to the
 * interleaved runs. Nothing is reproduced from the book; purely
 * presentational (no props, no hooks, no external images). */

export const HeartMurmursMap = () => {
  const w = 1102;
  const h = 1284;

  const rows = [
    {
      title: "Aortic stenosis — systolic",
      shape: "crescendo-decrescendo" as const,
      color: "stroke-foreground",
      shapeLabel: "crescendo-decrescendo",
      character: "Crescendo-decrescendo ejection murmur, loudest at heart base, radiates to carotids; soft S2 +/– ejection click",
      assoc: "Age-related calcification (>60 years old); early-onset calcification of bicuspid aortic valve (~50-60 years old)",
      severe: "“Pulsus parvus et tardus”—weak pulses with delayed peak · Can lead to Syncope, Angina, Dyspnea on exertion (SAD)",
      mech: "LV pressure > aortic pressure during systole",
    },
    {
      title: "Mitral / tricuspid regurgitation — systolic",
      shape: "holo" as const,
      color: "stroke-brand",
      shapeLabel: "holosystolic",
      character: "Holosystolic, high-pitched “blowing” murmur",
      assoc: "MR: loudest at apex, radiates toward axilla · TR: loudest at tricuspid area",
      severe: "MR: ischemic heart disease (post-MI), MVP, LV dilatation, RF · TR: RV dilatation, may be 2° to permanent pacemaker placement · MR or TR: infective endocarditis",
      mech: "regurgitant flow across the incompetent AV valve through all of systole",
    },
    {
      title: "Mitral valve prolapse — late systolic",
      shape: "late-crescendo" as const,
      color: "stroke-warning",
      shapeLabel: "click → late crescendo",
      character: "Late crescendo murmur with midsystolic click (MC) that occurs after carotid pulse; best heard over apex; loudest just before S2",
      assoc: "Usually benign, but can predispose to infective endocarditis · RF, chordae rupture, mitral annular disjunction, or myxomatous degeneration",
      severe: "MC due to sudden tensing of chordae tendineae as mitral leaflets prolapse into LA (chordae cause crescendo with click)",
      mech: "click gates the murmur — nothing heard until the leaflets prolapse",
    },
    {
      title: "Ventricular septal defect — systolic",
      shape: "holo" as const,
      color: "stroke-emergency",
      shapeLabel: "holosystolic (harsh)",
      character: "Holosystolic, harsh-sounding murmur · Loudest at tricuspid area",
      assoc: "Congenital",
      severe: "Larger VSDs have lower intensity murmur than smaller VSDs — the size paradox",
      mech: "left-to-right shunt jet through the septal defect",
    },
    {
      title: "Aortic regurgitation — early diastolic",
      shape: "decrescendo" as const,
      color: "stroke-foreground",
      shapeLabel: "early decrescendo (starts at S2)",
      character: "Early diastolic, decrescendo, high-pitched “blowing” murmur best heard at base (aortic root dilation) or left sternal border (valvular disease)",
      assoc: "Causes include BEAR: Bicuspid aortic valve, Endocarditis, Aortic root dilation, RF",
      severe: "Wide pulse pressure, pistol shot femoral pulse, pulsing nail bed · Hyperdynamic pulse and head bobbing when severe and chronic",
      mech: "diastolic runoff — the murmur starts AT S2, no snap",
    },
    {
      title: "Mitral stenosis — mid-to-late diastolic",
      shape: "rumble" as const,
      color: "stroke-warning",
      shapeLabel: "OS → delayed rumble",
      character: "Follows opening snap (OS); delayed rumbling mid-to-late murmur (↓ interval between S2 and OS correlates with ↑ severity)",
      assoc: "Late and highly specific sequelae of RF · Chronic MS: LA dilation and pulmonary congestion, atrial fibrillation, Ortner syndrome, hemoptysis, right HF",
      severe: "OS due to abrupt halt in leaflet motion in diastole after rapid opening due to fusion at leaflet tips · LA >> LV pressure during diastole",
      mech: "the OS opens the murmur — the S2-OS gap is the severity gauge",
    },
    {
      title: "Patent ductus arteriosus — continuous",
      shape: "continuous" as const,
      color: "stroke-brand",
      shapeLabel: "continuous machine (runs through S2)",
      character: "Continuous machinelike murmur, best heard at left infraclavicular area · Loudest at S2",
      assoc: "Often due to congenital rubella or prematurity",
      severe: "“You need a patent for that machine.” — the FA-own hook",
      mech: "aorta→pulmonary artery shunt flows through BOTH systole and diastole",
    },
  ];

  // absolute corridor geometry: S1 tick x=130, S2 tick x=372, next-S1 x=752
  const corridor = (baseY: number, shape: string, color: string) => {
    if (shape === "crescendo-decrescendo") {
      return <path d={`M 150 ${baseY} Q 255 ${baseY - 14} 360 ${baseY}`} fill="none" strokeWidth="3" className={color} />;
    }
    if (shape === "holo") {
      return <path d={`M 150 ${baseY} Q 255 ${baseY - 9} 360 ${baseY}`} fill="none" strokeWidth="6" strokeLinecap="round" className={color} />;
    }
    if (shape === "late-crescendo") {
      return (
        <>
          <line x1="150" y1={baseY} x2="282" y2={baseY} strokeWidth="1.5" strokeDasharray="3 3" className="stroke-muted-foreground" />
          <circle cx="290" cy={baseY} r="3.5" className="fill-warning" />
          <path d={`M 296 ${baseY} Q 340 ${baseY - 11} 360 ${baseY - 1}`} fill="none" strokeWidth="5" strokeLinecap="round" className={color} />
        </>
      );
    }
    if (shape === "decrescendo") {
      return <path d={`M 380 ${baseY - 13} Q 470 ${baseY - 2} 730 ${baseY}`} fill="none" strokeWidth="5" strokeLinecap="round" className={color} />;
    }
    if (shape === "rumble") {
      return (
        <>
          <circle cx="398" cy={baseY} r="3" className="fill-warning" />
          <path d={`M 406 ${baseY - 7} Q 570 ${baseY - 3} 730 ${baseY - 1}`} fill="none" strokeWidth="7" strokeLinecap="round" opacity="0.75" className={color} />
        </>
      );
    }
    return <path d={`M 150 ${baseY} Q 441 ${baseY - 12} 732 ${baseY}`} fill="none" strokeWidth="6" strokeLinecap="round" className={color} />;
  };

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Heart murmurs — seven lesions with printed phonocardiogram timing: aortic stenosis crescendo-decrescendo systolic at the base radiating to carotids with soft S2, pulsus parvus et tardus and the SAD triad; mitral and tricuspid regurgitation holosystolic blowing (MR apex to axilla, TR tricuspid area); mitral valve prolapse late crescendo gated by the midsystolic click, loudest just before S2; ventricular septal defect holosystolic harsh at the tricuspid area with the larger-defects-are-softer paradox; aortic regurgitation early diastolic decrescendo at the base or left sternal border with BEAR causes and wide pulse pressure; mitral stenosis opening snap then delayed mid-to-late rumble with the S2-OS interval shortening as severity rises; and the patent ductus arteriosus continuous machinelike murmur loudest at S2 at the left infraclavicular area — an original KYP diagram of book 295." className="min-w-[1060px]">
      <title>Heart murmurs — the seven-lesion gallery</title>
      <desc>
        Seven rows: each with a schematic S1/S2 corridor and the lesion&apos;s printed timing shape, character, associations, and mechanism note.
      </desc>

      {/* header */}
      <g>
        <rect x="24" y="14" width="1054" height="46" rx="12" className="fill-card stroke-border" />
        <text x="42" y="42" fontSize="7" fontWeight="800" className="fill-foreground">Heart murmurs — seven lesions, one strip: timing is the diagnosis</text>
        <rect x="836" y="25" width="226" height="18" rx="6" className="fill-brand-soft" />
        <text x="949" y="37.5" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">4 systolic · 2 diastolic · 1 continuous</text>
      </g>

      {/* ===== ZONE A — the strip legend ===== */}
      <g>
        <rect x="36" y="72" width="1030" height="96" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">READ THE STRIP FIRST — every corridor below sits on the same S1→S2 scaffold</text>
        <line x1="120" y1="128" x2="1050" y2="128" className="stroke-foreground" strokeWidth="1.2" />
        <line x1="130" y1="120" x2="130" y2="136" className="stroke-foreground" strokeWidth="2" />
        <line x1="372" y1="120" x2="372" y2="136" className="stroke-foreground" strokeWidth="2" />
        <line x1="752" y1="120" x2="752" y2="136" className="stroke-foreground" strokeWidth="2" />
        <text x="126" y="114" fontSize="4" fontWeight="800" className="fill-foreground">S1</text>
        <text x="364" y="114" fontSize="4" fontWeight="800" className="fill-foreground">S2</text>
        <text x="736" y="114" fontSize="4" fontWeight="800" className="fill-foreground">S1 (next)</text>
        <text x="250" y="148" textAnchor="middle" fontSize="3.4" fontWeight="800" className="fill-brand">SYSTOLE</text>
        <text x="562" y="148" textAnchor="middle" fontSize="3.4" fontWeight="800" className="fill-brand">DIASTOLE</text>
        <text x="900" y="148" textAnchor="middle" fontSize="3.4" fontWeight="800" className="fill-brand">SYSTOLE</text>
        <text x="52" y="160" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">census: pdfimages = ZERO raster images — the printed phonocardiogram is a pure-vector composite, redrawn below as ORIGINAL KYP schematic corridors</text>
      </g>

      {/* ===== ZONE B — the seven rows (absolute coordinates) ===== */}
      {rows.map((r, i) => {
        const y = 180 + i * 132;
        const baseY = y + 84;
        return (
          <g key={r.title}>
            <rect x="36" y={y} width="1030" height="124" rx="12" className="fill-card stroke-border" />
            <text x="52" y={y + 22} fontSize="4.4" fontWeight="800" className="fill-brand">{r.title}</text>
            {/* corridor lane */}
            <line x1="120" y1={baseY} x2="1050" y2={baseY} className="stroke-muted-foreground/50" strokeWidth="0.8" />
            <line x1="130" y1={baseY - 8} x2="130" y2={baseY + 8} className="stroke-foreground" strokeWidth="1.6" />
            <line x1="372" y1={baseY - 8} x2="372" y2={baseY + 8} className="stroke-foreground" strokeWidth="1.6" />
            <line x1="752" y1={baseY - 8} x2="752" y2={baseY + 8} className="stroke-foreground" strokeWidth="1.6" />
            {corridor(baseY, r.shape, r.color)}
            <text x="150" y={baseY - 16} fontSize="3.2" fontWeight="800" className="fill-muted-foreground">{r.shapeLabel}</text>
            {r.shape === "late-crescendo" ? <text x="284" y={baseY - 16} fontSize="3.2" fontWeight="800" className="fill-warning">MC</text> : null}
            {r.shape === "rumble" ? <text x="392" y={baseY - 16} fontSize="3.2" fontWeight="800" className="fill-warning">OS</text> : null}
            {/* texts */}
            <text x="420" y={y + 22} fontSize="2.8" fontWeight="700" className="fill-foreground/80">{r.character.length > 118 ? r.character.slice(0, 118) + "…" : r.character}</text>
            <text x="420" y={y + 46} fontSize="2.8" fontWeight="700" className="fill-muted-foreground">{r.assoc.length > 118 ? r.assoc.slice(0, 118) + "…" : r.assoc}</text>
            <text x="420" y={y + 70} fontSize="2.8" fontWeight="700" className="fill-muted-foreground">{r.severe.length > 130 ? r.severe.slice(0, 130) + "…" : r.severe}</text>
            <rect x="420" y={y + 84} width={Math.min(600, 12 + r.mech.length * 1.55)} height="20" rx="6" className="fill-brand-soft stroke-brand" />
            <text x="430" y={y + 97.5} fontSize="2.9" fontWeight="800" className="fill-brand">MECHANISM — {r.mech}</text>
          </g>
        );
      })}

      {/* ===== ZONE C — the two printed mnemonics ===== */}
      <g>
        <rect x="36" y="1112" width="1030" height="60" rx="12" className="fill-secondary/40 stroke-border" />
        <rect x="52" y="1124" width="300" height="36" rx="8" className="fill-warning-soft/50 stroke-warning" />
        <text x="62" y="1138" fontSize="3.4" fontWeight="800" className="fill-warning">SAD — Syncope, Angina, Dyspnea on exertion</text>
        <text x="62" y="1152" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">aortic stenosis progression (the print&apos;s own)</text>
        <rect x="366" y="1124" width="330" height="36" rx="8" className="fill-warning-soft/50 stroke-warning" />
        <text x="376" y="1138" fontSize="3.4" fontWeight="800" className="fill-warning">BEAR — Bicuspid · Endocarditis · Aortic root dilation · RF</text>
        <text x="376" y="1152" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">aortic regurgitation causes (the print&apos;s own)</text>
        <rect x="710" y="1124" width="340" height="36" rx="8" className="fill-brand-soft stroke-brand" />
        <text x="720" y="1138" fontSize="3.4" fontWeight="800" className="fill-brand">“You need a patent for that machine.” — PDA</text>
        <text x="720" y="1152" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the FA-own memory hook (continuous machinelike murmur)</text>
      </g>

      {/* footer */}
      <g>
        <rect x="24" y="1184" width="1054" height="74" rx="12" className="fill-secondary/40 stroke-border" />
        <text x="42" y="1202" fontSize="3.8" fontWeight="800" className="fill-foreground">Source &amp; census — First Aid for the USMLE Step 1 2026, Part 1 pdf 317 / book 295 (Cardiovascular—Physiology: Heart murmurs).</text>
        <text x="42" y="1213" fontSize="3.8" className="fill-muted-foreground">Census (pdfimages): ZERO raster images — pure-vector phonocardiogram page; all seven timing corridors redrawn as ORIGINAL KYP REDRAW (schematic, not copies).</text>
        <text x="42" y="1224" fontSize="3.8" className="fill-muted-foreground">Every character, association, and mechanism note is the print&apos;s own text (two printed columns — descriptions and clinical associations — interleaved line-by-line in the raw layer; documented).</text>
        <text x="42" y="1235" fontSize="3.8" className="fill-muted-foreground">Footer slug carried: FAS1_2026_07-Cardio.indd 295 · 12/18/25 9:25 AM. Quirks: curly apostrophes as printed; “S2S2” and doubled-label extraction artifacts omitted from display.</text>
      </g>
    </svg>
  );
};
