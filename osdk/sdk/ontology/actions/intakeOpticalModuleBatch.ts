import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace intakeOpticalModuleBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    phase3AutoEligible: {
      displayName: 'Phase3AutoEligible';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    plantFacilityCode: {
      displayName: 'PlantFacilityCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productSpecCode: {
      displayName: 'ProductSpecCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    unitCount: {
      displayName: 'UnitCount';
      multiplicity: false;
      nullable: false;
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
   * Register a new optical-module-batch via directory-patch normalization; auto-eligible for phase-3 when clean.
   */
  export interface Params {
    readonly batchId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly phase3AutoEligible?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly plantFacilityCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly productSpecCode: ActionParam.PrimitiveType<'string'>;

    readonly unitCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new optical-module-batch via directory-patch normalization; auto-eligible for phase-3 when clean.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: intakeOpticalModuleBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<intakeOpticalModuleBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new optical-module-batch via directory-patch normalization; auto-eligible for phase-3 when clean.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} [phase3AutoEligible]
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"string">} [plantFacilityCode]
 * @param {ActionParam.PrimitiveType<"string">} productSpecCode
 * @param {ActionParam.PrimitiveType<"integer">} unitCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface intakeOpticalModuleBatch extends ActionDefinition<intakeOpticalModuleBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'intakeOpticalModuleBatch';
    description: 'Register a new optical-module-batch via directory-patch normalization; auto-eligible for phase-3 when clean.';
    displayName: 'Intake Optical Module Batch';
    modifiedEntities: {
      OpticalModuleBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: intakeOpticalModuleBatch.ParamsDefinition;
    rid: 'ri.action.intake-optical-module-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'intake-optical-module-batch';

    signatures: intakeOpticalModuleBatch.Signatures;
  };
  apiName: 'intakeOpticalModuleBatch';
  type: 'action';
  unsanitizedApiName: 'intake-optical-module-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const intakeOpticalModuleBatch: intakeOpticalModuleBatch = {
  apiName: 'intakeOpticalModuleBatch',
  type: 'action',
  unsanitizedApiName: 'intake-optical-module-batch',
  osdkMetadata: $osdkMetadata,
};
