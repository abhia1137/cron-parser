import { SingleValueExpansionStrategy } from "../src/stratergies/SingleValueExpansionStrategy";

describe("SingleValueExpansionStrategy", () => {
    let strategy: SingleValueExpansionStrategy;

    beforeEach(() => {
        strategy = new SingleValueExpansionStrategy();
    });

    test("expands a valid single value", () => {
        expect(strategy.expand("5", 1, 10)).toEqual([5]);
    });

    test("throws an error if the value is below the allowed range", () => {
        expect(() => strategy.expand("0", 1, 10)).toThrow("Value out of range: 0");
    });

    test("throws an error if the value is above the allowed range", () => {
        expect(() => strategy.expand("15", 1, 10)).toThrow("Value out of range: 15");
    });

    test("throws an error if the input is not a number", () => {
        expect(() => strategy.expand("abc", 1, 10)).toThrow("Invalid value: NaN");
    });

    test("handles the lower boundary correctly", () => {
        expect(strategy.expand("1", 1, 10)).toEqual([1]);
    });

    test("handles the upper boundary correctly", () => {
        expect(strategy.expand("10", 1, 10)).toEqual([10]);
    });

    test("trims spaces and expands correctly", () => {
        expect(strategy.expand(" 3 ", 1, 10)).toEqual([3]);
    });

    test("throws an error for negative values if out of range", () => {
        expect(() => strategy.expand("-5", 1, 10)).toThrow("Invalid value: -5");
    });
});
