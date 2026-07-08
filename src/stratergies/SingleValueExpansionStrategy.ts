import { ExpansionStrategy } from "./strategy";

export class SingleValueExpansionStrategy implements ExpansionStrategy {
    expand(field: string, min: number, max: number): number[] {
        // Attempt to parse the input field as an integer
        const value = parseInt(field, 10);

        // Validate if the parsed value is a valid number and non-negative
        if (isNaN(value) || value < 0) {
            throw new Error(`Invalid value: ${value}`);
        }

        // Ensure the value falls within the allowed range
        if (value < min || value > max) {
            throw new Error(`Value out of range: ${value}`);
        }

        // Return the valid value as an array
        return [value];
    }
}
