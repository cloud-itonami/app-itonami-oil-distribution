<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-oil-distribution — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-distribution-v1`
- **Display Name**: Oil Distribution Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `oilDistributionToRepositoryAnchor` -> `gov.RepositoryAnchor`, `oilDistributionToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ProductTerminal` (PK: `entityId`) — A downstream product terminal where refined oil products are received and dispatched to distribution hubs.
- `DistributionHub` (PK: `entityId`) — A downstream distribution hub that receives product from terminals and coordinates final market delivery.
- `AttestationRecord` (PK: `entityId`) — An attestation gate record that must be satisfied before any write effect can be emitted.
- `CellPlan` (PK: `entityId`) — A plan describing what data would be written and where, without executing the write itself.
- `WriteEffect` (PK: `entityId`) — A data record describing a proposed write operation (e.g., mst/put-record) that is not executed by this repository.
- `ActorManifest` (PK: `entityId`) — The descriptor snapshot declaring what the actor names, what it requires, and which pipeline it owns.
