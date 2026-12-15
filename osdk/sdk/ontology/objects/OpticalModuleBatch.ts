import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OpticalStandardEvidence } from './OpticalStandardEvidence.js';
import type { EndOfLineScreening } from './EndOfLineScreening.js';
import type { LensSeatingVerification } from './LensSeatingVerification.js';
import type { OpticalModuleCertificate } from './OpticalModuleCertificate.js';
import type { ProductionPhase } from './ProductionPhase.js';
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

export namespace OpticalModuleBatch {
  export type PropertyKeys =
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'phase3AutoEligible'
    | 'phaseId'
    | 'plantFacilityCode'
    | 'productSpecCode'
    | 'unitCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificate: OpticalModuleCertificate.ObjectSet;
    readonly evidenceRecords: OpticalStandardEvidence.ObjectSet;
    readonly governingPhase: $SingleLinkAccessor<ProductionPhase>;
    readonly screeningRecords: EndOfLineScreening.ObjectSet;
    readonly seatingVerifications: LensSeatingVerification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'];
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
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Phase3AutoEligible'
     */
    readonly phase3AutoEligible: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PhaseId'
     */
    readonly phaseId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlantFacilityCode'
     */
    readonly plantFacilityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductSpecCode'
     */
    readonly productSpecCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UnitCount'
     */
    readonly unitCount: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<OpticalModuleBatch, OpticalModuleBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OpticalModuleBatch.Props = keyof OpticalModuleBatch.Props,
  > = $Osdk.Instance<OpticalModuleBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OpticalModuleBatch.Props = keyof OpticalModuleBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OpticalModuleBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OpticalModuleBatch';
  primaryKeyApiName: 'batchId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OpticalModuleBatch.ObjectSet;
    props: OpticalModuleBatch.Props;
    linksType: OpticalModuleBatch.Links;
    strictProps: OpticalModuleBatch.StrictProps;
    requiredProps: 'batchId';
    apiName: 'OpticalModuleBatch';
    description: 'A manufactured lot of camera or optical modules of one specification, either a smartphone camera-module batch or an automotive ADAS optical/sensor-module batch.';
    displayName: 'Optical Module Batch';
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
      certificate: $ObjectMetadata.Link<OpticalModuleCertificate, true>;
      evidenceRecords: $ObjectMetadata.Link<OpticalStandardEvidence, true>;
      governingPhase: $ObjectMetadata.Link<ProductionPhase, false>;
      screeningRecords: $ObjectMetadata.Link<EndOfLineScreening, true>;
      seatingVerifications: $ObjectMetadata.Link<LensSeatingVerification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'batchId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Phase3AutoEligible'
       */
      phase3AutoEligible: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PhaseId'
       */
      phaseId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlantFacilityCode'
       */
      plantFacilityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductSpecCode'
       */
      productSpecCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UnitCount'
       */
      unitCount: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.OpticalModuleBatch';
    status: 'ACTIVE';
    titleProperty: 'batchId';
    type: 'object';
    visibility: undefined;
  };
}

export const OpticalModuleBatch = {
  type: 'object',
  apiName: 'OpticalModuleBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'batchId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OpticalModuleBatch',
  },
} satisfies OpticalModuleBatch & { internalDoNotUseMetadata: { rid: string } } as OpticalModuleBatch;
