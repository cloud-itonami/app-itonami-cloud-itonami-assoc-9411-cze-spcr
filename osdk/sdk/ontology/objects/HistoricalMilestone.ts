import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndustryRule } from './IndustryRule.js';
import type { CitationSource } from './CitationSource.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace HistoricalMilestone {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'eventYear'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCorroborated'
    | 'milestoneDescription'
    | 'milestoneId'
    | 'ruleId'
    | 'sourceUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly citedSources: CitationSource.ObjectSet;
    readonly coveringRules: $SingleLinkAccessor<IndustryRule>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EventYear'
     */
    readonly eventYear: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCorroborated'
     */
    readonly isCorroborated: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MilestoneDescription'
     */
    readonly milestoneDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MilestoneId'
     */
    readonly milestoneId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RuleId'
     */
    readonly ruleId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<HistoricalMilestone, HistoricalMilestone.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HistoricalMilestone.Props = keyof HistoricalMilestone.Props,
  > = $Osdk.Instance<HistoricalMilestone, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof HistoricalMilestone.Props = keyof HistoricalMilestone.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface HistoricalMilestone extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'HistoricalMilestone';
  primaryKeyApiName: 'milestoneId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: HistoricalMilestone.ObjectSet;
    props: HistoricalMilestone.Props;
    linksType: HistoricalMilestone.Links;
    strictProps: HistoricalMilestone.StrictProps;
    requiredProps: 'milestoneId';
    apiName: 'HistoricalMilestone';
    description: 'A sourced historical event or founding fact about SP ČR, typically drawn from Wikipedia or Wikidata.';
    displayName: 'Historical Milestone';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      citedSources: $ObjectMetadata.Link<CitationSource, true>;
      coveringRules: $ObjectMetadata.Link<IndustryRule, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'milestoneId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EventYear'
       */
      eventYear: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCorroborated'
       */
      isCorroborated: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MilestoneDescription'
       */
      milestoneDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MilestoneId'
       */
      milestoneId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RuleId'
       */
      ruleId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.HistoricalMilestone';
    status: 'ACTIVE';
    titleProperty: 'milestoneId';
    type: 'object';
    visibility: undefined;
  };
}

export const HistoricalMilestone = {
  type: 'object',
  apiName: 'HistoricalMilestone',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'milestoneId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.HistoricalMilestone',
  },
} satisfies HistoricalMilestone & { internalDoNotUseMetadata: { rid: string } } as HistoricalMilestone;
