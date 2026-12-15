import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PrivacyAssessment } from './PrivacyAssessment.js';
import type { DropoutRiskScreening } from './DropoutRiskScreening.js';
import type { SupportPlan } from './SupportPlan.js';
import type { GuardianContact } from './GuardianContact.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace LearnerIntake {
  export type PropertyKeys =
    | 'ageYears'
    | 'createdAt'
    | 'egressPermitted'
    | 'enrollmentDate'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'guardianContact'
    | 'learnerName'
    | 'needsAssessmentScore'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dropoutScreenings: DropoutRiskScreening.ObjectSet;
    readonly guardianContacts: GuardianContact.ObjectSet;
    readonly privacyAssessments: PrivacyAssessment.ObjectSet;
    readonly supportPlans: SupportPlan.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AgeYears'
     */
    readonly ageYears: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnrollmentDate'
     */
    readonly enrollmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GuardianContact'
     */
    readonly guardianContact: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LearnerName'
     */
    readonly learnerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NeedsAssessmentScore'
     */
    readonly needsAssessmentScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LearnerIntake, LearnerIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LearnerIntake.Props = keyof LearnerIntake.Props,
  > = $Osdk.Instance<LearnerIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LearnerIntake.Props = keyof LearnerIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LearnerIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LearnerIntake';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LearnerIntake.ObjectSet;
    props: LearnerIntake.Props;
    linksType: LearnerIntake.Links;
    strictProps: LearnerIntake.StrictProps;
    requiredProps: 'entityId';
    apiName: 'LearnerIntake';
    description: 'Represents a learner who has enrolled in a community learning-support programme, capturing identity, demographic context, and initial needs assessment.';
    displayName: 'Learner Intake Record';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      dropoutScreenings: $ObjectMetadata.Link<DropoutRiskScreening, true>;
      guardianContacts: $ObjectMetadata.Link<GuardianContact, true>;
      privacyAssessments: $ObjectMetadata.Link<PrivacyAssessment, true>;
      supportPlans: $ObjectMetadata.Link<SupportPlan, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AgeYears'
       */
      ageYears: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnrollmentDate'
       */
      enrollmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GuardianContact'
       */
      guardianContact: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LearnerName'
       */
      learnerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NeedsAssessmentScore'
       */
      needsAssessmentScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.LearnerIntake';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const LearnerIntake = {
  type: 'object',
  apiName: 'LearnerIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LearnerIntake',
  },
} satisfies LearnerIntake & { internalDoNotUseMetadata: { rid: string } } as LearnerIntake;
