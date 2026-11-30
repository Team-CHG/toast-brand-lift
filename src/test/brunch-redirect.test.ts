import { describe, expect, it } from "vitest";
import { Route } from "@/routes/blog/best-brunch/index";

describe("consolidated brunch post", () => {
  it("permanently redirects the old slug to the Charleston article", () => {
    const beforeLoad = Route.options.beforeLoad;
    expect(beforeLoad).toBeTypeOf("function");
    if (!beforeLoad) throw new Error("Redirect is missing");
    // The redirect does not consume route context.
    try {
      Reflect.apply(beforeLoad, undefined, [{}]);
      throw new Error("Old brunch URL did not redirect");
    } catch (result) {
      expect(result).toBeInstanceOf(Response);
      if (!(result instanceof Response)) throw result;
      expect(result.status).toBe(301);
      expect(result).toHaveProperty("options.to", "/blog/best-brunch-charleston");
    }
  });
});