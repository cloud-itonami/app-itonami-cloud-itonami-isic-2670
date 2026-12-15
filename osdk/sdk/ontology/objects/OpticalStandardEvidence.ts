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

export namespace OpticalStandardEvidence {
  export type PropertyKeys =
    | 'batchId'
    | 'checklistItem'
    | 'conformanceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'evidenceId'
    | 'executionMode'
    | 'governanceStatus'
    | 'standardCode'
    | 'updatedAt'
    | 'validationDigest'
    | 'verificationTimestamp'
    | 'verifiedByOperator';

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
     *   display name: 'ChecklistItem'
     */
    readonly checklistItem: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConformanceScore'
     */
    readonly conformanceScore: $PropType['double'] | undefined;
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
     *   display name: 'EvidenceId'
     */
    readonly evidenceId: $PropType['string'];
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
     *   display name: 'StandardCode'
     */
    readonly standardCode: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerifiedByOperator'
     */
    readonly verifiedByOperator: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OpticalStandardEvidence, OpticalStandardEvidence.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OpticalStandardEvidence.Props = keyof OpticalStandardEvidence.Props,
  > = $Osdk.Instance<OpticalStandardEvidence, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OpticalStandardEvidence.Props = keyof OpticalStandardEvidence.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OpticalStandardEvidence extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OpticalStandardEvidence';
  primaryKeyApiName: 'evidenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OpticalStandardEvidence.ObjectSet;
    props: OpticalStandardEvidence.Props;
    linksType: OpticalStandardEvidence.Links;
    strictProps: OpticalStandardEvidence.StrictProps;
    requiredProps: 'evidenceId';
    apiName: 'OpticalStandardEvidence';
    description: 'Per-product-class optical-standard evidence checklist item used to verify conformance of a batch against applicable optical standards.';
    displayName: 'Optical Standard Evidence';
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
    primaryKeyApiName: 'evidenceId';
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
       *   display name: 'ChecklistItem'
       */
      checklistItem: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConformanceScore'
       */
      conformanceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EvidenceId'
       */
      evidenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'StandardCode'
       */
      standardCode: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerifiedByOperator'
       */
      verifiedByOperator: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.OpticalStandardEvidence';
    status: 'ACTIVE';
    titleProperty: 'evidenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const OpticalStandardEvidence = {
  type: 'object',
  apiName: 'OpticalStandardEvidence',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'evidenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OpticalStandardEvidence',
  },
} satisfies OpticalStandardEvidence & { internalDoNotUseMetadata: { rid: string } } as OpticalStandardEvidence;
