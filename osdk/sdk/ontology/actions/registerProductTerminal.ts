import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProductTerminal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capacityBpd: {
      displayName: 'CapacityBpd';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    commissionDate: {
      displayName: 'CommissionDate';
      multiplicity: false;
      nullable: false;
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    terminalCode: {
      displayName: 'TerminalCode';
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
  };

  /**
   * Registers a new downstream product terminal into the distribution ontology.
   */
  export interface Params {
    readonly capacityBpd: ActionParam.PrimitiveType<'integer'>;

    readonly commissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly terminalCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new downstream product terminal into the distribution ontology.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProductTerminal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProductTerminal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new downstream product terminal into the distribution ontology.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} capacityBpd
 * @param {ActionParam.PrimitiveType<"timestamp">} commissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} terminalCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProductTerminal extends ActionDefinition<registerProductTerminal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProductTerminal';
    description: 'Registers a new downstream product terminal into the distribution ontology.';
    displayName: 'Register Product Terminal';
    modifiedEntities: {
      ProductTerminal: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProductTerminal.ParamsDefinition;
    rid: 'ri.action.register-product-terminal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-product-terminal';

    signatures: registerProductTerminal.Signatures;
  };
  apiName: 'registerProductTerminal';
  type: 'action';
  unsanitizedApiName: 'register-product-terminal';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProductTerminal: registerProductTerminal = {
  apiName: 'registerProductTerminal',
  type: 'action',
  unsanitizedApiName: 'register-product-terminal',
  osdkMetadata: $osdkMetadata,
};
