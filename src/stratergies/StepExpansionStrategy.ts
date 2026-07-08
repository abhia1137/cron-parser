import { ExpansionStrategy } from "./strategy";

export class StepExpansionStrategy implements ExpansionStrategy {
  expand(field: string, min: number, max: number): number[] {
    // Ensure the provided min and max range is valid
    if (min > max) {
      throw new Error(`Invalid range: min (${min}) is greater than max (${max})`);
    }

    // Split the input into range and step values
    const [range, stepStr] = field.split("/");
    const step = parseInt(stepStr, 10);

    // Validate step value: it must be a positive integer
    if (isNaN(step) || step <= 0) {
      throw new Error(`Invalid step value: ${stepStr}`);
    }

    // Determine the start and end values for stepping
    let [start, end] = range === "*" ? [min, max] : range.split("-").map(Number);

    // Ensure the range format is valid
    if (isNaN(start) || isNaN(end)) {
      throw new Error(`Invalid range format: "${range}"`);
    }

    // Ensure the start is not greater than end
    if (start > end) {
      throw new Error(`Invalid range: start (${start}) is greater than end (${end})`);
    }

    const values = new Set<number>();

    // Generate values in steps within the specified range
    for (let i = start; i <= end; i += step) {
      if (i >= min && i <= max) {
        values.add(i);
      }
    }

    // Return sorted unique values as an array
    return Array.from(values).sort((a, b) => a - b);
  }
}
