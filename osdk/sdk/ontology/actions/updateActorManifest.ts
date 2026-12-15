import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateActorManifest {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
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
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    manifestSizeBytes: {
      displayName: 'ManifestSizeBytes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    segmentDeclaration: {
      displayName: 'SegmentDeclaration';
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
   * Updates the JSON-LD descriptor snapshot with new pipeline or identity declarations.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly manifestSizeBytes: ActionParam.PrimitiveType<'integer'>;

    readonly segmentDeclaration: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates the JSON-LD descriptor snapshot with new pipeline or identity declarations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateActorManifest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateActorManifest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates the JSON-LD descriptor snapshot with new pipeline or identity declarations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"integer">} manifestSizeBytes
 * @param {ActionParam.PrimitiveType<"string">} segmentDeclaration
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateActorManifest extends ActionDefinition<updateActorManifest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateActorManifest';
    description: 'Updates the JSON-LD descriptor snapshot with new pipeline or identity declarations.';
    displayName: 'Update Actor Manifest';
    modifiedEntities: {
      ActorManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: updateActorManifest.ParamsDefinition;
    rid: 'ri.action.update-actor-manifest';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-actor-manifest';

    signatures: updateActorManifest.Signatures;
  };
  apiName: 'updateActorManifest';
  type: 'action';
  unsanitizedApiName: 'update-actor-manifest';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateActorManifest: updateActorManifest = {
  apiName: 'updateActorManifest',
  type: 'action',
  unsanitizedApiName: 'update-actor-manifest',
  osdkMetadata: $osdkMetadata,
};
