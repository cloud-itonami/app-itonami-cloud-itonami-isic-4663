import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace screenCounterparty {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    counterpartyName: {
      displayName: 'CounterpartyName';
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
    creditScore: {
      displayName: 'CreditScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    lastScreeningDate: {
      displayName: 'LastScreeningDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    leadFreeCertified: {
      displayName: 'LeadFreeCertified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sanctionsCleared: {
      displayName: 'SanctionsCleared';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Executes sanctions screening and potable-water-product certification verification for a counterparty.
   */
  export interface Params {
    readonly counterpartyName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly creditScore: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastScreeningDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly leadFreeCertified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sanctionsCleared: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes sanctions screening and potable-water-product certification verification for a counterparty.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: screenCounterparty.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<screenCounterparty.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Executes sanctions screening and potable-water-product certification verification for a counterparty.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} counterpartyName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} creditScore
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastScreeningDate]
 * @param {ActionParam.PrimitiveType<"boolean">} [leadFreeCertified]
 * @param {ActionParam.PrimitiveType<"boolean">} sanctionsCleared
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface screenCounterparty extends ActionDefinition<screenCounterparty.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'screenCounterparty';
    description: 'Executes sanctions screening and potable-water-product certification verification for a counterparty.';
    displayName: 'Screen Counterparty';
    modifiedEntities: {
      CounterpartyRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: screenCounterparty.ParamsDefinition;
    rid: 'ri.action.screen-counterparty';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'screen-counterparty';

    signatures: screenCounterparty.Signatures;
  };
  apiName: 'screenCounterparty';
  type: 'action';
  unsanitizedApiName: 'screen-counterparty';
  osdkMetadata: typeof $osdkMetadata;
}

export const screenCounterparty: screenCounterparty = {
  apiName: 'screenCounterparty',
  type: 'action',
  unsanitizedApiName: 'screen-counterparty',
  osdkMetadata: $osdkMetadata,
};
