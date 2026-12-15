export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4663" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-466-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.buildingmaterialswholesale" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4663" as const;
export const ONTOLOGY_DISPLAY_NAME = "BuildMatTradeAdvisor Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4663 wholesale of construction materials, hardware, plumbing and heating equipment, covering building-order intake, regulatory verification, physical dispatch and invoice settl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/building-materials-wholesale-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BuildingOrder": "entityId",
  "CounterpartyRecord": "entityId",
  "MaterialBatch": "entityId",
  "InvoiceSettlement": "entityId",
  "RegulatoryCheck": "entityId",
  "DispatchLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-building-order": {
    "objectType": "BuildingOrder",
    "primaryKey": "entityId"
  },
  "screen-counterparty": {
    "objectType": "CounterpartyRecord",
    "primaryKey": "entityId"
  },
  "dispatch-material-batch": {
    "objectType": "MaterialBatch",
    "primaryKey": "entityId"
  },
  "settle-invoice": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "flag-regulatory-failure": {
    "objectType": "RegulatoryCheck",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
