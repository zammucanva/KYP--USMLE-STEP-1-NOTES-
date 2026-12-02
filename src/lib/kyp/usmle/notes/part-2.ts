import type { KypUsMLENote } from "../types";

import { familialDyslipidemias } from "./familial-dyslipidemias";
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

/** USMLE notes, part 2 of 4 (registry positions 54-106). */
export const usmleNotesPart2: KypUsMLENote[] = [
  familialDyslipidemias,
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
];
