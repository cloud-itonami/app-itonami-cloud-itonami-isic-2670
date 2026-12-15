export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2670" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-267-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.opticalmodulemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2670" as const;
export const ONTOLOGY_DISPLAY_NAME = "Optical Module Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2670 optical-instrument manufacturing covering batch intake, optical-standard evidence verification, end-of-line defect screening, robot lens-barrel seating verification, and O" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/optical-module-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OpticalModuleBatch": "batchId",
  "OpticalStandardEvidence": "evidenceId",
  "EndOfLineScreening": "screeningId",
  "LensSeatingVerification": "seatingId",
  "OpticalModuleCertificate": "certificateId",
  "ProductionPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "intake-optical-module-batch": {
    "objectType": "OpticalModuleBatch",
    "primaryKey": "batchId"
  },
  "verify-optical-standard-evidence": {
    "objectType": "OpticalStandardEvidence",
    "primaryKey": "evidenceId"
  },
  "run-end-of-line-screening": {
    "objectType": "EndOfLineScreening",
    "primaryKey": "screeningId"
  },
  "execute-lens-seating-verification": {
    "objectType": "LensSeatingVerification",
    "primaryKey": "seatingId"
  },
  "issue-optical-module-certificate": {
    "objectType": "OpticalModuleCertificate",
    "primaryKey": "certificateId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
