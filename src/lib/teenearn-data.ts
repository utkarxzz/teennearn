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

export const learningProgress = [
  { title: "Money & Currency", completed: 4, total: 6, tone: "mint", detail: "Next: Where does money get its value?" },
  { title: "Saving & Budgeting", completed: 2, total: 8, tone: "gold", detail: "Next: Needs, wants, and a little balance" },
];

export const sampleActivity = [18, 35, 25, 55, 32, 75, 46];

export function completionPercent(completed: number, total: number) {
  return total > 0 ? Math.round((completed / total) * 100) : 0;
}