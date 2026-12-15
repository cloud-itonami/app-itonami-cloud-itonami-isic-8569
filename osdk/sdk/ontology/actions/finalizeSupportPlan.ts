import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace finalizeSupportPlan {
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
    finalizedDate: {
      displayName: 'FinalizedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    milestoneCount: {
      displayName: 'MilestoneCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    planTitle: {
      displayName: 'PlanTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewIntervalDays: {
      displayName: 'ReviewIntervalDays';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Marks a support plan as finalized, sets the review interval, and activates the plan for the learner.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly finalizedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly milestoneCount: ActionParam.PrimitiveType<'integer'>;

    readonly planTitle: ActionParam.PrimitiveType<'string'>;

    readonly reviewIntervalDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a support plan as finalized, sets the review interval, and activates the plan for the learner.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: finalizeSupportPlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<finalizeSupportPlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a support plan as finalized, sets the review interval, and activates the plan for the learner.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} finalizedDate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"integer">} milestoneCount
 * @param {ActionParam.PrimitiveType<"string">} planTitle
 * @param {ActionParam.PrimitiveType<"integer">} [reviewIntervalDays]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface finalizeSupportPlan extends ActionDefinition<finalizeSupportPlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'finalizeSupportPlan';
    description: 'Marks a support plan as finalized, sets the review interval, and activates the plan for the learner.';
    displayName: 'Finalize Support Plan';
    modifiedEntities: {
      SupportPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: finalizeSupportPlan.ParamsDefinition;
    rid: 'ri.action.finalize-support-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'finalize-support-plan';

    signatures: finalizeSupportPlan.Signatures;
  };
  apiName: 'finalizeSupportPlan';
  type: 'action';
  unsanitizedApiName: 'finalize-support-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const finalizeSupportPlan: finalizeSupportPlan = {
  apiName: 'finalizeSupportPlan',
  type: 'action',
  unsanitizedApiName: 'finalize-support-plan',
  osdkMetadata: $osdkMetadata,
};
