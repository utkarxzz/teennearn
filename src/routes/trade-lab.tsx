import { createFileRoute } from "@tanstack/react-router";
import { TradeLab } from "@/components/release2";

export const Route = createFileRoute("/trade-lab")({
  head: () => ({ meta: [{ title: "Trade Lab | TeenEarn" }, { name: "description", content: "Practice trading fictional companies with 10,000 virtual coins. No real money." }, { property: "og:title", content: "Trade Lab · TeenEarn" }, { property: "og:description", content: "Practice trading fictional companies with 10,000 virtual coins. No real money." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: TradeLab,
});
