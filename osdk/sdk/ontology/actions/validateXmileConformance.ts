import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateXmileConformance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    composerRole: {
      displayName: 'ComposerRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conformanceLevel: {
      displayName: 'ConformanceLevel';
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
    lastValidatedAt: {
      displayName: 'LastValidatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    specName: {
      displayName: 'SpecName';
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
   * Run conformance validation of an XMile composer specification against the world-composer schema.
   */
  export interface Params {
    readonly composerRole: ActionParam.PrimitiveType<'string'>;

    readonly conformanceLevel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastValidatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly specName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run conformance validation of an XMile composer specification against the world-composer schema.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateXmileConformance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateXmileConformance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run conformance validation of an XMile composer specification against the world-composer schema.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} composerRole
 * @param {ActionParam.PrimitiveType<"string">} conformanceLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastValidatedAt]
 * @param {ActionParam.PrimitiveType<"string">} specName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateXmileConformance extends ActionDefinition<validateXmileConformance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateXmileConformance';
    description: 'Run conformance validation of an XMile composer specification against the world-composer schema.';
    displayName: 'Validate XMile Conformance';
    modifiedEntities: {
      XmileComposerSpec: {
        created: true;
        modified: false;
      };
    };
    parameters: validateXmileConformance.ParamsDefinition;
    rid: 'ri.action.validate-xmile-conformance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-xmile-conformance';

    signatures: validateXmileConformance.Signatures;
  };
  apiName: 'validateXmileConformance';
  type: 'action';
  unsanitizedApiName: 'validate-xmile-conformance';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateXmileConformance: validateXmileConformance = {
  apiName: 'validateXmileConformance',
  type: 'action',
  unsanitizedApiName: 'validate-xmile-conformance',
  osdkMetadata: $osdkMetadata,
};
