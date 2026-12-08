import { createFileRoute } from "@tanstack/react-router";
import { catalogDocument, machineJson } from "@/catalog/machine";
import { noteVisit } from "@/catalog/visit-store.server";

export const Route = createFileRoute("/api/catalog.json")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const body = catalogDocument();
        noteVisit(request, { kind: "catalog", took: `шапки слотов: ${body.slots.length}` });
        return machineJson(body);
      },
    },
  },
});