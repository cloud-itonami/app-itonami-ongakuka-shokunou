import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objBgmCatalogEntry = defineObject({
  apiName: "BgmCatalogEntry",
  displayName: "BGM Catalog Entry",
  pluralDisplayName: "BGM Catalog Entrys",
  description: "A single entry in the DOVA-SYNDROME / Incompetech BGM catalog ledger used for channel selection and mood-based composition.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceLibrary: str(),
    genreTag: str(),
    moodProfile: str(),
    durationSeconds: int(),
    licenseTier: str(),
    catalogedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetRunRecord = defineObject({
  apiName: "FleetRunRecord",
  displayName: "Fleet Run Record",
  pluralDisplayName: "Fleet Run Records",
  description: "A record of a single fleet execution run across genre targets using the coscientist generation loop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    targetGenre: str(),
    modelBackend: str(),
    totalIterations: int(),
    status: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGenerationIteration = defineObject({
  apiName: "GenerationIteration",
  displayName: "Generation Iteration",
  pluralDisplayName: "Generation Iterations",
  description: "A single iteration within the Generate-Reflect-materialize-Fitness-EloRank-Evolve loop producing scored audio output.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    iterationTimestamp: ts(),
    fitnessScore: dbl(),
    eloRank: int(),
    genreTarget: str(),
    modelSpecRef: str(),
    isEvolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMurakumoModelSpec = defineObject({
  apiName: "MurakumoModelSpec",
  displayName: "Murakumo Model Specification",
  pluralDisplayName: "Murakumo Model Specifications",
  description: "Specification for a Murakumo music model configuration including quality-authority and generation parameters.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    qualityAuthority: str(),
    inputParamPath: str(),
    generationSteps: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAudioArtifact = defineObject({
  apiName: "AudioArtifact",
  displayName: "Audio Artifact",
  pluralDisplayName: "Audio Artifacts",
  description: "A generated audio file artifact produced by the coscientist or ACE-Step generation pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactPath: str(),
    format: str(),
    durationSeconds: int(),
    sampleRateHz: int(),
    producedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXmileComposerSpec = defineObject({
  apiName: "XmileComposerSpec",
  displayName: "XMile Composer Specification",
  pluralDisplayName: "XMile Composer Specifications",
  description: "Specification for an XMile world-composer actor defining musical structure and conformance rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    specPath: str(),
    conformanceLevel: str(),
    actorRole: str(),
    lastValidatedAt: ts(),
    isValidated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFleetRunContainsIteration = defineLink({
  apiName: "fleetRunContainsIteration",
  one: {
    object: objFleetRunRecord,
    metadata: {
      apiName: "iterations",
      displayName: "iterations",
      pluralDisplayName: "iterations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationIteration,
    metadata: {
      apiName: "parentFleetRun",
      displayName: "parentFleetRun",
      pluralDisplayName: "parentFleetRun",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIterationProducedArtifact = defineLink({
  apiName: "iterationProducedArtifact",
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
      apiName: "sourceIteration",
      displayName: "sourceIteration",
      pluralDisplayName: "sourceIteration",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIterationUsedModelSpec = defineLink({
  apiName: "iterationUsedModelSpec",
  one: {
    object: objGenerationIteration,
    metadata: {
      apiName: "usedModelSpecs",
      displayName: "usedModelSpecs",
      pluralDisplayName: "usedModelSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMurakumoModelSpec,
    metadata: {
      apiName: "referencingIterations",
      displayName: "referencingIterations",
      pluralDisplayName: "referencingIterations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCatalogEntryInformedIteration = defineLink({
  apiName: "catalogEntryInformedIteration",
  one: {
    object: objBgmCatalogEntry,
    metadata: {
      apiName: "informedIterations",
      displayName: "informedIterations",
      pluralDisplayName: "informedIterations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGenerationIteration,
    metadata: {
      apiName: "sourceCatalogEntry",
      displayName: "sourceCatalogEntry",
      pluralDisplayName: "sourceCatalogEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkModelSpecConstrainedByXmile = defineLink({
  apiName: "modelSpecConstrainedByXmile",
  one: {
    object: objMurakumoModelSpec,
    metadata: {
      apiName: "constrainingXmileSpecs",
      displayName: "constrainingXmileSpecs",
      pluralDisplayName: "constrainingXmileSpecs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXmileComposerSpec,
    metadata: {
      apiName: "constrainedModelSpecs",
      displayName: "constrainedModelSpecs",
      pluralDisplayName: "constrainedModelSpecs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "ongakukaShokunouToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "ongakukaShokunouGovernedRecords",
      displayName: "ongakukaShokunouGovernedRecords",
      pluralDisplayName: "ongakukaShokunouGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBgmCatalogEntry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "ongakukaShokunouToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "ongakukaShokunouDomainItems",
      displayName: "ongakukaShokunouDomainItems",
      pluralDisplayName: "ongakukaShokunouDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBgmCatalogEntry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterCatalogEntry = defineCreateObjectAction({
  objectType: objBgmCatalogEntry,
  apiName: "register-catalog-entry",
  displayName: "Register Catalog Entry",
  description: "Register a new BGM catalog entry from DOVA-SYNDROME or Incompetech source libraries into the governed ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sourceLibrary: reqStr(),
    genreTag: reqStr(),
    moodProfile: reqStr(),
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
  description: "Initiate a new fleet run across genre targets using the coscientist generation loop with specified model backend.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    targetGenre: reqStr(),
    modelBackend: reqStr(),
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
  description: "Apply fitness scoring and Elo ranking to a completed generation iteration within the evolve loop.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    iterationTimestamp: reqTs(),
    fitnessScore: reqDbl(),
    eloRank: reqInt(),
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
  description: "Register or adopt a new Murakumo model specification with quality-authority and generation parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    qualityAuthority: reqStr(),
    inputParamPath: reqStr(),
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
  description: "Run conformance validation against an XMile world-composer specification and update validation status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    specPath: reqStr(),
    conformanceLevel: reqStr(),
    actorRole: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
