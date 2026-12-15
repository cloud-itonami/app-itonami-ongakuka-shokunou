import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adoptModelSpec {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentTimestamp: {
      displayName: 'DeploymentTimestamp';
      multiplicity: false;
      nullable: true;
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
    isAdopted: {
      displayName: 'IsAdopted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    isQualityAuthority: {
      displayName: 'IsQualityAuthority';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    modelFamily: {
      displayName: 'ModelFamily';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelName: {
      displayName: 'ModelName';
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
   * Mark a Murakumo model specification as adopted for production use in the generation pipeline.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdopted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly isQualityAuthority: ActionParam.PrimitiveType<'boolean'>;

    readonly modelFamily: ActionParam.PrimitiveType<'string'>;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a Murakumo model specification as adopted for production use in the generation pipeline.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adoptModelSpec.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adoptModelSpec.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a Murakumo model specification as adopted for production use in the generation pipeline.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deploymentTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdopted]
 * @param {ActionParam.PrimitiveType<"boolean">} isQualityAuthority
 * @param {ActionParam.PrimitiveType<"string">} modelFamily
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adoptModelSpec extends ActionDefinition<adoptModelSpec.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adoptModelSpec';
    description: 'Mark a Murakumo model specification as adopted for production use in the generation pipeline.';
    displayName: 'Adopt Model Specification';
    modifiedEntities: {
      MurakumoModelSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: adoptModelSpec.ParamsDefinition;
    rid: 'ri.action.adopt-model-spec';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adopt-model-spec';

    signatures: adoptModelSpec.Signatures;
  };
  apiName: 'adoptModelSpec';
  type: 'action';
  unsanitizedApiName: 'adopt-model-spec';
  osdkMetadata: typeof $osdkMetadata;
}

export const adoptModelSpec: adoptModelSpec = {
  apiName: 'adoptModelSpec',
  type: 'action',
  unsanitizedApiName: 'adopt-model-spec',
  osdkMetadata: $osdkMetadata,
};
