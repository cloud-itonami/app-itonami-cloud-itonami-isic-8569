import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerLearnerIntake {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ageYears: {
      displayName: 'AgeYears';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enrollmentDate: {
      displayName: 'EnrollmentDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    guardianContact: {
      displayName: 'GuardianContact';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    learnerName: {
      displayName: 'LearnerName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    needsAssessmentScore: {
      displayName: 'NeedsAssessmentScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Creates a new learner intake record with initial demographic data and triggers the privacy assessment workflow.
   */
  export interface Params {
    readonly ageYears: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enrollmentDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardianContact?: ActionParam.PrimitiveType<'string'> | null;

    readonly learnerName: ActionParam.PrimitiveType<'string'>;

    readonly needsAssessmentScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new learner intake record with initial demographic data and triggers the privacy assessment workflow.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerLearnerIntake.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerLearnerIntake.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new learner intake record with initial demographic data and triggers the privacy assessment workflow.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} ageYears
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} enrollmentDate
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [guardianContact]
 * @param {ActionParam.PrimitiveType<"string">} learnerName
 * @param {ActionParam.PrimitiveType<"double">} [needsAssessmentScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerLearnerIntake extends ActionDefinition<registerLearnerIntake.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerLearnerIntake';
    description: 'Creates a new learner intake record with initial demographic data and triggers the privacy assessment workflow.';
    displayName: 'Register Learner Intake';
    modifiedEntities: {
      LearnerIntake: {
        created: true;
        modified: false;
      };
    };
    parameters: registerLearnerIntake.ParamsDefinition;
    rid: 'ri.action.register-learner-intake';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-learner-intake';

    signatures: registerLearnerIntake.Signatures;
  };
  apiName: 'registerLearnerIntake';
  type: 'action';
  unsanitizedApiName: 'register-learner-intake';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerLearnerIntake: registerLearnerIntake = {
  apiName: 'registerLearnerIntake',
  type: 'action',
  unsanitizedApiName: 'register-learner-intake',
  osdkMetadata: $osdkMetadata,
};
