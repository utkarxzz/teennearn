// Release 2 sample-preview logic: browser-safe, no real trading or account data.
export const STARTING_COINS = 10_000;

export type Candle = { o: number; h: number; l: number; c: number };
export type Trade = { side: "BUY" | "SELL"; symbol: string; qty: number; price: number };
export type SimAccount = { cash: number; holdings: Record<string, number>; history: Trade[] };
export type TradeResult = { ok: true; account: SimAccount } | { ok: false; error: string };

export function newSimAccount(): SimAccount {
  return { cash: STARTING_COINS, holdings: {}, history: [] };
}

export function buy(account: SimAccount, symbol: string, price: number, qty: number): TradeResult {
  if (!Number.isInteger(qty) || qty <= 0) return { ok: false, error: "Choose at least one share." };
  const cost = price * qty;
  if (cost > account.cash) return { ok: false, error: "Not enough virtual coins for that trade." };
  return { ok: true, account: { cash: account.cash - cost, holdings: { ...account.holdings, [symbol]: (account.holdings[symbol] ?? 0) + qty }, history: [...account.history, { side: "BUY", symbol, qty, price }] } };
}

export function sell(account: SimAccount, symbol: string, price: number, qty: number): TradeResult {
  const held = account.holdings[symbol] ?? 0;
  if (!Number.isInteger(qty) || qty <= 0) return { ok: false, error: "Choose at least one share." };
  if (qty > held) return { ok: false, error: "You don’t hold that many shares." };
  const holdings = { ...account.holdings, [symbol]: held - qty };
  if (holdings[symbol] === 0) delete holdings[symbol];
  return { ok: true, account: { cash: account.cash + price * qty, holdings, history: [...account.history, { side: "SELL", symbol, qty, price }] } };
}

export function portfolioValue(account: SimAccount, prices: Record<string, number>) {
  return account.cash + Object.entries(account.holdings).reduce((sum, [symbol, qty]) => sum + qty * (prices[symbol] ?? 0), 0);
}

export function profitLoss(account: SimAccount, prices: Record<string, number>) {
  return portfolioValue(account, prices) - STARTING_COINS;
}

const series = (closes: number[], start: number): Candle[] => closes.map((c, i) => {
  const o = i === 0 ? start : closes[i - 1] ?? start;
  return { o, c, h: Math.max(o, c) + 2, l: Math.min(o, c) - 2 };
});

export const companies = [
  { symbol: "LEAF", name: "Leafy Lunchbox Co.", sector: "Healthy snacks", candles: series([40, 42, 41, 44, 46, 45, 48, 50, 49, 52], 38) },
  { symbol: "PIXL", name: "Pixel Pals Studio", sector: "Game design", candles: series([80, 78, 79, 75, 73, 74, 70, 69, 71, 68], 82) },
  { symbol: "SUNR", name: "SunRide Bikes", sector: "Clean transport", candles: series([60, 61, 59, 60, 62, 60, 61, 59, 60, 61], 60) },
];

export type Pattern = { id: string; name: string; meaning: string; candles: Candle[] };
export const patterns: Pattern[] = [
  { id: "hammer", name: "Hammer", meaning: "A long lower wick after a fall: sellers pushed down, buyers pushed back.", candles: [{ o: 60, h: 61, l: 54, c: 56 }, { o: 56, h: 57, l: 50, c: 52 }, { o: 50, h: 51.5, l: 40, c: 51 }] },
  { id: "engulfing", name: "Bullish Engulfing", meaning: "A rising candle fully covers the falling one before it.", candles: [{ o: 58, h: 59, l: 52, c: 54 }, { o: 54, h: 55, l: 49, c: 51 }, { o: 49, h: 60, l: 48, c: 58 }] },
  { id: "doji", name: "Doji", meaning: "Open and close are almost equal: buyers and sellers are undecided.", candles: [{ o: 50, h: 54, l: 49, c: 53 }, { o: 53, h: 56, l: 52, c: 55 }, { o: 55, h: 59, l: 51, c: 55.2 }] },
  { id: "star", name: "Shooting Star", meaning: "A long upper wick after a rise: the push higher faded.", candles: [{ o: 45, h: 49, l: 44, c: 48 }, { o: 48, h: 52, l: 47, c: 51 }, { o: 51, h: 61, l: 50, c: 52 }] },
  { id: "uptrend", name: "Uptrend", meaning: "Higher highs and higher lows over time.", candles: series([44, 46, 45, 48, 50, 49, 53], 42) },
  { id: "downtrend", name: "Downtrend", meaning: "Lower highs and lower lows over time.", candles: series([56, 54, 55, 51, 49, 50, 46], 58) },
  { id: "sideways", name: "Sideways range", meaning: "Price moves between a steady floor and ceiling.", candles: series([50, 53, 50, 53, 50, 53, 51], 51) },
  { id: "doubletop", name: "Double Top", meaning: "Two similar peaks with a dip between: rising momentum may be tiring.", candles: series([46, 52, 56, 51, 49, 53, 56, 50, 46], 42) },
];

export const decisionScenarios = [
  { symbol: "LEAF", prompt: "Steady higher highs and higher lows.", best: "BUY", explain: "An uptrend is a reason to look closer, not a guarantee. Size small and check the company story." },
  { symbol: "PIXL", prompt: "Lower highs, lower lows, no reversal sign yet.", best: "WAIT", explain: "Waiting for evidence is a valid choice. Patterns describe the past and can fail." },
  { symbol: "SUNR", prompt: "Choppy sideways range with no clear direction.", best: "SKIP", explain: "Not every chart needs a trade. Skipping protects your coins when the picture is unclear." },
] as const;

export type Challenge = { id: string; title: string; detail: string; reward: number; target: number; progress: number };
export const weeklyChallenges: Challenge[] = [
  { id: "w-lessons", title: "Five-lesson week", detail: "Complete 5 lessons this week", reward: 50, target: 5, progress: 5 },
  { id: "w-patterns", title: "Pattern spotter", detail: "Identify 3 candlestick patterns", reward: 40, target: 3, progress: 1 },
  { id: "w-budget", title: "Budget balancer", detail: "Win Budget Battle once", reward: 30, target: 1, progress: 0 },
];

export function claimChallenge(claimed: string[], challenge: Challenge) {
  if (claimed.includes(challenge.id) || challenge.progress < challenge.target) return { claimed, awarded: 0 };
  return { claimed: [...claimed, challenge.id], awarded: challenge.reward };
}

export const BUDGET_TOTAL = 500;
export const NEEDS_REQUIRED = 250;
export function budgetResult(needs: number, savings: number, wants: number) {
  const total = needs + savings + wants;
  if (total !== BUDGET_TOTAL) return { win: false, message: `Assign exactly ${BUDGET_TOTAL} coins (you have ${total}).` };
  if (needs < NEEDS_REQUIRED) return { win: false, message: `Needs come first: rent and food cost ${NEEDS_REQUIRED} coins.` };
  if (savings < BUDGET_TOTAL * 0.2) return { win: false, message: "Save at least 20% (100 coins) for future you." };
  return { win: true, message: "Balanced! Needs covered, savings set, and room for a want." };
}

export const certificates = [
  { name: "Finance Fundamentals", criteria: "Finish Money & Currency and Banks & Interest", done: 4, total: 12 },
  { name: "Budgeting Master", criteria: "Finish Saving & Budgeting and win Budget Battle 3 times", done: 2, total: 11 },
  { name: "Financial Literacy Achievement", criteria: "Finish all six Finance Academy chapters", done: 6, total: 38 },
];

export const academyChapters = [
  { title: "Banks & Interest", lessons: 6, lesson: "Interest is the price of using money. Save it, and the bank pays you; borrow it, and you pay the bank." },
  { title: "Profit & Loss", lessons: 6, lesson: "Profit is what’s left after costs. Sell lemonade for 30 coins with 20 coins of costs, and your profit is 10." },
  { title: "Investing Concepts", lessons: 7, lesson: "Investing means owning a small part of something that may grow. Spreading out, called diversifying, lowers risk." },
  { title: "Economics", lessons: 7, lesson: "When many people want something that’s scarce, its price tends to rise. That’s supply and demand." },
];

export const leaderboard = [
  { alias: "CleverOtter", xp: 2140 }, { alias: "BrightComet", xp: 1880 }, { alias: "QuietMaple", xp: 1510 }, { alias: "You (SwiftFalcon)", xp: 1240 }, { alias: "LuckyPebble", xp: 990 },
];

/** Next simulated candle: opens at the last close and moves at most `maxMove` (fraction) either way. rand in [0,1). */
export function nextCandle(prev: Candle, rand: () => number = Math.random, maxMove = 0.03): Candle {
  const o = prev.c;
  const c = Math.max(1, Math.round(o * (1 + (rand() * 2 - 1) * maxMove)));
  const h = Math.max(o, c) + Math.round(rand() * 2);
  const l = Math.max(1, Math.min(o, c) - Math.round(rand() * 2));
  return { o, h, l, c };
}
