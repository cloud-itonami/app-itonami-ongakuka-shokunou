import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCatalogEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationSeconds: {
      displayName: 'DurationSeconds';
      multiplicity: false;
      nullable: true;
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
    genreTag: {
      displayName: 'GenreTag';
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
    lastReviewedAt: {
      displayName: 'LastReviewedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    licenseTier: {
      displayName: 'LicenseTier';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceLibrary: {
      displayName: 'SourceLibrary';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    trackTitle: {
      displayName: 'TrackTitle';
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
   * Register a new BGM track entry into the DOVA-SYNDROME / Incompetech catalog ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationSeconds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly genreTag: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastReviewedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly licenseTier?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceLibrary: ActionParam.PrimitiveType<'string'>;

    readonly trackTitle: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new BGM track entry into the DOVA-SYNDROME / Incompetech catalog ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCatalogEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCatalogEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new BGM track entry into the DOVA-SYNDROME / Incompetech catalog ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [durationSeconds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} genreTag
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewedAt]
 * @param {ActionParam.PrimitiveType<"string">} [licenseTier]
 * @param {ActionParam.PrimitiveType<"string">} sourceLibrary
 * @param {ActionParam.PrimitiveType<"string">} trackTitle
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCatalogEntry extends ActionDefinition<registerCatalogEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCatalogEntry';
    description: 'Register a new BGM track entry into the DOVA-SYNDROME / Incompetech catalog ledger.';
    displayName: 'Register Catalog Entry';
    modifiedEntities: {
      BgmCatalogEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCatalogEntry.ParamsDefinition;
    rid: 'ri.action.register-catalog-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-catalog-entry';

    signatures: registerCatalogEntry.Signatures;
  };
  apiName: 'registerCatalogEntry';
  type: 'action';
  unsanitizedApiName: 'register-catalog-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCatalogEntry: registerCatalogEntry = {
  apiName: 'registerCatalogEntry',
  type: 'action',
  unsanitizedApiName: 'register-catalog-entry',
  osdkMetadata: $osdkMetadata,
};
