import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runDropoutScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    interventionRecommended: {
      displayName: 'InterventionRecommended';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskFactors: {
      displayName: 'RiskFactors';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    screeningMethod: {
      displayName: 'ScreeningMethod';
      multiplicity: false;
      nullable: true;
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
   * Executes a dropout-risk screening for a learner and records the computed risk score, factors, and intervention recommendation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly interventionRecommended?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskFactors: ActionParam.PrimitiveType<'string'>;

    readonly riskScore: ActionParam.PrimitiveType<'double'>;

    readonly screeningDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly screeningMethod?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes a dropout-risk screening for a learner and records the computed risk score, factors, and intervention recommendation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runDropoutScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runDropoutScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes a dropout-risk screening for a learner and records the computed risk score, factors, and intervention recommendation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [interventionRecommended]
 * @param {ActionParam.PrimitiveType<"string">} riskFactors
 * @param {ActionParam.PrimitiveType<"double">} riskScore
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningDate
 * @param {ActionParam.PrimitiveType<"string">} [screeningMethod]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runDropoutScreening extends ActionDefinition<runDropoutScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runDropoutScreening';
    description: 'Executes a dropout-risk screening for a learner and records the computed risk score, factors, and intervention recommendation.';
    displayName: 'Run Dropout Risk Screening';
    modifiedEntities: {
      DropoutRiskScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: runDropoutScreening.ParamsDefinition;
    rid: 'ri.action.run-dropout-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-dropout-screening';

    signatures: runDropoutScreening.Signatures;
  };
  apiName: 'runDropoutScreening';
  type: 'action';
  unsanitizedApiName: 'run-dropout-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const runDropoutScreening: runDropoutScreening = {
  apiName: 'runDropoutScreening',
  type: 'action',
  unsanitizedApiName: 'run-dropout-screening',
  osdkMetadata: $osdkMetadata,
};
