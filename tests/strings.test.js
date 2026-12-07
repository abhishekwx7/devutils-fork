import { describe, it, expect } from "vitest";
import { isValidUsername } from "../src/string.js";

describe("isValidUsername", () => {
  it("should accept a valid username", () => {
    expect(isValidUsername("Alex")).toBe(true);
  });

  it("should reject short usernames", () => {
    expect(isValidUsername("Al")).toBe(false);
  });

  it("should reject empty usernames", () => {
    expect(isValidUsername("")).toBe(false);
  });

  it("should reject whitespace-only usernames", () => {
    expect(isValidUsername("   ")).toBe(false);
  });

  it("should reject short usernames with padding", () => {
    expect(isValidUsername(" a ")).toBe(false);
  });

  it("should accept valid usernames with padding", () => {
    expect(isValidUsername(" Alex ")).toBe(true);
  });
});
