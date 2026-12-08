import { createFileRoute } from "@tanstack/react-router";
import { machineJson, searchDocument } from "@/catalog/machine";
import { noteVisit } from "@/catalog/visit-store.server";

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const query = new URL(request.url).searchParams.get("q") ?? "";
        const body = searchDocument(query);
        noteVisit(request, { kind: "search", query, took: `слотов: ${body.count}` });
        return machineJson(body);
      },
    },
  },
});