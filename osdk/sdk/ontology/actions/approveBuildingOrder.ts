import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveBuildingOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderReference: {
      displayName: 'OrderReference';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestedDeliveryDate: {
      displayName: 'RequestedDeliveryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalAmount: {
      displayName: 'TotalAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Approves a building order after all regulatory checks have passed and counterparty credit is within threshold.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly orderReference: ActionParam.PrimitiveType<'string'>;

    readonly requestedDeliveryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves a building order after all regulatory checks have passed and counterparty credit is within threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveBuildingOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveBuildingOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves a building order after all regulatory checks have passed and counterparty credit is within threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} orderReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [requestedDeliveryDate]
 * @param {ActionParam.PrimitiveType<"double">} totalAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveBuildingOrder extends ActionDefinition<approveBuildingOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveBuildingOrder';
    description: 'Approves a building order after all regulatory checks have passed and counterparty credit is within threshold.';
    displayName: 'Approve Building Order';
    modifiedEntities: {
      BuildingOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: approveBuildingOrder.ParamsDefinition;
    rid: 'ri.action.approve-building-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-building-order';

    signatures: approveBuildingOrder.Signatures;
  };
  apiName: 'approveBuildingOrder';
  type: 'action';
  unsanitizedApiName: 'approve-building-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveBuildingOrder: approveBuildingOrder = {
  apiName: 'approveBuildingOrder',
  type: 'action',
  unsanitizedApiName: 'approve-building-order',
  osdkMetadata: $osdkMetadata,
};
