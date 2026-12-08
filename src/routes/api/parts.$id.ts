import { createFileRoute } from "@tanstack/react-router";
import { machineJson, slotDocument } from "@/catalog/machine";
import { noteVisit } from "@/catalog/visit-store.server";

export const Route = createFileRoute("/api/parts/$id")({
  server: {
    handlers: {
      GET: ({ params, request }) => {
        const id = decodeURIComponent(params.id);
        const result = slotDocument(id);
        const found = result.status === 200;
        noteVisit(request, {
          kind: "slot",
          catalogNumber: found ? result.body.slot.catalogNumber : id,
          took: found ? "карточка целиком" : "лот не найден",
        });
        return machineJson(result.body, result.status);
      },
    },
  },
});