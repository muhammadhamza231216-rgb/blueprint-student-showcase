import { describe, expect, it } from "vitest";
import { profile } from "@/content/profile";

describe("Confirmed contact details", () => {
  it("uses the supplied email address", () => {
    expect(profile.contact.email).toBe("muhammadhamza231216@gmail.com");
  });

  it("has no bracketed placeholder left in the email", () => {
    expect(profile.contact.email).not.toMatch(/\[.*\]/);
  });

  it("uses the supplied LinkedIn profile URL", () => {
    expect(profile.contact.linkedin).toBe(
      "https://www.linkedin.com/in/muhammad-hamza-undefined-798a47453",
    );
  });

  it("has no bracketed placeholder left in the LinkedIn link", () => {
    expect(profile.contact.linkedin).not.toMatch(/\[.*\]/);
  });

  it("uses the supplied GitHub profile URL", () => {
    expect(profile.contact.github).toBe("https://github.com/muhammadhamza231216-rgb");
  });

  it("has no bracketed placeholder left in the GitHub link", () => {
    expect(profile.contact.github).not.toMatch(/\[.*\]/);
  });
});
