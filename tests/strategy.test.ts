import { RangeExpansionStrategy } from "../src/stratergies/RangeExpansionStrategy";
import { SingleValueExpansionStrategy } from "../src/stratergies/SingleValueExpansionStrategy";
import { StepExpansionStrategy } from "../src/stratergies/StepExpansionStrategy";
import { CronFieldExpander, expandField } from "../src/stratergies/strategy";

describe("CronFieldExpander", () => {
  let expander: CronFieldExpander;

  beforeEach(() => {
    expander = new CronFieldExpander(new SingleValueExpansionStrategy());
  });

  test("should expand single value correctly", () => {
    expect(expander.expand("5", 1, 10)).toEqual([5]);
  });

  test("should expand range correctly", () => {
    expander.setStrategy(new RangeExpansionStrategy());
    expect(expander.expand("2-5", 1, 10)).toEqual([2, 3, 4, 5]);
  });

  test("should expand step values correctly", () => {
    expander.setStrategy(new StepExpansionStrategy());
    expect(expander.expand("2-10/2", 1, 10)).toEqual([2, 4, 6, 8, 10]);
  });

  test("should return empty array for out of range value", () => {
    expect(()=>expander.expand("15", 1, 10)).toThrow('Value out of range: 15');
  });
});

describe("expandField", () => {
  test("should expand wildcard correctly", () => {
    expect(expandField("*", 1, 5)).toEqual([1, 2, 3, 4, 5]);
  });

  test("should expand single values correctly", () => {
    expect(expandField("3", 1, 10)).toEqual([3]);
  });

  test("should expand range correctly", () => {
    expect(expandField("3-6", 1, 10)).toEqual([3, 4, 5, 6]);
  });

  test("should expand step values correctly", () => {
    expect(expandField("2-10/2", 1, 10)).toEqual([2, 4, 6, 8, 10]);
  });

  test("should expand multiple values correctly", () => {
    expect(expandField("2,5,7", 1, 10)).toEqual([2, 5, 7]);
  });

  test("should handle out of range values correctly", () => {
    expect(()=>expandField("12", 1, 10)).toThrow('Value out of range: 12');
  });

  test("should throw error for invalid input", () => {
    expect(() => expandField("invalid", 1, 10)).toThrow();
  });
});
