import { describe, expect, it } from "vitest";
import { LOCATIONS, getLocation } from "@/lib/locations";
import { restaurantNode } from "@/lib/locationSchema";
import { locationRestaurantNode, locationFaqs } from "@/lib/locationPage";

describe("location page rules", () => {
  for (const location of LOCATIONS) {
    it(`${location.slug} keeps existing facts and ordering but has no reservation action`, () => {
      const original = restaurantNode(location);
      const updated = locationRestaurantNode(location);
      expect(updated).toEqual({ ...original, potentialAction: original.potentialAction.filter((action) => action["@type"] === "OrderAction") });
      expect(updated.potentialAction).toHaveLength(1);
      expect(updated).not.toHaveProperty("acceptsReservations", true);
    });
    it(`${location.slug} has five FAQs with its unchanged Toast destinations`, () => {
      const faqs = locationFaqs(location);
      expect(faqs).toHaveLength(5);
      expect(faqs[3]?.link?.href).toBe(location.waitlistUrl);
      expect(faqs[4]?.link?.href).toBe(location.orderUrl);
    });
  }
  it("preserves the Mt. Pleasant address", () => {
    expect(locationRestaurantNode(getLocation("toast-mt-pleasant")).address.streetAddress).toBe("1150 Hungry Neck Blvd.");
  });
});