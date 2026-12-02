import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";

describe("Confirmed education details", () => {
  it("uses the supplied student name", () => {
    expect(profile.name).toBe("Muhammad Hamza");
  });

  it("keeps only the supplied academic details without invented records", () => {
    expect(profile.education).toEqual({
      degree: "B.Sc. Biotechnology",
      university: "JECRC University",
      section: "A1",
    });
  });
});