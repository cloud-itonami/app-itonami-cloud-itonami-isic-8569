export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-8569" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-856-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.communitylearningsupport" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic8569" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Learning Support Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 8569 educational support activities covering learner intake, privacy assessment, dropout-risk screening, support-plan finalization, and guardian contact." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/community-learning-support-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "LearnerIntake": "entityId",
  "PrivacyAssessment": "entityId",
  "DropoutRiskScreening": "entityId",
  "SupportPlan": "entityId",
  "GuardianContact": "entityId",
  "LearningPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-learner-intake": {
    "objectType": "LearnerIntake",
    "primaryKey": "entityId"
  },
  "conduct-privacy-assessment": {
    "objectType": "PrivacyAssessment",
    "primaryKey": "entityId"
  },
  "run-dropout-screening": {
    "objectType": "DropoutRiskScreening",
    "primaryKey": "entityId"
  },
  "finalize-support-plan": {
    "objectType": "SupportPlan",
    "primaryKey": "entityId"
  },
  "update-guardian-contact": {
    "objectType": "GuardianContact",
    "primaryKey": "entityId"
  },
  "advance-learning-phase": {
    "objectType": "LearningPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
