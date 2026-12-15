import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductPrivacyAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentDate: {
      displayName: 'AssessmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    consentObtained: {
      displayName: 'ConsentObtained';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataCategories: {
      displayName: 'DataCategories';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retentionDays: {
      displayName: 'RetentionDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a student-data-privacy assessment outcome including consent status, risk level, and approved data categories.
   */
  export interface Params {
    readonly assessmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly consentObtained: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataCategories?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retentionDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly riskLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a student-data-privacy assessment outcome including consent status, risk level, and approved data categories.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductPrivacyAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductPrivacyAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a student-data-privacy assessment outcome including consent status, risk level, and approved data categories.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentDate
 * @param {ActionParam.PrimitiveType<"boolean">} consentObtained
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dataCategories]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [retentionDays]
 * @param {ActionParam.PrimitiveType<"string">} riskLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductPrivacyAssessment extends ActionDefinition<conductPrivacyAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductPrivacyAssessment';
    description: 'Records a student-data-privacy assessment outcome including consent status, risk level, and approved data categories.';
    displayName: 'Conduct Privacy Assessment';
    modifiedEntities: {
      PrivacyAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: conductPrivacyAssessment.ParamsDefinition;
    rid: 'ri.action.conduct-privacy-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-privacy-assessment';

    signatures: conductPrivacyAssessment.Signatures;
  };
  apiName: 'conductPrivacyAssessment';
  type: 'action';
  unsanitizedApiName: 'conduct-privacy-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductPrivacyAssessment: conductPrivacyAssessment = {
  apiName: 'conductPrivacyAssessment',
  type: 'action',
  unsanitizedApiName: 'conduct-privacy-assessment',
  osdkMetadata: $osdkMetadata,
};
