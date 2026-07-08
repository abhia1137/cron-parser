/**
 * Formats the parsed cron expression into a human-readable table.
 * @param {Object} parsedCron - The parsed cron expression object.
 * @returns {string} - The formatted output as a string.
 */
 export function formatOutput(parsedCron: ArrayLike<unknown> | { [s: string]: unknown; }) {
    console.log("Starting to format parsed cron expression...");

    const fieldMappings: {
        dayOfMonth: string;
        dayOfWeek: string;
        [key: string]: string;
    } = {
        dayOfMonth: "day of month",
        dayOfWeek: "day of week"
    };

    console.log("Field mappings initialized:", fieldMappings);

    const maxKeyLength = Math.max(
        ...Object.keys(parsedCron).map(key => (fieldMappings[key] as string || key).length)
    ) + 2;

    console.log("Computed max key length for formatting:", maxKeyLength);

    let formatted = "";

    for (const [key, value] of Object.entries(parsedCron)) {
        console.log(`Processing key: ${key}, Value:`, value);

        const formattedKey = fieldMappings[key] || key;
        const formattedValue = Array.isArray(value) && value.length > 0
            ? value.join(" ")
            : value || '';

        console.log(`Formatted key: "${formattedKey}", Formatted value: "${formattedValue}"`);

        formatted += `${formattedKey.padEnd(maxKeyLength)}${formattedValue}\n`;
    }
    console.log("Cron expression formatting completed.");

    return formatted;
}
