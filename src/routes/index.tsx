import { createFileRoute } from "@tanstack/react-router";
import { CatalogDesk } from "@/components/catalog/desk";
import { findPart, parseCatalogSearch } from "@/catalog";

export const Route = createFileRoute("/")({
  validateSearch: parseCatalogSearch,
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const selected = search.id ? findPart(search.id) : undefined;
  return <CatalogDesk search={search} selected={selected} />;
}
