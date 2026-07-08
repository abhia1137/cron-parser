function isValidCronField(value: string, min: number, max: number): boolean {
    if (!/^[\d*\/,-]+$/.test(value)) {
        console.log("❌ Invalid characters detected:", value);
        return false;
    }

    if (value === "*") return true;

    const parts = value.split(",");
    for (const part of parts) {
        if (part.includes("/")) {
            const [rangeOrBase, stepStr] = part.split("/");
            const step = Number(stepStr);

            if (Number.isNaN(step) || step <= 0 || !Number.isInteger(step)) {
                console.log("❌ Invalid step value:", stepStr);
                return false;
            }

            if (rangeOrBase.includes("-")) {
                const [start, end] = rangeOrBase.split("-").map(Number);
                if (Number.isNaN(start) || Number.isNaN(end) || start >= end || start < min || end > max) {
                    console.log("❌ Invalid range in step:", rangeOrBase);
                    return false;
                }
            } else {
                const stepBase = rangeOrBase === "*" ? min : Number(rangeOrBase);
                if (Number.isNaN(stepBase) || stepBase < min || stepBase > max) {
                    console.log("❌ Step base out of range:", stepBase);
                    return false;
                }
            }
        } else if (part.includes("-")) {
            const [start, end] = part.split("-").map(Number);
            if (Number.isNaN(start) || Number.isNaN(end) || start >= end || start < min || end > max) {
                console.log("❌ Invalid range:", part);
                return false;
            }
        } else {
            const num = Number(part);
            if (Number.isNaN(num) || !Number.isInteger(num) || num < min || num > max) {
                console.log("❌ Invalid number:", part);
                return false;
            }
        }
    }

    return true;
}

export function validateCronExpression(expression: string): boolean {
    const fields = expression.trim().split(/\s+/);

    // Allow both standard 5-field format and extended 6-field format
    if (fields.length !== 5 && fields.length !== 6) {
        console.error("❌ Invalid cron format: expected 5 or 6 fields.");
        return false;
    }

    const [minute, hour, dayOfMonth, month, dayOfWeek] = fields;

    return (
        isValidCronField(minute, 0, 59) &&
        isValidCronField(hour, 0, 23) &&
        isValidCronField(dayOfMonth, 1, 31) &&
        isValidCronField(month, 1, 12) &&
        isValidCronField(dayOfWeek, 0, 7) // Sunday can be 0 or 7
    );
}
