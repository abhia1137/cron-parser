import { ExpansionStrategy } from "./strategy";

export class RangeExpansionStrategy implements ExpansionStrategy {
  expand(field: string, min: number, max: number): number[] {
    // Parse the range (e.g., "5-10" => start = 5, end = 10)
    const [start, end] = field.split("-").map(Number);

    // If the parsed values are NaN, the input is invalid
    if (isNaN(start) || isNaN(end)) {
      throw new Error(`Invalid range format: "${field}"`);
    }

    // If both start and end are below the minimum range, return an empty array
    if (start < min && end < min) {
      return [];
    }

    // If the range is completely outside the valid bounds, return an empty array
    if (start > max || end < min) {
      return [];
    }

    const values = new Set<number>();

    // Generate values within the given range, ensuring they fall within limits
    for (let i = start; i <= end; i++) {
      if (i >= min && i <= max) {
        values.add(i);
      }
    }

    // Return sorted values as an array
    return Array.from(values).sort((a, b) => a - b);
  }
}
