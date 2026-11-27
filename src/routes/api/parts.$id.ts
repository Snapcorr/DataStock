import { createFileRoute } from "@tanstack/react-router";
import { machineJson, slotDocument } from "@/catalog/machine";

export const Route = createFileRoute("/api/parts/$id")({
  server: {
    handlers: {
      GET: ({ params }) => {
        const id = decodeURIComponent(params.id);
        const result = slotDocument(id);
        return machineJson(result.body, result.status);
      },
    },
  },
});
