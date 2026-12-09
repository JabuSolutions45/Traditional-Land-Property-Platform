import { z } from "zod";

const eventSchema = z.strictObject({
  eventId: z.string().uuid(),
  sessionId: z.string().uuid().optional(),
  timestamp: z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  type: z.enum(["search_submitted", "autocomplete", "area_selected"]),
  resultCount: z.number().int().min(0).max(25).optional(),
});

export interface SearchSummary {
  searches: number;
  zeroResults: number;
  unknownResults: number;
  uncorrelatedSearches: number;
  frictionEpisodes: number;
  rejectedEvents: number;
}

const windowMs = 5 * 60 * 1000;

/** Pure offline analysis; does not collect, transmit or persist events. */
export function summariseSearchEvents(input: readonly unknown[]): SearchSummary {
  const summary: SearchSummary = {
    searches: 0,
    zeroResults: 0,
    unknownResults: 0,
    uncorrelatedSearches: 0,
    frictionEpisodes: 0,
    rejectedEvents: 0,
  };
  const seen = new Set<string>();
  const sessions = new Map<string, number[]>();

  for (const candidate of input) {
    const parsed = eventSchema.safeParse(candidate);
    if (!parsed.success) {
      summary.rejectedEvents += 1;
      continue;
    }
    const event = parsed.data;
    if (seen.has(event.eventId)) continue;
    seen.add(event.eventId);
    if (event.type !== "search_submitted") continue;
    summary.searches += 1;
    if (event.resultCount === 0) summary.zeroResults += 1;
    if (event.resultCount === undefined) summary.unknownResults += 1;
    if (!event.sessionId) {
      summary.uncorrelatedSearches += 1;
      continue;
    }
    const times = sessions.get(event.sessionId) ?? [];
    times.push(event.timestamp);
    sessions.set(event.sessionId, times);
  }

  for (const times of sessions.values()) {
    times.sort((a, b) => a - b);
    let left = 0;
    let active = false;
    for (let right = 0; right < times.length; right += 1) {
      if (right > 0 && times[right]! - times[right - 1]! > windowMs) {
        active = false;
        left = right;
      }
      while (times[right]! - times[left]! > windowMs) left += 1;
      if (!active && right - left + 1 >= 3) {
        summary.frictionEpisodes += 1;
        active = true;
      }
    }
  }
  return summary;
}
