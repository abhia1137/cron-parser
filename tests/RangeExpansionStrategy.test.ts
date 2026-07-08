import { RangeExpansionStrategy } from "../src/stratergies/RangeExpansionStrategy";

describe("RangeExpansionStrategy", () => {
    let strategy: RangeExpansionStrategy;

    beforeEach(() => {
        strategy = new RangeExpansionStrategy();
    });

    test("expands a simple valid range", () => {
        expect(strategy.expand("2-5", 1, 10)).toEqual([2, 3, 4, 5]);
    });

    test("expands a full range when within limits", () => {
        expect(strategy.expand("1-10", 1, 10)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    test("ignores values outside the allowed range", () => {
        expect(strategy.expand("5-15", 1, 10)).toEqual([5, 6, 7, 8, 9, 10]);
    });

    test("returns an empty array if the range is completely out of bounds", () => {
        expect(strategy.expand("20-30", 1, 10)).toEqual([]);
    });

    test("handles a single-value range correctly", () => {
        expect(strategy.expand("5-5", 1, 10)).toEqual([5]);
    });

    test("expands a range that partially overlaps with valid values", () => {
        expect(strategy.expand("-5-5", 1, 10)).toEqual([1, 2, 3, 4, 5]);
    });

    test("returns an empty array if the entire range is outside the allowed range", () => {
        expect(strategy.expand("100-200", 1, 50)).toEqual([]);
    });
});
