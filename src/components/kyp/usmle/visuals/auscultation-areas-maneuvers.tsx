/* Cardiovascular — CV11, topic auscultation-areas-maneuvers (FULL pdf page
 * 316 / book 294 — the AUSCULTATION OF THE HEART page: "Where to listen:
 * APT M" + the maneuvers table). The page carries a raster-composite heart
 * figure (pdfimages: 4 raster objects — COPYRIGHTED_NO_REPUBLISH, described
 * not reproduced) overprinted with the numbered area lists, plus the FIVE-row
 * maneuvers table (Standing/Valsalva, Passive leg raise, Squatting, Hand
 * grip, Inspiration × cardiovascular change × murmurs that increase ×
 * murmurs that decrease). Every area list and every table cell below is the
 * print's own text; the chest-wall schematic and the LV-volume axis reading
 * are ORIGINAL KYP ADAPTATIONS. Nothing is reproduced from the book; purely
 * presentational (no props, no hooks, no external images). */

export const AuscultationAreasMap = () => {
  const w = 1102;
  const h = 1180;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" role="img" aria-label="Auscultation areas and maneuvers — where to listen (APT M: aortic, pulmonic, tricuspid, mitral areas with the systolic and diastolic murmurs listed at each and the left sternal border list) and the five-row maneuvers table (standing and Valsalva ↓ preload with MVP earlier midsystolic click and HCM louder, most murmurs softer; passive leg raise ↑ preload reversing the picture; squatting ↑ preload and ↑ afterload; hand grip ↑↑ afterload amplifying AR, MR, VSD while softening AS via the ↓ transaortic gradient; inspiration ↑ right-sided and ↓ left-sided murmurs) — an original KYP diagram of book 294." className="min-w-[1060px]">
      <title>Auscultation areas and maneuvers</title>
      <desc>
        Two zones: the chest-wall map (APT M areas, each with its printed murmur lists) and the printed maneuvers table rebuilt as five rows on the LV-volume axis.
      </desc>

      {/* header */}
      <g>
        <rect x="24" y="14" width="1054" height="46" rx="12" className="fill-card stroke-border" />
        <text x="42" y="42" fontSize="7" fontWeight="800" className="fill-foreground">Auscultation of the heart — where to listen (APT M) + the five maneuvers</text>
        <rect x="818" y="25" width="244" height="18" rx="6" className="fill-brand-soft" />
        <text x="940" y="37.5" textAnchor="middle" fontSize="4.6" fontWeight="800" className="fill-brand">4 areas + LSB · 5 maneuvers</text>
      </g>

      {/* ===== ZONE A — THE CHEST MAP ===== */}
      <g>
        <rect x="36" y="72" width="1030" height="470" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="94" fontSize="5.4" fontWeight="800" className="fill-foreground">WHERE TO LISTEN: APT M — the printed area lists, zone by zone</text>
        <text x="52" y="105" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">the printed heart figure is a raster composite (pdfimages: 4 raster objects — described, not reproduced); its printed text lists are carried verbatim on these cards</text>

        {/* A — aortic area */}
        <g>
          <rect x="52" y="118" width="322" height="196" rx="10" className="fill-card stroke-border" />
          <circle cx="72" cy="138" r="9" className="fill-brand-soft stroke-brand" />
          <text x="72" y="140.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-brand">A</text>
          <text x="88" y="142" fontSize="4.4" fontWeight="800" className="fill-brand">Aortic area</text>
          <text x="66" y="158" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">2nd right intercostal space (KYP position tag)</text>
          <text x="66" y="178" fontSize="3" fontWeight="800" className="fill-foreground">SYSTOLIC MURMUR</text>
          <text x="66" y="192" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Aortic stenosis</text>
          <text x="66" y="204" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Flow murmur (eg, physiologic murmur)</text>
          <text x="66" y="216" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Aortic valve sclerosis</text>
          <text x="66" y="238" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the printed aortic-area list carries no</text>
          <text x="66" y="250" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">diastolic entries — stenosis is the headline</text>
        </g>

        {/* P — pulmonic area */}
        <g>
          <rect x="388" y="118" width="322" height="196" rx="10" className="fill-card stroke-border" />
          <circle cx="408" cy="138" r="9" className="fill-brand-soft stroke-brand" />
          <text x="408" y="140.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-brand">P</text>
          <text x="424" y="142" fontSize="4.4" fontWeight="800" className="fill-brand">Pulmonic area</text>
          <text x="402" y="158" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">2nd left intercostal space (KYP position tag)</text>
          <text x="402" y="178" fontSize="3" fontWeight="800" className="fill-foreground">SYSTOLIC EJECTION MURMUR</text>
          <text x="402" y="192" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Pulmonic stenosis</text>
          <text x="402" y="204" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Atrial septal defect</text>
          <text x="402" y="216" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Flow murmur</text>
          <text x="402" y="238" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">right-sided outflow — louder on inspiration</text>
        </g>

        {/* T — tricuspid area */}
        <g>
          <rect x="724" y="118" width="322" height="196" rx="10" className="fill-card stroke-border" />
          <circle cx="744" cy="138" r="9" className="fill-brand-soft stroke-brand" />
          <text x="744" y="140.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-brand">T</text>
          <text x="760" y="142" fontSize="4.4" fontWeight="800" className="fill-brand">Tricuspid area</text>
          <text x="738" y="158" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">4th left sternal border (KYP position tag)</text>
          <text x="738" y="178" fontSize="3" fontWeight="800" className="fill-foreground">HOLOSYSTOLIC</text>
          <text x="738" y="192" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Tricuspid regurgitation</text>
          <text x="738" y="204" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Ventricular septal defect</text>
          <text x="738" y="224" fontSize="3" fontWeight="800" className="fill-foreground">DIASTOLIC MURMUR</text>
          <text x="738" y="238" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Tricuspid stenosis</text>
        </g>

        {/* M — mitral area */}
        <g>
          <rect x="52" y="326" width="322" height="196" rx="10" className="fill-card stroke-border" />
          <circle cx="72" cy="346" r="9" className="fill-brand-soft stroke-brand" />
          <text x="72" y="348.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-brand">M</text>
          <text x="88" y="350" fontSize="4.4" fontWeight="800" className="fill-brand">Mitral area (apex)</text>
          <text x="66" y="366" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">5th ICS, midclavicular line (KYP position tag)</text>
          <text x="66" y="386" fontSize="3" fontWeight="800" className="fill-foreground">SYSTOLIC MURMUR</text>
          <text x="66" y="400" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Mitral regurgitation</text>
          <text x="66" y="412" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Mitral valve prolapse</text>
          <text x="66" y="432" fontSize="3" fontWeight="800" className="fill-foreground">DIASTOLIC MURMUR</text>
          <text x="66" y="446" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Mitral stenosis</text>
        </g>

        {/* LSB */}
        <g>
          <rect x="388" y="326" width="322" height="196" rx="10" className="fill-card stroke-border" />
          <circle cx="408" cy="346" r="9" className="fill-warning-soft/50 stroke-warning" />
          <text x="408" y="348.5" textAnchor="middle" fontSize="4.2" fontWeight="800" className="fill-warning">L</text>
          <text x="424" y="350" fontSize="4.4" fontWeight="800" className="fill-warning">Left sternal border</text>
          <text x="402" y="366" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the printed sixth zone — not one of APT M</text>
          <text x="402" y="386" fontSize="3" fontWeight="800" className="fill-foreground">SYSTOLIC MURMUR</text>
          <text x="402" y="400" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Hypertrophic cardiomyopathy</text>
          <text x="402" y="420" fontSize="3" fontWeight="800" className="fill-foreground">DIASTOLIC MURMUR</text>
          <text x="402" y="434" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Aortic regurgitation</text>
          <text x="402" y="446" fontSize="2.8" fontWeight="700" className="fill-foreground/80">Pulmonic regurgitation</text>
        </g>

        {/* the apex MR tag */}
        <g>
          <rect x="724" y="326" width="322" height="196" rx="10" className="fill-card stroke-border" />
          <text x="738" y="348" fontSize="4.4" fontWeight="800" className="fill-brand">Mitral regurgitation — apex tag</text>
          <text x="738" y="366" fontSize="2.8" fontWeight="700" className="fill-foreground/80">The print labels "Mitral regurgitation" on the</text>
          <text x="738" y="378" fontSize="2.8" fontWeight="700" className="fill-foreground/80">apex region (numbers 6-7) — the holosystolic</text>
          <text x="738" y="390" fontSize="2.8" fontWeight="700" className="fill-foreground/80">blowing murmur that radiates toward the axilla.</text>
          <rect x="738" y="404" width="292" height="22" rx="6" className="fill-brand-soft stroke-brand" />
          <text x="748" y="418" fontSize="3" fontWeight="800" className="fill-brand">THE MnEMONIC — the print&apos;s own: &quot;Where to listen: APT M&quot;</text>
          <text x="738" y="444" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">A-P-T-M top to bottom of the chest: outflow valves at</text>
          <text x="738" y="456" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the base (A, P), AV valves lower (T, M) — LSB catches HCM/AR/PR.</text>
        </g>
      </g>

      {/* ===== ZONE B — THE MANEUVERS TABLE ===== */}
      <g>
        <rect x="36" y="554" width="1030" height="520" rx="14" className="fill-secondary/40 stroke-border" />
        <text x="52" y="576" fontSize="5.4" fontWeight="800" className="fill-foreground">THE FIVE MANEUVERS — every row is one dial: LV volume (preload) and afterload</text>
        <text x="52" y="587" fontSize="3.8" fontWeight="700" className="fill-muted-foreground">the printed MANEUVER / CARDIOVASCULAR CHANGES / MURMURS THAT INCREASE / MURMURS THAT DECREASE table, carried verbatim — the LV-volume reading is KYP&apos;s</text>

        {/* column headers */}
        <text x="76" y="610" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">MANEUVER</text>
        <text x="250" y="610" fontSize="3.4" fontWeight="800" className="fill-muted-foreground">CARDIOVASCULAR CHANGES</text>
        <text x="500" y="610" fontSize="3.4" fontWeight="800" className="fill-success">MURMURS THAT INCREASE</text>
        <text x="790" y="610" fontSize="3.4" fontWeight="800" className="fill-emergency">MURMURS THAT DECREASE</text>

        {/* ROW 1 — Standing, Valsalva */}
        <g>
          <rect x="52" y="620" width="998" height="104" rx="10" className="fill-card stroke-border" />
          <text x="66" y="640" fontSize="3.6" fontWeight="800" className="fill-brand">Standing, Valsalva (strain phase)</text>
          <rect x="250" y="626" width="180" height="18" rx="5" className="fill-warning-soft/50 stroke-warning" />
          <text x="258" y="638.5" fontSize="3" fontWeight="800" className="fill-warning">↓ PRELOAD (↓ LV VOLUME)</text>
          <text x="500" y="644" fontSize="2.8" fontWeight="700" className="fill-success">MVP (↓ LV volume) with earlier midsystolic click</text>
          <text x="500" y="656" fontSize="2.8" fontWeight="700" className="fill-success">HCM (↓ LV volume)</text>
          <text x="790" y="644" fontSize="2.8" fontWeight="700" className="fill-emergency">Most murmurs (↓ flow through stenotic or</text>
          <text x="790" y="656" fontSize="2.8" fontWeight="700" className="fill-emergency">regurgitant valve)</text>
          <text x="66" y="682" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">THE EXCEPTION ROW — the two volume-sensitive lesions (MVP, HCM) grow while everything else quiets; the click moves EARLIER</text>
        </g>

        {/* ROW 2 — Passive leg raise */}
        <g>
          <rect x="52" y="728" width="998" height="86" rx="10" className="fill-card stroke-border" />
          <text x="66" y="748" fontSize="3.6" fontWeight="800" className="fill-brand">Passive leg raise</text>
          <rect x="250" y="734" width="180" height="18" rx="5" className="fill-success-soft/50 stroke-success" />
          <text x="258" y="746.5" fontSize="3" fontWeight="800" className="fill-success">↑ PRELOAD (↑ LV VOLUME)</text>
          <text x="500" y="750" fontSize="2.8" fontWeight="700" className="fill-success">Most murmurs (↑ flow through stenotic or regurgitant valve)</text>
          <text x="500" y="762" fontSize="2.8" fontWeight="700" className="fill-success">MVP (↑ LV volume) with LATER midsystolic click · HCM (↑ LV volume) quieter</text>
          <text x="66" y="796" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">the printed increase column carries MVP-later-click and HCM — the standing row&apos;s mirror image</text>
        </g>

        {/* ROW 3 — Squatting */}
        <g>
          <rect x="52" y="818" width="998" height="86" rx="10" className="fill-card stroke-border" />
          <text x="66" y="838" fontSize="3.6" fontWeight="800" className="fill-brand">Squatting</text>
          <rect x="250" y="824" width="220" height="18" rx="5" className="fill-success-soft/50 stroke-success" />
          <text x="258" y="836.5" fontSize="3" fontWeight="800" className="fill-success">↑ PRELOAD, ↑ AFTERLOAD (↑ LV VOLUME)</text>
          <text x="500" y="840" fontSize="2.8" fontWeight="700" className="fill-success">MVP (↑ LV volume) with later midsystolic click</text>
          <text x="500" y="852" fontSize="2.8" fontWeight="700" className="fill-success">HCM (↑ LV volume) — softer</text>
          <text x="66" y="886" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">two dials at once — but both push the SAME direction for the volume-sensitive pair</text>
        </g>

        {/* ROW 4 — Hand grip */}
        <g>
          <rect x="52" y="908" width="998" height="104" rx="10" className="fill-card stroke-border" />
          <text x="66" y="928" fontSize="3.6" fontWeight="800" className="fill-brand">Hand grip</text>
          <rect x="250" y="914" width="240" height="18" rx="5" className="fill-emergency-soft stroke-emergency" />
          <text x="258" y="926.5" fontSize="3" fontWeight="800" className="fill-emergency">↑↑ AFTERLOAD → ↑ REVERSE FLOW ACROSS AORTIC VALVE</text>
          <text x="500" y="932" fontSize="2.8" fontWeight="700" className="fill-success">Most other left-sided murmurs (AR, MR, VSD)</text>
          <text x="790" y="932" fontSize="2.8" fontWeight="700" className="fill-emergency">AS (↓ transaortic valve pressure gradient)</text>
          <text x="790" y="944" fontSize="2.8" fontWeight="700" className="fill-emergency">HCM (↑ LV volume)</text>
          <text x="66" y="970" fontSize="2.7" fontWeight="700" className="fill-muted-foreground">THE AFTERLOAD ROW — leaks amplify, the fixed AS gradient collapses; the fastest bedside AS-vs-AR separator</text>
        </g>

        {/* ROW 5 — Inspiration */}
        <g>
          <rect x="52" y="1016" width="998" height="44" rx="10" className="fill-card stroke-border" />
          <text x="66" y="1034" fontSize="3.6" fontWeight="800" className="fill-brand">Inspiration</text>
          <rect x="250" y="1022" width="240" height="18" rx="5" className="fill-brand-soft stroke-brand" />
          <text x="258" y="1034.5" fontSize="2.9" fontWeight="800" className="fill-brand">↑ VENOUS RETURN RIGHT HEART, ↓ LEFT HEART</text>
          <text x="500" y="1040" fontSize="2.8" fontWeight="700" className="fill-success">Most right-sided murmurs (increase with inspiration)</text>
          <text x="790" y="1040" fontSize="2.8" fontWeight="700" className="fill-emergency">Most left-sided murmurs (increase with expiration)</text>
        </g>
      </g>

      {/* footer */}
      <g>
        <rect x="24" y="1086" width="1054" height="74" rx="12" className="fill-secondary/40 stroke-border" />
        <text x="42" y="1104" fontSize="3.8" fontWeight="800" className="fill-foreground">Source &amp; census — First Aid for the USMLE Step 1 2026, Part 1 pdf 316 / book 294 (Cardiovascular—Physiology: Auscultation of the heart).</text>
        <text x="42" y="1115" fontSize="3.8" className="fill-muted-foreground">Census (pdfimages): 4 raster objects — the printed heart figure is a raster composite, COPYRIGHTED_NO_REPUBLISH, described not reproduced; its area lists are carried verbatim as text.</text>
        <text x="42" y="1126" fontSize="3.8" className="fill-muted-foreground">All six area cards + the five maneuver rows are ORIGINAL KYP ADAPTATIONS of the printed lists and table; the numbered-area annotations (1-7) and the APT M mnemonic are the print&apos;s own.</text>
        <text x="42" y="1137" fontSize="3.8" className="fill-muted-foreground">Footer slug carried: FAS1_2026_07-Cardio.indd 294 · 12/18/25 9:25 AM. Quirk: the mnemonic line prints as &quot;Where to listen: APT M&quot;.</text>
      </g>
    </svg>
  );
};
