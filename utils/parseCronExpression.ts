import { expandField } from "../src/stratergies/strategy";

/**
 * @param {string} cronExpression
 */
 export function parseCronExpression(cronExpression: string) {
     const parts = cronExpression.trim().split(/\s+/);

     if (parts.length !== 6) {
        throw new Error("Invalid cron expression. Must have exactly 5 fields + command.");
    }

    const [minute, hour, dayOfMonth, month, dayOfWeek, ...command] = parts;

    return {
        minute: expandField(minute, 0, 59),
        hour: expandField(hour, 0, 23),
        dayOfMonth: expandField(dayOfMonth, 1, 31),
        month: expandField(month, 1, 12),
        dayOfWeek: expandField(dayOfWeek, 0, 6),
        command: command.join(" "),
    };
}