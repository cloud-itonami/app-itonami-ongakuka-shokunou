import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AudioArtifact } from './AudioArtifact.js';
import type { MurakumoModelSpec } from './MurakumoModelSpec.js';
import type { FleetRunRecord } from './FleetRunRecord.js';
import type { XmileComposerSpec } from './XmileComposerSpec.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace GenerationIteration {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eloScore'
    | 'entityId'
    | 'executionMode'
    | 'fitnessScore'
    | 'genreProfile'
    | 'governanceStatus'
    | 'isAdopted'
    | 'iterationTimestamp'
    | 'modelFamily'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fleetRun: $SingleLinkAccessor<FleetRunRecord>;
    readonly producedArtifacts: AudioArtifact.ObjectSet;
    readonly usedModels: MurakumoModelSpec.ObjectSet;
    readonly xmileSpec: $SingleLinkAccessor<XmileComposerSpec>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EloScore'
     */
    readonly eloScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FitnessScore'
     */
    readonly fitnessScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GenreProfile'
     */
    readonly genreProfile: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsAdopted'
     */
    readonly isAdopted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IterationTimestamp'
     */
    readonly iterationTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelFamily'
     */
    readonly modelFamily: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<GenerationIteration, GenerationIteration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenerationIteration.Props = keyof GenerationIteration.Props,
  > = $Osdk.Instance<GenerationIteration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof GenerationIteration.Props = keyof GenerationIteration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface GenerationIteration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'GenerationIteration';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: GenerationIteration.ObjectSet;
    props: GenerationIteration.Props;
    linksType: GenerationIteration.Links;
    strictProps: GenerationIteration.StrictProps;
    requiredProps: 'entityId';
    apiName: 'GenerationIteration';
    description: 'A single iteration record in the coscientist Generate-Reflect-Evolve loop for AI music generation.';
    displayName: 'Generation Iteration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      fleetRun: $ObjectMetadata.Link<FleetRunRecord, false>;
      producedArtifacts: $ObjectMetadata.Link<AudioArtifact, true>;
      usedModels: $ObjectMetadata.Link<MurakumoModelSpec, true>;
      xmileSpec: $ObjectMetadata.Link<XmileComposerSpec, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EloScore'
       */
      eloScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FitnessScore'
       */
      fitnessScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GenreProfile'
       */
      genreProfile: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsAdopted'
       */
      isAdopted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IterationTimestamp'
       */
      iterationTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelFamily'
       */
      modelFamily: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.GenerationIteration';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const GenerationIteration = {
  type: 'object',
  apiName: 'GenerationIteration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.GenerationIteration',
  },
} satisfies GenerationIteration & { internalDoNotUseMetadata: { rid: string } } as GenerationIteration;
