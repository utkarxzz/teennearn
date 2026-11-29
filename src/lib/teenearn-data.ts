export type Module = {
  id: string;
  name: string;
  category: "Learning" | "Platform";
  description: string;
  icon: "academy" | "quiz" | "profile" | "home" | "guardian" | "admin" | "language" | "platform";
  tone: "mint" | "gold" | "coral" | "blue";
  topics: string[];
};

export const modules: Module[] = [
  { id: "01", name: "Main Dashboard", category: "Learning", icon: "home", tone: "mint", description: "Your learning journey, all in one place.", topics: ["XP & learning levels", "Virtual wallet", "Daily missions & streaks", "Recent activity & recommendations"] },
  { id: "02", name: "Finance Academy", category: "Learning", icon: "academy", tone: "mint", description: "Make sense of money. Build habits for life.", topics: ["Money & Currency", "Saving & Budgeting", "Interactive lessons", "Chapter quizzes & explanations"] },
  { id: "14", name: "Quick Quiz & Challenges", category: "Learning", icon: "quiz", tone: "gold", description: "Small challenges. Big lightbulb moments.", topics: ["Daily quizzes", "Topic-wise tests", "Instant explanations", "Virtual completion rewards"] },
  { id: "15", name: "Profile & Portfolio", category: "Learning", icon: "profile", tone: "coral", description: "A little more you. A lot more progress.", topics: ["Private learner profile", "Learning progress & XP history", "Saved lessons", "Achievements"] },
  { id: "17", name: "Parent & Guardian Dashboard", category: "Platform", icon: "guardian", tone: "blue", description: "A safer learning journey, together.", topics: ["Verified guardian linking", "Consent records", "Privacy & age-appropriate controls", "Learning activity summaries"] },
  { id: "18", name: "Admin Dashboard", category: "Platform", icon: "admin", tone: "coral", description: "Thoughtful tools for a healthy learning space.", topics: ["User support", "Lesson & quiz publishing", "Reward configuration", "Reports & announcements"] },
  { id: "19", name: "Multilingual System", category: "Platform", icon: "language", tone: "gold", description: "Learning starts with a language you know.", topics: ["English", "Hindi", "Localized interface", "Reviewed learning translations"] },
  { id: "20", name: "Platform Essentials", category: "Platform", icon: "platform", tone: "blue", description: "The essentials behind every great session.", topics: ["Email & Google sign-in", "Onboarding & interests", "Search, bookmarks & notifications", "Privacy, safety & help"] },
];

export function filterModules(query: string, filter: string, saved: string[] = []) {
  const normalized = query.trim().toLowerCase();
  return modules.filter((module) =>
    (filter === "all" || module.category.toLowerCase() === filter || (filter === "saved" && saved.includes(module.id))) &&
    `${module.name} ${module.description} ${module.topics.join(" ")}`.toLowerCase().includes(normalized),
  );
}

export type Lesson = { id: string; topic: string; title: string; body: string; question: string; options: string[]; answer: string; why: string };
export const topics = ["Money & Currency", "Saving & Budgeting", "Banks & Interest", "Profit & Loss", "Investing Concepts", "Economics"] as const;

const L = (id: string, topic: string, title: string, body: string, question: string, options: string[], answer: string, why: string): Lesson => ({ id, topic, title, body, question, options, answer, why });
export const lessons: Lesson[] = [
  L("money-1", "Money & Currency", "What is money?", "Money is anything people agree to accept in exchange for goods and services. It replaced swapping items directly, called barter.", "What did people use before money?", ["Barter", "Credit cards", "Apps"], "Barter", "Before money, people swapped goods directly."),
  L("money-2", "Money & Currency", "Why money has value", "Money has value because people trust it and a government stands behind it. Paper notes are worth more than the paper they’re printed on because of that trust.", "Why does a banknote have value?", ["The paper is rare", "People trust it", "It is shiny"], "People trust it", "Shared trust gives money its value."),
  L("money-3", "Money & Currency", "Currencies around the world", "Each country or region has a currency, like the rupee, dollar or euro. Exchange rates tell you how much one currency is worth in another.", "What tells you how many dollars a rupee buys?", ["Interest rate", "Exchange rate", "Tax rate"], "Exchange rate", "Exchange rates compare currencies."),
  L("save-1", "Saving & Budgeting", "Needs, wants, and a little balance", "A need is essential, like food or a home. A want is something enjoyable you can choose to save for.", "Which of these is a need?", ["A new game", "Basic groceries", "Concert tickets"], "Basic groceries", "Food is essential, so groceries are a need."),
  L("save-2", "Saving & Budgeting", "Making a simple budget", "A budget is a plan for your money. Cover needs first, set aside savings, then choose wants.", "What should a budget cover first?", ["Wants", "Needs", "Gifts"], "Needs", "Needs come before wants."),
  L("save-3", "Saving & Budgeting", "Pay yourself first", "Saving a fixed part of every amount you get, before spending, builds savings without having to think about it.", "If you get 200 coins and save 20%, how much do you save?", ["20", "40", "100"], "40", "20% of 200 is 40."),
  L("bank-1", "Banks & Interest", "What banks do", "Banks keep money safe and lend some of it to others. They pay savers a little and charge borrowers a bit more.", "How does a bank make money?", ["Printing notes", "Charging borrowers more than it pays savers", "Selling snacks"], "Charging borrowers more than it pays savers", "The gap between the two rates is the bank’s income."),
  L("bank-2", "Banks & Interest", "Simple interest", "Simple interest = amount × rate × years. 1,000 coins at 5% for 2 years earns 100 coins.", "What does 500 coins at 10% for 1 year earn?", ["5", "50", "500"], "50", "500 × 0.10 × 1 = 50."),
  L("bank-3", "Banks & Interest", "Compound interest", "With compound interest you also earn interest on past interest, so savings grow faster over time.", "Compound interest earns interest on…", ["Only the first deposit", "Deposit and past interest", "Nothing"], "Deposit and past interest", "That’s what makes it compound."),
  L("profit-1", "Profit & Loss", "Revenue vs. profit", "Revenue is all the money a business takes in. Profit is what’s left after costs.", "Sales of 300 coins and costs of 220. What’s the profit?", ["80", "220", "520"], "80", "300 − 220 = 80."),
  L("profit-2", "Profit & Loss", "When you make a loss", "A loss happens when costs are higher than revenue. Businesses cut costs or raise prices to fix it.", "Costs of 150 and sales of 120 means…", ["A profit of 30", "A loss of 30", "Break even"], "A loss of 30", "120 − 150 = −30."),
  L("profit-3", "Profit & Loss", "Pricing your product", "A good price covers the cost per item plus a margin, and still feels fair to customers.", "An item costs 20 to make. Which price makes a profit?", ["15", "20", "25"], "25", "Only 25 is above cost."),
  L("invest-1", "Investing Concepts", "What is investing?", "Investing means putting money into something that may grow, like a share of a company. It can also fall in value.", "Investments can…", ["Only go up", "Go up or down", "Never change"], "Go up or down", "Every investment carries risk."),
  L("invest-2", "Investing Concepts", "Risk and reward", "Higher possible rewards usually come with higher risk. Safer choices usually grow more slowly.", "Higher possible reward usually means…", ["Lower risk", "Higher risk", "No risk"], "Higher risk", "Risk and reward travel together."),
  L("invest-3", "Investing Concepts", "Don’t put all your eggs in one basket", "Diversifying means spreading money across different investments so one bad result hurts less.", "Spreading money across investments is called…", ["Diversifying", "Borrowing", "Budgeting"], "Diversifying", "Diversifying lowers risk."),
  L("econ-1", "Economics", "Supply and demand", "When many people want something that’s scarce, its price tends to rise. When there’s plenty, it tends to fall.", "Lots of demand and little supply usually makes prices…", ["Rise", "Fall", "Stay the same"], "Rise", "Scarcity pushes prices up."),
  L("econ-2", "Economics", "Inflation", "Inflation is when prices rise over time, so the same money buys a little less each year.", "With inflation, 100 coins buy…", ["More over time", "Less over time", "The same"], "Less over time", "Rising prices shrink buying power."),
  L("econ-3", "Economics", "Jobs and the economy", "When businesses grow, they hire more people. When spending slows, hiring can slow too.", "Growing businesses usually…", ["Hire more people", "Close shops", "Stop selling"], "Hire more people", "Growth creates jobs."),
];

export function topicProgress(completed: string[]) {
  return topics.map((topic) => {
    const list = lessons.filter((lesson) => lesson.topic === topic);
    const done = list.filter((lesson) => completed.includes(lesson.id)).length;
    return { topic, completed: done, total: list.length, next: list.find((lesson) => !completed.includes(lesson.id)) ?? null };
  });
}

export function nextLesson(completed: string[]) {
  return lessons.find((lesson) => !completed.includes(lesson.id)) ?? null;
}

/** Consecutive active days ending today or yesterday. Dates are YYYY-MM-DD strings. */
export function currentStreak(activeDays: string[], today: string) {
  const set = new Set(activeDays);
  const day = new Date(`${today}T00:00:00Z`);
  if (!set.has(today)) day.setUTCDate(day.getUTCDate() - 1);
  let streak = 0;
  while (set.has(day.toISOString().slice(0, 10))) { streak += 1; day.setUTCDate(day.getUTCDate() - 1); }
  return streak;
}

export function learningLevel(xp: number) {
  return Math.floor(xp / 100) + 1;
}

/** Minutes are not tracked; this returns active-day flags for the last 7 days, oldest first. */
export function weekActivity(activeDays: string[], today: string) {
  const set = new Set(activeDays);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(`${today}T00:00:00Z`);
    d.setUTCDate(d.getUTCDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { key, label: ["S", "M", "T", "W", "T", "F", "S"][d.getUTCDay()] ?? "", active: set.has(key) };
  });
}

export function completionPercent(completed: number, total: number) {
  return total > 0 ? Math.round((completed / total) * 100) : 0;
}
