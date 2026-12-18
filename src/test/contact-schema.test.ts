import { describe, expect, it } from "vitest";

import { contactSchema, looksLikeSpam } from "@/lib/contact-schema";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opportunity",
  message: "Hello Tejal, I would like to talk about a role.",
};

describe("contact form rules", () => {
  it("accepts a complete message", () => {
    expect(contactSchema.safeParse(valid).success).toBe(true);
  });

  it("rejects an invalid email address", () => {
    expect(contactSchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("rejects an empty message", () => {
    expect(contactSchema.safeParse({ ...valid, message: "   " }).success).toBe(false);
  });

  it("treats a filled hidden field or an instant submit as spam", () => {
    expect(looksLikeSpam({ trap: "bot", elapsedMs: 60_000 })).toBe(true);
    expect(looksLikeSpam({ trap: "", elapsedMs: 100 })).toBe(true);
    expect(looksLikeSpam({ trap: "", elapsedMs: 8_000 })).toBe(false);
  });
});
