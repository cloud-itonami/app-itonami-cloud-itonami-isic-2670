import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OpticalModuleBatch } from './OpticalModuleBatch.js';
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

export namespace LensSeatingVerification {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'missionStatus'
    | 'pressFitForce'
    | 'robotArmId'
    | 'seatingDepthMm'
    | 'seatingId'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationTimestamp';

  export interface Links {
    readonly parentBatch: $SingleLinkAccessor<OpticalModuleBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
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
     *   display name: 'MissionStatus'
     */
    readonly missionStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PressFitForce'
     */
    readonly pressFitForce: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotArmId'
     */
    readonly robotArmId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeatingDepthMm'
     */
    readonly seatingDepthMm: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SeatingId'
     */
    readonly seatingId: $PropType['string'];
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
    /**
     *   property status: active
     *
     *   display name: 'VerificationTimestamp'
     */
    readonly verificationTimestamp: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<LensSeatingVerification, LensSeatingVerification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LensSeatingVerification.Props = keyof LensSeatingVerification.Props,
  > = $Osdk.Instance<LensSeatingVerification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LensSeatingVerification.Props = keyof LensSeatingVerification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LensSeatingVerification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LensSeatingVerification';
  primaryKeyApiName: 'seatingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LensSeatingVerification.ObjectSet;
    props: LensSeatingVerification.Props;
    linksType: LensSeatingVerification.Links;
    strictProps: LensSeatingVerification.StrictProps;
    requiredProps: 'seatingId';
    apiName: 'LensSeatingVerification';
    description: 'Robot lens-barrel press-fit seating-test verification mission record for a specific optical module.';
    displayName: 'Lens Seating Verification';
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
      parentBatch: $ObjectMetadata.Link<OpticalModuleBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'seatingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'MissionStatus'
       */
      missionStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PressFitForce'
       */
      pressFitForce: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotArmId'
       */
      robotArmId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeatingDepthMm'
       */
      seatingDepthMm: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SeatingId'
       */
      seatingId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerificationTimestamp'
       */
      verificationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.LensSeatingVerification';
    status: 'ACTIVE';
    titleProperty: 'seatingId';
    type: 'object';
    visibility: undefined;
  };
}

export const LensSeatingVerification = {
  type: 'object',
  apiName: 'LensSeatingVerification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'seatingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LensSeatingVerification',
  },
} satisfies LensSeatingVerification & { internalDoNotUseMetadata: { rid: string } } as LensSeatingVerification;
