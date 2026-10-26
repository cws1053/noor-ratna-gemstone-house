import { describe, expect, it } from "vitest";
import { gemPriceFloor } from "../lib/services";
import { nameNumber, birthNumbers, mobileNumber } from "../lib/numerology";
describe("Gemstone starting prices", () => {
  it("starts Pukhraj at INR 12000", () => expect(gemPriceFloor("yellow-sapphire-pukhraj")).toBe(12000));
  it("starts Panna at INR 10000", () => expect(gemPriceFloor("emerald-panna")).toBe(10000));
  it("starts other standard gems at INR 10000", () => expect(gemPriceFloor("pearl-moti")).toBe(10000));
  it("starts premium gems at INR 100000", () => expect(gemPriceFloor("ruby-manik", true)).toBe(100000));
});
describe("Deterministic numerology", () => {
  it("uses Chaldean rather than a cycling Pythagorean mapping", () => expect(nameNumber("PARINA")).toMatchObject({ compound: 18, number: 9 }));
  it("calculates birth numbers from the full date", () => expect(birthNumbers("1990-01-01")).toMatchObject({ birthDay: 1, lifePath: 3, compound: 21 }));
  it("rejects impossible dates", () => expect(() => birthNumbers("2020-02-30")).toThrow());
  it("sums only a ten-digit national mobile number", () => expect(mobileNumber("9967835669")).toMatchObject({ compound: 68, number: 5 }));
  it("rejects country-code ambiguity", () => expect(() => mobileNumber("919967835669")).toThrow());
});