import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeLensSeatingVerification {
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
    missionStatus: {
      displayName: 'MissionStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pressFitForce: {
      displayName: 'PressFitForce';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    robotArmId: {
      displayName: 'RobotArmId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    seatingDepthMm: {
      displayName: 'SeatingDepthMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    seatingId: {
      displayName: 'SeatingId';
      multiplicity: false;
      nullable: false;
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
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Trigger and record a robot lens-barrel press-fit seating-test verification mission for an optical module.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly missionStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly pressFitForce: ActionParam.PrimitiveType<'double'>;

    readonly robotArmId: ActionParam.PrimitiveType<'string'>;

    readonly seatingDepthMm: ActionParam.PrimitiveType<'double'>;

    readonly seatingId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Trigger and record a robot lens-barrel press-fit seating-test verification mission for an optical module.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeLensSeatingVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeLensSeatingVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Trigger and record a robot lens-barrel press-fit seating-test verification mission for an optical module.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [missionStatus]
 * @param {ActionParam.PrimitiveType<"double">} pressFitForce
 * @param {ActionParam.PrimitiveType<"string">} robotArmId
 * @param {ActionParam.PrimitiveType<"double">} seatingDepthMm
 * @param {ActionParam.PrimitiveType<"string">} seatingId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationTimestamp]
 */
export interface executeLensSeatingVerification extends ActionDefinition<executeLensSeatingVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeLensSeatingVerification';
    description: 'Trigger and record a robot lens-barrel press-fit seating-test verification mission for an optical module.';
    displayName: 'Execute Lens Seating Verification';
    modifiedEntities: {
      LensSeatingVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: executeLensSeatingVerification.ParamsDefinition;
    rid: 'ri.action.execute-lens-seating-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-lens-seating-verification';

    signatures: executeLensSeatingVerification.Signatures;
  };
  apiName: 'executeLensSeatingVerification';
  type: 'action';
  unsanitizedApiName: 'execute-lens-seating-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeLensSeatingVerification: executeLensSeatingVerification = {
  apiName: 'executeLensSeatingVerification',
  type: 'action',
  unsanitizedApiName: 'execute-lens-seating-verification',
  osdkMetadata: $osdkMetadata,
};
