import { createFileRoute } from "@tanstack/react-router";
import { Dashboard } from "@/components/teenearn";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Learner Dashboard | TeenEarn" }, { name: "description", content: "Your TeenEarn learning dashboard: daily missions, finance lessons, virtual rewards, and personal progress." }, { property: "og:title", content: "TeenEarn · Think. Learn. Earn." }, { property: "og:description", content: "Build money confidence one small learning step at a time." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <Dashboard />;
}
