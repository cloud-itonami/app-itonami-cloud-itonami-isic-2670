import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyOpticalStandardEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checklistItem: {
      displayName: 'ChecklistItem';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conformanceScore: {
      displayName: 'ConformanceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    evidenceId: {
      displayName: 'EvidenceId';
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
    standardCode: {
      displayName: 'StandardCode';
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
      nullable: false;
      type: 'timestamp';
    };
    verifiedByOperator: {
      displayName: 'VerifiedByOperator';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Record verification of a per-product-class optical-standard evidence checklist item against applicable standards.
   */
  export interface Params {
    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checklistItem: ActionParam.PrimitiveType<'string'>;

    readonly conformanceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly standardCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly verifiedByOperator?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record verification of a per-product-class optical-standard evidence checklist item against applicable standards.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyOpticalStandardEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyOpticalStandardEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record verification of a per-product-class optical-standard evidence checklist item against applicable standards.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} checklistItem
 * @param {ActionParam.PrimitiveType<"double">} [conformanceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} standardCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [verifiedByOperator]
 */
export interface verifyOpticalStandardEvidence extends ActionDefinition<verifyOpticalStandardEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyOpticalStandardEvidence';
    description: 'Record verification of a per-product-class optical-standard evidence checklist item against applicable standards.';
    displayName: 'Verify Optical Standard Evidence';
    modifiedEntities: {
      OpticalStandardEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyOpticalStandardEvidence.ParamsDefinition;
    rid: 'ri.action.verify-optical-standard-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-optical-standard-evidence';

    signatures: verifyOpticalStandardEvidence.Signatures;
  };
  apiName: 'verifyOpticalStandardEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-optical-standard-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyOpticalStandardEvidence: verifyOpticalStandardEvidence = {
  apiName: 'verifyOpticalStandardEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-optical-standard-evidence',
  osdkMetadata: $osdkMetadata,
};
