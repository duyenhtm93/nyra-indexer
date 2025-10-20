import assert from "assert";
import { 
  TestHelpers,
  LendingHub_CollateralLiquidated
} from "generated";
const { MockDb, LendingHub } = TestHelpers;

describe("LendingHub contract CollateralLiquidated event tests", () => {
  // Create mock db
  const mockDb = MockDb.createMockDb();

  // Creating mock for LendingHub contract CollateralLiquidated event
  const event = LendingHub.CollateralLiquidated.createMockEvent({/* It mocks event fields with default values. You can overwrite them if you need */});

  it("LendingHub_CollateralLiquidated is created correctly", async () => {
    // Processing the event
    const mockDbUpdated = await LendingHub.CollateralLiquidated.processEvent({
      event,
      mockDb,
    });

    // Getting the actual entity from the mock database
    let actualLendingHubCollateralLiquidated = mockDbUpdated.entities.LendingHub_CollateralLiquidated.get(
      `${event.chainId}_${event.block.number}_${event.logIndex}`
    );

    // Creating the expected entity
    const expectedLendingHubCollateralLiquidated: LendingHub_CollateralLiquidated = {
      id: `${event.chainId}_${event.block.number}_${event.logIndex}`,
      borrower: event.params.borrower,
      repayToken: event.params.repayToken,
      collateralToken: event.params.collateralToken,
      liquidator: event.params.liquidator,
      repayAmount: event.params.repayAmount,
      collateralSeized: event.params.collateralSeized,
      timestamp: event.params.timestamp,
    };
    // Asserting that the entity in the mock database is the same as the expected entity
    assert.deepEqual(actualLendingHubCollateralLiquidated, expectedLendingHubCollateralLiquidated, "Actual LendingHubCollateralLiquidated should be the same as the expectedLendingHubCollateralLiquidated");
  });
});
