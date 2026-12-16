export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ongakuka-shokunou" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ongakuka-shokunou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ongakukashokunou" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOngakukaShokunou" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ongakuka Shokunou Music Generation Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the AI music generation pipeline covering BGM catalog management, fleet-based generation iterations, model specifications, and audio artifact lifecycle." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "ongakukaShokunouToRepositoryAnchor",
    "fromObject": "BgmCatalogEntry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "ongakukaShokunouToCanonicalParent",
    "fromObject": "BgmCatalogEntry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 4 as const;
export const SDK_PACKAGE_NAME = "@itonami/ongakuka-shokunou-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BgmCatalogEntry": "entityId",
  "FleetRunRecord": "entityId",
  "GenerationIteration": "entityId",
  "MurakumoModelSpec": "entityId",
  "AudioArtifact": "entityId",
  "XmileComposerSpec": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-catalog-entry": {
    "objectType": "BgmCatalogEntry",
    "primaryKey": "entityId"
  },
  "launch-fleet-run": {
    "objectType": "FleetRunRecord",
    "primaryKey": "entityId"
  },
  "score-generation-iteration": {
    "objectType": "GenerationIteration",
    "primaryKey": "entityId"
  },
  "adopt-model-spec": {
    "objectType": "MurakumoModelSpec",
    "primaryKey": "entityId"
  },
  "validate-xmile-conformance": {
    "objectType": "XmileComposerSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
