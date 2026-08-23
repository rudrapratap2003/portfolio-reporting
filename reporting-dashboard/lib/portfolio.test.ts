import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { generateClientStatement } from "./portfolio";

describe("portfolio engine", () => {
  it("builds a client statement from trades and cash balances", () => {
    const statement = generateClientStatement("arjun", "2026-08-19");
    assert.ok(statement.totalValue > 0);
    assert.ok(statement.holdings.length >= 1);
    assert.ok(statement.currencyBalances.USD >= 0 || statement.currencyBalances.USD === 0);
  });
});
