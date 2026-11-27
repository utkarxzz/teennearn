# TeenEarn — Full Platform Development Plan

## Goal and scope

Build **TeenEarn — THINK • LEARN • EARN**, a multilingual learning platform where teenagers learn finance and practical skills, complete projects, and earn virtual rewards.

This plan covers all 20 modules in the uploaded feature document. Release them in stages rather than attempting a single large launch. **Approving this roadmap does not start implementation of all 20 modules; the recommended first build is Release 1.**

Planning assumptions: initially serve ages 13–17, prioritize mobile use, and launch learning content in English and Hindi. Confirm age eligibility, launch countries, consent requirements, and content ownership before collecting student data. All coins, portfolios, and market activity are educational simulations; no deposits, withdrawals, or real-money trading.

## Product experience

- Open directly into the student's dashboard after sign-in and onboarding—not a marketing page.
- Core daily journey: choose a mission → complete a lesson or activity → answer a quiz → receive an explanation → earn XP and virtual coins → see progress.
- Group student navigation into **Home, Learn, Play, Create, World, Community, and Profile**. Keep guardian and administrator workspaces separate.
- Use the requested premium dark theme, with charcoal surfaces, accessible contrast, vivid but restrained accents, readable typography, and purposeful illustrations. No light/dark switch is needed initially.
- Show XP, learning level, streak, and coin balance consistently, but distinguish learning points from spendable virtual coins.

## Release roadmap

### Release 1 — Safe, usable learning foundation

**Outcome:** a student can sign in, complete a learning session, earn rewards once, and return to saved progress; a linked guardian can review activity.

| PDF module | First-release scope |
| --- | --- |
| **01. Main Dashboard** | Personalized welcome, XP and levels, virtual wallet, daily missions, streaks, recent activity, recommended lessons, and achievement notifications. |
| **02. Finance Academy** | Money & Currency and Saving & Budgeting, with interactive lessons, chapter quizzes, explanations, and progress tracking. |
| **14. Quick Quiz & Challenges** | Daily and topic quizzes, multiple-choice answers, instant explanations, and virtual completion rewards. Weekly challenges follow in Release 2. |
| **15. Profile & Portfolio** | Private profile, learning progress, XP history, saved lessons, and achievements. Projects and skills showcase expand later. |
| **17. Parent & Guardian Dashboard** | Verified guardian linking, consent records, privacy controls, age-appropriate controls, and learning activity summaries. |
| **18. Admin Dashboard** | Secure user support, lesson and quiz publishing, versioned reward configuration, consent visibility, basic activity reports, and announcements. |
| **19. Multilingual System** | English/Hindi interface and reviewed lesson translations; translation structure supports all proposed languages from the start. |
| **20. Additional Platform Features** | Email/Google sign-in, age/consent-aware onboarding, interest selection, search and filters, bookmarks, notifications, mobile layouts, privacy, safety, and help pages. |

**Exit checks:** sign-in and recovery work; guardian access cannot cross student boundaries; published lessons display correctly in both languages; quiz completion persists after reload; replaying a completion cannot duplicate rewards; accessibility and mobile checks pass.

### Release 2 — Finance depth, simulations, and achievement

**Depends on:** durable progress, reward accounting, content publishing, and safety controls from Release 1.

| PDF module | Scope |
| --- | --- |
| **02. Finance Academy — expansion** | Banks & Interest, Profit & Loss, Investing Concepts, and Economics. |
| **03. Money Arcade** | Start with Budget Battle and Mini Shop Tycoon; then add Startup Sprint and Market Pattern Quest. Include levels, daily challenges, and virtual rewards. Build-a-City arrives with Release 5. |
| **04. Trade Lab** | Exactly **10,000 starting virtual coins** in a dedicated simulation account; fictional companies, candlestick charts, BUY / WAIT / SKIP exercises, portfolio, profit/loss, history, and pattern-learning feedback. |
| **05. Candlestick Pattern Lab** | Hammer, Bullish Engulfing, Doji, Shooting Star, uptrend/downtrend/sideways range, and Double Top, with interactive chart practice. |
| **12. Leaderboard — first stage** | Opt-in, pseudonymous weekly/monthly XP rankings and badges. Friends rankings arrive after social safeguards are live. |
| **14. Challenges — expansion** | Weekly learning challenges and rewards tied to validated completions. |
| **16. Certificates — first stage** | Finance Fundamentals, Budgeting Master, and Financial Literacy Achievement, based on defined completion criteria. Label them platform-issued, not accredited qualifications. |

**Exit checks:** fresh Trade Lab accounts begin at 10,000 coins; balances reconcile with trades; challenges cannot award twice; chart exercises explain limitations rather than promise predictive accuracy; no real trading connections exist.

### Release 3 — Practical skills and student creation

**Depends on:** project storage, rubric-based assessment, and published learning content.

| PDF module | Scope |
| --- | --- |
| **06. Skill Studio** | AI & Digital Tools, Beginner Coding, Graphic Design, Video Editing, Communication and Presentation Skills, plus practical projects. Teamwork activities expand in Release 4. |
| **07. Startup Lab** | Guided idea generation, problem identification, customer research, product planning, cost/pricing calculator, profit estimation, pitch maker, and startup simulation. |
| **08. World Watch** | Age-appropriate explainers covering inflation, exchange rates, global trade, GDP, jobs, and business news, with source links and review dates. |
| **13. Creator Studio** | Poster/logo tools, presentation and business-pitch creation, saved drafts, exports, portfolio projects, and creative challenges. Start with templates and basic editing, not professional editing-suite parity. |
| **15. Portfolio — expansion** | Completed projects, skills showcase, certificates, and project-level visibility controls. |
| **16. Certificates — expansion** | Startup Beginner and Digital Skills Beginner. |

**Exit checks:** projects save and reopen; calculations handle concrete cost, price, and quantity inputs correctly; exports are usable; student work stays private until explicitly shared; news content is sourced and reviewed.

### Release 4 — Guarded AI assistance and moderated community

**Depends on:** curated content, privacy controls, reporting workflows, and an operational moderation team.

| PDF module | Scope |
| --- | --- |
| **09. AI Tutor** | Finance explanations and doubt solving grounded in approved lessons, personalized study plans, AI-generated quizzes, business suggestions, project feedback, and multilingual assistance. |
| **11. Community & Social** | Friend requests, moderated learning discussions, clubs, group challenges, team projects, and project showcase; report, block, moderation queues, and appeals. No private messaging is included unless separately approved and safeguarded. |
| **12. Leaderboard — expansion** | Friends rankings and group learning challenges, respecting privacy and block settings. |
| **18. Administration — expansion** | Community moderation, AI safety review, reward anomaly review, and fuller analytics. |

**Exit checks:** AI refuses unsafe or personalized investment advice, does not expose other students' data, and offers a clear fallback; blocked users lose the relevant visibility/interactions; reports reach a review queue; community launch waits for real moderation coverage.

### Release 5 — TeenEarn World and complete language coverage

**Depends on:** stable missions, reward accounting, project/game progress, and demonstrated student engagement.

| PDF module | Scope |
| --- | --- |
| **10. TeenEarn World** | Interactive virtual city with Bank, Academy, Business District, Factory, Shopping Street, Green Zone, and City Hall; budget management, upgrades, and learning-based missions. Begin with a lightweight illustrated 2D city; assess 3D only if it improves learning and works on target devices. |
| **03. Arcade — completion** | Build-a-City linked to city missions and upgrades. |
| **19. Multilingual System — completion** | Add Bhojpuri, Bengali, Marathi, Tamil, Telugu, Gujarati, Punjabi, Kannada, and Malayalam, with reviewed interface, lesson, quiz, and safety translations. |
| **17/18. Reporting — expansion** | Richer guardian activity reports, retention/content analytics, and city/game performance monitoring. |

**Exit checks:** city upgrades persist and debit coins once; completed learning unlocks the intended missions; low-end mobile devices remain usable; language changes preserve progress; all 11 languages have validated content coverage.

## Cross-platform safety and learning rules

- Keep profiles and projects private by default. Do not publish real names, birthdays, contact details, or school information to peers.
- Establish age eligibility, region-specific consent, account deletion, retention, guardian access, and escalation policies before launch; obtain appropriate legal review rather than assuming universal compliance.
- Require verified guardian relationships and server-enforced roles. Students cannot self-assign guardian or administrator privileges.
- Use an auditable rewards ledger. Validate completions server-side and protect retries, concurrent submissions, and daily boundaries against duplicate rewards.
- Separate the learning wallet from the Trade Lab simulation account. Define level thresholds, rewards, streak timezone, pass criteria, and reset rules before implementing them.
- Keep leaderboards opt-in and XP-based, not wealth-based. Avoid gambling mechanics, paid random rewards, and pressure-driven streak penalties.
- Treat AI output as assistance, not authoritative assessment or financial advice. Minimize personal data, limit usage, and review generated quizzes before they become shared curriculum.
- Review explanations and simulations for educational accuracy and age suitability. Never imply that candlestick patterns guarantee market outcomes.

## Technical approach

- Keep the existing **TanStack Start, React, TypeScript, and Tailwind** foundation. Give major content areas distinct pages, with shared student navigation and separate protected guardian/admin layouts.
- Enable **Lovable Cloud during implementation**, not as part of this planning task, for sign-in, persistent progress, project storage, and controlled server-side operations.
- Use authenticated server functions for reward issuance, simulation transactions, guardian linking, and sensitive operations; enforce record-level access in storage and database policies.
- Model profiles/roles, guardian links/consents, localized lessons/questions, attempts/progress, missions/completions, reward transactions, achievements/certificates, games/trades, projects, notifications, and moderation records as domain groups introduced with their releases.
- Introduce a shared localization catalog and per-language content versions immediately. Use established charting, editor, and game libraries where appropriate instead of rebuilding mature core logic.
- Add AI through Lovable's AI gateway when Release 4 is implemented, with server-side credentials, approved-content grounding, rate limits, safety evaluation, and usage monitoring.
- Test concrete rules alongside each release: 10,000-coin initialization, no duplicate rewards, ownership/role isolation, trade accounting, calculator formulas, consent gating, and block behavior. Verify signed-in student, guardian, and administrator journeys end to end.

## Decisions and launch gates

Before Release 1: confirm eligible ages/countries, guardian consent policy, initial curriculum sources, XP/coin rules, and success criteria. Before social release: confirm moderation staffing and escalation ownership. Before AI release: confirm usage budget and safety acceptance criteria. Before expanded language release: assign qualified translation reviewers.

Track learning completion, quiz improvement, returning learners, failed reward transactions, safety reports, and mobile usability. Set targets after the pilot baseline; do not invent adoption forecasts or fixed delivery dates before scope and content readiness are known.

## Recommended next action

Approve the roadmap, then commission **Release 1 only** as the first working version. The remaining releases stay sequenced, with all 20 proposed modules accounted for and clear dependencies between them.