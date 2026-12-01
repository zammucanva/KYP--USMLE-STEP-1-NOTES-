import type { KypUsMLENote } from "../types";

import { chromatinOrganization } from "./chromatin-organization";
import { nucleotidesSynthesis } from "./nucleotides-synthesis";
import { purineSalvageDisorders } from "./purine-salvage-disorders";
import { dnaReplication } from "./dna-replication";
import { dnaRepair } from "./dna-repair";
import { dnaMutations } from "./dna-mutations";
import { lacOperon } from "./lac-operon";
import { eukaryoticGeneOrganization } from "./eukaryotic-gene-organization";
import { rnaProcessing } from "./rna-processing";
import { translationProteinSynthesis } from "./translation-protein-synthesis";
import { cellCycle } from "./cell-cycle";
import { organellesCellTrafficking } from "./organelles-cell-trafficking";
import { cytoskeletonCilia } from "./cytoskeleton-cilia";
import { collagenElastin } from "./collagen-elastin";
import { connectiveTissueDiseases } from "./connective-tissue-diseases";
import { pcrCrispr } from "./pcr-crispr";
import { blottingProcedures } from "./blotting-procedures";
import { flowCytometryElisa } from "./flow-cytometry-elisa";
import { karyotyping } from "./karyotyping";
import { geneExpressionModifications } from "./gene-expression-modifications";
import { geneticTermsPopgen } from "./genetic-terms-popgen";
import { imprintingDisorders } from "./imprinting-disorders";
import { modesOfInheritance } from "./modes-of-inheritance";
import { cysticFibrosis } from "./cystic-fibrosis";
import { muscularDystrophies } from "./muscular-dystrophies";
import { trinucleotideRepeatDiseases } from "./trinucleotide-repeat-diseases";
import { autosomalTrisomies } from "./autosomal-trisomies";
import { chromosomalDisorders } from "./chromosomal-disorders";
import { nutritionFundamentals } from "./nutrition-fundamentals";
import { vitaminA } from "./vitamin-a";
import { bVitamins1 } from "./b-vitamins-1";
import { bVitamins2 } from "./b-vitamins-2";
import { vitaminD } from "./vitamin-d";
import { vitaminsEK } from "./vitamins-e-k";
import { vitaminCZincPem } from "./vitamin-c-zinc-pem";
import { ethanolMetabolism } from "./ethanol-metabolism";
import { enzymeTerminology } from "./enzyme-terminology";
import { metabolismOverview } from "./metabolism-overview";
import { tcaCyclePdh } from "./tca-cycle-pdh";
import { oxidativePhosphorylation } from "./oxidative-phosphorylation";
import { gluconeogenesis } from "./gluconeogenesis";
import { pentosePhosphatePathway } from "./pentose-phosphate-pathway";
import { fructoseGalactoseDisorders } from "./fructose-galactose-disorders";
import { sorbitolPathway } from "./sorbitol-pathway";
import { aminoAcids } from "./amino-acids";
import { ureaCycleDisorders } from "./urea-cycle-disorders";
import { aminoAcidopathies } from "./aminoacidopathies";
import { glycogenMetabolism } from "./glycogen-metabolism";
import { lysosomalStorageDiseases } from "./lysosomal-storage-diseases";
import { fattyAcidMetabolism } from "./fatty-acid-metabolism";
import { ketoneBodies } from "./ketone-bodies";
import { metabolicFuelUse } from "./metabolic-fuel-use";
import { lipidTransport } from "./lipid-transport";

/** USMLE notes, part 1 of 4 (registry positions 1-53). */
export const usmleNotesPart1: KypUsMLENote[] = [
  chromatinOrganization,
  nucleotidesSynthesis,
  purineSalvageDisorders,
  dnaReplication,
  dnaRepair,
  dnaMutations,
  lacOperon,
  eukaryoticGeneOrganization,
  rnaProcessing,
  translationProteinSynthesis,
  cellCycle,
  organellesCellTrafficking,
  cytoskeletonCilia,
  collagenElastin,
  connectiveTissueDiseases,
  pcrCrispr,
  blottingProcedures,
  flowCytometryElisa,
  karyotyping,
  geneExpressionModifications,
  geneticTermsPopgen,
  imprintingDisorders,
  modesOfInheritance,
  cysticFibrosis,
  muscularDystrophies,
  trinucleotideRepeatDiseases,
  autosomalTrisomies,
  chromosomalDisorders,
  nutritionFundamentals,
  vitaminA,
  bVitamins1,
  bVitamins2,
  vitaminD,
  vitaminsEK,
  vitaminCZincPem,
  ethanolMetabolism,
  enzymeTerminology,
  metabolismOverview,
  tcaCyclePdh,
  oxidativePhosphorylation,
  gluconeogenesis,
  pentosePhosphatePathway,
  fructoseGalactoseDisorders,
  sorbitolPathway,
  aminoAcids,
  ureaCycleDisorders,
  aminoAcidopathies,
  glycogenMetabolism,
  lysosomalStorageDiseases,
  fattyAcidMetabolism,
  ketoneBodies,
  metabolicFuelUse,
  lipidTransport,
];
