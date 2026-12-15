import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordHistoricalMilestone {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    eventYear: {
      displayName: 'EventYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCorroborated: {
      displayName: 'IsCorroborated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    milestoneDescription: {
      displayName: 'MilestoneDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    milestoneId: {
      displayName: 'MilestoneId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Adds a new sourced historical event to the association history.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventYear: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCorroborated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly milestoneDescription: ActionParam.PrimitiveType<'string'>;

    readonly milestoneId: ActionParam.PrimitiveType<'string'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly sourceUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new sourced historical event to the association history.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordHistoricalMilestone.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordHistoricalMilestone.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new sourced historical event to the association history.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"integer">} eventYear
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCorroborated]
 * @param {ActionParam.PrimitiveType<"string">} milestoneDescription
 * @param {ActionParam.PrimitiveType<"string">} milestoneId
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"string">} sourceUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordHistoricalMilestone extends ActionDefinition<recordHistoricalMilestone.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordHistoricalMilestone';
    description: 'Adds a new sourced historical event to the association history.';
    displayName: 'Record Historical Milestone';
    modifiedEntities: {
      HistoricalMilestone: {
        created: true;
        modified: false;
      };
    };
    parameters: recordHistoricalMilestone.ParamsDefinition;
    rid: 'ri.action.record-historical-milestone';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-historical-milestone';

    signatures: recordHistoricalMilestone.Signatures;
  };
  apiName: 'recordHistoricalMilestone';
  type: 'action';
  unsanitizedApiName: 'record-historical-milestone';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordHistoricalMilestone: recordHistoricalMilestone = {
  apiName: 'recordHistoricalMilestone',
  type: 'action',
  unsanitizedApiName: 'record-historical-milestone',
  osdkMetadata: $osdkMetadata,
};
