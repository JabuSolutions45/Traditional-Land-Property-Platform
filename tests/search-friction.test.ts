import { describe, expect, it } from "vitest";
import { summariseSearchEvents } from "@/lib/product-intelligence/search-friction";

const session = "10000000-0000-4000-8000-000000000001";
function event(n: number, minute: number, extra: Record<string, unknown> = {}) {
  return {
    eventId: "20000000-0000-4000-8000-" + String(n).padStart(12, "0"),
    sessionId: session,
    timestamp: minute * 60000,
    type: "search_submitted",
    ...extra,
  };
}

describe("offline search intelligence", () => {
  it("counts overlapping windows once and resets after inactivity", () => {
    const events = [event(1, 0), event(2, 2), event(3, 5), event(4, 6),
      event(5, 12), event(6, 13), event(7, 14)];
    expect(summariseSearchEvents(events).frictionEpisodes).toBe(2);
  });

  it("excludes autocomplete, selections and duplicate events", () => {
    const first = event(1, 0, { resultCount: 0 });
    const summary = summariseSearchEvents([first, first, event(2, 1),
      event(3, 2, { type: "autocomplete" }),
      event(4, 3, { type: "area_selected" })]);
    expect(summary).toMatchObject({ searches: 2, zeroResults: 1,
      unknownResults: 1, frictionEpisodes: 0 });
  });

  it("keeps unrelated or missing sessions separate", () => {
    expect(summariseSearchEvents([event(1, 0), event(2, 1, { sessionId: undefined }),
      event(3, 2, { sessionId: "10000000-0000-4000-8000-000000000002" })]))
      .toMatchObject({ searches: 3, uncorrelatedSearches: 1, frictionEpisodes: 0 });
  });

  it("rejects extra fields rather than retaining raw searches or private data", () => {
    expect(summariseSearchEvents([event(1, 0, { query: "synthetic text" }),
      event(2, 1, { phone: "synthetic phone" })]))
      .toMatchObject({ searches: 0, rejectedEvents: 2 });
  });

  it("does not trigger when three searches span more than five minutes", () => {
    expect(summariseSearchEvents([event(1, 0), event(2, 3), event(3, 6)])
      .frictionEpisodes).toBe(0);
  });
});
