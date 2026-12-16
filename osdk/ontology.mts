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

export const objProductTerminal = defineObject({
  apiName: "ProductTerminal",
  displayName: "Product Terminal",
  pluralDisplayName: "Product Terminals",
  description: "A downstream product terminal where refined oil products are received and dispatched to distribution hubs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    terminalCode: str(),
    capacityBarrelsPerDay: int(),
    lastRegistrationTimestamp: ts(),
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

export const objDistributionHub = defineObject({
  apiName: "DistributionHub",
  displayName: "Distribution Hub",
  pluralDisplayName: "Distribution Hubs",
  description: "A downstream distribution hub that receives product from terminals and coordinates final market delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hubCode: str(),
    storageCapacityLiters: int(),
    operationalStatus: str(),
    activationTimestamp: ts(),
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

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "An attestation gate record that must be satisfied before any write effect can be emitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    attestationDigest: str(),
    gateSatisfied: bool(),
    issuedTimestamp: ts(),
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

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A plan describing what data would be written and where, without executing the write itself.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planDigest: str(),
    targetCellCount: int(),
    generatedTimestamp: ts(),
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

export const objWriteEffect = defineObject({
  apiName: "WriteEffect",
  displayName: "Write Effect",
  pluralDisplayName: "Write Effects",
  description: "A data record describing a proposed write operation (e.g., mst/put-record) that is not executed by this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectDigest: str(),
    effectPayload: str(),
    queuedTimestamp: ts(),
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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The descriptor snapshot declaring what the actor names, what it requires, and which pipeline it owns.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestDigest: str(),
    didIdentifier: str(),
    pipelineCount: int(),
    snapshotTimestamp: ts(),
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

export const linkProductTerminalServesHub = defineLink({
  apiName: "productTerminalServesHub",
  one: {
    object: objProductTerminal,
    metadata: {
      apiName: "servedHubs",
      displayName: "servedHubs",
      pluralDisplayName: "servedHubs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDistributionHub,
    metadata: {
      apiName: "servingTerminals",
      displayName: "servingTerminals",
      pluralDisplayName: "servingTerminals",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanTargetsTerminal = defineLink({
  apiName: "cellPlanTargetsTerminal",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "targetTerminals",
      displayName: "targetTerminals",
      pluralDisplayName: "targetTerminals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductTerminal,
    metadata: {
      apiName: "targetingPlans",
      displayName: "targetingPlans",
      pluralDisplayName: "targetingPlans",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWriteEffectRequiresAttestation = defineLink({
  apiName: "writeEffectRequiresAttestation",
  one: {
    object: objWriteEffect,
    metadata: {
      apiName: "requiredAttestations",
      displayName: "requiredAttestations",
      pluralDisplayName: "requiredAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "authorizingEffects",
      displayName: "authorizingEffects",
      pluralDisplayName: "authorizingEffects",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorManifestGatesAttestation = defineLink({
  apiName: "actorManifestGatesAttestation",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "gatedAttestations",
      displayName: "gatedAttestations",
      pluralDisplayName: "gatedAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationRecord,
    metadata: {
      apiName: "gatingManifest",
      displayName: "gatingManifest",
      pluralDisplayName: "gatingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellPlanQueuesWriteEffect = defineLink({
  apiName: "cellPlanQueuesWriteEffect",
  one: {
    object: objCellPlan,
    metadata: {
      apiName: "queuedEffects",
      displayName: "queuedEffects",
      pluralDisplayName: "queuedEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWriteEffect,
    metadata: {
      apiName: "originatingPlan",
      displayName: "originatingPlan",
      pluralDisplayName: "originatingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "oilDistributionToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "oilDistributionGovernedRecords",
      displayName: "oilDistributionGovernedRecords",
      pluralDisplayName: "oilDistributionGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductTerminal,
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
  apiName: "oilDistributionToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "oilDistributionDomainItems",
      displayName: "oilDistributionDomainItems",
      pluralDisplayName: "oilDistributionDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductTerminal,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterProductTerminal = defineCreateObjectAction({
  objectType: objProductTerminal,
  apiName: "register-product-terminal",
  displayName: "Register Product Terminal",
  description: "Registers a new product terminal in the downstream distribution graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    terminalCode: reqStr(),
    capacityBarrelsPerDay: reqInt(),
    lastRegistrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateCellPlan = defineCreateObjectAction({
  objectType: objCellPlan,
  apiName: "generate-cell-plan",
  displayName: "Generate Cell Plan",
  description: "Generates a cell plan describing what data would be written and where, without executing the write.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planDigest: reqStr(),
    targetCellCount: reqInt(),
    generatedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionQueueWriteEffect = defineCreateObjectAction({
  objectType: objWriteEffect,
  apiName: "queue-write-effect",
  displayName: "Queue Write Effect",
  description: "Queues a write effect record for downstream execution by an external executor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    effectDigest: reqStr(),
    effectPayload: reqStr(),
    queuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateAttestationGate = defineCreateObjectAction({
  objectType: objAttestationRecord,
  apiName: "validate-attestation-gate",
  displayName: "Validate Attestation Gate",
  description: "Validates whether all seven required attestations are satisfied before allowing effects.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    attestationDigest: reqStr(),
    gateSatisfied: reqBool(),
    issuedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "update-actor-manifest",
  displayName: "Update Actor Manifest",
  description: "Updates the descriptor snapshot reflecting the actor's declared requirements and pipelines.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestDigest: reqStr(),
    didIdentifier: reqStr(),
    pipelineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
