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
  description: "Common governed interface for cloud-itonami/app-itonami-oil-distribution under ADR-2608130100 and ADR-0093.",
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

export const objProductTerminal = defineObject({
  apiName: "ProductTerminal",
  displayName: "Product Terminal",
  pluralDisplayName: "Product Terminals",
  description: "A downstream facility where refined petroleum products are loaded for distribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    terminalCode: str(),
    capacityBpd: int(),
    commissionDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDistributionHub = defineObject({
  apiName: "DistributionHub",
  displayName: "Distribution Hub",
  pluralDisplayName: "Distribution Hubs",
  description: "An intermediate wholesale hub that receives product from terminals and routes it to downstream buyers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hubCode: str(),
    storageCapacityM3: int(),
    lastInventoryCheck: ts(),
    isLocked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationRecord = defineObject({
  apiName: "AttestationRecord",
  displayName: "Attestation Record",
  pluralDisplayName: "Attestation Records",
  description: "A signed attestation artifact required by the murakumo gate before any write effect is emitted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    attestationCount: int(),
    issuedAt: ts(),
    gatePassed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCellPlan = defineObject({
  apiName: "CellPlan",
  displayName: "Cell Plan",
  pluralDisplayName: "Cell Plans",
  description: "A declarative plan describing what records would be written and where, without executing the write.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planVersion: str(),
    targetPipeline: str(),
    estimatedRecordCount: int(),
    generatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "The JSON-LD descriptor that declares the actor's identity, requirements, and pipeline topology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actorName: str(),
    segmentDeclaration: str(),
    manifestSizeBytes: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWriteEffect = defineObject({
  apiName: "WriteEffect",
  displayName: "Write Effect",
  pluralDisplayName: "Write Effects",
  description: "A data-only effect record (mst/put-record) that describes a write operation but is not executed by this repository.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    effectOp: str(),
    payloadSizeBytes: int(),
    queuedAt: ts(),
    isExecuted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkTerminalServesHub = defineLink({
  apiName: "terminalServesHub",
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

export const linkHubReceivesEffect = defineLink({
  apiName: "hubReceivesEffect",
  one: {
    object: objDistributionHub,
    metadata: {
      apiName: "pendingEffects",
      displayName: "pendingEffects",
      pluralDisplayName: "pendingEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWriteEffect,
    metadata: {
      apiName: "sourceHub",
      displayName: "sourceHub",
      pluralDisplayName: "sourceHub",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestDeclaresPipeline = defineLink({
  apiName: "manifestDeclaresPipeline",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "declaredPlans",
      displayName: "declaredPlans",
      pluralDisplayName: "declaredPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCellPlan,
    metadata: {
      apiName: "declaringManifest",
      displayName: "declaringManifest",
      pluralDisplayName: "declaringManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAttestationGatesEffect = defineLink({
  apiName: "attestationGatesEffect",
  one: {
    object: objAttestationRecord,
    metadata: {
      apiName: "gatedEffects",
      displayName: "gatedEffects",
      pluralDisplayName: "gatedEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWriteEffect,
    metadata: {
      apiName: "gatingAttestation",
      displayName: "gatingAttestation",
      pluralDisplayName: "gatingAttestation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPlanTargetsTerminal = defineLink({
  apiName: "planTargetsTerminal",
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

export const actionRegisterProductTerminal = defineCreateObjectAction({
  objectType: objProductTerminal,
  apiName: "register-product-terminal",
  displayName: "Register Product Terminal",
  description: "Registers a new downstream product terminal into the distribution ontology.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    terminalCode: reqStr(),
    capacityBpd: reqInt(),
    commissionDate: reqTs(),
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
  description: "Checks whether all seven required attestations are present before allowing effect emission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    attestationCount: reqInt(),
    issuedAt: reqTs(),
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
  description: "Produces a declarative plan describing what records would be written and where.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planVersion: reqStr(),
    targetPipeline: reqStr(),
    estimatedRecordCount: reqInt(),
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
  description: "Queues a data-only write effect for downstream execution by an external executor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    effectOp: reqStr(),
    payloadSizeBytes: reqInt(),
    queuedAt: reqTs(),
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
  description: "Updates the JSON-LD descriptor snapshot with new pipeline or identity declarations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actorName: reqStr(),
    segmentDeclaration: reqStr(),
    manifestSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
