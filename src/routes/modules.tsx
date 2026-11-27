import { createFileRoute } from "@tanstack/react-router";
import { CatalogView } from "@/components/teenearn";

export const Route = createFileRoute("/modules")({
  validateSearch: (search: Record<string, unknown>) => ({ q: typeof search["q"] === "string" ? search["q"] : "", filter: typeof search["filter"] === "string" && ["all", "learning", "platform", "saved"].includes(search["filter"]) ? search["filter"] : "all" }),
  head: () => ({ meta: [{ title: "Module Catalog | TeenEarn" }, { name: "description", content: "Explore TeenEarn’s eight first-release learning and platform modules." }, { property: "og:title", content: "TeenEarn Module Catalog" }, { property: "og:description", content: "Explore the learning foundations of TeenEarn." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Catalog,
});

function Catalog() {
  const { q, filter } = Route.useSearch();
  const navigate = Route.useNavigate();
  return <CatalogView query={q} filter={filter} onChange={(nextQuery, nextFilter) => { void navigate({ to: ".", search: { q: nextQuery, filter: nextFilter }, replace: true }); }} />;
}