import { describe, expect, it } from "vitest";
import { filterTools } from "@/lib/tools";

describe("filterTools", () => {
  it("matches words from the tool description", () => {
    expect(filterTools("Unix epoch").map((tool) => tool.slug)).toEqual(["timestamp"]);
  });

  it("matches category names", () => {
    expect(filterTools("reference").map((tool) => tool.slug)).toEqual([
      "starter",
      "cheatsheet",
      "gitignore",
    ]);
  });

  it("filters results to the selected category", () => {
    expect(filterTools("", "Image").map((tool) => tool.slug)).toEqual([
      "img2base64",
      "imgcompress",
      "svgo",
    ]);
  });
});