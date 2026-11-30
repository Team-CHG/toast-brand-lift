import { describe, expect, it } from "vitest";
import { stAugustineAnnouncement } from "@/lib/stAugustineAnnouncement";

describe("St. Augustine announcement publication", () => {
  it("keeps the requested publication date at November 30, 2026", () => {
    expect(Date.parse(stAugustineAnnouncement.datePublished)).toBe(Date.UTC(2026, 10, 30));
  });
});