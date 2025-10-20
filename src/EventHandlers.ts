/*
 * Please refer to https://docs.envio.dev for a thorough guide on all Envio indexer features
 */
import {
  LendingHub,
  LendingHub_CollateralLiquidated,
  LendingHub_LoanOpened,
  LendingHub_LoanRepaid,
  LendingHub_PoolDeposited,
  LendingHub_PoolWithdrawn,
  LendingHub_RewardGiven,
} from "generated";

LendingHub.CollateralLiquidated.handler(async ({ event, context }) => {
  const entity: LendingHub_CollateralLiquidated = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    borrower: event.params.borrower,
    repayToken: event.params.repayToken,
    collateralToken: event.params.collateralToken,
    liquidator: event.params.liquidator,
    repayAmount: event.params.repayAmount,
    collateralSeized: event.params.collateralSeized,
    timestamp: event.params.timestamp,
  };

  context.LendingHub_CollateralLiquidated.set(entity);
});

LendingHub.LoanOpened.handler(async ({ event, context }) => {
  const entity: LendingHub_LoanOpened = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    principal: event.params.principal,
    rateBps: event.params.rateBps,
    timestamp: event.params.timestamp,
  };

  context.LendingHub_LoanOpened.set(entity);
});

LendingHub.LoanRepaid.handler(async ({ event, context }) => {
  const entity: LendingHub_LoanRepaid = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    remainingDebt: event.params.remainingDebt,
    timestamp: event.params.timestamp,
  };

  context.LendingHub_LoanRepaid.set(entity);
});

LendingHub.PoolDeposited.handler(async ({ event, context }) => {
  const entity: LendingHub_PoolDeposited = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    timestamp: event.params.timestamp,
  };

  context.LendingHub_PoolDeposited.set(entity);
});

LendingHub.PoolWithdrawn.handler(async ({ event, context }) => {
  const entity: LendingHub_PoolWithdrawn = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    amount: event.params.amount,
    interest: event.params.interest,
    totalOut: event.params.totalOut,
    timestamp: event.params.timestamp,
  };

  context.LendingHub_PoolWithdrawn.set(entity);
});

LendingHub.RewardGiven.handler(async ({ event, context }) => {
  const entity: LendingHub_RewardGiven = {
    id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
    user: event.params.user,
    token: event.params.token,
    rewardAmount: event.params.rewardAmount,
    timestamp: event.params.timestamp,
  };

  context.LendingHub_RewardGiven.set(entity);
});
