import { createContext, useContext, useState, type ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { CandlestickChart, Gamepad2, Trophy, ArrowUpRight, ArrowRight, BookOpen, Bookmark, Check, CheckCircle2, ChevronRight, CircleHelp, Coins, Flame, Globe2, GraduationCap, LayoutDashboard, ListFilter, LockKeyhole, Medal, Search, ShieldCheck, Sparkles, Target, TrendingUp, UserRound, Users, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { modules, learningProgress, completionPercent, sampleActivity, type Module } from "@/lib/teenearn-data";
import wallet from "@/assets/money-wallet.png.asset.json";

const icons = { academy: GraduationCap, quiz: Zap, profile: UserRound, home: LayoutDashboard, guardian: ShieldCheck, admin: Users, language: Globe2, platform: Sparkles };
const SavedContext = createContext<{ saved: string[]; toggle: (id: string) => void }>({ saved: [], toggle: () => {} });
export const useSavedModules = () => useContext(SavedContext);

export function TeenEarnShell({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(["02"]);
  const [help, setHelp] = useState(false);
  const location = useLocation();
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
  ];
  return <SavedContext.Provider value={{ saved, toggle: (id) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]) }}>
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand"><span className="brand-symbol"><TrendingUp size={22} /></span><span>Teen<span className="text-primary">Earn</span><small>THINK · LEARN · EARN</small></span></Link>
        <div className="nav-label">YOUR LEARNING SPACE</div>
        <nav className="main-nav">{nav.map(({ name, to, icon: Icon }) => <Button key={to} variant="ghost" asChild><Link to={to} search={to === "/modules" ? { q: "", filter: "all" } : {}} className={location.pathname === to ? "nav-link active" : "nav-link"}><Icon size={19} />{name}{location.pathname === to && <span className="active-dot" />}</Link></Button>)}</nav>
        <div className="nav-label nav-spacer">RELEASE 2 PREVIEW</div>
        <nav className="main-nav">{release2.map(({ name, to, icon: Icon }) => <Button key={to} variant="ghost" asChild><Link to={to} className={location.pathname === to ? "nav-link active" : "nav-link"}><Icon size={19} />{name}{location.pathname === to && <span className="active-dot" />}</Link></Button>)}</nav>
        <div className="nav-label nav-spacer">YOUR COLLECTION</div>
        <Button variant="ghost" asChild><Link to="/modules" search={{ q: "", filter: "saved" }} className="nav-link"><Bookmark size={19} />Saved modules<span className="nav-count">{saved.length}</span></Link></Button>
        <div className="sidebar-bottom"><div className="safety-note"><ShieldCheck size={20} /><div>A safe space to grow<small>Learn with confidence.</small></div></div><Button variant="ghost" className="nav-link" onClick={() => setHelp(true)}><CircleHelp size={19} />Help & safety</Button><div className="learner-account"><span className="avatar">A</span><div>Alex Morgan<small>Sample learner</small></div><LockKeyhole size={14} /></div></div>
      </aside>
      <div className="main-shell"><header className="topbar"><span className="breadcrumb">Your learning space <ChevronRight size={14} /><strong>{[...nav, ...release2].find((item) => item.to === location.pathname)?.name ?? "Dashboard"}</strong></span><div className="topbar-actions"><span className="sample-tag"><span />Sample account</span><span className="language-tag"><Globe2 size={15} /> EN</span><span className="avatar small">A</span></div></header><main className="main-content">{children}</main><footer className="app-footer"><span>Small steps. Real-world confidence.</span><span><ShieldCheck size={13} />Virtual rewards only · No real-money trading</span></footer></div>
    </div>
    <Dialog open={help} onOpenChange={setHelp}><DialogContent><DialogTitle>Learning, with peace of mind</DialogTitle><DialogDescription>TeenEarn is an educational learning space.</DialogDescription><p className="text-sm text-muted-foreground">The account and progress on these pages are sample data. Coins are virtual, not money. Guardian linking, sign-in, moderation, and saved progress across visits are planned for Release 1 but are not connected in this catalog preview.</p><div className="privacy-line"><ShieldCheck size={20} />Learner profiles are private by default.</div></DialogContent></Dialog>
  </SavedContext.Provider>;
}

export function PageHeading({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle: string; children?: ReactNode }) {
  return <div className="page-heading"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{children}</div>;
}

export function ProgressTrack({ completed, total }: { completed: number; total: number }) {
  return <progress className="progress-track" max={total || 1} value={completed} aria-label={`${completed} of ${total} complete`} />;
}

function LessonDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const [answer, setAnswer] = useState<string | null>(null);
  return <Dialog open={open} onOpenChange={onOpenChange}><DialogContent><span className="eyebrow">FINANCE ACADEMY · LESSON PREVIEW</span><DialogTitle>Needs, wants, and a little balance</DialogTitle><DialogDescription>A need is something essential, like food or a place to live. A want is something enjoyable you can choose to save for.</DialogDescription><p className="lesson-example">A budget makes room for both: cover your needs first, set aside savings, then decide which wants matter most to you.</p><h3 className="font-semibold">Which of these is a need?</h3><div className="quiz-options">{["A new game", "Basic groceries", "Concert tickets"].map((option) => <Button variant={answer === option ? "secondary" : "outline"} key={option} onClick={() => setAnswer(option)}>{option}{answer === option && <Check size={16} />}</Button>)}</div>{answer && <div className={answer === "Basic groceries" ? "answer-feedback correct" : "answer-feedback"}>{answer === "Basic groceries" ? "Exactly! Food is essential, so basic groceries are a need." : "Not quite. That is a want. Basic groceries are essential for everyday life."}</div>}<small className="text-muted-foreground">Practice preview · Your sample progress won’t change.</small></DialogContent></Dialog>;
}

export function Dashboard() {
  const [lessonOpen, setLessonOpen] = useState(false);
  const [quizOpen, setQuizOpen] = useState(false);
  return <>
    <PageHeading eyebrow="LET’S MAKE TODAY COUNT" title="Hey Alex, keep growing. ✨" subtitle="A little learning today. A little more confidence tomorrow."><span className="release-tag">RELEASE 01 <span>Learning foundations</span></span></PageHeading>
    <div className="stats-grid">
      <Stat icon={Zap} tone="mint" label="Total XP" value="1,240" detail="Learning level 4" />
      <Stat icon={Coins} tone="gold" label="Virtual wallet" value="380" detail="Coins earned by learning" />
      <Stat icon={Flame} tone="coral" label="Learning streak" value="5 days" detail="One day at a time" />
      <Stat icon={CheckCircle2} tone="blue" label="Lessons completed" value="6" detail="Across 2 learning topics" />
    </div>
    <div className="dashboard-columns"><div className="dashboard-primary">
      <div className="section-heading"><h2>Pick up where you left off</h2><span className="quiet-label">YOUR NEXT SMALL STEP</span></div>
      <article className="featured-lesson"><img src={wallet.url} alt="Mint wallet with golden coins and a banknote" /><div className="featured-copy"><span className="lesson-tag"><GraduationCap size={15} /> FINANCE ACADEMY</span><h2>Good habits.<br />Better money moves.</h2><p>Needs, wants, and a little balance</p><div className="lesson-meta"><span>Saving & Budgeting</span><span>·</span><span>6 min</span></div><Button onClick={() => setLessonOpen(true)}>Continue learning <ArrowRight size={16} /></Button></div><span className="featured-number">02 / 08</span></article>
      <div className="section-heading"><h2>Your learning path</h2><Button variant="link" asChild><Link to="/progress">View progress <ArrowUpRight /></Link></Button></div>
      <div className="learning-paths">{learningProgress.map((item, i) => <article className="path-card" key={item.title}><div className={`icon-tile ${item.tone}`}><GraduationCap size={23} /></div><div className="path-body"><span className="quiet-label">FINANCE ACADEMY</span><h3>{item.title}</h3><div className="path-progress"><ProgressTrack completed={item.completed} total={item.total} /><span>{completionPercent(item.completed, item.total)}%</span></div><small>{item.completed} of {item.total} lessons completed</small></div><Button variant="ghost" size="icon" aria-label={`Preview ${item.title}`} onClick={() => setLessonOpen(true)}><ArrowRight /></Button><span className="sr-only">Path {i + 1}</span></article>)}</div>
      <div className="section-heading"><h2>Explore your possibilities</h2><Button variant="link" asChild><Link to="/modules" search={{ q: "", filter: "all" }}>All modules <ArrowUpRight /></Link></Button></div>
      <div className="explore-grid">{modules.filter((module) => ["02", "14", "15"].includes(module.id)).map((module) => <ModuleCard key={module.id} module={module} compact />)}</div>
    </div><aside className="dashboard-secondary">
      <section className="missions-section"><div className="section-heading"><h2>Daily missions</h2><span className="mission-count">1 / 3</span></div><p className="section-subtitle">A little momentum goes a long way.</p><Mission done title="Show up for yourself" detail="Visit your learning dashboard" /><Mission title="Learn something new" detail="Complete your next lesson" onClick={() => setLessonOpen(true)} /><Mission title="Test your money smarts" detail="Try a quick practice question" onClick={() => setQuizOpen(true)} /><div className="mission-footer"><Flame size={16} />You’re building a great habit.</div></section>
      <ActivityChart />
      <section className="milestone-section"><span className="medal-symbol"><Medal size={32} /></span><div className="eyebrow">YOUR NEXT MILESTONE</div><h3>Money Explorer</h3><p>Complete Money & Currency</p><ProgressTrack completed={4} total={6} /><div className="milestone-caption"><span>4 / 6 lessons</span><span>Almost there!</span></div></section>
      <div className="recent-activity"><div className="section-heading"><h2>Latest activity</h2></div><div className="activity-entry"><span className="activity-dot mint" /><div>Finished “What is money?”<small>Finance Academy · Today</small></div></div><div className="activity-entry"><span className="activity-dot gold" /><div>Completed a daily quiz<small>Quick Quiz · Yesterday</small></div></div></div>
    </aside></div><LessonDialog open={lessonOpen || quizOpen} onOpenChange={(open) => { setLessonOpen(open); setQuizOpen(false); }} />
  </>;
}

function Stat({ icon: Icon, tone, label, value, detail }: { icon: typeof Zap; tone: string; label: string; value: string; detail: string }) {
  return <article className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={18} /></span></div><strong>{value}</strong><small>{detail}</small></article>;
}

function Mission({ done = false, title, detail, onClick }: { done?: boolean; title: string; detail: string; onClick?: () => void }) {
  return <div className={`mission ${done ? "done" : ""}`}><span className="mission-check">{done ? <Check size={14} /> : <Target size={15} />}</span><div><strong>{title}</strong><small>{detail}</small></div>{!done && <Button variant="ghost" size="icon" onClick={onClick} aria-label={title}><ChevronRight /></Button>}</div>;
}

export function ActivityChart() {
  return <section className="activity-section"><div className="section-heading"><h2>Learning activity</h2><span className="quiet-label">THIS WEEK</span></div><div className="activity-summary"><strong>86 <span>min</span></strong><span className="text-primary"><TrendingUp size={13} />Time well spent</span></div><div className="bar-chart">{sampleActivity.map((value, i) => <div className="bar-column" key={i}><div className={`activity-bar bar-${value} ${i === 5 ? "highlight" : ""}`} /><span>{["M", "T", "W", "T", "F", "S", "S"][i]}</span></div>)}</div></section>;
}

export function ModuleCard({ module, compact = false }: { module: Module; compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const { saved, toggle } = useSavedModules();
  const Icon = icons[module.icon];
  return <><article className={`module-card ${compact ? "compact" : ""}`}><div className="module-top"><span className={`icon-tile ${module.tone}`}><Icon size={24} /></span><Button variant="ghost" size="icon" aria-label={`${saved.includes(module.id) ? "Unsave" : "Save"} ${module.name}`} aria-pressed={saved.includes(module.id)} onClick={() => toggle(module.id)}><Bookmark className={saved.includes(module.id) ? "saved-icon" : ""} size={17} /></Button></div><span className="module-number">MODULE {module.id} <span>· {module.category}</span></span><h3>{module.name}</h3><p>{module.description}</p>{!compact && <ul className="module-topics">{module.topics.slice(0, 2).map((topic) => <li key={topic}><Check size={13} />{topic}</li>)}</ul>}<div className="module-bottom"><span>{module.category === "Platform" ? "Platform foundation" : "Learner experience"}</span><Button variant="ghost" size="icon" aria-label={`View ${module.name}`} onClick={() => setOpen(true)}><ArrowUpRight size={18} /></Button></div></article><Dialog open={open} onOpenChange={setOpen}><DialogContent><span className={`icon-tile ${module.tone}`}><Icon size={24} /></span><span className="eyebrow">RELEASE 1 · MODULE {module.id}</span><DialogTitle>{module.name}</DialogTitle><DialogDescription>{module.description}</DialogDescription><ul className="detail-topics">{module.topics.map((topic) => <li key={topic}><CheckCircle2 size={16} />{topic}</li>)}</ul><div className="privacy-line"><LockKeyhole size={17} />{module.category === "Platform" ? "Planned foundation · Not connected in this preview" : "Release 1 scope · Sample learner experience"}</div><Button variant="secondary" onClick={() => toggle(module.id)}><Bookmark size={16} />{saved.includes(module.id) ? "Remove from saved" : "Save module"}</Button></DialogContent></Dialog></>;
}

export function ProgressPage() {
  return <><PageHeading eyebrow="EVERY SMALL STEP ADDS UP" title="Look how far you’ve come." subtitle="Your learning, your pace. Here’s your journey so far."><span className="release-tag">SAMPLE PROGRESS</span></PageHeading><div className="stats-grid"><Stat icon={GraduationCap} tone="mint" label="Lessons completed" value="6 / 14" detail="Across your learning topics" /><Stat icon={Zap} tone="gold" label="Total XP" value="1,240" detail="Learning level 4" /><Stat icon={Flame} tone="coral" label="Current streak" value="5 days" detail="Keep the momentum going" /><Stat icon={Medal} tone="blue" label="Achievements" value="2" detail="Small wins worth celebrating" /></div><div className="progress-layout"><section><div className="section-heading"><h2>Topic progress</h2><span className="quiet-label">FINANCE ACADEMY</span></div>{learningProgress.map((item) => <article className="topic-progress" key={item.title}><div className={`icon-tile ${item.tone}`}><GraduationCap /></div><div><h3>{item.title}</h3><p>{item.detail}</p><ProgressTrack completed={item.completed} total={item.total} /><small>{item.completed} of {item.total} lessons · {completionPercent(item.completed, item.total)}% complete</small></div></article>)}<div className="section-heading"><h2>Achievements</h2></div><div className="achievement-grid"><article><span className="icon-tile gold"><Sparkles /></span><h3>First steps</h3><p>Completed your first lesson</p><span className="earned-badge"><Check size={12} />Earned</span></article><article><span className="icon-tile coral"><Flame /></span><h3>Finding your rhythm</h3><p>Learned five days in a row</p><span className="earned-badge"><Check size={12} />Earned</span></article></div></section><aside><ActivityChart /><div className="level-section"><span className="eyebrow">YOUR LEARNING LEVEL</span><strong>04</strong><h3>Curious explorer</h3><p>Keep asking questions. Keep discovering.</p><span className="privacy-line"><LockKeyhole size={16} />Your progress is private.</span></div></aside></div></>;
}

export function CatalogView({ query, filter, onChange }: { query: string; filter: string; onChange: (q: string, filter: string) => void }) {
  const { saved } = useSavedModules();
  const visible = modules.filter((module) => (filter === "all" || module.category.toLowerCase() === filter || (filter === "saved" && saved.includes(module.id))) && `${module.name} ${module.description} ${module.topics.join(" ")}`.toLowerCase().includes(query.trim().toLowerCase()));
  return <><PageHeading eyebrow="BUILD YOUR FOUNDATION" title="A world of small beginnings." subtitle="Explore the eight modules in TeenEarn’s first release."><span className="release-tag">RELEASE 01 <span>8 modules</span></span></PageHeading><div className="catalog-summary"><span className="icon-tile mint"><BookOpen size={22} /></span><div><h2>Learning foundations</h2><p>Money confidence, daily practice, and a safe space to grow.</p></div><span className="catalog-summary-count">04<span>Learner modules</span></span><span className="catalog-summary-count">04<span>Platform foundations</span></span></div><div className="catalog-toolbar"><div className="filter-tabs" aria-label="Module filters">{["all", "learning", "platform", "saved"].map((item) => <Button key={item} variant="ghost" className={filter === item ? "filter-tab selected" : "filter-tab"} onClick={() => onChange(query, item)}>{item === "all" ? "All modules" : item === "learning" ? "Learning" : item === "platform" ? "Platform" : "Saved"}{item === "saved" && <span>{saved.length}</span>}</Button>)}</div><label className="search-field"><Search size={17} /><input aria-label="Search modules" placeholder="Find your next step…" value={query} onChange={(event) => onChange(event.target.value, filter)} /></label></div><div className="catalog-result-label"><span>{visible.length} modules{filter !== "all" ? ` · ${filter === "saved" ? "Your collection" : filter === "learning" ? "Learner experience" : "Platform foundations"}` : " to explore"}</span><span><ListFilter size={13} />Release 1</span></div><div className="catalog-grid">{visible.map((module) => <ModuleCard key={module.id} module={module} />)}</div>{visible.length === 0 && <div className="empty-state"><Search size={30} /><h2>No modules found</h2><p>Try another topic or explore all modules.</p><Button variant="secondary" onClick={() => onChange("", "all")}>Clear filters <ArrowRight /></Button></div>}<div className="catalog-note"><ShieldCheck size={18} /><span>Guardian and admin modules are planned platform foundations, not learner-accessible workspaces in this preview.</span></div></>;
}