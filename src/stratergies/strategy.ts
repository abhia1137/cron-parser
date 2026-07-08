import { RangeExpansionStrategy } from "./RangeExpansionStrategy";
import { SingleValueExpansionStrategy } from "./SingleValueExpansionStrategy";
import { StepExpansionStrategy } from "./StepExpansionStrategy";

export interface ExpansionStrategy {
    expand(field: string, min: number, max: number): number[];
}

// Handles wildcard expansion, generating all values within the given range
export class WildcardExpansionStrategy implements ExpansionStrategy {
    expand(field: string, min: number, max: number): number[] {
        return Array.from({ length: max - min + 1 }, (_, i) => i + min);
    }
}

// Main class to handle cron field expansion based on different strategies
export class CronFieldExpander {
    private strategy: ExpansionStrategy;

    constructor(strategy: ExpansionStrategy) {
        this.strategy = strategy; // Initialize with a default strategy
    }

    // Allows changing the expansion strategy dynamically
    setStrategy(strategy: ExpansionStrategy) {
        this.strategy = strategy;
    }

    // Expands a cron field based on the current strategy
    expand(field: string, min: number, max: number): number[] {
        return this.strategy.expand(field, min, max);
    }
}

// Function to process a cron field and expand it using the appropriate strategy
export function expandField(field: string, min: number, max: number) {
    const expander = new CronFieldExpander(new WildcardExpansionStrategy()); // Default strategy
    const values = new Set<number>();

    // If the field is a wildcard, expand to all values in the range
    if (field === "*") {
        return expander.expand(field, min, max);
    }

    // Process multiple parts if the field contains comma-separated values
    field.split(",").forEach((part) => {
        // Select the appropriate strategy based on the field format
        if (part.includes("/")) {
            expander.setStrategy(new StepExpansionStrategy());
        } else if (part.includes("-")) {
            expander.setStrategy(new RangeExpansionStrategy());
        } else {
            expander.setStrategy(new SingleValueExpansionStrategy());
        }

        // Expand the field using the selected strategy and store unique values
        const expandedValues = expander.expand(part, min, max);
        expandedValues.forEach(value => values.add(value));
    });

    // Return sorted expanded values
    return Array.from(values).sort((a, b) => a - b);
}
