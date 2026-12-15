export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-cze-spcr" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.czechindustryassociationrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411CzeSp" as const;
export const ONTOLOGY_DISPLAY_NAME = "SP ČR Industry Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking self-regulatory rules, historical milestones, and compliance facts of the Confederation of Industry of the Czech Republic (SP ČR) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/czech-industry-association-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "HistoricalMilestone": "milestoneId",
  "ComplianceFact": "factId",
  "AssociationMember": "memberId",
  "CitationSource": "sourceId"
} as const;
export const ACTION_BINDINGS = {
  "publish-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "record-historical-milestone": {
    "objectType": "HistoricalMilestone",
    "primaryKey": "milestoneId"
  },
  "verify-compliance-fact": {
    "objectType": "ComplianceFact",
    "primaryKey": "factId"
  },
  "register-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "memberId"
  },
  "attach-citation-source": {
    "objectType": "CitationSource",
    "primaryKey": "sourceId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
