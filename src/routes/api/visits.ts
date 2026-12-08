import { createFileRoute } from "@tanstack/react-router";
import { CrossSiteRequestError, assertSameSiteRequest } from "@/lib/auth/isolation.server";
import { noteVisit, readVisits } from "@/catalog/visit-store.server";

export const Route = createFileRoute("/api/visits")({
  server: {
    handlers: {
      GET: async () => {
        const visits = await readVisits();
        return Response.json(
          { visits },
          { headers: { "cache-control": "no-store" } },
        );
      },
      POST: ({ request }) => {
        try {
          assertSameSiteRequest();
        } catch (error) {
          if (error instanceof CrossSiteRequestError) return new Response(null, { status: 403 });
          throw error;
        }
        noteVisit(request, { kind: "export", took: "файл описи" });
        return new Response(null, { status: 204 });
      },
    },
  },
});