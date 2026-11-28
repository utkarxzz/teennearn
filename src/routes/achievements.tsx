import { createFileRoute } from "@tanstack/react-router";
import { Achievements } from "@/components/release2";

export const Route = createFileRoute("/achievements")({
  head: () => ({ meta: [{ title: "Challenges & Certificates | TeenEarn" }, { name: "description", content: "Weekly challenges, an opt-in leaderboard, and learning certificates." }, { property: "og:title", content: "Challenges & Certificates · TeenEarn" }, { property: "og:description", content: "Weekly challenges, an opt-in leaderboard, and learning certificates." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Achievements,
});
