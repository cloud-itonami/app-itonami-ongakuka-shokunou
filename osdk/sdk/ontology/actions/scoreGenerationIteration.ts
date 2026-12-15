import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scoreGenerationIteration {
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
    eloScore: {
      displayName: 'EloScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    fitnessScore: {
      displayName: 'FitnessScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    genreProfile: {
      displayName: 'GenreProfile';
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
    iterationTimestamp: {
      displayName: 'IterationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    modelFamily: {
      displayName: 'ModelFamily';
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
   * Apply fitness and Elo scoring to a generation iteration based on quality-authority model evaluation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eloScore: ActionParam.PrimitiveType<'double'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fitnessScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly genreProfile: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAdopted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly iterationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly modelFamily: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Apply fitness and Elo scoring to a generation iteration based on quality-authority model evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scoreGenerationIteration.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scoreGenerationIteration.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Apply fitness and Elo scoring to a generation iteration based on quality-authority model evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"double">} eloScore
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} [fitnessScore]
 * @param {ActionParam.PrimitiveType<"string">} genreProfile
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAdopted]
 * @param {ActionParam.PrimitiveType<"timestamp">} [iterationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} modelFamily
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scoreGenerationIteration extends ActionDefinition<scoreGenerationIteration.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scoreGenerationIteration';
    description: 'Apply fitness and Elo scoring to a generation iteration based on quality-authority model evaluation.';
    displayName: 'Score Generation Iteration';
    modifiedEntities: {
      GenerationIteration: {
        created: true;
        modified: false;
      };
    };
    parameters: scoreGenerationIteration.ParamsDefinition;
    rid: 'ri.action.score-generation-iteration';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'score-generation-iteration';

    signatures: scoreGenerationIteration.Signatures;
  };
  apiName: 'scoreGenerationIteration';
  type: 'action';
  unsanitizedApiName: 'score-generation-iteration';
  osdkMetadata: typeof $osdkMetadata;
}

export const scoreGenerationIteration: scoreGenerationIteration = {
  apiName: 'scoreGenerationIteration',
  type: 'action',
  unsanitizedApiName: 'score-generation-iteration',
  osdkMetadata: $osdkMetadata,
};
