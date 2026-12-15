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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4663 under ADR-2608130100 and ADR-0093.",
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

export const objBuildingOrder = defineObject({
  apiName: "BuildingOrder",
  displayName: "Building Order",
  pluralDisplayName: "Building Orders",
  description: "A building-materials order received from a construction project, specifying materials, quantities, delivery windows and jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    jurisdictionCode: str(),
    totalAmount: dbl(),
    requestedDeliveryDate: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyRecord = defineObject({
  apiName: "CounterpartyRecord",
  displayName: "Counterparty Record",
  pluralDisplayName: "Counterparty Records",
  description: "A trading counterparty (buyer or supplier) with credit, sanctions and potable-water-product certification status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    counterpartyName: str(),
    creditScore: int(),
    sanctionsCleared: bool(),
    leadFreeCertified: bool(),
    lastScreeningDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialBatch = defineObject({
  apiName: "MaterialBatch",
  displayName: "Material Batch",
  pluralDisplayName: "Material Batchs",
  description: "A physical batch of construction materials, hardware, plumbing fixtures or heating equipment tracked through dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    materialCategory: str(),
    quantity: int(),
    certificationExpiry: ts(),
    isDispatched: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "An invoice issued against a building order, tracking payment status and settlement lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    amountDue: dbl(),
    paymentStatus: str(),
    issuedDate: ts(),
    isSettled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryCheck = defineObject({
  apiName: "RegulatoryCheck",
  displayName: "Regulatory Check",
  pluralDisplayName: "Regulatory Checks",
  description: "A per-jurisdiction regulatory verification event covering potable-water-product, sanctions and contract-on-file requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkType: str(),
    jurisdictionCode: str(),
    result: str(),
    checkedAt: ts(),
    isBlocking: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchLog = defineObject({
  apiName: "DispatchLog",
  displayName: "Dispatch Log",
  pluralDisplayName: "Dispatch Logs",
  description: "A physical dispatch event recording shipment of material batches to a counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    shipmentId: str(),
    carrierName: str(),
    dispatchedAt: ts(),
    estimatedArrival: ts(),
    isDelivered: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderContainsBatch = defineLink({
  apiName: "orderContainsBatch",
  one: {
    object: objBuildingOrder,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialBatch,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderBilledByInvoice = defineLink({
  apiName: "orderBilledByInvoice",
  one: {
    object: objBuildingOrder,
    metadata: {
      apiName: "invoices",
      displayName: "invoices",
      pluralDisplayName: "invoices",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartyOrderedBy = defineLink({
  apiName: "counterpartyOrderedBy",
  one: {
    object: objCounterpartyRecord,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildingOrder,
    metadata: {
      apiName: "counterparties",
      displayName: "counterparties",
      pluralDisplayName: "counterparties",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchShippedVia = defineLink({
  apiName: "batchShippedVia",
  one: {
    object: objMaterialBatch,
    metadata: {
      apiName: "dispatchLogs",
      displayName: "dispatchLogs",
      pluralDisplayName: "dispatchLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchLog,
    metadata: {
      apiName: "batches",
      displayName: "batches",
      pluralDisplayName: "batches",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCounterpartyVerifiedBy = defineLink({
  apiName: "counterpartyVerifiedBy",
  one: {
    object: objCounterpartyRecord,
    metadata: {
      apiName: "regulatoryChecks",
      displayName: "regulatoryChecks",
      pluralDisplayName: "regulatoryChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryCheck,
    metadata: {
      apiName: "counterparties",
      displayName: "counterparties",
      pluralDisplayName: "counterparties",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionApproveBuildingOrder = defineCreateObjectAction({
  objectType: objBuildingOrder,
  apiName: "approve-building-order",
  displayName: "Approve Building Order",
  description: "Approves a building order after all regulatory checks have passed and counterparty credit is within threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    jurisdictionCode: reqStr(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScreenCounterparty = defineCreateObjectAction({
  objectType: objCounterpartyRecord,
  apiName: "screen-counterparty",
  displayName: "Screen Counterparty",
  description: "Executes sanctions screening and potable-water-product certification verification for a counterparty.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    counterpartyName: reqStr(),
    creditScore: reqInt(),
    sanctionsCleared: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchMaterialBatch = defineCreateObjectAction({
  objectType: objMaterialBatch,
  apiName: "dispatch-material-batch",
  displayName: "Dispatch Material Batch",
  description: "Initiates physical dispatch of a material batch, creating a dispatch log and updating batch status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    materialCategory: reqStr(),
    quantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoice = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice",
  displayName: "Settle Invoice",
  description: "Records payment against an invoice and transitions settlement status to settled.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    amountDue: reqDbl(),
    paymentStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryFailure = defineCreateObjectAction({
  objectType: objRegulatoryCheck,
  apiName: "flag-regulatory-failure",
  displayName: "Flag Regulatory Failure",
  description: "Marks a regulatory check as failed and blocks downstream order processing for the associated jurisdiction.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkType: reqStr(),
    jurisdictionCode: reqStr(),
    result: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
