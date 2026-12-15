import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueOpticalModuleCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    allChecksPassed: {
      displayName: 'AllChecksPassed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    batchId: {
      displayName: 'BatchId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    certificateGrade: {
      displayName: 'CertificateGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificateId: {
      displayName: 'CertificateId';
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
    issuedTimestamp: {
      displayName: 'IssuedTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retentionExpiry: {
      displayName: 'RetentionExpiry';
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
   * Finalize and issue an Optical Module Test Certificate after all verification and screening steps pass.
   */
  export interface Params {
    readonly allChecksPassed: ActionParam.PrimitiveType<'boolean'>;

    readonly batchId?: ActionParam.PrimitiveType<'string'> | null;

    readonly certificateGrade: ActionParam.PrimitiveType<'string'>;

    readonly certificateId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly retentionExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalize and issue an Optical Module Test Certificate after all verification and screening steps pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueOpticalModuleCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueOpticalModuleCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalize and issue an Optical Module Test Certificate after all verification and screening steps pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} allChecksPassed
 * @param {ActionParam.PrimitiveType<"string">} [batchId]
 * @param {ActionParam.PrimitiveType<"string">} certificateGrade
 * @param {ActionParam.PrimitiveType<"string">} certificateId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} issuedTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [issuingAuthority]
 * @param {ActionParam.PrimitiveType<"timestamp">} [retentionExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueOpticalModuleCertificate extends ActionDefinition<issueOpticalModuleCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueOpticalModuleCertificate';
    description: 'Finalize and issue an Optical Module Test Certificate after all verification and screening steps pass.';
    displayName: 'Issue Optical Module Certificate';
    modifiedEntities: {
      OpticalModuleCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueOpticalModuleCertificate.ParamsDefinition;
    rid: 'ri.action.issue-optical-module-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-optical-module-certificate';

    signatures: issueOpticalModuleCertificate.Signatures;
  };
  apiName: 'issueOpticalModuleCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-optical-module-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueOpticalModuleCertificate: issueOpticalModuleCertificate = {
  apiName: 'issueOpticalModuleCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-optical-module-certificate',
  osdkMetadata: $osdkMetadata,
};
