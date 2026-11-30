import type { KypUsMLENote } from "../types";
import type { MechanismFlow } from "@/lib/kyp/data";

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
import { glycolysisRegulation } from "./glycolysis-regulation";
import { sympathomimetics } from "./sympathomimetics";
import { enzymeKinetics } from "./enzyme-kinetics";
import { pharmacokineticsAging } from "./pharmacokinetics-aging";
import { drugMetabolism } from "./drug-metabolism";
import { eliminationOfDrugs } from "./elimination-of-drugs";
import { urinePhDosage } from "./urine-ph-dosage";
import { efficacyPotency } from "./efficacy-potency";
import { receptorBindingTi } from "./receptor-binding-ti";
import { drugEffectModifications } from "./drug-effect-modifications";
import { autonomicReceptors } from "./autonomic-receptors";
import { acetylcholineReceptors } from "./acetylcholine-receptors";
import { painTransmission } from "./pain-transmission";
import { micturitionControl } from "./micturition-control";
import { adrenergicReceptorDistribution } from "./adrenergic-receptor-distribution";
import { gProteinSecondMessengers } from "./g-protein-second-messengers";
import { autonomicDrugsSynapse } from "./autonomic-drugs-synapse";
import { cholinomimetics } from "./cholinomimetics";
import { muscarinicAntagonists } from "./muscarinic-antagonists";
import { sympatholyticsAlphaBlockers } from "./sympatholytics-alpha-blockers";
import { betaBlockers } from "./beta-blockers";
import { phosphodiesteraseInhibitors } from "./phosphodiesterase-inhibitors";
import { seafoodPlantToxins } from "./seafood-plant-toxins";
import { toxicityTreatments } from "./toxicity-treatments";
import { drugReactionsEndocrine } from "./drug-reactions-endocrine";
import { drugReactionsHematologic } from "./drug-reactions-hematologic";
import { drugReactionsNeurologic } from "./drug-reactions-neurologic";
import { pupilSizeCyp450 } from "./pupil-size-cyp450";
import { drugNames } from "./drug-names";
import { biologicAgents } from "./biologic-agents";
import { observationalStudies } from "./observational-studies";
import { clinicalTherapeuticTrials } from "./clinical-therapeutic-trials";
import { bradfordHillCriteria } from "./bradford-hill-criteria";
import { quantifyingRisk } from "./quantifying-risk";
import { vitalStatisticsPopulations } from "./vital-statistics-populations";
import { likelihoodRatios } from "./likelihood-ratios";
import { survivalAnalysis } from "./survival-analysis";
import { diagnosticTestPerformance } from "./diagnostic-test-performance";
import { rocPrecisionAccuracy } from "./roc-precision-accuracy";
import { incidencePrevalence } from "./incidence-prevalence";
import { biasAndStudyErrors } from "./bias-and-study-errors";
import { confoundingEffectModification } from "./confounding-effect-modification";
import { statisticalDistributions } from "./statistical-distributions";
import { hypothesisTestingErrors } from "./hypothesis-testing-errors";
import { confidenceIntervalsMetaAnalysis } from "./confidence-intervals-meta-analysis";
import { statisticalTests } from "./statistical-tests";
import { correlationCoefficient } from "./correlation-coefficient";
import { coreEthicalPrinciples } from "./core-ethical-principles";
import { informedConsent } from "./informed-consent";
import { surrogatesConfidentiality } from "./surrogates-confidentiality";
import { patientCenteredInterviewing } from "./patient-centered-interviewing";
import { culturalCompetenceInterviewing } from "./cultural-competence-interviewing";
import { interpretersBadNews } from "./interpreters-bad-news";
import { challengingScenarios } from "./challenging-scenarios";
import { diseasePreventionProphylaxis } from "./disease-prevention-prophylaxis";
import { insurancePaymentModels } from "./insurance-payment-models";
import { patientSafetyQuality } from "./patient-safety-quality";
import { heartMorphogenesis } from "./heart-morphogenesis";
import { heartEmbryologyStructures } from "./heart-embryology-structures";
import { fetalCirculation } from "./fetal-circulation";
import { heartAnatomy } from "./heart-anatomy";
import { cardiacOutputVariables } from "./cardiac-output-variables";
import { auscultationAreasManeuvers } from "./auscultation-areas-maneuvers";
import { heartMurmurs } from "./heart-murmurs";
import { cardiacActionPotentials } from "./cardiac-action-potentials";
import { electrocardiogram } from "./electrocardiogram";
import { baroreceptorsChemoreceptors } from "./baroreceptors-chemoreceptors";
import { atherosclerosis } from "./atherosclerosis";
import { urinaryCasts } from "./urinary-casts";
import { avConductionBlocks } from "./av-conduction-blocks";
import { strokeSyndromes } from "./stroke-syndromes";
import { acidBasePhysiology } from "./acid-base-physiology";
import { hypersensitivityTypes } from "./hypersensitivity-types";
import { lymphoidStructures } from "./lymphoid-structures";
import { innateVsAdaptiveImmunity } from "./innate-vs-adaptive-immunity";
import { mhcComplex } from "./mhc-complex";
import { hlaSubtypes } from "./hla-subtypes";
import { nkBTCellFunctions } from "./nk-b-t-cell-functions";
import { tCellDevelopment } from "./t-cell-development";
import { cytotoxicRegulatoryTCells } from "./cytotoxic-regulatory-t-cells";
import { lymphocyteActivationTolerance } from "./lymphocyte-activation-tolerance";
import { antibodyStructure } from "./antibody-structure";
import { immunoglobulinIsotypes } from "./immunoglobulin-isotypes";
import { complementPathways } from "./complement-pathways";
import { complementDisorders } from "./complement-disorders";
import { cytokines } from "./cytokines";
import { respiratoryBurstIfn } from "./respiratory-burst-ifn";
import { cdMarkers } from "./cd-markers";
import { activePassiveImmunity } from "./active-passive-immunity";
import { autoantibodies } from "./autoantibodies";
import { bCellImmunodeficiencies } from "./b-cell-immunodeficiencies";
import { tCellPhagocyteImmunodeficiencies } from "./t-cell-phagocyte-immunodeficiencies";
import { immunodeficiencyInfectionPatterns } from "./immunodeficiency-infection-patterns";
import { transplantRejection } from "./transplant-rejection";
import { immunosuppressants } from "./immunosuppressants";
import { recombinantCytokines } from "./recombinant-cytokines";
import { bacterialStructures } from "./bacterial-structures";
import { stainsIdentification } from "./stains-identification";
import { specialCultureRequirements } from "./special-culture-requirements";
import { oxygenRequirements } from "./oxygen-requirements";
import { organismGroupsQuickReference } from "./organism-groups-quick-reference";
import { virulenceMechanisms } from "./virulence-mechanisms";
import { bacterialGenetics } from "./bacterial-genetics";
import { exotoxinsEndotoxins } from "./exotoxins-endotoxins";
import { gramPositiveCocci } from "./gram-positive-cocci";
import { gramPositiveBacilli } from "./gram-positive-bacilli";
import { mycobacteria } from "./mycobacteria";
import { gramNegativeBacilli } from "./gram-negative-bacilli";
import { entericPathogens } from "./enteric-pathogens";
import { spirochetesSyphilis } from "./spirochetes-syphilis";
import { intracellularBacteria } from "./intracellular-bacteria";
import { systemicMycoses } from "./systemic-mycoses";
import { opportunisticFungi } from "./opportunistic-fungi";
import { intestinalProtozoa } from "./intestinal-protozoa";
import { bloodTissueProtozoa } from "./blood-tissue-protozoa";
import { helminthsNematodes } from "./helminths-nematodes";
import { cestodesTrematodes } from "./cestodes-trematodes";
import { viralStructureGenetics } from "./viral-structure-genetics";
import { dnaViruses } from "./dna-viruses";
import { rnaViruses } from "./rna-viruses";
import { viralVaccinesDiagnostics } from "./viral-vaccines-diagnostics";
import { hepatitisViruses } from "./hepatitis-viruses";
import { hivAids } from "./hiv-aids";
import { normalFlora } from "./normal-flora";
import { bugsBySystemGiMeningitis } from "./bugs-by-system-gi-meningitis";
import { bugsBySystemRashStdTorch } from "./bugs-by-system-rash-std-torch";
import { antimicrobialOverview } from "./antimicrobial-overview";
import { cellWallInhibitors } from "./cell-wall-inhibitors";
import { proteinSynthesisInhibitors } from "./protein-synthesis-inhibitors";
import { dnaRnaFolateInhibitors } from "./dna-rna-folate-inhibitors";
import { antimycobacterials } from "./antimycobacterials";
import { antifungals } from "./antifungals";
import { antiparasiticAntiviral } from "./antiparasitic-antiviral";
import { hivTherapy } from "./hiv-therapy";
import { hcvTherapy } from "./hcv-therapy";
import { cellularAdaptations } from "./cellular-adaptations";
import { cellInjuryMechanisms } from "./cell-injury-mechanisms";
import { apoptosisPathways } from "./apoptosis-pathways";
import { necrosisTypes } from "./necrosis-types";
import { tissueInjuryInfarcts } from "./tissue-injury-infarcts";
import { calcificationRadiationInjury } from "./calcification-radiation-injury";
import { amyloidosis } from "./amyloidosis";
import { acuteInflammation } from "./acute-inflammation";
import { leukocyteTrafficking } from "./leukocyte-trafficking";
import { woundHealing } from "./wound-healing";
import { granulomatousInflammation } from "./granulomatous-inflammation";
import { neoplasiaNomenclature } from "./neoplasia-nomenclature";
import { cancerHallmarks } from "./cancer-hallmarks";
import { cancerImmunotherapyEpidemiology } from "./cancer-immunotherapy-epidemiology";
import { metastasisPatterns } from "./metastasis-patterns";
import { oncogenesTumorSuppressors } from "./oncogenes-tumor-suppressors";
import { chemicalCarcinogens } from "./chemical-carcinogens";
import { tumorMarkersMolecular } from "./tumor-markers-molecular";
import { paraneoplasticAging } from "./paraneoplastic-aging";
import { cranialNerves } from "./cranial-nerves";
import { diabetesMellitus } from "./diabetes-mellitus";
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
import { familialDyslipidemias } from "./familial-dyslipidemias";

/** USMLE 2026 topics in reading order (M1+M2 Molecular first, then pilot corpus). */
export const usmleNotes: KypUsMLENote[] = [
  // Biochemistry — Molecular (Phase I-C M1 + M2, book order)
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
  // Biochemistry — Cellular (Phase I-C M3, book order)
  cellCycle,
  organellesCellTrafficking,
  cytoskeletonCilia,
  collagenElastin,
  connectiveTissueDiseases,
  // Biochemistry — Laboratory Techniques (Phase I-C M4/L1, book order)
  pcrCrispr,
  blottingProcedures,
  flowCytometryElisa,
  karyotyping,
  // Biochemistry — Genetics I (Phase I-C G1, book order)
  geneExpressionModifications,
  geneticTermsPopgen,
  imprintingDisorders,
  // Biochemistry — Genetics II (Phase I-C G2, book order)
  modesOfInheritance,
  cysticFibrosis,
  muscularDystrophies,
  trinucleotideRepeatDiseases,
  // Biochemistry — Genetics III (Phase I-C G3, book order)
  autosomalTrisomies,
  chromosomalDisorders,
  // Biochemistry — Nutrition (Phase I-C N, book order)
  nutritionFundamentals,
  vitaminA,
  bVitamins1,
  bVitamins2,
  vitaminD,
  vitaminsEK,
  vitaminCZincPem,
  ethanolMetabolism,
  // Biochemistry — Metabolism (Phase I-C E, book order)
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
  familialDyslipidemias,
  // Pilot corpus
  glycolysisRegulation,
  sympathomimetics,
  enzymeKinetics,
  pharmacokineticsAging,
  drugMetabolism,
  eliminationOfDrugs,
  urinePhDosage,
  efficacyPotency,
  receptorBindingTi,
  drugEffectModifications,
  autonomicReceptors,
  acetylcholineReceptors,
  painTransmission,
  micturitionControl,
  adrenergicReceptorDistribution,
  gProteinSecondMessengers,
  autonomicDrugsSynapse,
  cholinomimetics,
  muscarinicAntagonists,
  sympatholyticsAlphaBlockers,
  betaBlockers,
  phosphodiesteraseInhibitors,
  seafoodPlantToxins,
  toxicityTreatments,
  drugReactionsEndocrine,
  drugReactionsHematologic,
  drugReactionsNeurologic,
  pupilSizeCyp450,
  drugNames,
  biologicAgents,
  observationalStudies,
  clinicalTherapeuticTrials,
  bradfordHillCriteria,
  quantifyingRisk,
  vitalStatisticsPopulations,
  likelihoodRatios,
  survivalAnalysis,
  diagnosticTestPerformance,
  rocPrecisionAccuracy,
  incidencePrevalence,
  biasAndStudyErrors,
  confoundingEffectModification,
  statisticalDistributions,
  hypothesisTestingErrors,
  confidenceIntervalsMetaAnalysis,
  statisticalTests,
  correlationCoefficient,
  coreEthicalPrinciples,
  informedConsent,
  surrogatesConfidentiality,
  patientCenteredInterviewing,
  culturalCompetenceInterviewing,
  interpretersBadNews,
  challengingScenarios,
  diseasePreventionProphylaxis,
  insurancePaymentModels,
  patientSafetyQuality,
  heartMorphogenesis,
  heartEmbryologyStructures,
  fetalCirculation,
  heartAnatomy,
  cardiacOutputVariables,
  auscultationAreasManeuvers,
  heartMurmurs,
  cardiacActionPotentials,
  electrocardiogram,
  baroreceptorsChemoreceptors,
  atherosclerosis,
  urinaryCasts,
  avConductionBlocks,
  strokeSyndromes,
  acidBasePhysiology,
  hypersensitivityTypes,
  lymphoidStructures,
  innateVsAdaptiveImmunity,
  mhcComplex,
  hlaSubtypes,
  nkBTCellFunctions,
  tCellDevelopment,
  cytotoxicRegulatoryTCells,
  lymphocyteActivationTolerance,
  antibodyStructure,
  immunoglobulinIsotypes,
  complementPathways,
  complementDisorders,
  cytokines,
  respiratoryBurstIfn,
  cdMarkers,
  activePassiveImmunity,
  autoantibodies,
  bCellImmunodeficiencies,
  tCellPhagocyteImmunodeficiencies,
  immunodeficiencyInfectionPatterns,
  transplantRejection,
  immunosuppressants,
  recombinantCytokines,
  bacterialStructures,
  stainsIdentification,
  specialCultureRequirements,
  oxygenRequirements,
  organismGroupsQuickReference,
  virulenceMechanisms,
  bacterialGenetics,
  exotoxinsEndotoxins,
  gramPositiveCocci,
  gramPositiveBacilli,
  mycobacteria,
  gramNegativeBacilli,
  entericPathogens,
  spirochetesSyphilis,
  intracellularBacteria,
  systemicMycoses,
  opportunisticFungi,
  intestinalProtozoa,
  bloodTissueProtozoa,
  helminthsNematodes,
  cestodesTrematodes,
  viralStructureGenetics,
  dnaViruses,
  rnaViruses,
  viralVaccinesDiagnostics,
  hepatitisViruses,
  hivAids,
  normalFlora,
  bugsBySystemGiMeningitis,
  bugsBySystemRashStdTorch,
  antimicrobialOverview,
  cellWallInhibitors,
  proteinSynthesisInhibitors,
  dnaRnaFolateInhibitors,
  antimycobacterials,
  antifungals,
  antiparasiticAntiviral,
  hivTherapy,
  hcvTherapy,
  cellularAdaptations,
  cellInjuryMechanisms,
  apoptosisPathways,
  necrosisTypes,
  tissueInjuryInfarcts,
  calcificationRadiationInjury,
  amyloidosis,
  acuteInflammation,
  leukocyteTrafficking,
  woundHealing,
  granulomatousInflammation,
  neoplasiaNomenclature,
  cancerHallmarks,
  cancerImmunotherapyEpidemiology,
  metastasisPatterns,
  oncogenesTumorSuppressors,
  chemicalCarcinogens,
  tumorMarkersMolecular,
  paraneoplasticAging,
  cranialNerves,
  diabetesMellitus,
];

export const usmleNotesById: Record<string, KypUsMLENote> = Object.fromEntries(
  usmleNotes.map((n) => [n.id, n])
);

export function getUsMLENote(slug: string): KypUsMLENote | undefined {
  return usmleNotesById[slug];
}

export function getAllUsMLESlugs(): string[] {
  return usmleNotes.map((n) => n.id);
}

export function getAdjacentUsMLENotes(slug: string): {
  prev?: KypUsMLENote;
  next?: KypUsMLENote;
} {
  const i = usmleNotes.findIndex((n) => n.id === slug);
  if (i === -1) return {};
  return {
    prev: i > 0 ? usmleNotes[i - 1] : undefined,
    next: i < usmleNotes.length - 1 ? usmleNotes[i + 1] : undefined,
  };
}

/** Subjects in registry order — used to group the hub grid. */
export const usmleSubjects: string[] = Array.from(
  new Set(usmleNotes.map((n) => n.subject))
);

export type { MechanismFlow };
