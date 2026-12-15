import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ongakuka-shokunou under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBgmCatalogEntry = defineObject({
  apiName: "BgmCatalogEntry",
  displayName: "BGM Catalog Entry",
  pluralDisplayName: "BGM Catalog Entrys",
  description: "A single track entry in the DOVA-SYNDROME / Incompetech BGM catalog ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackTitle: str(),
    sourceLibrary: str(),
    genreTag: str(),
    durationSeconds: int(),
    licenseTier: str(),
    lastReviewedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationIteration = defineObject({
  apiName: "GenerationIteration",
  displayName: "Generation Iteration",
  pluralDisplayName: "Generation Iterations",
  description: "A single iteration record in the coscientist Generate-Reflect-Evolve loop for AI music generation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    genreProfile: str(),
    modelFamily: str(),
    eloScore: dbl(),
    fitnessScore: dbl(),
    iterationTimestamp: ts(),
    isAdopted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAudioArtifact = defineObject({
  apiName: "AudioArtifact",
  displayName: "Audio Artifact",
  pluralDisplayName: "Audio Artifacts",
  description: "A generated or catalog audio file artifact (WAV) produced by the music generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    filePath: str(),
    format: str(),
    durationSeconds: int(),
    sampleRateHz: int(),
    producedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoModelSpec = defineObject({
  apiName: "MurakumoModelSpec",
  displayName: "Murakumo Model Specification",
  pluralDisplayName: "Murakumo Model Specifications",
  description: "Specification for a music generation model hosted on the cloud-murakumo platform.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    modelFamily: str(),
    isQualityAuthority: bool(),
    isAdopted: bool(),
    deploymentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXmileComposerSpec = defineObject({
  apiName: "XmileComposerSpec",
  displayName: "XMile Composer Specification",
  pluralDisplayName: "XMile Composer Specifications",
  description: "An XMile world-composer specification defining cinematic or game music composition parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specName: str(),
    composerRole: str(),
    conformanceLevel: str(),
    lastValidatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetRunRecord = defineObject({
  apiName: "FleetRunRecord",
  displayName: "Fleet Run Record",
  pluralDisplayName: "Fleet Run Records",
  description: "A record of a single fleet run executing the coscientist music generation pipeline across genres.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runnerType: str(),
    genreCount: int(),
    totalIterations: int(),
    startedAt: ts(),
    completedAt: ts(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCatalogEntryHasAudio = defineLink({
  apiName: "catalogEntryHasAudio",
  one: {
    object: objBgmCatalogEntry,
    metadata: {
      apiName: "audioArtifacts",
      displayName: "audioArtifacts",
      pluralDisplayName: "audioArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioArtifact,
    metadata: {
      apiName: "catalogEntry",
      displayName: "catalogEntry",
      pluralDisplayName: "catalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGenerationIterationProducedArtifact = defineLink({
  apiName: "generationIterationProducedArtifact",
  one: {
    object: objGenerationIteration,
    metadata: {
      apiName: "producedArtifacts",
      displayName: "producedArtifacts",
      pluralDisplayName: "producedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAudioArtifact,
    metadata: {
      apiName: "generationIteration",
      displayName: "generationIteration",
      pluralDisplayName: "generationIteration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGenerationIterationUsedModel = defineLink({
  apiName: "generationIterationUsedModel",
  one: {
    object: objGenerationIteration,
    metadata: {
      apiName: "usedModels",
      displayName: "usedModels",
      pluralDisplayName: "usedModels",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoModelSpec,
    metadata: {
      apiName: "generationIteration",
      displayName: "generationIteration",
      pluralDisplayName: "generationIteration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFleetRunContainsIterations = defineLink({
  apiName: "fleetRunContainsIterations",
  one: {
    object: objFleetRunRecord,
    metadata: {
      apiName: "containedIterations",
      displayName: "containedIterations",
      pluralDisplayName: "containedIterations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationIteration,
    metadata: {
      apiName: "fleetRun",
      displayName: "fleetRun",
      pluralDisplayName: "fleetRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkXmileSpecConstrainsGeneration = defineLink({
  apiName: "xmileSpecConstrainsGeneration",
  one: {
    object: objXmileComposerSpec,
    metadata: {
      apiName: "constrainedIterations",
      displayName: "constrainedIterations",
      pluralDisplayName: "constrainedIterations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationIteration,
    metadata: {
      apiName: "xmileSpec",
      displayName: "xmileSpec",
      pluralDisplayName: "xmileSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterCatalogEntry = defineCreateObjectAction({
  objectType: objBgmCatalogEntry,
  apiName: "register-catalog-entry",
  displayName: "Register Catalog Entry",
  description: "Register a new BGM track entry into the DOVA-SYNDROME / Incompetech catalog ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackTitle: reqStr(),
    sourceLibrary: reqStr(),
    genreTag: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScoreGenerationIteration = defineCreateObjectAction({
  objectType: objGenerationIteration,
  apiName: "score-generation-iteration",
  displayName: "Score Generation Iteration",
  description: "Apply fitness and Elo scoring to a generation iteration based on quality-authority model evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    genreProfile: reqStr(),
    modelFamily: reqStr(),
    eloScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdoptModelSpec = defineCreateObjectAction({
  objectType: objMurakumoModelSpec,
  apiName: "adopt-model-spec",
  displayName: "Adopt Model Specification",
  description: "Mark a Murakumo model specification as adopted for production use in the generation pipeline.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    modelFamily: reqStr(),
    isQualityAuthority: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateXmileConformance = defineCreateObjectAction({
  objectType: objXmileComposerSpec,
  apiName: "validate-xmile-conformance",
  displayName: "Validate XMile Conformance",
  description: "Run conformance validation of an XMile composer specification against the world-composer schema.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specName: reqStr(),
    composerRole: reqStr(),
    conformanceLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchFleetRun = defineCreateObjectAction({
  objectType: objFleetRunRecord,
  apiName: "launch-fleet-run",
  displayName: "Launch Fleet Run",
  description: "Initiate a new fleet run to execute the coscientist music generation loop across configured genres.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runnerType: reqStr(),
    genreCount: reqInt(),
    totalIterations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
