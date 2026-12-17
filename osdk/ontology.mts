import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objOpticalModuleBatch = defineObject({
  apiName: "OpticalModuleBatch",
  displayName: "Optical Module Batch",
  pluralDisplayName: "Optical Module Batchs",
  description: "A manufactured lot of camera or optical modules of one specification, either a smartphone camera-module batch or an automotive ADAS optical/sensor-module batch.",
  primaryKeyPropertyApiName: "batchId",
  titlePropertyApiName: "batchId",
  implementsInterfaces: interfaceMapping,
  properties: {
    batchId: str(),
    productSpecCode: str(),
    intakeTimestamp: ts(),
    unitCount: int(),
    phase3AutoEligible: bool(),
    plantFacilityCode: str(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpticalStandardEvidence = defineObject({
  apiName: "OpticalStandardEvidence",
  displayName: "Optical Standard Evidence",
  pluralDisplayName: "Optical Standard Evidences",
  description: "Per-product-class optical-standard evidence checklist item used to verify conformance of a batch against applicable optical standards.",
  primaryKeyPropertyApiName: "evidenceId",
  titlePropertyApiName: "evidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    evidenceId: str(),
    standardCode: str(),
    checklistItem: str(),
    verificationTimestamp: ts(),
    conformanceScore: dbl(),
    verifiedByOperator: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEndOfLineScreening = defineObject({
  apiName: "EndOfLineScreening",
  displayName: "End-of-Line Screening",
  pluralDisplayName: "End-of-Line Screenings",
  description: "Quality screening record for optical-clarity, dust-ingress, and dead-pixel defect detection performed at end of production line.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    opticalClarityGrade: str(),
    dustIngressDetected: bool(),
    deadPixelCount: int(),
    screeningTimestamp: ts(),
    passFailResult: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLensSeatingVerification = defineObject({
  apiName: "LensSeatingVerification",
  displayName: "Lens Seating Verification",
  pluralDisplayName: "Lens Seating Verifications",
  description: "Robot lens-barrel press-fit seating-test verification mission record for a specific optical module.",
  primaryKeyPropertyApiName: "seatingId",
  titlePropertyApiName: "seatingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    seatingId: str(),
    pressFitForce: dbl(),
    seatingDepthMm: dbl(),
    robotArmId: str(),
    verificationTimestamp: ts(),
    missionStatus: str(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOpticalModuleCertificate = defineObject({
  apiName: "OpticalModuleCertificate",
  displayName: "Optical Module Test Certificate",
  pluralDisplayName: "Optical Module Test Certificates",
  description: "Finalized Optical Module Test Certificate issued after all verification and screening steps are complete for a batch.",
  primaryKeyPropertyApiName: "certificateId",
  titlePropertyApiName: "certificateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    certificateId: str(),
    issuedTimestamp: ts(),
    certificateGrade: str(),
    allChecksPassed: bool(),
    issuingAuthority: str(),
    retentionExpiry: ts(),
    batchId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A named phase in the optical-module manufacturing pipeline (e.g., intake, evidence-check, screening, seating, certification).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    startedTimestamp: ts(),
    completedTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsEvidence = defineLink({
  apiName: "batchContainsEvidence",
  one: {
    object: objOpticalModuleBatch,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOpticalStandardEvidence,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchScreenedAt = defineLink({
  apiName: "batchScreenedAt",
  one: {
    object: objOpticalModuleBatch,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEndOfLineScreening,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchSeatingVerified = defineLink({
  apiName: "batchSeatingVerified",
  one: {
    object: objOpticalModuleBatch,
    metadata: {
      apiName: "seatingVerifications",
      displayName: "seatingVerifications",
      pluralDisplayName: "seatingVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLensSeatingVerification,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkBatchCertifiedBy = defineLink({
  apiName: "batchCertifiedBy",
  one: {
    object: objOpticalModuleBatch,
    metadata: {
      apiName: "certificate",
      displayName: "certificate",
      pluralDisplayName: "certificate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOpticalModuleCertificate,
    metadata: {
      apiName: "certifiedBatch",
      displayName: "certifiedBatch",
      pluralDisplayName: "certifiedBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "batchId",
});

export const linkPhaseGovernsBatch = defineLink({
  apiName: "phaseGovernsBatch",
  one: {
    object: objProductionPhase,
    metadata: {
      apiName: "governedBatches",
      displayName: "governedBatches",
      pluralDisplayName: "governedBatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOpticalModuleBatch,
    metadata: {
      apiName: "governingPhase",
      displayName: "governingPhase",
      pluralDisplayName: "governingPhase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionIntakeOpticalModuleBatch = defineCreateObjectAction({
  objectType: objOpticalModuleBatch,
  apiName: "intake-optical-module-batch",
  displayName: "Intake Optical Module Batch",
  description: "Register a new optical-module-batch via directory-patch normalization; auto-eligible for phase-3 when clean.",
  status: "active",
  parameterConfiguration: {
    batchId: reqStr(),
    productSpecCode: reqStr(),
    intakeTimestamp: reqTs(),
    unitCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOpticalStandardEvidence = defineCreateObjectAction({
  objectType: objOpticalStandardEvidence,
  apiName: "verify-optical-standard-evidence",
  displayName: "Verify Optical Standard Evidence",
  description: "Record verification of a per-product-class optical-standard evidence checklist item against applicable standards.",
  status: "active",
  parameterConfiguration: {
    evidenceId: reqStr(),
    standardCode: reqStr(),
    checklistItem: reqStr(),
    verificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunEndOfLineScreening = defineCreateObjectAction({
  objectType: objEndOfLineScreening,
  apiName: "run-end-of-line-screening",
  displayName: "Run End-of-Line Screening",
  description: "Execute optical-clarity, dust-ingress, and dead-pixel quality screening on a batch at end of production line.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    opticalClarityGrade: reqStr(),
    dustIngressDetected: reqBool(),
    deadPixelCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteLensSeatingVerification = defineCreateObjectAction({
  objectType: objLensSeatingVerification,
  apiName: "execute-lens-seating-verification",
  displayName: "Execute Lens Seating Verification",
  description: "Trigger and record a robot lens-barrel press-fit seating-test verification mission for an optical module.",
  status: "active",
  parameterConfiguration: {
    seatingId: reqStr(),
    pressFitForce: reqDbl(),
    seatingDepthMm: reqDbl(),
    robotArmId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueOpticalModuleCertificate = defineCreateObjectAction({
  objectType: objOpticalModuleCertificate,
  apiName: "issue-optical-module-certificate",
  displayName: "Issue Optical Module Certificate",
  description: "Finalize and issue an Optical Module Test Certificate after all verification and screening steps pass.",
  status: "active",
  parameterConfiguration: {
    certificateId: reqStr(),
    issuedTimestamp: reqTs(),
    certificateGrade: reqStr(),
    allChecksPassed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Transition a production phase from active to complete and advance the pipeline to the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
