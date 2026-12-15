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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-cze-spcr under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by SP ČR for member enterprises.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    isEnforced: bool(),
    factId: str(),
    memberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHistoricalMilestone = defineObject({
  apiName: "HistoricalMilestone",
  displayName: "Historical Milestone",
  pluralDisplayName: "Historical Milestones",
  description: "A sourced historical event or founding fact about SP ČR, typically drawn from Wikipedia or Wikidata.",
  primaryKeyPropertyApiName: "milestoneId",
  titlePropertyApiName: "milestoneId",
  implementsInterfaces: interfaceMapping,
  properties: {
    milestoneId: str(),
    milestoneDescription: str(),
    eventYear: int(),
    sourceUrl: str(),
    isCorroborated: bool(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceFact = defineObject({
  apiName: "ComplianceFact",
  displayName: "Compliance Fact",
  pluralDisplayName: "Compliance Facts",
  description: "A machine-readable compliance assertion derived from association rules and historical context.",
  primaryKeyPropertyApiName: "factId",
  titlePropertyApiName: "factId",
  implementsInterfaces: interfaceMapping,
  properties: {
    factId: str(),
    factStatement: str(),
    confidenceScore: dbl(),
    lastVerified: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssociationMember = defineObject({
  apiName: "AssociationMember",
  displayName: "Association Member",
  pluralDisplayName: "Association Members",
  description: "An enterprise or organization that is a member of SP ČR.",
  primaryKeyPropertyApiName: "memberId",
  titlePropertyApiName: "memberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    memberId: str(),
    memberName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationSource = defineObject({
  apiName: "CitationSource",
  displayName: "Citation Source",
  pluralDisplayName: "Citation Sources",
  description: "An external reference (Wikipedia, Wikidata, official site) used to corroborate catalog entries.",
  primaryKeyPropertyApiName: "sourceId",
  titlePropertyApiName: "sourceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sourceId: str(),
    sourceUrl: str(),
    sourceType: str(),
    retrievedAt: ts(),
    isPrimary: bool(),
    milestoneId: str(),
    factId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleCoversMilestone = defineLink({
  apiName: "ruleCoversMilestone",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "coveredMilestones",
      displayName: "coveredMilestones",
      pluralDisplayName: "coveredMilestones",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHistoricalMilestone,
    metadata: {
      apiName: "coveringRules",
      displayName: "coveringRules",
      pluralDisplayName: "coveringRules",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMilestoneCitesSource = defineLink({
  apiName: "milestoneCitesSource",
  one: {
    object: objHistoricalMilestone,
    metadata: {
      apiName: "citedSources",
      displayName: "citedSources",
      pluralDisplayName: "citedSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationSource,
    metadata: {
      apiName: "citingMilestones",
      displayName: "citingMilestones",
      pluralDisplayName: "citingMilestones",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "milestoneId",
});

export const linkFactDerivedFromRule = defineLink({
  apiName: "factDerivedFromRule",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "derivedRules",
      displayName: "derivedRules",
      pluralDisplayName: "derivedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "derivedFacts",
      displayName: "derivedFacts",
      pluralDisplayName: "derivedFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objAssociationMember,
    metadata: {
      apiName: "subjectRules",
      displayName: "subjectRules",
      pluralDisplayName: "subjectRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "memberId",
});

export const linkFactVerifiedBySource = defineLink({
  apiName: "factVerifiedBySource",
  one: {
    object: objComplianceFact,
    metadata: {
      apiName: "verificationSources",
      displayName: "verificationSources",
      pluralDisplayName: "verificationSources",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCitationSource,
    metadata: {
      apiName: "verifiedFacts",
      displayName: "verifiedFacts",
      pluralDisplayName: "verifiedFacts",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "factId",
});

export const actionPublishIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "publish-industry-rule",
  displayName: "Publish Industry Rule",
  description: "Creates or updates an industry rule entry in the SP ČR catalog.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordHistoricalMilestone = defineCreateObjectAction({
  objectType: objHistoricalMilestone,
  apiName: "record-historical-milestone",
  displayName: "Record Historical Milestone",
  description: "Adds a new sourced historical event to the association history.",
  status: "active",
  parameterConfiguration: {
    milestoneId: reqStr(),
    milestoneDescription: reqStr(),
    eventYear: reqInt(),
    sourceUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyComplianceFact = defineCreateObjectAction({
  objectType: objComplianceFact,
  apiName: "verify-compliance-fact",
  displayName: "Verify Compliance Fact",
  description: "Marks a compliance fact as verified and records the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    factId: reqStr(),
    factStatement: reqStr(),
    confidenceScore: reqDbl(),
    lastVerified: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterAssociationMember = defineCreateObjectAction({
  objectType: objAssociationMember,
  apiName: "register-association-member",
  displayName: "Register Association Member",
  description: "Registers a new member enterprise in the SP ČR membership roster.",
  status: "active",
  parameterConfiguration: {
    memberId: reqStr(),
    memberName: reqStr(),
    membershipTier: reqStr(),
    joinedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttachCitationSource = defineCreateObjectAction({
  objectType: objCitationSource,
  apiName: "attach-citation-source",
  displayName: "Attach Citation Source",
  description: "Adds or updates an external citation source for corroboration.",
  status: "active",
  parameterConfiguration: {
    sourceId: reqStr(),
    sourceUrl: reqStr(),
    sourceType: reqStr(),
    retrievedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
