export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ongakuka-shokunou" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ongakuka-shokunou-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ongakukashokunou" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOngakukaShokunou" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ongakuka Shokunou (Musician Craft) Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for AI-driven music generation pipelines, BGM catalog management, and the Generate-Reflect-Evolve loop used by the ongakuka (musician) craft domain." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "GenerationIteration": "entityId",
  "AudioArtifact": "entityId",
  "MurakumoModelSpec": "entityId",
  "XmileComposerSpec": "entityId",
  "FleetRunRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-catalog-entry": {
    "objectType": "BgmCatalogEntry",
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
  },
  "launch-fleet-run": {
    "objectType": "FleetRunRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
