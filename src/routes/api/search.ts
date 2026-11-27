import { createFileRoute } from "@tanstack/react-router";
import { machineJson, searchDocument } from "@/catalog/machine";

export const Route = createFileRoute("/api/search")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const query = new URL(request.url).searchParams.get("q") ?? "";
        return machineJson(searchDocument(query));
      },
    },
  },
});
