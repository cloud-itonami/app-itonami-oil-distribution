export const REPO_FULL_NAME = "cloud-itonami/app-itonami-oil-distribution" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-oil-distribution-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.oildistribution" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOilDistribution" as const;
export const ONTOLOGY_DISPLAY_NAME = "Oil Distribution Ontology" as const;
export const ONTOLOGY_SUMMARY = "Downstream oil supply-chain ontology covering product terminals, distribution hubs, attestation gates, cell plans, and write effects for the Itonami oil-distribution actor." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "oilDistributionToRepositoryAnchor",
    "fromObject": "ProductTerminal",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "oilDistributionToCanonicalParent",
    "fromObject": "ProductTerminal",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/oil-distribution-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductTerminal": "entityId",
  "DistributionHub": "entityId",
  "AttestationRecord": "entityId",
  "CellPlan": "entityId",
  "WriteEffect": "entityId",
  "ActorManifest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-product-terminal": {
    "objectType": "ProductTerminal",
    "primaryKey": "entityId"
  },
  "generate-cell-plan": {
    "objectType": "CellPlan",
    "primaryKey": "entityId"
  },
  "queue-write-effect": {
    "objectType": "WriteEffect",
    "primaryKey": "entityId"
  },
  "validate-attestation-gate": {
    "objectType": "AttestationRecord",
    "primaryKey": "entityId"
  },
  "update-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
