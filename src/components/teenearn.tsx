import { useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, ArrowRight, BookOpen, Bookmark, Bot, CandlestickChart, Download, Check, CheckCircle2, ChevronRight, CircleHelp, Coins, Flame, Gamepad2, Globe2, GraduationCap, LayoutDashboard, ListFilter, LockKeyhole, LogOut, Medal, Search, ShieldCheck, Sparkles, Target, TrendingUp, Trophy, UserRound, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { modules, completionPercent, lessons, topicProgress, nextLesson, currentStreak, learningLevel, weekActivity, type Lesson, type Module } from "@/lib/teenearn-data";
import { LearnerProvider, useLearner } from "@/hooks/use-learner";
import { lovable } from "@/integrations/lovable";
import { useInstallPrompt } from "@/hooks/use-install";
import wallet from "@/assets/money-wallet.png.asset.json";

const icons = { academy: GraduationCap, quiz: Zap, profile: UserRound, home: LayoutDashboard, guardian: ShieldCheck, admin: Users, language: Globe2, platform: Sparkles };
const today = () => new Date().toISOString().slice(0, 10);
const nav = [
  { name: "Dashboard", to: "/" as const, icon: LayoutDashboard },
  { name: "Module catalog", to: "/modules" as const, icon: BookOpen },
  { name: "My progress", to: "/progress" as const, icon: TrendingUp },
];
const release2 = [
  { name: "Academy & Arcade", to: "/arcade" as const, icon: Gamepad2 },
  { name: "Trade Lab", to: "/trade-lab" as const, icon: CandlestickChart },
  { name: "Pattern Lab", to: "/pattern-lab" as const, icon: Sparkles },
  { name: "Challenges", to: "/achievements" as const, icon: Trophy },
  { name: "Bitnoir AI", to: "/tutor" as const, icon: Bot },
];
export const CREDIT = "Created by Manjari Rajpoot, age 13";

export function TeenEarnShell({ children }: { children: ReactNode }) {
  return <LearnerProvider><ShellInner>{children}</ShellInner></LearnerProvider>;
}

function GoogleButton() {
  const [error, setError] = useState<string | null>(null);
  return <><Button type="button" className="google-button" onClick={async () => { setError(null); const r = await lovable.auth.signInWithOAuth("google", { redirect_uri: window.location.origin }); if (r.error) setError("Google sign-in didn’t finish. Please try again."); }}><svg aria-hidden="true" width="18" height="18" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>Continue with Google</Button>{error && <p className="answer-feedback" role="alert">{error}</p>}</>;
}

function SignInScreen() {
  return <div className="signin-screen"><div className="signin-card"><span className="brand-symbol"><TrendingUp size={22} /></span><h1>Teen<span className="text-primary">Earn</span></h1><p className="eyebrow">THINK · LEARN · EARN</p><p className="muted-copy">Learn money skills one small step at a time. Sign in with your Gmail account to save your lessons, XP and virtual coins.</p><GoogleButton /><div className="privacy-line"><ShieldCheck size={16} />Virtual rewards only · No real money</div><small className="muted-copy">{CREDIT}</small></div></div>;
}

function ShellInner({ children }: { children: ReactNode }) {
  const { status, name, avatar, state, signOut } = useLearner();
  const [help, setHelp] = useState(false);
  const location = useLocation();
  if (status === "loading") return <div className="signin-screen"><p className="muted-copy">Loading TeenEarn…</p></div>;
  if (status === "signedOut") return <SignInScreen />;
  const initial = name.charAt(0).toUpperCase() || "L";
  const link = ({ name: label, to, icon: Icon }: (typeof nav)[number] | (typeof release2)[number]) => <Button key={to} variant="ghost" asChild><Link to={to} search={to === "/modules" ? { q: "", filter: "all" } : undefined} className={location.pathname === to ? "nav-link active" : "nav-link"}><Icon size={19} />{label}{location.pathname === to && <span className="active-dot" />}</Link></Button>;
  const Avatar = ({ small = false }: { small?: boolean }) => avatar ? <img className={small ? "avatar small" : "avatar"} src={avatar} alt="" referrerPolicy="no-referrer" /> : <span className={small ? "avatar small" : "avatar"}>{initial}</span>;
  return <>
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand"><span className="brand-symbol"><TrendingUp size={22} /></span><span>Teen<span className="text-primary">Earn</span><small>THINK · LEARN · EARN</small></span></Link>
        <div className="nav-label">YOUR LEARNING SPACE</div>
        <nav className="main-nav">{nav.map(link)}</nav>
        <div className="nav-label nav-spacer">LEARN & PLAY</div>
        <nav className="main-nav">{release2.map(link)}</nav>
        <div className="nav-label nav-spacer">YOUR COLLECTION</div>
        <Button variant="ghost" asChild><Link to="/modules" search={{ q: "", filter: "saved" }} className="nav-link"><Bookmark size={19} />Saved modules<span className="nav-count">{state?.savedModules.length ?? 0}</span></Link></Button>
        <div className="sidebar-bottom"><InstallButton /><Button variant="ghost" className="nav-link" onClick={() => setHelp(true)}><CircleHelp size={19} />Help & safety</Button><Button variant="ghost" className="nav-link" onClick={() => signOut()}><LogOut size={19} />Sign out</Button><div className="learner-account"><Avatar /><div>{name}<small>Level {learningLevel(state?.xp ?? 0)}</small></div></div></div>
      </aside>
      <div className="main-shell"><header className="topbar"><span className="breadcrumb">Your learning space <ChevronRight size={14} /><strong>{[...nav, ...release2].find((item) => item.to === location.pathname)?.name ?? "Dashboard"}</strong></span><div className="topbar-actions"><span className="sample-tag"><Coins size={14} />{state?.coins ?? 0} coins</span><span className="language-tag"><Globe2 size={15} /> EN</span><Avatar small /></div></header><main className="main-content">{state ? children : <p className="muted-copy">Loading your progress…</p>}</main><footer className="app-footer"><span>{CREDIT}</span><span><ShieldCheck size={13} />Virtual rewards only · No real-money trading</span></footer></div>
    </div>
    <Dialog open={help} onOpenChange={setHelp}><DialogContent><DialogTitle>Learning, with peace of mind</DialogTitle><DialogDescription>TeenEarn is an educational learning space.</DialogDescription><p className="text-sm text-muted-foreground">Your lessons, XP and coins are saved to your account. Coins are virtual and have no cash value. Your profile is private to you.</p><div className="privacy-line"><ShieldCheck size={20} />{CREDIT}</div></DialogContent></Dialog>
  </>;
}

export function PageHeading({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: string; children?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>;
}

export function ProgressTrack({ completed, total }: { completed: number; total: number }) {
  return <progress className="progress-track" max={total || 1} value={completed} aria-label={`${completed} of ${total} complete`} />;
}

export function LessonDialog({ lesson, onOpenChange }: { lesson: Lesson | null; onOpenChange: (open: boolean) => void }) {
  const { completeLesson, state } = useLearner();
  const [answer, setAnswer] = useState<string | null>(null);
  const [reward, setReward] = useState<string | null>(null);
  const done = lesson ? state?.completedLessons.includes(lesson.id) : false;
  const close = (open: boolean) => { if (!open) { setAnswer(null); setReward(null); } onOpenChange(open); };
  return <Dialog open={lesson !== null} onOpenChange={close}><DialogContent>{lesson && <><span className="eyebrow">FINANCE ACADEMY · {lesson.topic.toUpperCase()}</span><DialogTitle>{lesson.title}</DialogTitle><DialogDescription>{lesson.body}</DialogDescription><h3 className="font-semibold">{lesson.question}</h3><div className="quiz-options">{lesson.options.map((option) => <Button variant={answer === option ? "secondary" : "outline"} key={option} onClick={async () => { setAnswer(option); if (option === lesson.answer && !done) { const awarded = await completeLesson(lesson.id); setReward(awarded ? "Lesson complete! +20 XP and +10 coins." : null); } }}>{option}{answer === option && <Check size={16} />}</Button>)}</div>{answer && <div className={answer === lesson.answer ? "answer-feedback correct" : "answer-feedback"}>{answer === lesson.answer ? `Exactly! ${lesson.why}` : "Not quite. Try another answer."}</div>}{reward && <p className="trade-message" role="status">{reward}</p>}{done && !reward && <small className="text-muted-foreground">You’ve already completed this lesson.</small>}</>}</DialogContent></Dialog>;
}

export function Dashboard() {
  const { name, state } = useLearner();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  if (!state) return null;
  const completed = state.completedLessons;
  const next = nextLesson(completed);
  const streak = currentStreak(state.activeDays, today());
  const progress = topicProgress(completed);
  const startedTopics = progress.filter((t) => t.completed > 0).length;
  const firstName = name.split(" ")[0] ?? name;
  const missionsDone = 1 + (completed.length > 0 ? 1 : 0) + (state.patternsSpotted > 0 ? 1 : 0);
  return <>
    <PageHeading eyebrow="LET’S MAKE TODAY COUNT" title={`Hey ${firstName}, keep growing. ✨`} subtitle="A little learning today. A little more confidence tomorrow." />
    <div className="stats-grid">
      <Stat icon={Zap} tone="mint" label="Total XP" value={state.xp.toLocaleString("en-US")} detail={`Learning level ${learningLevel(state.xp)}`} />
      <Stat icon={Coins} tone="gold" label="Virtual wallet" value={state.coins.toLocaleString("en-US")} detail="Coins earned by learning" />
      <Stat icon={Flame} tone="coral" label="Learning streak" value={`${streak} day${streak === 1 ? "" : "s"}`} detail="One day at a time" />
      <Stat icon={CheckCircle2} tone="blue" label="Lessons completed" value={`${completed.length}`} detail={`Across ${startedTopics} learning topic${startedTopics === 1 ? "" : "s"}`} />
    </div>
    <div className="dashboard-columns"><div className="dashboard-primary">
      <div className="section-heading"><h2>{completed.length ? "Pick up where you left off" : "Start your first lesson"}</h2><span className="quiet-label">YOUR NEXT SMALL STEP</span></div>
      <article className="featured-lesson"><img src={wallet.url} alt="Mint wallet with golden coins and a banknote" /><div className="featured-copy"><span className="lesson-tag"><GraduationCap size={15} /> FINANCE ACADEMY</span><h2>Good habits.<br />Better money moves.</h2><p>{next ? next.title : "You’ve finished every lesson!"}</p>{next && <div className="lesson-meta"><span>{next.topic}</span><span>·</span><span>3 min</span></div>}{next && <Button onClick={() => setLesson(next)}>{completed.length ? "Continue learning" : "Start learning"} <ArrowRight size={16} /></Button>}</div><span className="featured-number">{String(completed.length).padStart(2, "0")} / {String(lessons.length).padStart(2, "0")}</span></article>
      <div className="section-heading"><h2>Your learning path</h2><Button variant="link" asChild><Link to="/progress">View progress <ArrowUpRight /></Link></Button></div>
      <div className="learning-paths">{progress.slice(0, 2).map((item, i) => <article className="path-card" key={item.topic}><div className={`icon-tile ${i ? "gold" : "mint"}`}><GraduationCap size={23} /></div><div className="path-body"><span className="quiet-label">FINANCE ACADEMY</span><h3>{item.topic}</h3><div className="path-progress"><ProgressTrack completed={item.completed} total={item.total} /><span>{completionPercent(item.completed, item.total)}%</span></div><small>{item.completed} of {item.total} lessons completed</small></div>{item.next && <Button variant="ghost" size="icon" aria-label={`Open ${item.topic}`} onClick={() => setLesson(item.next)}><ArrowRight /></Button>}</article>)}</div>
      <div className="section-heading"><h2>Explore your possibilities</h2><Button variant="link" asChild><Link to="/modules" search={{ q: "", filter: "all" }}>All modules <ArrowUpRight /></Link></Button></div>
      <div className="explore-grid">{modules.filter((module) => ["02", "14", "15"].includes(module.id)).map((module) => <ModuleCard key={module.id} module={module} compact />)}</div>
    </div><aside className="dashboard-secondary">
      <section className="missions-section"><div className="section-heading"><h2>Daily missions</h2><span className="mission-count">{missionsDone} / 3</span></div><p className="section-subtitle">A little momentum goes a long way.</p><Mission done title="Show up for yourself" detail="Visit your learning dashboard" /><Mission done={completed.length > 0} title="Learn something new" detail="Complete a lesson" onClick={() => next && setLesson(next)} /><Mission done={state.patternsSpotted > 0} title="Spot a chart pattern" detail="Try the Pattern Lab" to="/pattern-lab" /></section>
      <ActivityChart />
      <section className="milestone-section"><span className="medal-symbol"><Medal size={32} /></span><div className="eyebrow">YOUR NEXT MILESTONE</div><h3>Money Explorer</h3><p>Complete Money & Currency</p><ProgressTrack completed={progress[0]?.completed ?? 0} total={progress[0]?.total ?? 1} /><div className="milestone-caption"><span>{progress[0]?.completed ?? 0} / {progress[0]?.total ?? 0} lessons</span></div></section>
    </aside></div><LessonDialog lesson={lesson} onOpenChange={(open) => !open && setLesson(null)} />
  </>;
}

function Stat({ icon: Icon, tone, label, value, detail }: { icon: typeof Zap; tone: string; label: string; value: string; detail: string }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18} /></span></div><strong>{value}</strong><small>{detail}</small></article>;
}

function Mission({ done = false, title, detail, onClick, to }: { done?: boolean; title: string; detail: string; onClick?: () => void; to?: "/pattern-lab" }) {
  return <div className={`mission ${done ? "done" : ""}`}><span className="mission-check">{done ? <Check size={14} /> : <Target size={15} />}</span><div><strong>{title}</strong><small>{detail}</small></div>{!done && (to ? <Button variant="ghost" size="icon" asChild aria-label={title}><Link to={to}><ChevronRight /></Link></Button> : <Button variant="ghost" size="icon" onClick={onClick} aria-label={title}><ChevronRight /></Button>)}</div>;
}

export function ActivityChart() {
  const { state } = useLearner();
  const week = weekActivity(state?.activeDays ?? [], today());
  const days = week.filter((d) => d.active).length;
  return <section className="activity-section"><div className="section-heading"><h2>Learning activity</h2><span className="quiet-label">LAST 7 DAYS</span></div><div className="activity-summary"><strong>{days} <span>active day{days === 1 ? "" : "s"}</span></strong></div><div className="bar-chart">{week.map((d) => <div className="bar-column" key={d.key}><div className={`activity-bar ${d.active ? "bar-75 highlight" : "bar-18"}`} /><span>{d.label}</span></div>)}</div></section>;
}

export function ModuleCard({ module, compact = false }: { module: Module; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const { state, toggleSaved } = useLearner();
  const saved = state?.savedModules ?? [];
  const Icon = icons[module.icon];
  return <><article className={`module-card ${compact ? "compact" : ""}`}><div className="module-top"><span className={`icon-tile ${module.tone}`}><Icon size={24} /></span><Button variant="ghost" size="icon" aria-label={`${saved.includes(module.id) ? "Unsave" : "Save"} ${module.name}`} aria-pressed={saved.includes(module.id)} onClick={() => toggleSaved(module.id)}><Bookmark className={saved.includes(module.id) ? "saved-icon" : ""} size={17} /></Button></div><span className="module-number">MODULE {module.id} <span>· {module.category}</span></span><h3>{module.name}</h3><p>{module.description}</p>{!compact && <ul className="module-topics">{module.topics.slice(0, 2).map((topic) => <li key={topic}><Check size={13} />{topic}</li>)}</ul>}<div className="module-bottom"><span>{module.category === "Platform" ? "Platform foundation" : "Learner experience"}</span><Button variant="ghost" size="icon" aria-label={`View ${module.name}`} onClick={() => setOpen(true)}><ArrowUpRight size={18} /></Button></div></article><Dialog open={open} onOpenChange={setOpen}><DialogContent><span className={`icon-tile ${module.tone}`}><Icon size={24} /></span><span className="eyebrow">MODULE {module.id}</span><DialogTitle>{module.name}</DialogTitle><DialogDescription>{module.description}</DialogDescription><ul className="detail-topics">{module.topics.map((topic) => <li key={topic}><CheckCircle2 size={16} />{topic}</li>)}</ul>{module.category === "Platform" && <div className="privacy-line"><LockKeyhole size={17} />Planned foundation · Not available yet</div>}<Button variant="secondary" onClick={() => toggleSaved(module.id)}><Bookmark size={16} />{saved.includes(module.id) ? "Remove from saved" : "Save module"}</Button></DialogContent></Dialog></>;
}

export function ProgressPage() {
  const { state } = useLearner();
  const [lesson, setLesson] = useState<Lesson | null>(null);
  if (!state) return null;
  const completed = state.completedLessons;
  const streak = currentStreak(state.activeDays, today());
  const achievements = [
    { earned: completed.length >= 1, title: "First steps", detail: "Complete your first lesson", icon: Sparkles, tone: "gold" },
    { earned: streak >= 5, title: "Finding your rhythm", detail: "Learn five days in a row", icon: Flame, tone: "coral" },
    { earned: completed.length >= 10, title: "Ten and counting", detail: "Complete ten lessons", icon: Medal, tone: "blue" },
  ];
  return <><PageHeading eyebrow="EVERY SMALL STEP ADDS UP" title="Look how far you’ve come." subtitle="Your learning, your pace. Here’s your journey so far." /><div className="stats-grid"><Stat icon={GraduationCap} tone="mint" label="Lessons completed" value={`${completed.length} / ${lessons.length}`} detail="Across your learning topics" /><Stat icon={Zap} tone="gold" label="Total XP" value={state.xp.toLocaleString("en-US")} detail={`Learning level ${learningLevel(state.xp)}`} /><Stat icon={Flame} tone="coral" label="Current streak" value={`${streak} day${streak === 1 ? "" : "s"}`} detail="Keep the momentum going" /><Stat icon={Medal} tone="blue" label="Achievements" value={`${achievements.filter((a) => a.earned).length}`} detail="Small wins worth celebrating" /></div><div className="progress-layout"><section><div className="section-heading"><h2>Topic progress</h2><span className="quiet-label">FINANCE ACADEMY</span></div>{topicProgress(completed).map((item) => <article className="topic-progress" key={item.topic}><div className="icon-tile mint"><GraduationCap /></div><div><h3>{item.topic}</h3><p>{item.next ? `Next: ${item.next.title}` : "Topic complete!"}</p><ProgressTrack completed={item.completed} total={item.total} /><small>{item.completed} of {item.total} lessons · {completionPercent(item.completed, item.total)}% complete</small></div>{item.next && <Button variant="ghost" size="icon" aria-label={`Open ${item.topic}`} onClick={() => setLesson(item.next)}><ArrowRight /></Button>}</article>)}<div className="section-heading"><h2>Achievements</h2></div><div className="achievement-grid">{achievements.map(({ earned, title, detail, icon: Icon, tone }) => <article key={title} className={earned ? "" : "locked"}><span className={`icon-tile ${tone}`}><Icon /></span><h3>{title}</h3><p>{detail}</p>{earned ? <span className="earned-badge"><Check size={12} />Earned</span> : <span className="muted-copy">Not yet</span>}</article>)}</div></section><aside><ActivityChart /><div className="level-section"><span className="eyebrow">YOUR LEARNING LEVEL</span><strong>{String(learningLevel(state.xp)).padStart(2, "0")}</strong><h3>{100 - (state.xp % 100)} XP to the next level</h3><p>Keep asking questions. Keep discovering.</p><span className="privacy-line"><LockKeyhole size={16} />Your progress is private.</span></div></aside></div><LessonDialog lesson={lesson} onOpenChange={(open) => !open && setLesson(null)} /></>;
}

export function CatalogView({ query, filter, onChange }: { query: string; filter: string; onChange: (q: string, filter: string) => void }) {
  const { state } = useLearner();
  const saved = state?.savedModules ?? [];
  const visible = modules.filter((module) => (filter === "all" || module.category.toLowerCase() === filter || (filter === "saved" && saved.includes(module.id))) && `${module.name} ${module.description} ${module.topics.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <><PageHeading eyebrow="BUILD YOUR FOUNDATION" title="A world of small beginnings." subtitle="Explore the modules in TeenEarn’s first release." /><div className="catalog-toolbar"><div className="filter-tabs" aria-label="Module filters">{["all", "learning", "platform", "saved"].map((item) => <Button key={item} variant="ghost" className={filter === item ? "filter-tab selected" : "filter-tab"} onClick={() => onChange(query, item)}>{item === "all" ? "All modules" : item === "learning" ? "Learning" : item === "platform" ? "Platform" : "Saved"}{item === "saved" && <span>{saved.length}</span>}</Button>)}</div><label className="search-field"><Search size={17} /><input aria-label="Search modules" placeholder="Find your next step…" value={query} onChange={(event) => onChange(event.target.value, filter)} /></label></div><div className="catalog-result-label"><span>{visible.length} modules</span><span><ListFilter size={13} />Release 1</span></div><div className="catalog-grid">{visible.map((module) => <ModuleCard key={module.id} module={module} />)}</div>{visible.length === 0 && <div className="empty-state"><Search size={30} /><h2>No modules found</h2><p>Try another topic or explore all modules.</p><Button variant="secondary" onClick={() => onChange("", "all")}>Clear filters <ArrowRight /></Button></div>}</>;
}

function InstallButton() {
  const { canInstall, installed, install, ios } = useInstallPrompt();
  const [tip, setTip] = useState(false);
  if (installed) return null;
  return <><Button variant="ghost" className="nav-link" onClick={() => (canInstall ? install() : setTip(true))}><Download size={19} />Install app</Button><Dialog open={tip} onOpenChange={setTip}><DialogContent><DialogTitle>Install TeenEarn</DialogTitle><DialogDescription>Add TeenEarn to your home screen to open it like an app.</DialogDescription><p className="text-sm text-muted-foreground">{ios ? "On iPhone or iPad: tap the Share button in Safari, then “Add to Home Screen”." : "Open the published app in Chrome or Edge, then choose “Install app” from the browser menu. (Installing isn’t available inside the editor preview.)"}</p></DialogContent></Dialog></>;
}
