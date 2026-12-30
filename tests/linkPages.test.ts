import { describe, expect, it } from "vitest";
import { pageLink, schemeLink, tracking, pick, initialOf, prettyType } from "@/lib/linkPages";
import { isPinitLink } from "@/lib/storeLinks";

describe("link pages", () => {
  it("builds the page's own link with src and campaign, in a fixed order", () => {
    const sp = { campaign: "xmas", src: "ig", other: "drop me" };
    expect(pageLink("/invite/abc123", tracking(sp))).toBe("https://pinit.website/invite/abc123?src=ig&campaign=xmas");
    expect(pageLink("/location/x", tracking({}))).toBe("https://pinit.website/location/x");
  });

  it("every link it builds is one the app accepts", () => {
    const links = [
      pageLink("/location/59db3c69-50b0-498b-a7a1-f683bc9b7e83", { src: "wa" }),
      pageLink("/invite/utq3dyj6", { src: "ig", campaign: "xmas" }),
      pageLink("/u/utq3dyj6", {}),
      pageLink("/add", { place: "ChIJabc", name: "Café & Co", area: "Dubai", src: "poster" }),
      pageLink("/add", {}),
    ];
    for (const l of links) expect(isPinitLink(l), l).toBe(true);
  });

  it("makes the pinit:// version of the same link", () => {
    expect(schemeLink("https://pinit.website/location/abc?src=wa")).toBe("pinit://location/abc?src=wa");
  });

  it("ignores repeated, empty and over-long values", () => {
    expect(pick({ a: ["1", "2"] }, "a", 10)).toBeUndefined();
    expect(pick({ a: "   " }, "a", 10)).toBeUndefined();
    expect(pick({ a: "x".repeat(50) }, "a", 10)).toBe("x".repeat(10));
  });

  it("formats initials and place types", () => {
    expect(initialOf(" sara")).toBe("S");
    expect(initialOf(null)).toBe("");
    expect(prettyType("persian_restaurant")).toBe("Persian restaurant");
    expect(prettyType(null)).toBeUndefined();
  });
});
