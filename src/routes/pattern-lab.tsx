import { createFileRoute } from "@tanstack/react-router";
import { PatternLab } from "@/components/release2";

export const Route = createFileRoute("/pattern-lab")({
  head: () => ({ meta: [{ title: "Candlestick Pattern Lab | TeenEarn" }, { name: "description", content: "Learn and practice spotting classic candlestick chart patterns." }, { property: "og:title", content: "Candlestick Pattern Lab · TeenEarn" }, { property: "og:description", content: "Learn and practice spotting classic candlestick chart patterns." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: PatternLab,
});
