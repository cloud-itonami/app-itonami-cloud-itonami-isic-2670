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

export namespace OpticalModuleCertificate {
  export type PropertyKeys =
    | 'allChecksPassed'
    | 'batchId'
    | 'certificateGrade'
    | 'certificateId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'issuedTimestamp'
    | 'issuingAuthority'
    | 'retentionExpiry'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certifiedBatch: $SingleLinkAccessor<OpticalModuleBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllChecksPassed'
     */
    readonly allChecksPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificateGrade'
     */
    readonly certificateGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CertificateId'
     */
    readonly certificateId: $PropType['string'];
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
     *   display name: 'IssuedTimestamp'
     */
    readonly issuedTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IssuingAuthority'
     */
    readonly issuingAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetentionExpiry'
     */
    readonly retentionExpiry: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OpticalModuleCertificate, OpticalModuleCertificate.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OpticalModuleCertificate.Props = keyof OpticalModuleCertificate.Props,
  > = $Osdk.Instance<OpticalModuleCertificate, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OpticalModuleCertificate.Props = keyof OpticalModuleCertificate.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OpticalModuleCertificate extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OpticalModuleCertificate';
  primaryKeyApiName: 'certificateId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OpticalModuleCertificate.ObjectSet;
    props: OpticalModuleCertificate.Props;
    linksType: OpticalModuleCertificate.Links;
    strictProps: OpticalModuleCertificate.StrictProps;
    requiredProps: 'certificateId';
    apiName: 'OpticalModuleCertificate';
    description: 'Finalized Optical Module Test Certificate issued after all verification and screening steps are complete for a batch.';
    displayName: 'Optical Module Test Certificate';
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
      certifiedBatch: $ObjectMetadata.Link<OpticalModuleBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'certificateId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllChecksPassed'
       */
      allChecksPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificateGrade'
       */
      certificateGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CertificateId'
       */
      certificateId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IssuedTimestamp'
       */
      issuedTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IssuingAuthority'
       */
      issuingAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetentionExpiry'
       */
      retentionExpiry: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.OpticalModuleCertificate';
    status: 'ACTIVE';
    titleProperty: 'certificateId';
    type: 'object';
    visibility: undefined;
  };
}

export const OpticalModuleCertificate = {
  type: 'object',
  apiName: 'OpticalModuleCertificate',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'certificateId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OpticalModuleCertificate',
  },
} satisfies OpticalModuleCertificate & { internalDoNotUseMetadata: { rid: string } } as OpticalModuleCertificate;
