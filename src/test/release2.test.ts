import { describe, expect, it } from "vitest";
import { STARTING_COINS, newSimAccount, buy, sell, portfolioValue, claimChallenge, weeklyChallenges, budgetResult } from "@/lib/release2";

describe("Release 2 Trade Lab", () => {
  it("starts fresh accounts at exactly 10,000 virtual coins", () => {
    expect(STARTING_COINS).toBe(10000);
    expect(newSimAccount().cash).toBe(10000);
  });
  it("reconciles balances with trades", () => {
    const a = buy(newSimAccount(), "LEAF", 50, 10);
    if (!a.ok) throw new Error(a.error);
    expect(a.account.cash).toBe(9500);
    const b = sell(a.account, "LEAF", 60, 4);
    if (!b.ok) throw new Error(b.error);
    expect(b.account.cash).toBe(9740);
    expect(portfolioValue(b.account, { LEAF: 60 })).toBe(9740 + 360);
  });
  it("rejects overspending and selling unheld shares", () => {
    expect(buy(newSimAccount(), "LEAF", 50, 201).ok).toBe(false);
    expect(sell(newSimAccount(), "LEAF", 50, 1).ok).toBe(false);
  });
});

describe("Release 2 challenges and arcade", () => {
  it("never awards a challenge twice and only when complete", () => {
    const done = weeklyChallenges[0]!;
    const first = claimChallenge([], done);
    expect(first.awarded).toBe(50);
    expect(claimChallenge(first.claimed, done).awarded).toBe(0);
    expect(claimChallenge([], weeklyChallenges[1]!).awarded).toBe(0);
  });
  it("wins Budget Battle only with needs covered and 20% saved", () => {
    expect(budgetResult(250, 100, 150).win).toBe(true);
    expect(budgetResult(200, 150, 150).win).toBe(false);
    expect(budgetResult(300, 50, 150).win).toBe(false);
  });
});
