<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ongakuka-shokunou — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ongakuka-shokunou-v1`
- **Display Name**: Ongakuka Shokunou Music Generation Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `ongakukaShokunouToRepositoryAnchor` -> `gov.RepositoryAnchor`, `ongakukaShokunouToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 4 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `BgmCatalogEntry` (PK: `entityId`) — A single entry in the DOVA-SYNDROME / Incompetech BGM catalog ledger used for channel selection and mood-based composition.
- `FleetRunRecord` (PK: `entityId`) — A record of a single fleet execution run across genre targets using the coscientist generation loop.
- `GenerationIteration` (PK: `entityId`) — A single iteration within the Generate-Reflect-materialize-Fitness-EloRank-Evolve loop producing scored audio output.
- `MurakumoModelSpec` (PK: `entityId`) — Specification for a Murakumo music model configuration including quality-authority and generation parameters.
- `AudioArtifact` (PK: `entityId`) — A generated audio file artifact produced by the coscientist or ACE-Step generation pipeline.
- `XmileComposerSpec` (PK: `entityId`) — Specification for an XMile world-composer actor defining musical structure and conformance rules.
