import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";

describe("Suggested portfolio projects", () => {
  it("keeps both suggested projects as ideas rather than completed achievements", () => {
    expect(profile.projects).toHaveLength(2);
    for (const project of profile.projects) {
      expect(project.status).toBe("idea");
    }
  });

  it("does not invent project or repository links", () => {
    for (const project of profile.projects) {
      expect(project.link).toBe("");
    }
  });
});