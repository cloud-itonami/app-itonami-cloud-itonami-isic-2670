import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProductionPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedTimestamp: {
      displayName: 'CompletedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseOrder: {
      displayName: 'PhaseOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    phaseStatus: {
      displayName: 'PhaseStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedTimestamp: {
      displayName: 'StartedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Transition a production phase from active to complete and advance the pipeline to the next phase.
   */
  export interface Params {
    readonly completedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly phaseId: ActionParam.PrimitiveType<'string'>;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseOrder: ActionParam.PrimitiveType<'integer'>;

    readonly phaseStatus: ActionParam.PrimitiveType<'string'>;

    readonly startedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transition a production phase from active to complete and advance the pipeline to the next phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProductionPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProductionPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transition a production phase from active to complete and advance the pipeline to the next phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} phaseId
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} phaseOrder
 * @param {ActionParam.PrimitiveType<"string">} phaseStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProductionPhase extends ActionDefinition<advanceProductionPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProductionPhase';
    description: 'Transition a production phase from active to complete and advance the pipeline to the next phase.';
    displayName: 'Advance Production Phase';
    modifiedEntities: {
      ProductionPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProductionPhase.ParamsDefinition;
    rid: 'ri.action.advance-production-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-production-phase';

    signatures: advanceProductionPhase.Signatures;
  };
  apiName: 'advanceProductionPhase';
  type: 'action';
  unsanitizedApiName: 'advance-production-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProductionPhase: advanceProductionPhase = {
  apiName: 'advanceProductionPhase',
  type: 'action',
  unsanitizedApiName: 'advance-production-phase',
  osdkMetadata: $osdkMetadata,
};
