import { describe, expect, it } from "vitest";
import { cn } from "./utils";

describe("cn", () => {
  it("merges conflicting Tailwind classes and keeps conditional classes", () => {
    expect(cn("px-2 text-sm", false, { "font-medium": true }, "px-4")).toBe(
      "text-sm font-medium px-4",
    );
  });
});
