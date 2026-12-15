import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchMaterialBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationExpiry: {
      displayName: 'CertificationExpiry';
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
    entityId: {
      displayName: 'EntityId';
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
    isDispatched: {
      displayName: 'IsDispatched';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    materialCategory: {
      displayName: 'MaterialCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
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
   * Initiates physical dispatch of a material batch, creating a dispatch log and updating batch status.
   */
  export interface Params {
    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly certificationExpiry?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDispatched?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly materialCategory: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates physical dispatch of a material batch, creating a dispatch log and updating batch status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchMaterialBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchMaterialBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates physical dispatch of a material batch, creating a dispatch log and updating batch status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [certificationExpiry]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDispatched]
 * @param {ActionParam.PrimitiveType<"string">} materialCategory
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchMaterialBatch extends ActionDefinition<dispatchMaterialBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchMaterialBatch';
    description: 'Initiates physical dispatch of a material batch, creating a dispatch log and updating batch status.';
    displayName: 'Dispatch Material Batch';
    modifiedEntities: {
      MaterialBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchMaterialBatch.ParamsDefinition;
    rid: 'ri.action.dispatch-material-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-material-batch';

    signatures: dispatchMaterialBatch.Signatures;
  };
  apiName: 'dispatchMaterialBatch';
  type: 'action';
  unsanitizedApiName: 'dispatch-material-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchMaterialBatch: dispatchMaterialBatch = {
  apiName: 'dispatchMaterialBatch',
  type: 'action',
  unsanitizedApiName: 'dispatch-material-batch',
  osdkMetadata: $osdkMetadata,
};
