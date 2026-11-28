import { createFileRoute } from "@tanstack/react-router";
import { Arcade } from "@/components/release2";

export const Route = createFileRoute("/arcade")({
  head: () => ({ meta: [{ title: "Academy & Money Arcade | TeenEarn" }, { name: "description", content: "New Finance Academy chapters and the Budget Battle money game." }, { property: "og:title", content: "Academy & Money Arcade · TeenEarn" }, { property: "og:description", content: "New Finance Academy chapters and the Budget Battle money game." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Arcade,
});
