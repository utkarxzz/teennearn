import { useEffect, useState } from "react";
import { useLearner } from "@/hooks/use-learner";
import { ArrowDownRight, ArrowUpRight, Award, BookOpen, CandlestickChart, Check, Coins, Gamepad2, LockKeyhole, RotateCcw, ShieldCheck, Trophy, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PageHeading, ProgressTrack } from "@/components/teenearn";
import { academyChapters, budgetResult, BUDGET_TOTAL, buy, certificates, claimChallenge, companies, decisionScenarios, leaderboard, newSimAccount, nextCandle, patterns, portfolioValue, profitLoss, sell, STARTING_COINS, weeklyChallenges, type Candle, type SimAccount } from "@/lib/release2";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export function CandleChart({ candles, label }: { candles: Candle[]; label: string }) {
  const hi = Math.max(...candles.map((c) => c.h)), lo = Math.min(...candles.map((c) => c.l));
  const w = 300, h = 140, step = w / candles.length, y = (v: number) => 8 + ((hi - v) / (hi - lo || 1)) * (h - 16);
  return <svg className="candle-chart" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{candles.map((c, i) => { const x = i * step + step / 2, up = c.c >= c.o; return <g key={i} className={up ? "candle-up" : "candle-down"}><line x1={x} x2={x} y1={y(c.h)} y2={y(c.l)} /><rect x={x - step * 0.3} width={step * 0.6} y={y(Math.max(c.o, c.c))} height={Math.max(2, Math.abs(y(c.o) - y(c.c)))} rx={1.5} /></g>; })}</svg>;
}

const SimNote = () => <div className="catalog-note"><ShieldCheck size={18} /><span>Simulation only · Fictional companies · Virtual coins with no cash value · Patterns describe the past and never guarantee what happens next.</span></div>;

export function TradeLab() {
  const { state, saveTrade } = useLearner();
  const account: SimAccount = state?.trade ?? newSimAccount();
  const setAccount = (a: SimAccount) => { void saveTrade(a); };
  const [market, setMarket] = useState<Record<string, Candle[]>>(() => Object.fromEntries(companies.map((c) => [c.symbol, c.candles])));
  const [live, setLive] = useState(true);
  useEffect(() => {
    if (!live) return;
    const t = setInterval(() => setMarket((m) => Object.fromEntries(Object.entries(m).map(([k, cs]) => [k, [...cs.slice(-19), nextCandle(cs.at(-1)!)]]))), 3000);
    return () => clearInterval(t);
  }, [live]);
  const [symbol, setSymbol] = useState(companies[0]!.symbol);
  const [qty, setQty] = useState(10);
  const [message, setMessage] = useState<string | null>(null);
  const [choices, setChoices] = useState<Record<string, string>>({});
  const company = companies.find((c) => c.symbol === symbol) ?? companies[0]!;
  const prices = Object.fromEntries(companies.map((c) => [c.symbol, market[c.symbol]?.at(-1)?.c ?? 0]));
  const price = prices[company.symbol] ?? 0;
  const pl = profitLoss(account, prices);
  const trade = (side: "BUY" | "SELL") => { const r = side === "BUY" ? buy(account, symbol, price, qty) : sell(account, symbol, price, qty); if (r.ok) { setAccount(r.account); setMessage(`${side === "BUY" ? "Bought" : "Sold"} ${qty} ${symbol} at ${price} coins.`); } else setMessage(r.error); };
  return <>
    <PageHeading eyebrow="MODULE 04 · TRADE LAB" title="Practice. Pause. Reflect." subtitle="A safe simulator with fictional companies and virtual coins."><Button variant="secondary" onClick={() => { setAccount(newSimAccount()); setMessage("Simulation reset to 10,000 coins."); }}><RotateCcw size={15} />Reset simulation</Button></PageHeading>
    <div className="stats-grid"><Stat icon={Wallet} label="Starting balance" value={fmt(STARTING_COINS)} /><Stat icon={Coins} label="Coins available" value={fmt(account.cash)} /><Stat icon={CandlestickChart} label="Portfolio value" value={fmt(portfolioValue(account, prices))} /><Stat icon={pl >= 0 ? ArrowUpRight : ArrowDownRight} label="Profit / loss" value={`${pl >= 0 ? "+" : ""}${fmt(pl)}`} /></div>
    <div className="progress-layout"><section>
      <div className="filter-tabs company-tabs" aria-label="Companies">{companies.map((c) => <Button key={c.symbol} variant="ghost" className={c.symbol === symbol ? "filter-tab selected" : "filter-tab"} onClick={() => setSymbol(c.symbol)}>{c.symbol}</Button>)}</div>
      <article className="panel"><div className="section-heading"><div><h2>{company.name}</h2><span className="quiet-label">{company.sector} · fictional</span><Button variant="ghost" size="sm" onClick={() => setLive(!live)} aria-pressed={live}>{live && <span className="live-dot" />}{live ? "Live market · Pause" : "Paused · Resume"}</Button></div><strong className="price">{price} <span>coins</span></strong></div><CandleChart candles={market[company.symbol] ?? company.candles} label={`${company.name} candlestick chart`} />
        <div className="trade-row"><label className="qty-field">Shares<input type="number" min={1} value={qty} onChange={(e) => setQty(Math.max(1, Math.floor(Number(e.target.value) || 1)))} /></label><Button onClick={() => trade("BUY")}>Buy</Button><Button variant="secondary" onClick={() => trade("SELL")}>Sell</Button></div>{message && <p className="trade-message" role="status">{message}</p>}</article>
      <div className="section-heading section-gap"><h2>BUY, WAIT or SKIP?</h2><span className="quiet-label">DECISION PRACTICE</span></div>
      {decisionScenarios.map((s) => <article className="panel scenario" key={s.symbol}><div><strong>{s.symbol}</strong><p>{s.prompt}</p></div><div className="quiz-options row">{(["BUY", "WAIT", "SKIP"] as const).map((o) => <Button key={o} size="sm" variant={choices[s.symbol] === o ? "secondary" : "outline"} onClick={() => setChoices({ ...choices, [s.symbol]: o })}>{o}</Button>)}</div>{choices[s.symbol] && <p className={choices[s.symbol] === s.best ? "answer-feedback correct" : "answer-feedback"}>{choices[s.symbol] === s.best ? "Thoughtful choice. " : `A stronger choice here is ${s.best}. `}{s.explain}</p>}</article>)}
    </section><aside>
      <section className="panel"><div className="section-heading"><h2>Your holdings</h2></div>{Object.keys(account.holdings).length === 0 ? <p className="muted-copy">No shares yet. Try a small practice trade.</p> : Object.entries(account.holdings).map(([s, q]) => <div className="list-row" key={s}><span>{s}</span><span>{q} × {prices[s]}</span></div>)}</section>
      <section className="panel"><div className="section-heading"><h2>Trade history</h2></div>{account.history.length === 0 ? <p className="muted-copy">Your practice trades will appear here.</p> : [...account.history].reverse().map((t, i) => <div className="list-row" key={i}><span className={t.side === "BUY" ? "text-primary" : "text-coral"}>{t.side} {t.symbol}</span><span>{t.qty} @ {t.price}</span></div>)}</section>
    </aside></div><SimNote /></>;
}

export function PatternLab() {
  const [index, setIndex] = useState(0);
  const [pick, setPick] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const p = patterns[index % patterns.length]!;
  const options = [p, ...patterns.filter((x) => x.id !== p.id).slice(index % 3, index % 3 + 2)].sort((a, b) => a.name.localeCompare(b.name));
  return <>
    <PageHeading eyebrow="MODULE 05 · CANDLESTICK PATTERN LAB" title="Read the story in the candles." subtitle="Learn eight classic shapes, then practice spotting them."><span className="release-tag">SCORE <span>{score} correct</span></span></PageHeading>
    <article className="panel practice"><span className="quiet-label">PRACTICE {index % patterns.length + 1} / {patterns.length}</span><h2>Which pattern is this?</h2><CandleChart candles={p.candles} label="Practice pattern chart" /><div className="quiz-options row">{options.map((o) => <Button key={o.id} variant={pick === o.id ? "secondary" : "outline"} disabled={pick !== null} onClick={() => { setPick(o.id); if (o.id === p.id) setScore(score + 1); }}>{o.name}</Button>)}</div>{pick && <><p className={pick === p.id ? "answer-feedback correct" : "answer-feedback"}>{pick === p.id ? "Correct! " : `This is a ${p.name}. `}{p.meaning}</p><Button onClick={() => { setIndex(index + 1); setPick(null); }}>Next chart</Button></>}</article>
    <div className="section-heading section-gap"><h2>Pattern guide</h2></div>
    <div className="catalog-grid">{patterns.map((x) => <article className="panel" key={x.id}><h3>{x.name}</h3><CandleChart candles={x.candles} label={`${x.name} example`} /><p className="muted-copy">{x.meaning}</p></article>)}</div><SimNote /></>;
}

export function Arcade() {
  const [needs, setNeeds] = useState(200), [savings, setSavings] = useState(100), [wants, setWants] = useState(200);
  const [result, setResult] = useState<ReturnType<typeof budgetResult> | null>(null);
  const [lesson, setLesson] = useState<(typeof academyChapters)[number] | null>(null);
  const slider = (label: string, value: number, set: (n: number) => void) => <label className="budget-slider"><span>{label}<strong>{value}</strong></span><input type="range" min={0} max={BUDGET_TOTAL} step={10} value={value} aria-label={label} onChange={(e) => { set(Number(e.target.value)); setResult(null); }} /></label>;
  return <>
    <PageHeading eyebrow="MODULES 02 & 03 · ACADEMY + MONEY ARCADE" title="Learn it. Then play it." subtitle="Four new Finance Academy chapters and your first money games."><span className="release-tag">RELEASE 02 <span>Finance depth</span></span></PageHeading>
    <div className="section-heading"><h2>New Finance Academy chapters</h2><span className="quiet-label">26 LESSONS</span></div>
    <div className="catalog-grid four">{academyChapters.map((c) => <article className="panel" key={c.title}><span className="icon-tile mint"><BookOpen size={20} /></span><h3>{c.title}</h3><p className="muted-copy">{c.lessons} lessons</p><Button variant="secondary" size="sm" onClick={() => setLesson(c)}>Preview lesson</Button></article>)}</div>
    <div className="section-heading section-gap"><h2>Budget Battle</h2><span className="quiet-label">LEVEL 1 · {BUDGET_TOTAL} COINS</span></div>
    <article className="panel"><p className="muted-copy">You get {BUDGET_TOTAL} coins this month. Cover needs (250), save at least 20%, and spend the rest on wants.</p>{slider("Needs", needs, setNeeds)}{slider("Savings", savings, setSavings)}{slider("Wants", wants, setWants)}<div className="trade-row"><span className="muted-copy">Assigned: {needs + savings + wants} / {BUDGET_TOTAL}</span><Button onClick={() => setResult(budgetResult(needs, savings, wants))}><Gamepad2 size={16} />Check my budget</Button></div>{result && <p className={result.win ? "answer-feedback correct" : "answer-feedback"} role="status">{result.message}</p>}</article>
    <div className="section-heading section-gap"><h2>Coming next in the arcade</h2></div>
    <div className="catalog-grid">{["Mini Shop Tycoon", "Startup Sprint", "Market Pattern Quest"].map((g) => <article className="panel locked" key={g}><LockKeyhole size={16} /><h3>{g}</h3><p className="muted-copy">Unlocks later in Release 2</p></article>)}</div>
    <Dialog open={lesson !== null} onOpenChange={(o) => !o && setLesson(null)}><DialogContent><span className="eyebrow">FINANCE ACADEMY · LESSON PREVIEW</span><DialogTitle>{lesson?.title}</DialogTitle><DialogDescription>{lesson?.lesson}</DialogDescription><small className="text-muted-foreground">Practice preview · Your sample progress won’t change.</small></DialogContent></Dialog></>;
}

export function Achievements() {
  const [claimed, setClaimed] = useState<string[]>([]);
  const [bonus, setBonus] = useState(0);
  const [optIn, setOptIn] = useState(false);
  return <>
    <PageHeading eyebrow="MODULES 12, 14 & 16" title="Celebrate the effort." subtitle="Weekly challenges, an opt-in leaderboard, and certificates."><span className="release-tag">CHALLENGE COINS <span>+{bonus}</span></span></PageHeading>
    <div className="progress-layout"><section>
      <div className="section-heading"><h2>Weekly challenges</h2><span className="quiet-label">RESETS MONDAY</span></div>
      {weeklyChallenges.map((c) => { const done = c.progress >= c.target, got = claimed.includes(c.id); return <article className="panel challenge" key={c.id}><div><h3>{c.title}</h3><p className="muted-copy">{c.detail} · {c.reward} virtual coins</p><ProgressTrack completed={c.progress} total={c.target} /><small className="muted-copy">{c.progress} / {c.target}</small></div><Button size="sm" variant={got ? "secondary" : "default"} disabled={!done || got} onClick={() => { const r = claimChallenge(claimed, c); setClaimed(r.claimed); setBonus(bonus + r.awarded); }}>{got ? <><Check size={14} />Claimed</> : done ? "Claim reward" : "In progress"}</Button></article>; })}
      <div className="section-heading section-gap"><h2>Certificates</h2><span className="quiet-label">PLATFORM-ISSUED</span></div>
      <div className="achievement-grid">{certificates.map((c) => <article key={c.name}><span className="icon-tile gold"><Award /></span><h3>{c.name}</h3><p>{c.criteria}</p><ProgressTrack completed={c.done} total={c.total} /><small className="muted-copy">{c.done} / {c.total} lessons</small></article>)}</div>
      <p className="muted-copy section-gap">TeenEarn certificates celebrate learning on the platform. They are not accredited qualifications.</p>
    </section><aside><section className="panel"><div className="section-heading"><h2><Trophy size={15} className="inline" /> Weekly leaderboard</h2></div>{optIn ? leaderboard.map((r, i) => <div className={`list-row ${r.alias.startsWith("You") ? "me" : ""}`} key={r.alias}><span>{i + 1}. {r.alias}</span><span>{fmt(r.xp)} XP</span></div>) : <p className="muted-copy">The leaderboard is optional. You’d appear under a nickname, never your real name.</p>}<Button variant="secondary" size="sm" className="section-gap" onClick={() => setOptIn(!optIn)}>{optIn ? "Leave leaderboard" : "Join with a nickname"}</Button></section></aside></div></>;
}

function Stat({ icon: Icon, label, value }: { icon: typeof Coins; label: string; value: string }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className="stat-icon mint"><Icon size={18} /></span></div><strong>{value}</strong><small>Virtual coins</small></article>;
}
