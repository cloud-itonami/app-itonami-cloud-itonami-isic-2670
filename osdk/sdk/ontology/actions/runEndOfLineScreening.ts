import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runEndOfLineScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadPixelCount: {
      displayName: 'DeadPixelCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    dustIngressDetected: {
      displayName: 'DustIngressDetected';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    opticalClarityGrade: {
      displayName: 'OpticalClarityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    passFailResult: {
      displayName: 'PassFailResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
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
   * Execute optical-clarity, dust-ingress, and dead-pixel quality screening on a batch at end of production line.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadPixelCount: ActionParam.PrimitiveType<'integer'>;

    readonly dustIngressDetected: ActionParam.PrimitiveType<'boolean'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly opticalClarityGrade: ActionParam.PrimitiveType<'string'>;

    readonly passFailResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Execute optical-clarity, dust-ingress, and dead-pixel quality screening on a batch at end of production line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runEndOfLineScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runEndOfLineScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Execute optical-clarity, dust-ingress, and dead-pixel quality screening on a batch at end of production line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deadPixelCount
 * @param {ActionParam.PrimitiveType<"boolean">} dustIngressDetected
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} opticalClarityGrade
 * @param {ActionParam.PrimitiveType<"string">} [passFailResult]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runEndOfLineScreening extends ActionDefinition<runEndOfLineScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runEndOfLineScreening';
    description: 'Execute optical-clarity, dust-ingress, and dead-pixel quality screening on a batch at end of production line.';
    displayName: 'Run End-of-Line Screening';
    modifiedEntities: {
      EndOfLineScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: runEndOfLineScreening.ParamsDefinition;
    rid: 'ri.action.run-end-of-line-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-end-of-line-screening';

    signatures: runEndOfLineScreening.Signatures;
  };
  apiName: 'runEndOfLineScreening';
  type: 'action';
  unsanitizedApiName: 'run-end-of-line-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const runEndOfLineScreening: runEndOfLineScreening = {
  apiName: 'runEndOfLineScreening',
  type: 'action',
  unsanitizedApiName: 'run-end-of-line-screening',
  osdkMetadata: $osdkMetadata,
};
