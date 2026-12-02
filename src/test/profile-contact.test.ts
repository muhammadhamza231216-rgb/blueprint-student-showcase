import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";

describe("Confirmed contact details", () => {
  it("uses the supplied email address", () => {
    expect(profile.contact.email).toBe("muhammadhamza231216@gmail.com");
  });

  it("has no bracketed placeholder left in the email", () => {
    expect(profile.contact.email).not.toMatch(/\[.*\]/);
  });
});
