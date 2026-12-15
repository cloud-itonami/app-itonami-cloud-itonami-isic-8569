import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-8569 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objLearnerIntake = defineObject({
  apiName: "LearnerIntake",
  displayName: "Learner Intake Record",
  pluralDisplayName: "Learner Intake Records",
  description: "Represents a learner who has enrolled in a community learning-support programme, capturing identity, demographic context, and initial needs assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    learnerName: str(),
    enrollmentDate: ts(),
    ageYears: int(),
    guardianContact: str(),
    needsAssessmentScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPrivacyAssessment = defineObject({
  apiName: "PrivacyAssessment",
  displayName: "Student Data Privacy Assessment",
  pluralDisplayName: "Student Data Privacy Assessments",
  description: "Tracks the educational-support/student-data-privacy assessment required before any learner data is processed, ensuring compliance with data-protection obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentDate: ts(),
    consentObtained: bool(),
    riskLevel: str(),
    dataCategories: str(),
    retentionDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDropoutRiskScreening = defineObject({
  apiName: "DropoutRiskScreening",
  displayName: "Dropout Risk Screening",
  pluralDisplayName: "Dropout Risk Screenings",
  description: "Records the dropout-risk screening outcome for a learner, including risk factors, scoring, and recommended interventions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningDate: ts(),
    riskScore: dbl(),
    riskFactors: str(),
    interventionRecommended: bool(),
    screeningMethod: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupportPlan = defineObject({
  apiName: "SupportPlan",
  displayName: "Support Plan",
  pluralDisplayName: "Support Plans",
  description: "The finalized support plan for a learner, outlining goals, milestones, assigned resources, and review cadence.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planTitle: str(),
    finalizedDate: ts(),
    milestoneCount: int(),
    reviewIntervalDays: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGuardianContact = defineObject({
  apiName: "GuardianContact",
  displayName: "Guardian Contact Record",
  pluralDisplayName: "Guardian Contact Records",
  description: "Stores verified contact details and communication preferences for a learner's guardian to enable outreach for support-plan reviews and dropout interventions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    guardianName: str(),
    phone: str(),
    email: str(),
    preferredChannel: str(),
    lastContacted: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLearningPhase = defineObject({
  apiName: "LearningPhase",
  displayName: "Learning Phase",
  pluralDisplayName: "Learning Phases",
  description: "Represents a phase in the community learning-support lifecycle (intake, assessment, screening, planning, review) as defined in the kotoba learning phase specification.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    startedAt: ts(),
    completedAt: ts(),
    order: int(),
    isCurrent: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkLearnerHasPrivacyAssessment = defineLink({
  apiName: "learnerHasPrivacyAssessment",
  one: {
    object: objLearnerIntake,
    metadata: {
      apiName: "privacyAssessments",
      displayName: "privacyAssessments",
      pluralDisplayName: "privacyAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPrivacyAssessment,
    metadata: {
      apiName: "learner",
      displayName: "learner",
      pluralDisplayName: "learner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLearnerHasDropoutScreening = defineLink({
  apiName: "learnerHasDropoutScreening",
  one: {
    object: objLearnerIntake,
    metadata: {
      apiName: "dropoutScreenings",
      displayName: "dropoutScreenings",
      pluralDisplayName: "dropoutScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDropoutRiskScreening,
    metadata: {
      apiName: "learner",
      displayName: "learner",
      pluralDisplayName: "learner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLearnerHasSupportPlan = defineLink({
  apiName: "learnerHasSupportPlan",
  one: {
    object: objLearnerIntake,
    metadata: {
      apiName: "supportPlans",
      displayName: "supportPlans",
      pluralDisplayName: "supportPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupportPlan,
    metadata: {
      apiName: "learner",
      displayName: "learner",
      pluralDisplayName: "learner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLearnerHasGuardianContact = defineLink({
  apiName: "learnerHasGuardianContact",
  one: {
    object: objLearnerIntake,
    metadata: {
      apiName: "guardianContacts",
      displayName: "guardianContacts",
      pluralDisplayName: "guardianContacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGuardianContact,
    metadata: {
      apiName: "learner",
      displayName: "learner",
      pluralDisplayName: "learner",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSupportPlanInPhase = defineLink({
  apiName: "supportPlanInPhase",
  one: {
    object: objSupportPlan,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLearningPhase,
    metadata: {
      apiName: "supportPlan",
      displayName: "supportPlan",
      pluralDisplayName: "supportPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterLearnerIntake = defineCreateObjectAction({
  objectType: objLearnerIntake,
  apiName: "register-learner-intake",
  displayName: "Register Learner Intake",
  description: "Creates a new learner intake record with initial demographic data and triggers the privacy assessment workflow.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    learnerName: reqStr(),
    enrollmentDate: reqTs(),
    ageYears: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductPrivacyAssessment = defineCreateObjectAction({
  objectType: objPrivacyAssessment,
  apiName: "conduct-privacy-assessment",
  displayName: "Conduct Privacy Assessment",
  description: "Records a student-data-privacy assessment outcome including consent status, risk level, and approved data categories.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentDate: reqTs(),
    consentObtained: reqBool(),
    riskLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunDropoutScreening = defineCreateObjectAction({
  objectType: objDropoutRiskScreening,
  apiName: "run-dropout-screening",
  displayName: "Run Dropout Risk Screening",
  description: "Executes a dropout-risk screening for a learner and records the computed risk score, factors, and intervention recommendation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningDate: reqTs(),
    riskScore: reqDbl(),
    riskFactors: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFinalizeSupportPlan = defineCreateObjectAction({
  objectType: objSupportPlan,
  apiName: "finalize-support-plan",
  displayName: "Finalize Support Plan",
  description: "Marks a support plan as finalized, sets the review interval, and activates the plan for the learner.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planTitle: reqStr(),
    finalizedDate: reqTs(),
    milestoneCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateGuardianContact = defineCreateObjectAction({
  objectType: objGuardianContact,
  apiName: "update-guardian-contact",
  displayName: "Update Guardian Contact",
  description: "Updates the guardian's contact details or preferred communication channel and logs the last outreach timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    guardianName: reqStr(),
    phone: reqStr(),
    email: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceLearningPhase = defineCreateObjectAction({
  objectType: objLearningPhase,
  apiName: "advance-learning-phase",
  displayName: "Advance Learning Phase",
  description: "Marks the current learning phase as completed and transitions to the next phase in the lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
