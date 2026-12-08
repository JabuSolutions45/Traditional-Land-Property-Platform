import { z } from "zod";
import { locationQuerySchema, searchLocations } from "@/lib/locations/search";

export const runtime = "nodejs";
const suggestionRequestSchema = z.object({ query: locationQuerySchema });
const responseHeaders = { "Cache-Control": "no-store" };

function contextFor(result: ReturnType<typeof searchLocations>[number]) {
  return [result.parent, result.municipality, result.district, result.province]
    .filter((value): value is string => Boolean(value))
    .filter((value, index, values) => values.indexOf(value) === index)
    .join(" · ");
}

export async function POST(request: Request) {
  const payload: unknown = await request.json().catch(() => null);
  const parsedQuery = suggestionRequestSchema.safeParse(payload);

  if (!parsedQuery.success) {
    return Response.json(
      { suggestions: [], error: parsedQuery.error.issues[0]?.message },
      {
        status: 400,
        headers: responseHeaders,
      },
    );
  }

  const suggestions = searchLocations(parsedQuery.data.query, 8).map(
    (result) => ({
      id: result.id,
      name: result.name,
      typeLabel: result.typeLabel,
      context: contextFor(result),
      href: `/properties?id=${encodeURIComponent(result.id)}`,
    }),
  );

  return Response.json({ suggestions }, { headers: responseHeaders });
}
