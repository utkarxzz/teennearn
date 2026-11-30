import { createFileRoute } from "@tanstack/react-router";
import { Tutor } from "@/components/tutor";

export const Route = createFileRoute("/tutor")({
  head: () => ({ meta: [{ title: "Bitnoir AI tutor | TeenEarn" }, { name: "description", content: "Ask Bitnoir AI, TeenEarn's friendly money tutor, about budgeting, saving and charts." }, { property: "og:title", content: "Bitnoir AI · TeenEarn" }, { property: "og:description", content: "A friendly AI money tutor for teens." }] }),
  component: Tutor,
});
