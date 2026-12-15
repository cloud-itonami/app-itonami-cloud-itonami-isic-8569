import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateGuardianContact {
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
    email: {
      displayName: 'Email';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    guardianName: {
      displayName: 'GuardianName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastContacted: {
      displayName: 'LastContacted';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    phone: {
      displayName: 'Phone';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    preferredChannel: {
      displayName: 'PreferredChannel';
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
   * Updates the guardian's contact details or preferred communication channel and logs the last outreach timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly email: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly guardianName: ActionParam.PrimitiveType<'string'>;

    readonly lastContacted?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly phone: ActionParam.PrimitiveType<'string'>;

    readonly preferredChannel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the guardian's contact details or preferred communication channel and logs the last outreach timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateGuardianContact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateGuardianContact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the guardian's contact details or preferred communication channel and logs the last outreach timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} email
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} guardianName
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastContacted]
 * @param {ActionParam.PrimitiveType<"string">} phone
 * @param {ActionParam.PrimitiveType<"string">} [preferredChannel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateGuardianContact extends ActionDefinition<updateGuardianContact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateGuardianContact';
    description: "Updates the guardian's contact details or preferred communication channel and logs the last outreach timestamp.";
    displayName: 'Update Guardian Contact';
    modifiedEntities: {
      GuardianContact: {
        created: true;
        modified: false;
      };
    };
    parameters: updateGuardianContact.ParamsDefinition;
    rid: 'ri.action.update-guardian-contact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-guardian-contact';

    signatures: updateGuardianContact.Signatures;
  };
  apiName: 'updateGuardianContact';
  type: 'action';
  unsanitizedApiName: 'update-guardian-contact';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateGuardianContact: updateGuardianContact = {
  apiName: 'updateGuardianContact',
  type: 'action',
  unsanitizedApiName: 'update-guardian-contact',
  osdkMetadata: $osdkMetadata,
};
