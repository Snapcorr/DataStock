import { createFileRoute } from "@tanstack/react-router";
import { catalogDocument, machineJson } from "@/catalog/machine";

export const Route = createFileRoute("/api/catalog.json")({
  server: {
    handlers: {
      GET: () => machineJson(catalogDocument()),
    },
  },
});
