import { StepExpansionStrategy } from "../src/stratergies/StepExpansionStrategy";

describe("StepExpansionStrategy", () => {
    let strategy: StepExpansionStrategy;

    beforeEach(() => {
        strategy = new StepExpansionStrategy();
    });

    test("expands step values from a full range (*/N)", () => {
        expect(strategy.expand("*/2", 1, 10)).toEqual([1, 3, 5, 7, 9]);
    });

    test("expands step values from a specified range (A-B/N)", () => {
        expect(strategy.expand("3-9/3", 1, 10)).toEqual([3, 6, 9]);
    });

    test("returns a single value if step equals range length", () => {
        expect(strategy.expand("2-2/1", 1, 10)).toEqual([2]);
    });

    test("handles steps that exceed the range", () => {
        expect(strategy.expand("1-10/15", 1, 10)).toEqual([1]);
    });

    test("returns empty when range is out of bounds", () => {
        expect(strategy.expand("20-30/2", 1, 10)).toEqual([]);
    });

    test("handles cases where the step starts below min", () => {
        expect(strategy.expand("0-10/3", 1, 10)).toEqual([3,6,9]);
    });

    test("throws an error for invalid step format", () => {
        expect(() => strategy.expand("*/abc", 1, 10)).toThrow();
    });

    test("throws an error if step is missing", () => {
        expect(() => strategy.expand("*/", 1, 10)).toThrow();
    });

    test("throws an error if step is zero", () => {
        expect(() => strategy.expand("*/0", 1, 10)).toThrow();
    });

    test("throws an error for invalid range values", () => {
        expect(() => strategy.expand("a-b/3", 1, 10)).toThrow();
    });
});
