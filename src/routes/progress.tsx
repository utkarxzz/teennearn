import { createFileRoute } from "@tanstack/react-router";
import { ProgressPage } from "@/components/teenearn";

export const Route = createFileRoute("/progress")({
  head: () => ({ meta: [{ title: "My Learning Progress | TeenEarn" }, { name: "description", content: "See your TeenEarn learning journey, topic progress, activity, and achievements." }, { property: "og:title", content: "Your Learning Progress · TeenEarn" }, { property: "og:description", content: "Small steps add up. Follow your learning journey with TeenEarn." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: ProgressPage,
});